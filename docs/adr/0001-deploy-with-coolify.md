# Deploy with Coolify, as separate resources

We used to run a self-managed Docker Compose stack: CI copied `compose.production.yml` and a deploy script to the server over SSH, and a shared Caddy proxy handled HTTPS for every project. We now deploy with Coolify instead. CI only builds and pushes images, and Coolify pulls them, restarts the containers and owns domains and HTTPS. This removes the SSH secrets, the deploy script and the shared proxy we had to maintain.

## Considered Options

- **A Coolify Docker Compose resource built from `compose.production.yml`**: keeps the stack definition in git, but still leaves us maintaining a compose file and `postgresql.conf` alongside Coolify.
- **Separate Coolify resources** (chosen): a Coolify-managed PostgreSQL database plus one Docker Image app each for the backend and the frontend. These get Coolify's own backups, healthchecks and redeploy buttons.

## Consequences

- Database tuning, healthchecks, domains and env vars now live in the Coolify UI rather than in git. `docs/deployment.md` is the only record of them.
- The backend container's name is set by Coolify, so the frontend Caddy reads its upstream from `BACKEND_UPSTREAM` instead of the hard-coded `backend:8080`.
