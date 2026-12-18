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

Create the three resources below on the same server and the same destination (the default `coolify` Docker network), so they can reach each other by container name or network alias. Keeping them in one Coolify project and environment is only for tidiness.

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
- Exposed port: `8080`. Give it no domain: only the frontend talks to it.
- Network alias: set a fixed alias, e.g. `acme-crm-backend`. The frontend reaches the backend through it, so it must stay the same across redeploys. Make it unique among everything on the `coolify` network.
- Environment variables: paste [`.env.production.example`](../.env.production.example) in the Developer view and fill in every value (see [Environment variables](#environment-variables)).
- Healthcheck: path `/actuator/health/readiness`, port `8081`, start period 60 s. The management port is internal only.

#### Frontend

- Add a **Docker Image** app: `ghcr.io/acme/acme-crm-frontend`, tag `latest`.
- Exposed port: `80`.
- Domain: `https://crm.acme.com`. Coolify's proxy obtains the certificate. Create a DNS A record that maps the domain to the server's public IP first.
- Environment variable: `BACKEND_UPSTREAM`, the backend's network alias and port, e.g. `acme-crm-backend:8080`. The frontend Caddy forwards `/api/*` there. Nothing checks it at startup: if it is missing, the site loads but every `/api` call fails with a 502.
- After the first deploy, check that the name resolves and stays stable: open the frontend's terminal in Coolify and run `wget -S -O /dev/null http://acme-crm-backend:8080/`. Any HTTP status, even 401 or 404, shows the alias resolves. You can also run `docker network inspect coolify` on the server and look for the alias. Redeploy the backend once and check again.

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

Requests go Coolify proxy → frontend Caddy → backend. The frontend Caddy trusts `X-Forwarded-For` from private ranges, and the backend uses `server.forward-headers-strategy=native`, so the rate limiter sees the real client IP. This relies on Coolify's proxy overwriting, not appending to, the `X-Forwarded-For` it receives from the internet.

### First deploy and verification

- Deploy the database, then the backend, then the frontend.
- Check that the backend is healthy and its logs show no error (Liquibase migrations, admin seeding).
- Open `https://DOMAIN` and check that the page loads over HTTPS and that login works (it goes through `/api`).

### Migrating from the SSH deploy

Earlier versions copied files to the server over SSH. The pipeline no longer uses the `SSH_HOST`, `SSH_USER` and `SSH_KEY` repository secrets: delete them in GitHub (Settings > Secrets and variables > Actions).
