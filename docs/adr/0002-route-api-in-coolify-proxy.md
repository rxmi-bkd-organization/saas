# Route /api to the backend in Coolify's proxy

The frontend Caddy used to forward `/api/*` to the backend through a network alias set in `BACKEND_UPSTREAM`. That made the frontend container part of every API call, added a second proxy hop, and failed silently: a wrong alias left the site up but every API call returning 502. We now give the backend the domain `https://<domain>/api` in Coolify, with Strip Prefixes off, so Coolify's proxy (Traefik) routes `/api` to the backend and everything else to the frontend. The frontend Caddy only serves static files. Frontend and backend keep one origin, so cookies, CSRF and the relative `/api/v1` URL stay as they were, and each app deploys on its own.

## Considered Options

- **Keep the proxy in the frontend Caddy**: routing stays in git, but keeps the coupling, the extra hop and the unchecked alias.
- **Path routing in Coolify's proxy** (chosen).
- **Backend on its own subdomain** (`api.<domain>`): would let the frontend and backend live on different servers, but needs CORS with credentials, a parent-domain XSRF cookie, a custom XSRF interceptor, a per-environment API URL, and a second DNS record. We have no need for it today, and it costs no more to adopt later.

## Consequences

- The routing lives only in the Coolify UI. `docs/deployment.md` is its only record, and its "Verify routing" checks are the only test of it.
- Frontend and backend must run on the same server, behind the same Coolify proxy.
- The Mobile Client's base URL is the web domain. Moving the API to a subdomain later would mean keeping the `/api` path route for older Mobile Client versions.
