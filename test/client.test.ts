import { describe, expect, it } from 'vitest';
import { AuthenticationError, Centoculus, NotFoundError, PermissionDeniedError, RateLimitError, ServerError, ValidationError, collect } from '../src/index.js';
import { meta, mockClient } from './helpers.js';

describe('Centoculus client', () => {
  it('sends the token and talks to the cloud by default', async () => {
    const { client, calls } = mockClient([{ body: { data: { id: 1, name: 'Ada' } } }]);

    await client.me();

    expect(calls[0]!.url.toString()).toBe('https://app.centoculus.com/api/v1/me');
    expect(calls[0]!.headers.Authorization).toBe('Bearer test-token');
    expect(calls[0]!.headers['User-Agent']).toMatch(/^centoculus-js\//);
  });

  it('uses an own base URL for white-label domains', async () => {
    const { client, calls } = mockClient([{ body: { data: [] } }], { baseUrl: 'https://monitor.example.com/api/v1/' });

    await client.catalog.locations();

    expect(calls[0]!.url.toString()).toBe('https://monitor.example.com/api/v1/locations');
  });

  it('refuses to start without a token', () => {
    const before = process.env.CENTOCULUS_TOKEN;
    delete process.env.CENTOCULUS_TOKEN;

    expect(() => new Centoculus()).toThrow(/no API token/);

    process.env.CENTOCULUS_TOKEN = before;
  });

  it('walks every page of a list', async () => {
    const { client, calls } = mockClient([
      { body: { data: [{ id: 'a' }, { id: 'b' }], meta: meta(1, 2, 3) } },
      { body: { data: [{ id: 'c' }], meta: meta(2, 2, 3) } },
    ]);

    const monitors = await collect(client.monitors.iterate({ status: 'down' }));

    expect(monitors.map((monitor) => monitor.id)).toEqual(['a', 'b', 'c']);
    expect(calls[1]!.url.searchParams.get('page')).toBe('2');
    expect(calls[1]!.url.searchParams.get('status')).toBe('down');
  });

  it('gives one page with the way to the next', async () => {
    const { client } = mockClient([{ body: { data: [{ id: 1 }], meta: meta(1, 1, 1) } }]);

    const page = await client.incidents.list({ open: true });

    expect(page.hasMore).toBe(false);
    expect(await page.next()).toBeNull();
  });

  it('maps error answers to error classes', async () => {
    const { client } = mockClient([
      { status: 401, body: { message: 'Unauthenticated.' } },
      { status: 403, body: { message: 'This API token lacks the scope deployments:write.' } },
      { status: 404, body: { message: 'Not found.' } },
      { status: 422, body: { message: 'The version field is required.', errors: { version: ['The version field is required.'] } } },
    ]);

    await expect(client.me()).rejects.toBeInstanceOf(AuthenticationError);
    await expect(client.deployments.create({ version: '1' })).rejects.toThrow(PermissionDeniedError);
    await expect(client.monitors.get('nope')).rejects.toBeInstanceOf(NotFoundError);
    const error = await client.deployments.create({ version: '' }).catch((failure) => failure);
    expect(error).toBeInstanceOf(ValidationError);
    expect(error.errors).toEqual({ version: ['The version field is required.'] });
    expect(error.status).toBe(422);
  });

  it('retries 429 and 5xx answers before giving up', async () => {
    const { client, calls } = mockClient([
      { status: 429, body: { message: 'Too many' }, headers: { 'retry-after': '0' } },
      { status: 503, body: { message: 'Maintenance' }, headers: { 'retry-after': '0' } },
      { status: 201, body: { data: { id: 'd-1', version: 'v1' } } },
    ]);

    const deployment = await client.deployments.create({ version: 'v1' });

    expect(deployment.id).toBe('d-1');
    expect(calls).toHaveLength(3);
  });

  it('throws after the last retry', async () => {
    const { client, calls } = mockClient(() => ({ status: 500, body: { message: 'Boom' }, headers: { 'retry-after': '0' } }), { maxRetries: 1 });

    await expect(client.monitors.list()).rejects.toBeInstanceOf(ServerError);
    expect(calls).toHaveLength(2);

    const limited = mockClient(() => ({ status: 429, body: {}, headers: { 'retry-after': '0' } }), { maxRetries: 0 });
    const error = await limited.client.monitors.list().catch((failure) => failure);
    expect(error).toBeInstanceOf(RateLimitError);
    expect(error.retryAfter).toBe(0);
  });

  it('covers monitors, servers, status pages, channels and deployments', async () => {
    const { client, calls } = mockClient((call) => ({ status: call.method === 'DELETE' ? 204 : 200, body: { data: { id: 'x' } } }));

    await client.monitors.create({ name: 'Shop', type: 'http', target: 'https://shop.example.com' });
    await client.monitors.pause('m-1', { duration: '1h' });
    await client.monitors.resume('m-1');
    await client.monitors.delete('m-1');
    await client.servers.create({ name: 'web1' });
    await client.statusPages.notices.create(5, { kind: 'maintenance', title: 'DB upgrade', starts_at: '2026-12-12T10:00:00Z' });
    await client.notificationChannels.test(3);
    await client.deployments.list({ monitor_id: 'm-1', with_general: true });

    expect(calls.map((call) => `${call.method} ${call.url.pathname}${call.url.search}`)).toEqual([
      'POST /api/v1/monitors',
      'POST /api/v1/monitors/m-1/pause',
      'POST /api/v1/monitors/m-1/resume',
      'DELETE /api/v1/monitors/m-1',
      'POST /api/v1/servers',
      'POST /api/v1/status-pages/5/notices',
      'POST /api/v1/notification-channels/3/test',
      'GET /api/v1/deployments?monitor_id=m-1&with_general=1',
    ]);
    expect(calls[1]!.body).toEqual({ duration: '1h' });
  });
});
