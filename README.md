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
Service. Create a Linux App Service configured for Node.js 24; the workflow
starts it with `npm start`.

The workflow uses OpenID Connect (OIDC), so it does not need a publish profile
or a long-lived Azure credential. Before the first deployment:

1. Create a user-assigned managed identity in Azure.
2. Add a federated credential to that identity for this GitHub repository and
   the `production` environment. Use the GitHub Actions issuer
   `https://token.actions.githubusercontent.com` and audience
   `api://AzureADTokenExchange`.
3. Assign the identity the **Website Contributor** role on the App Service.
4. Create or open the GitHub environment named `production` and add these
   environment variables:
   - `AZURE_WEBAPP_NAME`: the App Service name
   - `AZURE_CLIENT_ID`: the managed identity's client ID
   - `AZURE_TENANT_ID`: the Microsoft Entra tenant ID
   - `AZURE_SUBSCRIPTION_ID`: the Azure subscription ID

Configure the federated credential for the GitHub repository's `production`
environment. GitHub uses immutable owner and repository IDs in this repository's
subject claim:
`repo:AnkitNITA23@159241905/mydevopsrepo@1512068237:environment:production`.
These identifiers are variables, not secrets; never add publish-profile XML
or other credentials to the repository.

After a successful deployment, use the Application URL shown in the Deploy job
and check `/health` and `/api/status` to verify the running service.
