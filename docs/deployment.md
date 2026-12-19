# Deployment

This guide deploys a project forked from this boilerplate with [Coolify](https://coolify.io). The `build` workflow pushes the backend and frontend images to ghcr.io (see [workflows.md](workflows.md)). Coolify pulls them, runs them next to a Coolify-managed PostgreSQL database, and handles domains and HTTPS through its own proxy.

Every step uses the same example: owner `acme`, project `acme-crm`, domain `crm.acme.com`. Replace them with your own values.

## How it fits together

```
Browser / Mobile Client
        │  https://crm.acme.com
        ▼
Coolify proxy (Traefik): HTTPS, certificates
   ├─ /api/*  ──► backend  (port 8080)  ──► PostgreSQL
   └─ /*      ──► frontend (port 80, Caddy serving static files)
```

- One domain serves both apps, so the Web Client's cookies, CSRF protection and relative `/api/v1` URLs work without CORS.
- The frontend only serves static files. It never proxies API calls.
- The backend's management port (`8081`) is internal and is used only by the healthcheck.

## Design decisions

These choices are not visible in git, because the setup lives in the Coolify UI. This file is their only record.

- **Separate Coolify resources, not a compose stack.** A Coolify-managed PostgreSQL database plus one Docker Image app each for the backend and the frontend. CI only builds and pushes images; Coolify owns restarts, domains, HTTPS, backups and healthchecks. A Coolify compose resource would keep the stack in git, but would leave a compose file and `postgresql.conf` to maintain next to Coolify. The consequence is that database tuning, healthchecks, domains and environment variables live in the Coolify UI.
- **`/api` is routed by Coolify's proxy, not by the frontend.** The backend gets the domain `https://crm.acme.com/api` with Strip Prefixes off. Having the frontend Caddy forward `/api` added a second proxy hop and failed silently: a wrong upstream left the site up and every API call at 502. The consequence is that the routing exists only in Coolify, and [Verify routing](#verify-routing) is its only test.
- **No separate API subdomain.** An `api.` subdomain would allow hosting the two apps on different servers, but it needs CORS with credentials, a parent-domain XSRF cookie, a custom XSRF interceptor, a per-environment API URL and a second DNS record. Nothing needs it today. If it is adopted later, keep the `/api` path route working for older Mobile Client versions: the Mobile Client's base URL is the web domain.
- **Same server, same proxy.** Because one domain is shared, the frontend and backend must run on the same server and destination, behind the same Coolify proxy.

## Prerequisites

- A server running Coolify, and a DNS A record mapping your domain to the server's public IP.
- A Brevo account for transactional email (see [Environment variables](#environment-variables)).
- The repository on GitHub with Actions enabled.

## Setup

### 1. Point the build at your images

Do this first, so the first build already pushes your own images.

| File | Before | After |
|---|---|---|
| `build.yml` | `image: ghcr.io/rxmi-bkd-organization/saas-backend` | `image: ghcr.io/acme/acme-crm-backend` |
| `build.yml` | `image: ghcr.io/rxmi-bkd-organization/saas-frontend` | `image: ghcr.io/acme/acme-crm-frontend` |

Then run the `build` workflow once from `master`, so the images exist.

Renaming `spring.application.name` and the `org.bkd.saas` Java package is optional and has no effect on deployment.

### 2. Let Coolify pull the images

The ghcr.io packages are private by default. Either make them public (GitHub > your profile or org > Packages > package settings > Change visibility), or log Docker in to ghcr.io on the Coolify server. Do it as the user Coolify runs Docker as (root by default), with a personal access token that has the `read:packages` scope:

```bash
sudo docker login ghcr.io
```

### 3. Create the resources

Create the three resources below on the same server and the same destination (the default `coolify` Docker network). The backend reaches the database by its container name. Keeping them in one Coolify project and environment is only for tidiness.

#### PostgreSQL

- Add a **PostgreSQL** database (version 17).
- Set the user, password and database name, e.g. `saas` / a generated password / `saas`.
- In **Custom PostgreSQL Configuration**, paste:
  ```
  listen_addresses = '*'
  max_connections = 100
  shared_buffers = 512MB
  work_mem = 4MB
  maintenance_work_mem = 64MB
  effective_cache_size = 1GB
  effective_io_concurrency = 200
  ```
  These values assume a 2 GB memory limit: set it in the database's resource limits, or adjust the values to the limit you choose.
- Do not make it publicly available. Note its internal URL: the backend uses its host name.

#### Backend

- Add a **Docker Image** app: `ghcr.io/acme/acme-crm-backend`, tag `latest`.
- Exposed port: `8080`.
- Domain: `https://crm.acme.com/api`, the frontend's domain followed by `/api`.
- **Strip Prefixes: off.** Coolify turns it on by default when a domain has a path. The backend serves its routes under `/api/v1`, so with it on every API call fails.
- **Gzip compression: on.** The frontend no longer sees API responses, so this is the only thing that compresses them.
- Environment variables: paste [`.env.production.example`](../backend/.env.production.example) in the Developer view and fill in every value (see [Environment variables](#environment-variables)).
- Healthcheck: path `/actuator/health/readiness`, port `8081`, start period 60 s.

#### Frontend

- Add a **Docker Image** app: `ghcr.io/acme/acme-crm-frontend`, tag `latest`.
- Exposed port: `80`.
- Domain: `https://crm.acme.com`. Coolify's proxy obtains the certificate.
- Healthcheck: path `/`, port `80`. With a healthcheck, Coolify starts the new container and waits for it to be healthy before stopping the old one, so a redeploy causes no downtime.

### 4. Deploy

1. Deploy the database, then the backend, then the frontend.
2. Check that the backend is healthy and its logs show no error (Liquibase migrations, admin seeding).
3. Open `https://crm.acme.com`, check that the page loads over HTTPS and that login works.
4. Run the checks in [Verify routing](#verify-routing).

## Environment variables

The backend reads these, from [`.env.production.example`](../backend/.env.production.example). Keep a filled-in copy out of git: `.env.production` is ignored.

| Variable | Value |
|---|---|
| `DOMAIN` | Your domain, e.g. `crm.acme.com`. Emails are sent from `no-reply@DOMAIN`. |
| `FRONTEND_BASE_URL` | `https://` followed by the same domain. It must use HTTPS: session cookies are `secure` and `same-site=strict`, so the app does not work over plain HTTP. |
| `POSTGRES_USER`, `POSTGRES_PASSWORD` | The credentials of the Coolify database. |
| `DB_URL` | `jdbc:postgresql://<postgres-container>:5432/<database>`, built from the database's internal URL. |
| `JWT_RESET_PASSWORD_TOKEN_SECRET`, `JWT_ACTIVATION_TOKEN_SECRET`, `JWT_ACCESS_TOKEN_SECRET` | Three independent secrets. Generate each with `openssl rand -base64 48`. The last one signs Mobile Client Access Tokens. |
| `JWT_ACCESS_TOKEN_EXPIRATION` | Lifetime of an Access Token in seconds (default `900`). There is no refresh token and no server-side revocation, so a token stays valid until it expires, even after a password change. Keep it short. |
| `BREVO_API_KEY` | A Brevo API key (Brevo > SMTP & API > API Keys). The sender `no-reply@DOMAIN`, or the whole `DOMAIN` with SPF/DKIM set up, must be verified in Brevo. Otherwise Brevo rejects the emails or sends them to spam. |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | The admin User. It is created at every startup if it does not exist, and enabled if it does. The password is 8 to 64 characters. An existing admin keeps its current password, so changing `ADMIN_PASSWORD` later has no effect. Both are required: if either is missing or invalid, the backend still starts but logs `Admin user seeding failed` and creates no admin. |

## Client IP behind the proxy

API requests go Coolify proxy → backend, with no other hop. Traefik does not trust `X-Forwarded-*` headers sent from the internet: it drops them and sets its own. The backend uses `server.forward-headers-strategy=native`, which trusts `X-Forwarded-For` from private ranges such as the `coolify` Docker network. The rate limiter therefore sees the real client IP, and clients cannot spoof it.

If you put a CDN or another proxy in front of Coolify, Traefik sees that proxy's IPs instead, and every client shares one rate-limit bucket. To fix it, trust that proxy in both places:

- In Traefik, list its IP ranges in `forwardedHeaders.trustedIPs`.
- In the backend, set `server.tomcat.remoteip.trusted-proxies` (a regular expression of IP addresses, not CIDR ranges).

Otherwise the backend stops at the proxy's public IP and rate-limits on it.

## Verify routing

The routing lives only in Coolify and nothing checks it automatically. Run these checks after a first deploy and after changing a domain in Coolify. Replace `DOMAIN` with your domain.

- `curl -i https://DOMAIN/api/v1/public/security/csrf` returns `204 No Content` and a `Set-Cookie: XSRF-TOKEN=...` header with `Path=/` and `Secure`.
  - `200` with an HTML page: the request reached the frontend, so the backend's domain is missing or wrong.
  - A JSON error such as `401` or `404`: the backend got the request on the wrong path, so Strip Prefixes is on.
  - A cookie without `Secure`: the backend did not see that the request came over HTTPS.
- `curl -i https://DOMAIN/some/deep/route` returns the frontend's `index.html`.
- `curl -i https://DOMAIN/api/actuator/health` does not return the health status: the management port must stay internal.
- In the browser's developer tools, after logging in:
  - the `JSESSIONID` cookie has path `/` and the `Secure` flag;
  - larger JSON responses from `/api` show `Content-Encoding: gzip`;
  - saving a change (a POST, PUT or DELETE) works, which shows CSRF protection still accepts the app's requests.
- The backend sees your real IP: the address it logs or rate-limits on is your public IP, not a `10.x` or `172.x` address. Then send a request with `-H 'X-Forwarded-For: 1.2.3.4'` and check that `1.2.3.4` is ignored.
- Log in from the Mobile Client.

## Operations

- **Release:** run the `build` workflow from `master`, then redeploy in Coolify. See [Deploying a release](workflows.md#deploying-a-release).
- **Roll back:** set the app's image tag to an earlier `sha-` tag and redeploy. See [Rolling back](workflows.md#rolling-back).
- **Restart effects:** Sessions are kept in memory, so redeploying the backend logs every Web Client User out once. Mobile Clients are not affected.
