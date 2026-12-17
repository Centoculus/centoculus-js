# Centoculus SDK and CLI for JavaScript / TypeScript

Official client for the [Centoculus](https://centoculus.com) monitoring API: monitors, servers,
status pages, incidents, notification channels and deploy markers. Typed from the OpenAPI document,
ESM and CommonJS, no runtime dependencies (uses `fetch`, Node 18+, Deno, Bun, browsers).

```sh
npm install @centoculus/sdk
```

## Quick start

Create an API token in the app under **My account → API tokens** and give it the scopes you need
(for example `deployments:write` for a CI pipeline).

```ts
import { Centoculus } from '@centoculus/sdk';

const centoculus = new Centoculus({ token: process.env.CENTOCULUS_TOKEN });

// Report a deploy: incidents that begin shortly after show "Deploy v2.4.1 at 14:02".
await centoculus.deployments.create({
  version: 'v2.4.1',
  service: 'shop',
  environment: 'production',
  commit: process.env.GITHUB_SHA,
});

// Create a monitor
const monitor = await centoculus.monitors.create({
  name: 'Shop',
  type: 'http',
  target: 'https://shop.example.com',
  interval_seconds: 60,
});

// Every monitor over all pages
for await (const item of centoculus.monitors.iterate({ status: 'down' })) {
  console.log(item.name, item.status);
}

// Pause during maintenance, then resume
await centoculus.monitors.pause(monitor.id, { duration: '1h' });
await centoculus.monitors.resume(monitor.id);
```

### Own domain (white label)

Accounts on a partner's or their own domain use that domain's API address:

```ts
const centoculus = new Centoculus({ token, baseUrl: 'https://monitor.example.com/api/v1' });
```

`CENTOCULUS_TOKEN` and `CENTOCULUS_BASE_URL` are read from the environment when the options are left out.

### Resources

| Property | Methods |
| --- | --- |
| `monitors` | `list`, `iterate`, `get`, `create`, `update`, `delete`, `pause`, `resume` |
| `servers` | `list`, `iterate`, `get`, `create`, `update`, `delete`, `pause`, `resume` |
| `statusPages` | `list`, `iterate`, `get`, `create`, `update`, `delete`, `notices.create/update/delete` |
| `incidents` | `list`, `iterate`, `get` (with timeline and deploys before it) |
| `notificationChannels` | `list`, `iterate`, `get`, `create`, `update`, `delete`, `test` |
| `deployments` | `list`, `iterate`, `get`, `create`, `delete` |
| `catalog` | `locations`, `checkTypes` |
| `me()` | the account of the token |

`list()` returns one `Page` (`data`, `meta`, `hasMore`, `next()`); a page is also async-iterable
over all following pages. `iterate()` is the shortcut for every item.

### Errors and retries

Requests answered with 429 or 5xx, and network failures, are retried up to `maxRetries` times
(default 3) with exponential backoff, honouring `Retry-After`. After that an error is thrown:

| Class | When |
| --- | --- |
| `AuthenticationError` | 401, token missing or revoked |
| `PlanLimitError` | 402, the plan does not include it |
| `PermissionDeniedError` | 403, token lacks the scope |
| `NotFoundError` | 404 |
| `ValidationError` | 422, `error.errors` lists the messages per field |
| `RateLimitError` | 429, `error.retryAfter` |
| `ServerError` | 5xx |
| `ConnectionError` | no answer at all |

All of them extend `CentoculusError`; API errors carry `status`, `body` and `requestId`.

## CLI

```sh
npx @centoculus/sdk --help          # or: npm install -g @centoculus/sdk
export CENTOCULUS_TOKEN=...

centoculus deploy --version v2.4.1 --service shop --environment production
centoculus monitors list
centoculus monitors create --name Shop --type http --target https://shop.example.com
centoculus monitors pause <id> --duration 1h
centoculus monitors resume <id>
centoculus status --strict          # exit code 1 while something is down
```

`deploy` takes commit, run link and (for tags) the version from GitHub Actions, GitLab CI,
Bitbucket Pipelines and CircleCI when the options are left out. `--json` prints JSON.
For GitHub Actions there is also [`centoculus/deploy-action`](https://github.com/centoculus/deploy-action).

## New API fields

Types come from `openapi/centoculus.json`. When the API gains fields:

```sh
# in the Centoculus app
php artisan centoculus:api:export-public /tmp/openapi-public.json
# here
npm run generate -- /tmp/openapi-public.json
npm test
```

## License

MIT
