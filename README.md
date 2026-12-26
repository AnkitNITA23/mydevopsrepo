# DevOps Sample Service

A small, dependency-free Node.js HTTP service with endpoints for local checks
and CI/CD health probes.

## Run

Requires Node.js 18 or newer.

```sh
npm start
```

The service listens on port `3000` by default. Set `PORT` to choose another
port and `HOST` to change the bind address. `APP_NAME` customizes the service
name returned by the status endpoint.

## Endpoints

- `GET /` — a landing page with links to the service checks
- `GET /health` — returns `{"status":"ok"}` for health checks
- `GET /api/status` — returns the service name, status, Node.js version, and
  process uptime

Unknown routes return `404`; methods other than `GET` return `405`.

## Test

```sh
npm test
```

## Build

```sh
npm run build
```

Because the service uses plain JavaScript, this prepares a deployable package
in `dist/` rather than compiling source code. The CI workflow runs this build,
tests the application, and then deploys the package to Azure App Service.

## GitHub Actions deployment

The workflow in `.github/workflows/ci-cd-pipeline.yml` runs tests on pushes and
pull requests to `main`. A successful push to `main` also deploys to Azure App
Service. Create a Linux App Service configured for Node.js 20; the workflow
starts it with `npm start`.

Before the first deployment, create a GitHub environment named `production` and
configure:

- The `AZURE_WEBAPP_NAME` environment variable with the App Service name
- The `AZURE_WEBAPP_PUBLISH_PROFILE` environment secret with the app's publish
  profile XML

The publish profile is a credential; add it only in GitHub's environment
secrets, not in the repository or workflow file.
