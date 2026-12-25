# FormLookout waitlist API

A persistent, same-project service to pair with the static landing page on GitHub Pages, which cannot run an API. This service **only** accepts early-access signups and aggregates landing-page engagement. It never fetches, scans, or submits to any website a visitor enters. It does not send email, install trackers, or provide public read/export routes.

## Run locally

Node.js 24 LTS or later is required. There are no install-time dependencies.

    npm test
    FORMPULSE_ALLOWED_ORIGINS=http://localhost:3000 npm start

The service binds to 127.0.0.1:8789 by default. Set the static frontend's NEXT_PUBLIC_FORMPULSE_API_URL to http://127.0.0.1:8789 for local development. Keep the landing page origin consistent with the allowlist (localhost and 127.0.0.1 are different origins). If the public app is waiting for deployment configuration, its UI must not claim that a signup was saved.

## Production configuration

Deploy the service separately from GitHub Pages behind an HTTPS reverse proxy. Use an unprivileged service account, an absolute FORMPULSE_DB_PATH in a persistent, private, writable volume, and your actual Pages origin in FORMPULSE_ALLOWED_ORIGINS:

    FORMPULSE_ALLOWED_ORIGINS=https://YOUR-ACCOUNT.github.io
    FORMPULSE_DB_PATH=/var/lib/formpulse/waitlist.sqlite
    HOST=127.0.0.1
    PORT=8789

Set the frontend's GitHub Actions FORMPULSE_API_URL repository variable to the resulting HTTPS API origin and rebuild the Pages export. Example: if the landing page is https://YOUR-ACCOUNT.github.io/formpulse/, the allowed origin is https://YOUR-ACCOUNT.github.io, without the repository path or trailing slash. Comma-separated exact origins are allowed for a separately configured custom domain. Always take HTTPS off the example hostnames and onto your own provisioned DNS/TLS. Configure any Content Security Policy on the frontend to allow its API origin in connect-src.

Keep the Node port inaccessible from the internet. Behind a loopback-only proxy, set FORMPULSE_TRUST_LOOPBACK_PROXY=1 **only** when that proxy overwrites X-Real-IP from its trusted client address, not a user-supplied header. For example, a directly exposed Caddy instance could use:

    waitlist.your-domain.example {
      reverse_proxy 127.0.0.1:8789 {
        header_up X-Real-IP {remote_host}
      }
    }

If another proxy/CDN fronts Caddy, use your trusted ingress configuration rather than assuming {remote_host} identifies each visitor. Disabling proxy trust uses the connection address, so a proxied group shares one rate bucket. Set an ingress request limit and monitoring before marketing-scale traffic; the process-local cap, allowlist, content-type checks and optional honeypot are basic abuse controls, not user authentication or bot-proofing. Use a single shared service instance per local SQLite volume. Avoid request-body logging at the proxy, and do not serve database files from a static root.

## API contract

- **GET /api/health** — returns { "ok": true }. Does not reveal customer data.
- **POST /api/waitlist** — JSON fields email and website required, managedWebsites optional integer from 1 to 10,000. Accepts optional source and plan as anonymous conversion dimensions, and a blank optional company honeypot. Returns HTTP 201 for a newly stored entry or 200 for an existing identical email and normalized URL, with { "ok": true }. Website query strings, fragments, and email case are not preserved; credential-bearing URLs are rejected. A filled honeypot is discarded with a generic success response. No emails or test submissions are sent.
- **POST /api/events** — JSON with event set to cta_click or pricing_interest; optional source one of hero, nav, footer, pricing, demo, signin, final; optional plan one of free, starter, professional, agency, agency-plus. A plan is required for pricing_interest. Returns HTTP 202 with { "ok": true }. Only these enumerated dimensions and the UTC day/count are persisted. An aggregate waitlist_conversion is written atomically only for a newly accepted signup. Metrics are approximate and can include automation or multiple clicks.

POST requests require an allowed Origin and Content-Type: application/json. Browser preflight is supported; cookies and credentialed CORS are not. Failures return { "ok": false, "error": "..." } using status 400, 403, 405, 413, 415, 429, or 500 as appropriate. Custom clients must send an allowed Origin; it is not proof of client identity. The endpoint accepts no request body over 4 KiB.

## Privacy and operations

The private database has two tables: waitlist includes normalized email, website, optional website count and UTC creation time, while daily_events contains no email, website or IP. The process uses network addresses transiently in memory for a one-minute request cap; verify reverse-proxy, CDN and hosting logging separately. SQLite stores signup fields in plaintext on a private filesystem: secure volume access, backups and any exports. Do not send leads into an external tool without an approved privacy arrangement.

Before a public launch, set a truthful contact and data retention policy; configure backups, restrict operator access and decide who responds to data requests. Back up via SQLite's online backup mechanism or a coordinated snapshot, not by copying a live main file without considering its WAL. Sample operator reports with the sqlite3 CLI:

    sqlite3 -readonly /var/lib/formpulse/waitlist.sqlite 'SELECT day,event,source,plan,count FROM daily_events ORDER BY day DESC,event,source,plan;'
    sqlite3 -readonly /var/lib/formpulse/waitlist.sqlite 'SELECT count(*) AS signups FROM waitlist;'

Only authorized operators should query signup rows when needed. Use parameterized deletion for individual requests, and set backups to an explicit rotation policy. There is no public admin dashboard or read API by design.
