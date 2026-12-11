import type { Query } from '../client.js';
import type { Page } from '../pagination.js';
import type { Server, ServerCreate, ServerUpdate } from '../types.js';
import { id, Resource } from './base.js';

export interface ServerListQuery extends Query {
  per_page?: number;
  page?: number;
}

/** Servers watched by the Centoculus agent. */
export class Servers extends Resource {
  list(query: ServerListQuery = {}): Promise<Page<Server>> {
    return this.listPage<Server>('/servers', query);
  }

  iterate(query: ServerListQuery = {}): AsyncGenerator<Server> {
    return this.iteratePages<Server>('/servers', query);
  }

  get(serverId: string): Promise<Server> {
    return this.data('GET', `/servers/${id(serverId)}`);
  }

  /** Registers a server; the answer carries the agent's install command. */
  create(input: ServerCreate): Promise<Server> {
    return this.data('POST', '/servers', input);
  }

  update(serverId: string, input: ServerUpdate): Promise<Server> {
    return this.data('PUT', `/servers/${id(serverId)}`, input);
  }

  async delete(serverId: string): Promise<void> {
    await this.client.request('DELETE', `/servers/${id(serverId)}`);
  }

  pause(serverId: string, options: { duration?: string } = {}): Promise<Server> {
    return this.data('POST', `/servers/${id(serverId)}/pause`, options);
  }

  resume(serverId: string): Promise<Server> {
    return this.data('POST', `/servers/${id(serverId)}/resume`, {});
  }
}
