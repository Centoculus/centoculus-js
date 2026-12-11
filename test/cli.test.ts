import { describe, expect, it } from 'vitest';
import { ciContext, run } from '../src/cli/run.js';
import { Centoculus } from '../src/index.js';
import { meta, mockClient, type Call } from './helpers.js';

function cli(argv: string[], replies: Parameters<typeof mockClient>[0], env: Record<string, string> = {}) {
  const { fetch, calls } = mockClient(replies);
  const stdout: string[] = [];
  const stderr: string[] = [];
  const code = run(argv, {
    stdout: (line) => stdout.push(line),
    stderr: (line) => stderr.push(line),
    env: { CENTOCULUS_TOKEN: 'env-token', ...env },
    client: (options) => new Centoculus({ ...options, fetch, maxRetries: 0 }),
  });

  return { code, calls: calls as Call[], stdout, stderr };
}

describe('centoculus CLI', () => {
  it('reports a deploy and fills commit and link from GitHub Actions', async () => {
    const env = { GITHUB_ACTIONS: 'true', GITHUB_SHA: 'abc1234def', GITHUB_SERVER_URL: 'https://github.com', GITHUB_REPOSITORY: 'acme/shop', GITHUB_RUN_ID: '42', GITHUB_REF_TYPE: 'branch' };
    const result = cli(['deploy', '--version', 'v2.4.1', '--service', 'shop', '--environment', 'production'], [{ status: 201, body: { data: { id: 'd-1', version: 'v2.4.1' } } }], env);

    expect(await result.code).toBe(0);
    expect(result.calls[0]!.headers.Authorization).toBe('Bearer env-token');
    expect(result.calls[0]!.body).toMatchObject({ version: 'v2.4.1', service: 'shop', environment: 'production', commit: 'abc1234def', url: 'https://github.com/acme/shop/actions/runs/42' });
    expect(result.stdout).toEqual(['Deploy v2.4.1 reported (d-1).']);
  });

  it('takes the version from the tag in CI and refuses a deploy without any', async () => {
    expect(ciContext({ GITLAB_CI: 'true', CI_COMMIT_TAG: 'v3.0.0', CI_COMMIT_SHA: 'f00' }).version).toBe('v3.0.0');
    expect(ciContext({ GITHUB_ACTIONS: 'true', GITHUB_REF_TYPE: 'tag', GITHUB_REF_NAME: 'v1.2.3', GITHUB_SHA: 'abc' }).version).toBe('v1.2.3');

    const result = cli(['deploy'], []);

    expect(await result.code).toBe(2);
    expect(result.calls).toHaveLength(0);
  });

  it('lists, creates, pauses and resumes monitors', async () => {
    const monitor = { id: 'm-1', name: 'Shop', status: 'up', target: 'https://shop.example.com' };
    const list = cli(['monitors', 'list'], [{ body: { data: [monitor], meta: meta(1, 1, 1) } }]);
    expect(await list.code).toBe(0);
    expect(list.stdout[0]).toContain('Shop');

    const create = cli(['monitors', 'create', '--name', 'Shop', '--type', 'http', '--target', 'https://shop.example.com', '--locations', 'eu,ca'], [{ status: 201, body: { data: monitor } }]);
    expect(await create.code).toBe(0);
    expect(create.calls[0]!.body).toEqual({ name: 'Shop', type: 'http', target: 'https://shop.example.com', locations: ['eu', 'ca'] });

    const pause = cli(['monitors', 'pause', 'm-1', '--duration', '1h', '--json'], [{ body: { data: { ...monitor, is_paused: true } } }]);
    expect(await pause.code).toBe(0);
    expect(JSON.parse(pause.stdout[0]!).is_paused).toBe(true);

    const resume = cli(['monitors', 'resume', 'm-1'], [{ body: { data: monitor } }]);
    expect(await resume.code).toBe(0);
    expect(resume.calls[0]!.url.pathname).toBe('/api/v1/monitors/m-1/resume');
  });

  it('sums up the status and fails with --strict while something is down', async () => {
    const replies = () => [
      { body: { data: [{ id: 'm-1', name: 'Shop', status: 'down' }, { id: 'm-2', name: 'Blog', status: 'up' }], meta: meta(1, 1, 2) } },
      { body: { data: [{ id: 7 }], meta: meta(1, 1, 1) } },
    ];

    const plain = cli(['status'], replies());
    expect(await plain.code).toBe(0);
    expect(plain.stdout[0]).toContain('Monitors: 2 (1 down, 1 up)');

    const strict = cli(['status', '--strict'], replies());
    expect(await strict.code).toBe(1);
  });

  it('prints its own version for a lone --version', async () => {
    const result = cli(['--version'], []);

    expect(await result.code).toBe(0);
    expect(result.stdout[0]).toMatch(/^\d+\.\d+\.\d+$/);
  });

  it('prints the API message and field errors on failure', async () => {
    const result = cli(['deploy', '--version', 'x', '--monitor', 'nope'], [{ status: 422, body: { message: 'The monitor is not valid.', errors: { monitor_id: ['The monitor is not valid.'] } } }]);

    expect(await result.code).toBe(1);
    expect(result.stderr).toEqual(['The monitor is not valid.', '  monitor_id: The monitor is not valid.']);
  });
});
