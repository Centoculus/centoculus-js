import { ConnectionError, errorFor, type ApiError } from './errors.js';
import { Page, type PageMeta } from './pagination.js';
import { Deployments } from './resources/deployments.js';
import { Incidents } from './resources/incidents.js';
import { Monitors } from './resources/monitors.js';
import { NotificationChannels } from './resources/notification-channels.js';
import { Catalog } from './resources/catalog.js';
import { Servers } from './resources/servers.js';
import { StatusPages } from './resources/status-pages.js';
import type { Me } from './types.js';
import { VERSION } from './version.js';

export const DEFAULT_BASE_URL = 'https://app.centoculus.com/api/v1';

export interface ClientOptions {
  /** API token (Settings → API tokens). Defaults to the CENTOCULUS_TOKEN environment variable. */
  token?: string;
  /**
   * Base address of the API, including /api/v1. White-label and own domains use their own,
   * e.g. https://monitor.example.com/api/v1. Defaults to CENTOCULUS_BASE_URL or the Centoculus cloud.
   */
  baseUrl?: string;
  /** Retries of a request answered with 429 or 5xx, or failed on the network. Default 3. */
  maxRetries?: number;
  /** Time limit per attempt in milliseconds. Default 30 000. */
  timeoutMs?: number;
  /** Own fetch implementation (tests, proxies). Defaults to the global fetch. */
  fetch?: typeof fetch;
  /** Extra headers sent with every request. */
  headers?: Record<string, string>;
}

export type Query = Record<string, string | number | boolean | null | undefined>;

export interface RequestOptions {
  query?: Query;
  body?: unknown;
}

const RETRY_STATUSES = new Set([408, 425, 429, 500, 502, 503, 504]);

function env(name: string): string | undefined {
  return typeof process !== 'undefined' ? process.env?.[name] : undefined;
}

/**
 * Client of the Centoculus API.
 *
 * ```ts
 * const centoculus = new Centoculus({ token: process.env.CENTOCULUS_TOKEN });
 * await centoculus.deployments.create({ version: 'v2.4.1', service: 'shop' });
 * ```
 */
export class Centoculus {
  readonly baseUrl: string;
  readonly maxRetries: number;
  readonly timeoutMs: number;

  readonly monitors: Monitors;
  readonly servers: Servers;
  readonly statusPages: StatusPages;
  readonly incidents: Incidents;
  readonly notificationChannels: NotificationChannels;
  readonly deployments: Deployments;
  readonly catalog: Catalog;

  private readonly token: string;
  private readonly fetchImpl: typeof fetch;
  private readonly extraHeaders: Record<string, string>;

  constructor(options: ClientOptions = {}) {
    const token = options.token ?? env('CENTOCULUS_TOKEN');

    if (!token) {
      throw new Error('Centoculus: no API token. Pass { token } or set CENTOCULUS_TOKEN.');
    }

    this.token = token;
    this.baseUrl = (options.baseUrl ?? env('CENTOCULUS_BASE_URL') ?? DEFAULT_BASE_URL).replace(/\/+$/, '');
    this.maxRetries = options.maxRetries ?? 3;
    this.timeoutMs = options.timeoutMs ?? 30_000;
    this.fetchImpl = options.fetch ?? globalThis.fetch.bind(globalThis);
    this.extraHeaders = options.headers ?? {};

    this.monitors = new Monitors(this);
    this.servers = new Servers(this);
    this.statusPages = new StatusPages(this);
    this.incidents = new Incidents(this);
    this.notificationChannels = new NotificationChannels(this);
    this.deployments = new Deployments(this);
    this.catalog = new Catalog(this);
  }

  /** The account the token belongs to. */
  async me(): Promise<Me> {
    return (await this.request<{ data: Me }>('GET', '/me')).data;
  }

  /**
   * Sends a request and returns the decoded JSON (undefined for 204). Retries 429 and 5xx answers
   * and network failures with exponential backoff, honouring Retry-After.
   */
  async request<T>(method: string, path: string, options: RequestOptions = {}): Promise<T> {
    const url = new URL(this.baseUrl + path);

    for (const [key, value] of Object.entries(options.query ?? {})) {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, typeof value === 'boolean' ? (value ? '1' : '0') : String(value));
      }
    }

    const headers: Record<string, string> = {
      Accept: 'application/json',
      Authorization: `Bearer ${this.token}`,
      'User-Agent': `centoculus-js/${VERSION}`,
      ...this.extraHeaders,
    };

    if (options.body !== undefined) {
      headers['Content-Type'] = 'application/json';
    }

    for (let attempt = 0; ; attempt++) {
      let response: Response;

      try {
        response = await this.fetchImpl(url, {
          method,
          headers,
          body: options.body === undefined ? undefined : JSON.stringify(options.body),
          signal: AbortSignal.timeout(this.timeoutMs),
        });
      } catch (error) {
        if (attempt < this.maxRetries) {
          await sleep(backoff(attempt, null));
          continue;
        }

        throw new ConnectionError(`Centoculus API not reachable: ${(error as Error).message}`, error);
      }

      if (response.ok) {
        if (response.status === 204) {
          return undefined as T;
        }

        const text = await response.text();

        return (text === '' ? undefined : JSON.parse(text)) as T;
      }

      if (RETRY_STATUSES.has(response.status) && attempt < this.maxRetries) {
        await sleep(backoff(attempt, response.headers.get('retry-after')));
        continue;
      }

      const text = await response.text();
      let body: unknown = text;

      try {
        body = JSON.parse(text);
      } catch {
        // Not JSON (a proxy's error page): kept as text.
      }

      throw errorFor(response.status, body, response.headers) as ApiError;
    }
  }

  /** One page of a list endpoint; the page knows how to fetch the next. */
  async page<T>(path: string, query: Query = {}): Promise<Page<T>> {
    const answer = await this.request<{ data: T[]; meta?: PageMeta }>('GET', path, { query });
    const meta: PageMeta = answer.meta ?? {
      current_page: 1,
      last_page: 1,
      per_page: answer.data.length,
      total: answer.data.length,
      from: answer.data.length ? 1 : null,
      to: answer.data.length || null,
    };

    return new Page<T>(answer.data, meta, (page) => this.page<T>(path, { ...query, page }));
  }
}

function backoff(attempt: number, retryAfter: string | null): number {
  const seconds = retryAfter === null ? NaN : Number(retryAfter);

  if (Number.isFinite(seconds) && seconds >= 0) {
    return Math.min(seconds, 60) * 1000;
  }

  const base = Math.min(500 * 2 ** attempt, 8000);

  return base / 2 + Math.random() * (base / 2);
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
