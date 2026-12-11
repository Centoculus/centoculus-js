import { parseArgs } from 'node:util';
import { Centoculus } from '../client.js';
import { ApiError, CentoculusError, ValidationError } from '../errors.js';
import type { Monitor, MonitorCreate } from '../types.js';
import { VERSION } from '../version.js';

export interface CliIO {
  stdout: (line: string) => void;
  stderr: (line: string) => void;
  env: Record<string, string | undefined>;
  /** Builds the client (tests pass a mocked fetch here). */
  client?: (options: { token?: string; baseUrl?: string }) => Centoculus;
}

const HELP = `centoculus ${VERSION} – Centoculus from the command line

Usage:
  centoculus deploy --version <v> [--service <name>] [--environment <env>] [--commit <sha>]
                    [--url <link>] [--description <text>] [--monitor <id>] [--server <id>]
                    [--deployed-at <ISO 8601>]
  centoculus monitors list [--status <status>] [--search <text>]
  centoculus monitors create --name <name> --type <type> --target <target>
                    [--interval <seconds>] [--locations <code,code>]
  centoculus monitors pause <id> [--duration 1h|2h|4h|24h|manual]
  centoculus monitors resume <id>
  centoculus status [--strict]

Options:
  --token <token>      API token (default: CENTOCULUS_TOKEN)
  --base-url <url>     API address incl. /api/v1 (default: CENTOCULUS_BASE_URL or the Centoculus cloud)
  --json               Print JSON instead of text
  -h, --help           Show this help
  -v, --version        Show the version

"deploy" fills --commit, --url and --version from CI variables when left out
(GitHub Actions, GitLab CI, Bitbucket, CircleCI).`;

const OPTIONS = {
  token: { type: 'string' },
  'base-url': { type: 'string' },
  json: { type: 'boolean' },
  help: { type: 'boolean', short: 'h' },
  version: { type: 'string' },
  'show-version': { type: 'boolean', short: 'v' },
  service: { type: 'string' },
  environment: { type: 'string' },
  commit: { type: 'string' },
  url: { type: 'string' },
  description: { type: 'string' },
  monitor: { type: 'string' },
  server: { type: 'string' },
  'deployed-at': { type: 'string' },
  status: { type: 'string' },
  search: { type: 'string' },
  name: { type: 'string' },
  type: { type: 'string' },
  target: { type: 'string' },
  interval: { type: 'string' },
  locations: { type: 'string' },
  duration: { type: 'string' },
  strict: { type: 'boolean' },
} as const;

/** Runs the CLI and returns the exit code (0 fine, 1 failure or --strict with a problem, 2 wrong usage). */
export async function run(argv: string[], io: CliIO): Promise<number> {
  // "--version" alone is the tool's version; with a command it is the deploy's version.
  if (argv.length === 1 && (argv[0] === '--version' || argv[0] === '-v')) {
    io.stdout(VERSION);

    return 0;
  }

  let parsed;

  try {
    parsed = parseArgs({ args: argv, options: OPTIONS, allowPositionals: true, strict: true });
  } catch (error) {
    io.stderr((error as Error).message);
    io.stderr('Run "centoculus --help" for the commands.');

    return 2;
  }

  const { values, positionals } = parsed;
  const [command, sub, ...rest] = positionals;

  if (values['show-version']) {
    io.stdout(VERSION);

    return 0;
  }

  if (values.help || !command) {
    io.stdout(HELP);

    return command || values.help ? 0 : 2;
  }

  const make = io.client ?? ((options) => new Centoculus(options));
  const out = (value: unknown, text: () => string) => io.stdout(values.json ? JSON.stringify(value, null, 2) : text());

  try {
    const client = make({ token: values.token ?? io.env.CENTOCULUS_TOKEN, baseUrl: values['base-url'] ?? io.env.CENTOCULUS_BASE_URL });

    if (command === 'deploy') {
      const ci = ciContext(io.env);
      const version = values.version ?? ci.version;

      if (!version) {
        io.stderr('deploy needs --version (or a CI tag/commit to take it from).');

        return 2;
      }

      const deployment = await client.deployments.create({
        version,
        service: values.service ?? null,
        environment: values.environment ?? null,
        commit: values.commit ?? ci.commit ?? null,
        url: values.url ?? ci.url ?? null,
        description: values.description ?? null,
        monitor_id: values.monitor ?? null,
        server_id: values.server ?? null,
        deployed_at: values['deployed-at'] ?? null,
      });
      out(deployment, () => `Deploy ${deployment.version} reported (${deployment.id}).`);

      return 0;
    }

    if (command === 'monitors') {
      return await monitors(client, sub, rest, values, io, out);
    }

    if (command === 'status') {
      const monitors: Monitor[] = [];

      for await (const monitor of client.monitors.iterate({ per_page: 200 })) {
        monitors.push(monitor);
      }

      const open = await client.incidents.list({ open: true, per_page: 100 });
      const counts = monitors.reduce<Record<string, number>>((all, monitor) => ({ ...all, [monitor.status]: (all[monitor.status] ?? 0) + 1 }), {});
      const down = monitors.filter((monitor) => monitor.status === 'down');
      out({ monitors: counts, open_incidents: open.meta.total, down: down.map((monitor) => ({ id: monitor.id, name: monitor.name })) }, () =>
        [
          `Monitors: ${monitors.length} (${Object.entries(counts).map(([status, count]) => `${count} ${status}`).join(', ') || 'none'})`,
          `Open incidents: ${open.meta.total}`,
          ...down.map((monitor) => `  down  ${monitor.name}  ${monitor.id}`),
        ].join('\n'),
      );

      return values.strict && (down.length > 0 || open.meta.total > 0) ? 1 : 0;
    }

    io.stderr(`Unknown command "${command}". Run "centoculus --help".`);

    return 2;
  } catch (error) {
    report(error, io);

    return 1;
  }
}

async function monitors(
  client: Centoculus,
  sub: string | undefined,
  rest: string[],
  values: Record<string, string | boolean | undefined>,
  io: CliIO,
  out: (value: unknown, text: () => string) => void,
): Promise<number> {
  const id = rest[0];

  switch (sub) {
    case 'list': {
      const all: Monitor[] = [];

      for await (const monitor of client.monitors.iterate({ per_page: 200, status: values.status as string | undefined, search: values.search as string | undefined })) {
        all.push(monitor);
      }

      out(all, () => (all.length ? all.map((monitor) => `${monitor.status.padEnd(9)} ${monitor.name}  ${monitor.target ?? ''}  ${monitor.id}`).join('\n') : 'No monitors.'));

      return 0;
    }
    case 'create': {
      if (!values.name || !values.type) {
        io.stderr('monitors create needs --name and --type (and usually --target).');

        return 2;
      }

      const input: MonitorCreate = { name: values.name as string, type: values.type as MonitorCreate['type'] };

      if (values.target) input.target = values.target as string;
      if (values.interval) input.interval_seconds = Number(values.interval);
      if (values.locations) input.locations = (values.locations as string).split(',').map((code) => code.trim()).filter(Boolean);

      const monitor = await client.monitors.create(input);
      out(monitor, () => `Monitor "${monitor.name}" created (${monitor.id}).`);

      return 0;
    }
    case 'pause':
    case 'resume': {
      if (!id) {
        io.stderr(`monitors ${sub} needs the monitor id.`);

        return 2;
      }

      const monitor = sub === 'pause' ? await client.monitors.pause(id, values.duration ? { duration: values.duration as string } : {}) : await client.monitors.resume(id);
      out(monitor, () => `Monitor "${monitor.name}" ${sub === 'pause' ? 'paused' : 'resumed'}.`);

      return 0;
    }
    default:
      io.stderr('Use: centoculus monitors list | create | pause <id> | resume <id>');

      return 2;
  }
}

/** Commit, link and version of the running CI job, where the CI tells them. */
export function ciContext(env: Record<string, string | undefined>): { commit?: string; url?: string; version?: string } {
  if (env.GITHUB_ACTIONS === 'true') {
    const tag = env.GITHUB_REF_TYPE === 'tag' ? env.GITHUB_REF_NAME : undefined;

    return {
      commit: env.GITHUB_SHA,
      url: env.GITHUB_SERVER_URL && env.GITHUB_REPOSITORY && env.GITHUB_RUN_ID ? `${env.GITHUB_SERVER_URL}/${env.GITHUB_REPOSITORY}/actions/runs/${env.GITHUB_RUN_ID}` : undefined,
      version: tag ?? env.GITHUB_SHA?.slice(0, 7),
    };
  }

  if (env.GITLAB_CI === 'true') {
    return { commit: env.CI_COMMIT_SHA, url: env.CI_PIPELINE_URL, version: env.CI_COMMIT_TAG ?? env.CI_COMMIT_SHORT_SHA };
  }

  if (env.BITBUCKET_COMMIT) {
    return { commit: env.BITBUCKET_COMMIT, version: env.BITBUCKET_TAG ?? env.BITBUCKET_COMMIT.slice(0, 7) };
  }

  if (env.CIRCLECI === 'true') {
    return { commit: env.CIRCLE_SHA1, url: env.CIRCLE_BUILD_URL, version: env.CIRCLE_TAG ?? env.CIRCLE_SHA1?.slice(0, 7) };
  }

  return {};
}

function report(error: unknown, io: CliIO): void {
  if (error instanceof ValidationError) {
    io.stderr(error.message);

    for (const [field, messages] of Object.entries(error.errors)) {
      io.stderr(`  ${field}: ${messages.join(' ')}`);
    }

    return;
  }

  if (error instanceof ApiError) {
    io.stderr(`${error.message} (HTTP ${error.status})`);

    return;
  }

  io.stderr(error instanceof CentoculusError || error instanceof Error ? error.message : String(error));
}
