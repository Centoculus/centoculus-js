import type { Centoculus, Query } from '../client.js';
import type { Page } from '../pagination.js';

/** Shared plumbing of the resource groups. */
export abstract class Resource {
  constructor(protected readonly client: Centoculus) {}

  protected async data<T>(method: string, path: string, body?: unknown, query?: Query): Promise<T> {
    return (await this.client.request<{ data: T }>(method, path, { body, query })).data;
  }

  protected listPage<T>(path: string, query: Query = {}): Promise<Page<T>> {
    return this.client.page<T>(path, query);
  }

  /** Every item over all pages. */
  protected async *iteratePages<T>(path: string, query: Query = {}): AsyncGenerator<T> {
    yield* await this.client.page<T>(path, query);
  }
}

export function id(value: string | number): string {
  return encodeURIComponent(String(value));
}
