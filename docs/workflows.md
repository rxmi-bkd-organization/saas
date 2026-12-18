# CI/CD workflows

All workflows live in `.github/workflows/`. For the Coolify setup, see [deployment.md](deployment.md).

| Workflow | File | Runs on | Purpose |
|---|---|---|---|
| test | `test.yml` | pull request, push to `develop`, called by `build` | Backend `./mvnw verify`, frontend `npm run build` |
| format and lint | `format-and-lint.yml` | pull request, push to `develop`, called by `build` | Backend `spotless:check`, frontend and application `format:check` and `lint:check` |
| build | `build.yml` | manual run | Runs `test` and `format and lint`, then builds and pushes the images |

Every job of `test` and `format and lint` runs on every trigger, whatever files changed.

## Build

```
test ────────────┐
                 ├─> build (matrix: backend, frontend)
format and lint ─┘
```

- **Trigger:** manual run only (`workflow_dispatch`, with a `reason` input). It does not run on push.
- **Build:** pushes `ghcr.io/<owner>/<project>-backend` and `-frontend`, each tagged `sha-<short sha>` and `latest`.
- **No deploy:** the pipeline never touches the server. Coolify pulls the images and restarts the containers (see below).
- **Concurrency:** runs are queued (`group: build`, no cancellation).

### Manual run

Run it from the Actions tab (`build` > Run workflow). It asks for a required reason, which becomes the run name (`build: <reason>`) in the Actions run list, so there is a record of why each run happened.

`build` only runs when the selected ref is `master`. Starting it from another branch runs the tests and lint, then skips the build, so a branch can never publish images by accident.

## Deploying a release

After the pipeline is green, open the backend and frontend apps in Coolify and click **Redeploy** on each. Both apps use the `latest` tag, so Coolify pulls the images just built.

## Rolling back

- **Revert on `master`:** `git revert <commit>`, push, run the `build` workflow, then redeploy in Coolify.
- **Directly in Coolify:** each build also pushes a `sha-<short sha>` tag, so an earlier image can be started without rebuilding. In the app's settings, set the image tag to `sha-xxxxxxx` and redeploy. Set it back to `latest` afterwards, otherwise later redeploys keep the old image.

## Permissions

Workflows request `contents: read`. `build` also requests `packages: write` to push images to ghcr.io.
