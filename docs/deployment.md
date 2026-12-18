# Deployment setup for a new project

This file lists the steps to deploy a new project forked from this boilerplate with [Coolify](https://coolify.io). The `build` workflow pushes the backend and frontend images to ghcr.io (see [workflows.md](workflows.md)). Coolify pulls them, runs them next to a Coolify-managed PostgreSQL database, and handles domains and HTTPS through its own proxy. For why it is set up this way, see [ADR 0001](adr/0001-deploy-with-coolify.md).

Every step uses the same example: owner `acme` and project `acme-crm`. Replace them with your own GitHub owner and project name.

Renaming `spring.application.name` and the `org.bkd.saas` Java package is optional and has no effect on deployment.

### Update files

Do this first, so the first build already pushes your own images.

  | File | Before | After |
  |---|---|---|
  | `build.yml` | `image: ghcr.io/rxmi-bkd-organization/saas-backend` | `image: ghcr.io/acme/acme-crm-backend` |
  | `build.yml` | `image: ghcr.io/rxmi-bkd-organization/saas-frontend` | `image: ghcr.io/acme/acme-crm-frontend` |

Then run the `build` workflow once from `master`, so the images exist.

### Let Coolify pull the images

The ghcr.io packages are private by default. Either make them public (GitHub > your profile or org > Packages > package settings > Change visibility), or log Docker in to ghcr.io on the Coolify server, as the user Coolify runs Docker as (root by default), with a personal access token that has the `read:packages` scope:

```bash
sudo docker login ghcr.io
```

### Create the resources

Create the three resources below on the same server and the same destination (the default `coolify` Docker network). The backend reaches the database by its container name, and the frontend and backend share one domain, which only works when the same Coolify proxy routes both (see [ADR 0002](adr/0002-route-api-in-coolify-proxy.md)). Keeping them in one Coolify project and environment is only for tidiness.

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
  These values assume a 2 GB memory limit: set it in the database's resource limits. Adjust the values if you choose a different limit.
- Do not make it publicly available. Note its internal URL: the backend uses its host name.

#### Backend

- Add a **Docker Image** app: `ghcr.io/acme/acme-crm-backend`, tag `latest`.
- Exposed port: `8080`.
- Domain: `https://crm.acme.com/api`, the frontend's domain followed by `/api`. Coolify's proxy sends every request whose path starts with `/api` to the backend and everything else to the frontend.
- **Strip Prefixes: off.** Coolify turns it on by default when a domain has a path. The backend serves its routes under `/api/v1`, so with it on every API call fails.
- **Gzip compression: on.** The frontend Caddy no longer sees API responses, so this is the only thing that compresses them.
- Environment variables: paste [`.env.production.example`](../.env.production.example) in the Developer view and fill in every value (see [Environment variables](#environment-variables)).
- Healthcheck: path `/actuator/health/readiness`, port `8081`, start period 60 s. The management port is internal only.

#### Frontend

- Add a **Docker Image** app: `ghcr.io/acme/acme-crm-frontend`, tag `latest`.
- Exposed port: `80`.
- Domain: `https://crm.acme.com`. Coolify's proxy obtains the certificate. Create a DNS A record that maps the domain to the server's public IP first.
- Healthcheck: path `/`, port `80`. With a healthcheck, Coolify starts the new container and waits for it to be healthy before stopping the old one, so a redeploy causes no downtime.

### Environment variables

The backend reads these, from [`.env.production.example`](../.env.production.example):

- `DOMAIN`: your domain, e.g. `crm.acme.com`. Emails are sent from `no-reply@DOMAIN`.
- `FRONTEND_BASE_URL`: `https://` followed by the same domain. It must use HTTPS because session cookies are `secure` and `same-site=strict`, so the app does not work over plain HTTP.
- `POSTGRES_USER` / `POSTGRES_PASSWORD` / `DB_URL`: the credentials of the Coolify database, and `jdbc:postgresql://<postgres-container>:5432/<database>` built from its internal URL.
- `JWT_RESET_PASSWORD_TOKEN_SECRET`, `JWT_ACTIVATION_TOKEN_SECRET` and `JWT_ACCESS_TOKEN_SECRET` (mobile access tokens): generate each one with `openssl rand -base64 48`.
- `JWT_ACCESS_TOKEN_EXPIRATION`: lifetime in seconds of mobile access tokens (default `900`). There is no refresh token and no server-side revocation, so a token stays valid until it expires, even after a password change. Keep it short.
- `BREVO_API_KEY`: a Brevo API key (Brevo > SMTP & API > API Keys). The `no-reply@DOMAIN` address (or the `DOMAIN` domain, with SPF/DKIM set up) must be verified as a sender in Brevo, otherwise Brevo rejects or spam-folders the emails.
- `ADMIN_EMAIL` / `ADMIN_PASSWORD`: the admin user, created at every startup if it does not exist, and enabled if it does (password 8 to 64 characters). An existing admin keeps its current password, so changing `ADMIN_PASSWORD` later has no effect. Both are required: if either is missing or invalid, the backend still starts but logs `Admin user seeding failed` and creates no admin.

Keep a filled-in copy out of git: `.env.production` is ignored.

### Client IP behind the proxy

API requests go Coolify proxy → backend, with no other hop. Coolify's proxy (Traefik) does not trust `X-Forwarded-*` headers sent from the internet: it drops them and sets its own. The backend uses `server.forward-headers-strategy=native`, which trusts `X-Forwarded-For` from private ranges such as the `coolify` Docker network, so the rate limiter sees the real client IP and clients cannot spoof it.

If you put a CDN or another proxy in front of Coolify, Traefik sees that proxy's IPs instead, and every client shares one rate-limit bucket. To fix it, trust that proxy in both places: list its IP ranges in Traefik's `forwardedHeaders.trustedIPs`, and in the backend's `server.tomcat.remoteip.trusted-proxies` (a regular expression of IP addresses, not CIDR ranges). Otherwise the backend stops at the proxy's public IP and rate-limits on it.

### First deploy and verification

- Deploy the database, then the backend, then the frontend.
- Check that the backend is healthy and its logs show no error (Liquibase migrations, admin seeding).
- Open `https://DOMAIN` and check that the page loads over HTTPS and that login works.
- Run the checks in [Verify routing](#verify-routing).

### Verify routing

The routing between the frontend and the backend lives only in Coolify, and nothing checks it automatically. Run these checks after a first deploy, after changing a domain in Coolify, and after the migration below. Replace `DOMAIN` with your domain.

- `curl -i https://DOMAIN/api/v1/public/security/csrf` returns `204 No Content` and a `Set-Cookie: XSRF-TOKEN=...` header with `Path=/` and `Secure`. A `200` with an HTML page means the request reached the frontend: the backend's domain is missing or wrong. A JSON error such as `401` or `404` means the backend got the request on the wrong path: Strip Prefixes is on. A cookie without `Secure` means the backend did not see that the request came over HTTPS.
- `curl -i https://DOMAIN/some/deep/route` returns the frontend's `index.html`.
- `curl -i https://DOMAIN/api/actuator/health` does not return the health status: the management port must stay internal.
- In the browser's developer tools, after logging in: the `JSESSIONID` cookie has path `/` and the `Secure` flag, larger JSON responses from `/api` show `Content-Encoding: gzip`, and saving a change (a POST, PUT or DELETE) works, which shows CSRF protection still accepts the app's requests.
- The backend sees your real IP: check that the address the backend logs or rate-limits on is your public IP, not a `10.x` or `172.x` address. Then send a request with `-H 'X-Forwarded-For: 1.2.3.4'` and check that `1.2.3.4` is ignored.
- Log in from the Mobile Client.

### Migrating from the frontend proxy

Earlier versions had no backend domain: the frontend Caddy forwarded `/api/*` to the backend through the `BACKEND_UPSTREAM` environment variable. To move an existing deployment, in this order:

1. In the backend's settings, set the domain, Strip Prefixes and gzip as described in [Backend](#backend), then redeploy the backend at a quiet time. Sessions are kept in memory, so this logs out every Web Client user once. Mobile Clients are not affected.
2. Run the checks in [Verify routing](#verify-routing). Coolify's proxy now sends `/api` straight to the backend, and the old frontend proxy is no longer used.
3. In the frontend's settings, add the healthcheck described in [Frontend](#frontend), so its redeploy causes no downtime, and delete its `BACKEND_UPSTREAM` environment variable.
4. Run the `build` workflow from `master`, then redeploy the frontend, so it runs the Caddyfile without the `/api` proxy.

Before step 4, note the `sha-` tag of the frontend image currently running. Keep the backend's network alias until you are sure you will not roll back: the old frontend image reaches the backend through it. After that, the alias is no longer needed.

To roll back, first put the frontend proxy back: if you removed the backend's network alias, set it again and redeploy the backend, then set the frontend's `BACKEND_UPSTREAM` again to that alias and port, set its image tag to the `sha-` tag of the last image built before this change (see [Rolling back](workflows.md#rolling-back)) and redeploy it. The `/api` calls keep going to the backend through Coolify's proxy meanwhile. Then remove the backend's domain and redeploy the backend.

### Migrating from the SSH deploy

Earlier versions copied files to the server over SSH. The pipeline no longer uses the `SSH_HOST`, `SSH_USER` and `SSH_KEY` repository secrets: delete them in GitHub (Settings > Secrets and variables > Actions).
