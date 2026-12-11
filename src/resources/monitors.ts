import type { Query } from '../client.js';
import type { Page } from '../pagination.js';
import type { Monitor, MonitorCreate, MonitorUpdate } from '../types.js';
import { id, Resource } from './base.js';

export interface MonitorListQuery extends Query {
  status?: string;
  search?: string;
  customer_id?: number;
  per_page?: number;
  page?: number;
}

/** Monitors: websites, APIs, ports, DNS, certificates, heartbeats … */
export class Monitors extends Resource {
  /** One page of monitors. */
  list(query: MonitorListQuery = {}): Promise<Page<Monitor>> {
    return this.listPage<Monitor>('/monitors', query);
  }

  /** Every monitor over all pages: `for await (const monitor of centoculus.monitors.iterate()) …` */
  iterate(query: MonitorListQuery = {}): AsyncGenerator<Monitor> {
    return this.iteratePages<Monitor>('/monitors', query);
  }

  get(monitorId: string): Promise<Monitor> {
    return this.data('GET', `/monitors/${id(monitorId)}`);
  }

  create(input: MonitorCreate): Promise<Monitor> {
    return this.data('POST', '/monitors', input);
  }

  update(monitorId: string, input: MonitorUpdate): Promise<Monitor> {
    return this.data('PUT', `/monitors/${id(monitorId)}`, input);
  }

  async delete(monitorId: string): Promise<void> {
    await this.client.request('DELETE', `/monitors/${id(monitorId)}`);
  }

  /** Pause checks and alerts; `duration` e.g. "1h", "24h" or left out for "until resumed". */
  pause(monitorId: string, options: { duration?: string } = {}): Promise<Monitor> {
    return this.data('POST', `/monitors/${id(monitorId)}/pause`, options);
  }

  resume(monitorId: string): Promise<Monitor> {
    return this.data('POST', `/monitors/${id(monitorId)}/resume`, {});
  }
}
