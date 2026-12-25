import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { once } from 'node:events'
import { DatabaseSync } from 'node:sqlite'
import { createWaitlistService } from './server.mjs'

const origin = 'https://account.github.io'
const path = '/api/waitlist'
const email = 'lead@example.test'
const valid = { email, website: 'Example.test/contact?token=not-stored#drop', managedWebsites: 5, source: 'hero', plan: 'professional' }

async function setup(t, options = {}) {
  const dir = await mkdtemp(join(tmpdir(), 'formpulse-test-'))
  const dbPath = join(dir, 'list.sqlite')
  async function start() {
    const server = createWaitlistService({ dbPath, allowedOrigins: origin, ...options }).listen(0, '127.0.0.1')
    await once(server, 'listening')
    return server
  }
  let server = await start()
  const base = () => 'http://127.0.0.1:' + server.address().port
  const get = (route, options) => fetch(base() + route, options)
  const post = (route, body, headers = {}) => get(route, {
    method: 'POST', body: JSON.stringify(body),
    headers: { 'Content-Type': 'application/json', Origin: origin, ...headers }
  })
  function query(sql) {
    const database = new DatabaseSync(dbPath, { readOnly: true })
    try { return database.prepare(sql).all().map(x => ({ ...x })) }
    finally { database.close() }
  }
  async function stop() {
    await new Promise((resolve, reject) => server.close(err => err ? reject(err) : resolve()))
  }
  t.after(async () => { await stop(); await rm(dir, { recursive: true, force: true }) })
  return { get, post, query, restart: async () => { await stop(); server = await start() } }
}

test('browser preflight and health permit exact allowed origin only', async t => {
  const { get, post, query } = await setup(t)
  const preflight = await get(path, { method: 'OPTIONS', headers: {
    Origin: origin, 'Access-Control-Request-Method': 'POST', 'Access-Control-Request-Headers': 'content-type'
  } })
  assert.equal(preflight.status, 204)
  assert.equal(preflight.headers.get('access-control-allow-origin'), origin)
  const wrong = await post(path, valid, { Origin: 'https://account.github.io.evil.test' })
  assert.equal(wrong.status, 403)
  assert.equal(wrong.headers.get('access-control-allow-origin'), null)
  assert.equal((await get(path, { method: 'POST', body: JSON.stringify(valid) })).status, 403)
  assert.deepEqual(query('SELECT * FROM waitlist'), [])
  assert.equal((await get(path, { headers: { Origin: origin } })).status, 405)
  assert.deepEqual(await (await get('/api/health')).json(), { ok: true })
})

test('persists a real signup and one conversion after duplicate and restart', async t => {
  const { post, query, restart } = await setup(t)
  const result = await post(path, valid)
  assert.equal(result.status, 201)
  assert.deepEqual(await result.json(), { ok: true })
  assert.equal(result.headers.get('cache-control'), 'no-store')
  await restart()
  assert.equal((await post(path, { ...valid, email: ' LEAD@EXAMPLE.TEST ', website: 'https://example.test/contact' })).status, 200)
  assert.deepEqual(query('SELECT email, website, managed_websites FROM waitlist'), [
    { email, website: 'https://example.test/contact', managed_websites: 5 }
  ])
  assert.deepEqual(query('SELECT event,source,plan,count FROM daily_events'), [
    { event: 'waitlist_conversion', source: 'hero', plan: 'professional', count: 1 }
  ])
})

test('anonymous events aggregate allowlisted attributes and never accept fake conversions', async t => {
  const { post, query } = await setup(t)
  const event = { event: 'pricing_interest', source: 'pricing', plan: 'agency' }
  assert.equal((await post('/api/events', event)).status, 202)
  assert.equal((await post('/api/events', { ...event, email, website: valid.website })).status, 202)
  assert.equal((await post('/api/events', { ...event, source: email })).status, 400)
  assert.equal((await post('/api/events', { event: 'waitlist_conversion' })).status, 400)
  assert.deepEqual(query('SELECT event,source,plan,count FROM daily_events'), [{ ...event, count: 2 }])
  assert.equal((await post(path, { ...valid, company: 'spam' })).status, 200)
  assert.deepEqual(query('SELECT * FROM waitlist'), [])
})

test('invalid, non-JSON and oversized payloads do not persist', async t => {
  const { get, post, query } = await setup(t)
  for (const patch of [{ email: 'invalid' }, { website: 'https://a:b@example.test' }, { website: 'https://127.0.0.1' },
    { website: 'ftp://example.test' }, { website: 'https://foo..example.test' }, { website: 'https://exa mple.test' },
    { managedWebsites: 0 }, { managedWebsites: '3' }]) {
    const result = await post(path, { ...valid, ...patch })
    assert.equal(result.status, 400, JSON.stringify(patch))
    assert.equal((await result.json()).ok, false)
  }
  assert.equal((await post(path, { ...valid, extra: 'x'.repeat(5000) })).status, 413)
  assert.equal((await post(path, valid, { 'Content-Type': 'text/plain' })).status, 415)
  assert.equal((await get(path, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: origin }, body: '{' })).status, 400)
  assert.deepEqual(query('SELECT * FROM waitlist'), [])
})

test('rate limit is bounded, ignores client-supplied proxy headers by default and resets', async t => {
  let time = 60_000
  const { post } = await setup(t, { now: () => time, limits: { waitlist: 1, events: 1 } })
  assert.equal((await post(path, valid, { 'X-Real-IP': '192.0.2.1' })).status, 201)
  const limited = await post(path, valid, { 'X-Real-IP': '192.0.2.2' })
  assert.equal(limited.status, 429)
  assert.equal(limited.headers.get('retry-after'), '60')
  time += 60_000
  assert.equal((await post(path, valid)).status, 200)
})
