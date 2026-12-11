import type { Query } from '../client.js';
import type { Page } from '../pagination.js';
import type { Deployment, DeploymentCreate } from '../types.js';
import { id, Resource } from './base.js';

export interface DeploymentListQuery extends Query {
  monitor_id?: string;
  server_id?: string;
  /** With monitor_id or server_id: also the account's deploys without a monitor or server. */
  with_general?: boolean;
  service?: string;
  environment?: string;
  from?: string;
  to?: string;
  customer_id?: number;
  per_page?: number;
  page?: number;
}

/**
 * Deploy markers: report what went live, and incidents that begin shortly
 * after show "Deploy v2.4.1 at 14:02".
 */
export class Deployments extends Resource {
  list(query: DeploymentListQuery = {}): Promise<Page<Deployment>> {
    return this.listPage<Deployment>('/deployments', query);
  }

  iterate(query: DeploymentListQuery = {}): AsyncGenerator<Deployment> {
    return this.iteratePages<Deployment>('/deployments', query);
  }

  get(deploymentId: string): Promise<Deployment> {
    return this.data('GET', `/deployments/${id(deploymentId)}`);
  }

  /** Reports a deploy. Only `version` is required. */
  create(input: DeploymentCreate): Promise<Deployment> {
    return this.data('POST', '/deployments', input);
  }

  async delete(deploymentId: string): Promise<void> {
    await this.client.request('DELETE', `/deployments/${id(deploymentId)}`);
  }
}
