import { createServer } from 'node:http'
import { DatabaseSync } from 'node:sqlite'
import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { isIP } from 'node:net'
import { pathToFileURL } from 'node:url'

const bodyLimit = 4096
const sources = new Set(['hero', 'nav', 'footer', 'pricing', 'demo', 'signin', 'final'])
const plans = new Set(['free', 'starter', 'professional', 'agency', 'agency-plus'])
const events = new Set(['cta_click', 'pricing_interest'])
const loopback = new Set(['127.0.0.1', '::1', '::ffff:127.0.0.1'])
const plainObject = value => value !== null && typeof value === 'object' && !Array.isArray(value)

class RequestError extends Error {
  constructor(status, message) { super(message); this.status = status }
}

function originsFrom(value) {
  const list = (value ?? '').split(',').map(origin => origin.trim()).filter(Boolean)
  if (!list.length) throw new Error('FORMPULSE_ALLOWED_ORIGINS requires at least one exact origin.')
  for (const origin of list) {
    const url = new URL(origin)
    if (url.origin !== origin || !['https:', 'http:'].includes(url.protocol)
      || (url.protocol === 'http:' && !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname))) {
      throw new Error('Use exact HTTPS origins (local HTTP is allowed for development).')
    }
  }
  return new Set(list)
}

export function normalizeWebsite(value) {
  if (typeof value !== 'string' || value.length > 2048 || /[\u0000-\u0020\u007f\\]/.test(value.trim())) {
    throw new RequestError(400, 'Enter a valid website URL.')
  }
  let url
  try {
    value = value.trim()
    url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(value) ? value : 'https://' + value)
  } catch { throw new RequestError(400, 'Enter a valid website URL.') }
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password ||
    !url.hostname.includes('.') || isIP(url.hostname) ||
    !url.hostname.replace(/\.$/, '').split('.').every(label => /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i.test(label))) {
    throw new RequestError(400, 'Enter a website URL with a public domain and no sign-in credentials.')
  }
  url.search = ''
  url.hash = ''
  return url.toString()
}

function validateWaitlist(body) {
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new RequestError(400, 'Enter a valid email address.')
  }
  const website = normalizeWebsite(body.website)
  const managedWebsites = body.managedWebsites ?? null
  if (managedWebsites !== null && (!Number.isInteger(managedWebsites) || managedWebsites < 1 || managedWebsites > 10_000)) {
    throw new RequestError(400, 'Enter a managed-website count between 1 and 10,000, or leave it blank.')
  }
  return { email, website, managedWebsites, source: sources.has(body.source) ? body.source : '',
    plan: plans.has(body.plan) ? body.plan : '' }
}

async function readJson(req) {
  if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] ?? '')) {
    throw new RequestError(415, 'Submit this request as JSON.')
  }
  if (Number(req.headers['content-length']) > bodyLimit) throw new RequestError(413, 'This request is too large.')
  // Do not buffer beyond the limit, including requests sent without a Content-Length.
  return await new Promise((resolveBody, rejectBody) => {
    let size = 0
    let chunks = []
    req.on('data', chunk => {
      size += chunk.length
      if (size > bodyLimit) {
        chunks = []
        rejectBody(new RequestError(413, 'This request is too large.'))
      } else chunks.push(chunk)
    })
    req.once('error', rejectBody)
    req.once('end', () => {
      if (size > bodyLimit) return
      try {
        const body = JSON.parse(Buffer.concat(chunks).toString('utf8'))
        if (!plainObject(body)) throw new Error()
        resolveBody(body)
      } catch { rejectBody(new RequestError(400, 'The request body must be a JSON object.')) }
    })
  })
}

export function createWaitlistService({
  allowedOrigins, dbPath, trustLoopbackProxy = false,
  now = () => Date.now(), limits = { waitlist: 12, events: 180 }
}) {
  const origins = originsFrom(allowedOrigins)
  if (dbPath !== ':memory:') {
    dbPath = resolve(dbPath)
    mkdirSync(dirname(dbPath), { recursive: true, mode: 0o700 })
  }
  const db = new DatabaseSync(dbPath)
  db.exec(`
    PRAGMA busy_timeout = 5000;
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS waitlist (
      id INTEGER PRIMARY KEY, email TEXT NOT NULL, website TEXT NOT NULL,
      managed_websites INTEGER, created_at TEXT NOT NULL, UNIQUE (email, website)
    ) STRICT;
    CREATE TABLE IF NOT EXISTS daily_events (
      day TEXT NOT NULL, event TEXT NOT NULL, source TEXT NOT NULL, plan TEXT NOT NULL,
      count INTEGER NOT NULL DEFAULT 1, PRIMARY KEY (day, event, source, plan)
    ) STRICT;
  `)
  const insertWaitlist = db.prepare('INSERT OR IGNORE INTO waitlist(email,website,managed_websites,created_at) VALUES(?,?,?,?)')
  const countEvent = db.prepare('INSERT INTO daily_events(day,event,source,plan) VALUES(?,?,?,?) ON CONFLICT(day,event,source,plan) DO UPDATE SET count=count+1')
  const rates = new Map()
  const minute = 60_000
  let activeWindow = -1
  function allowRequest(req, kind) {
    const window = Math.floor(now() / minute)
    if (activeWindow !== window) {
      rates.clear()
      activeWindow = window
    }
    let ip = req.socket.remoteAddress || ''
    const forwarded = req.headers['x-real-ip']
    if (trustLoopbackProxy && loopback.has(ip) && typeof forwarded === 'string' && isIP(forwarded)) ip = forwarded
    const id = kind + ':' + ip
    if (!rates.has(id) && rates.size >= 20_000) return false
    const count = (rates.get(id) ?? 0) + 1
    rates.set(id, count)
    return count <= limits[kind]
  }
  function reply(res, status, body) {
    res.statusCode = status
    res.setHeader('Cache-Control', 'no-store')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    if (body !== undefined) {
      res.setHeader('Content-Type', 'application/json; charset=utf-8')
      res.end(JSON.stringify(body))
    } else res.end()
  }
  const server = createServer({ requestTimeout: 15_000, headersTimeout: 10_000, maxHeaderSize: 8192 }, async (req, res) => {
    res.setHeader('Vary', 'Origin')
    const origin = req.headers.origin
    const allowed = typeof origin === 'string' && origins.has(origin)
    if (allowed) res.setHeader('Access-Control-Allow-Origin', origin)
    const route = req.url?.split('?')[0]
    if (route === '/api/health' && req.method === 'GET') return reply(res, 200, { ok: true })
    const kind = route === '/api/waitlist' ? 'waitlist' : route === '/api/events' ? 'events' : null
    if (!kind) return reply(res, 404, { ok: false, error: 'Not found.' })
    if (!allowed) return reply(res, 403, { ok: false, error: 'This origin is not allowed.' })
    if (req.method === 'OPTIONS') {
      res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
      res.setHeader('Access-Control-Max-Age', '600')
      return reply(res, 204)
    }
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST, OPTIONS')
      return reply(res, 405, { ok: false, error: 'Method not allowed.' })
    }
    if (!allowRequest(req, kind)) {
      res.setHeader('Retry-After', String(Math.ceil((minute - now() % minute) / 1000)))
      return reply(res, 429, { ok: false, error: 'Too many requests. Wait a minute and try again.' })
    }
    try {
      const body = await readJson(req)
      const iso = new Date(now()).toISOString()
      const day = iso.slice(0, 10)
      if (kind === 'events') {
        if (!events.has(body.event) || (body.source !== undefined && !sources.has(body.source)) ||
          (body.plan !== undefined && !plans.has(body.plan)) ||
          (body.event === 'pricing_interest' && !plans.has(body.plan))) {
          throw new RequestError(400, 'Unsupported event data.')
        }
        countEvent.run(day, body.event, body.source ?? '', body.plan ?? '')
        return reply(res, 202, { ok: true })
      }

      // Best-effort honeypot: do not store fake submissions or notify anyone.
      if (typeof body.company === 'string' && body.company.trim()) return reply(res, 200, { ok: true })
      const { email, website, managedWebsites, source, plan } = validateWaitlist(body)
      db.exec('BEGIN IMMEDIATE')
      let inserted
      try {
        inserted = insertWaitlist.run(email, website, managedWebsites, iso).changes === 1
        if (inserted) countEvent.run(day, 'waitlist_conversion', source, plan)
        db.exec('COMMIT')
      } catch (error) { db.exec('ROLLBACK'); throw error }
      return reply(res, inserted ? 201 : 200, { ok: true })
    } catch (error) {
      const status = error instanceof RequestError ? error.status : 500
      if (status === 500) console.error('FormPulse storage failure:', error.code ?? error.name)
      return reply(res, status, { ok: false, error: status === 500 ? 'Could not save your request. Please try again.' : error.message })
    }
  })
  server.once('close', () => db.close())
  return server
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  process.umask(0o077)
  const host = process.env.HOST ?? '127.0.0.1'
  const port = Number(process.env.PORT ?? 8789)
  const server = createWaitlistService({
    allowedOrigins: process.env.FORMPULSE_ALLOWED_ORIGINS,
    dbPath: process.env.FORMPULSE_DB_PATH ?? './data/waitlist.sqlite',
    trustLoopbackProxy: process.env.FORMPULSE_TRUST_LOOPBACK_PROXY === '1'
  })
  server.listen(port, host, () => console.log('FormPulse waitlist listening on ' + host + ':' + port))
  for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close(() => process.exit(0)))
}
