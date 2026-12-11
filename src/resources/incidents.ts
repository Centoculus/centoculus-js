import type { Query } from '../client.js';
import type { Page } from '../pagination.js';
import type { Incident, IncidentDetail } from '../types.js';
import { id, Resource } from './base.js';

export interface IncidentListQuery extends Query {
  monitor_id?: string;
  server_id?: string;
  subject?: 'monitor' | 'server';
  status?: 'open' | 'closed';
  open?: boolean;
  outage?: boolean;
  from?: string;
  to?: string;
  customer_id?: number;
  per_page?: number;
  page?: number;
}

/** Incidents: outages and warnings of monitors and servers (read-only). */
export class Incidents extends Resource {
  list(query: IncidentListQuery = {}): Promise<Page<Incident>> {
    return this.listPage<Incident>('/incidents', query);
  }

  iterate(query: IncidentListQuery = {}): AsyncGenerator<Incident> {
    return this.iteratePages<Incident>('/incidents', query);
  }

  /** One incident with its timeline, probable cause and the deploys shortly before it began. */
  get(incidentId: number): Promise<IncidentDetail> {
    return this.data('GET', `/incidents/${id(incidentId)}`);
  }
}
