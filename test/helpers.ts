import { Centoculus } from '../src/index.js';

export interface Call {
  method: string;
  url: URL;
  headers: Record<string, string>;
  body: unknown;
}

type Reply = { status?: number; body?: unknown; headers?: Record<string, string> };

/** A client whose fetch answers from a queue (or a handler) and records every call. */
export function mockClient(replies: Reply[] | ((call: Call) => Reply), options: { baseUrl?: string; maxRetries?: number } = {}) {
  const calls: Call[] = [];
  const queue = Array.isArray(replies) ? [...replies] : null;

  const fetch = (async (input: URL | string, init: RequestInit = {}) => {
    const call: Call = {
      method: init.method ?? 'GET',
      url: new URL(String(input)),
      headers: init.headers as Record<string, string>,
      body: init.body ? JSON.parse(String(init.body)) : undefined,
    };
    calls.push(call);
    const reply = queue ? queue.shift() : (replies as (call: Call) => Reply)(call);

    if (!reply) {
      throw new Error(`No reply queued for ${call.method} ${call.url}`);
    }

    const status = reply.status ?? 200;

    return new Response(status === 204 ? null : JSON.stringify(reply.body ?? {}), { status, headers: { 'content-type': 'application/json', ...reply.headers } });
  }) as typeof globalThis.fetch;

  const client = new Centoculus({ token: 'test-token', fetch, baseUrl: options.baseUrl, maxRetries: options.maxRetries ?? 2 });

  return { client, calls, fetch };
}

export const meta = (page: number, last: number, total: number) => ({ current_page: page, last_page: last, per_page: 2, total, from: 1, to: 2 });
