# FormLookout
Static Next.js App Router / TypeScript site for a proposed contact-form monitoring service. The dashboard, failure screenshot and browser replay are illustrative. The landing page does not scan sites, charge for plans or create accounts.

## Run locally
Use Node 24, then npm ci and npm run dev. Start the optional real waitlist with npm start --prefix backend. Copy .env.example to .env.local and set NEXT_PUBLIC_FORMPULSE_API_URL to its origin; leave NEXT_PUBLIC_BASE_PATH empty and set NEXT_PUBLIC_SITE_URL=http://localhost:3000 for local development.

## GitHub Pages
Use Settings → Pages → GitHub Actions. The workflow builds a static export with project-path assets, metadata, sitemap and helper pages. Set repository Actions variable FORMPULSE_API_URL to the HTTPS URL of an independently hosted waitlist; do not use a browser token or secret. Optionally set FORMPULSE_CONTACT_EMAIL to an approved public support mailbox. No endpoint means signup is clearly disabled. Change the public variables and re-run the workflow to update client configuration.

Pages runs only the pre-launch project preview. No live monitoring product, accounts, checkout or commercial transactions should be served here.

## Waitlist and analytics
See backend/README.md for CORS, storage, exports and operator commands. The API only accepts signups and bounded event enums, not arbitrary telemetry. Waitlist conversion counts only a new accepted entry. Do not commit SQLite files, credentials or customer data. Before public promotion, configure a dedicated support contact and review the privacy notice and retention practice for your business.

## Checks
- npm run build checks types and creates the static export.
- node --test backend/server.test.mjs runs the HTTP/persistence tests.
- npm run test:e2e runs interactions, project-path routing and accessibility checks. Set PLAYWRIGHT_CHROMIUM_EXECUTABLE to a local browser if needed; otherwise install Playwright Chromium.
