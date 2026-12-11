import type { Page } from '../pagination.js';
import type { StatusPage, StatusPageCreate, StatusPageNotice, StatusPageNoticeInput, StatusPageUpdate } from '../types.js';
import { id, Resource } from './base.js';

/** Notices on a status page: planned maintenance, information, incident reports. */
export class StatusPageNotices extends Resource {
  create(statusPageId: number, input: StatusPageNoticeInput): Promise<StatusPageNotice> {
    return this.data('POST', `/status-pages/${id(statusPageId)}/notices`, input);
  }

  update(statusPageId: number, noticeId: number, input: StatusPageNoticeInput): Promise<StatusPageNotice> {
    return this.data('PUT', `/status-pages/${id(statusPageId)}/notices/${id(noticeId)}`, input);
  }

  async delete(statusPageId: number, noticeId: number): Promise<void> {
    await this.client.request('DELETE', `/status-pages/${id(statusPageId)}/notices/${id(noticeId)}`);
  }
}

/** Public status pages. */
export class StatusPages extends Resource {
  readonly notices = new StatusPageNotices(this.client);

  list(query: { per_page?: number; page?: number } = {}): Promise<Page<StatusPage>> {
    return this.listPage<StatusPage>('/status-pages', query);
  }

  iterate(): AsyncGenerator<StatusPage> {
    return this.iteratePages<StatusPage>('/status-pages');
  }

  get(statusPageId: number): Promise<StatusPage> {
    return this.data('GET', `/status-pages/${id(statusPageId)}`);
  }

  create(input: StatusPageCreate): Promise<StatusPage> {
    return this.data('POST', '/status-pages', input);
  }

  update(statusPageId: number, input: StatusPageUpdate): Promise<StatusPage> {
    return this.data('PUT', `/status-pages/${id(statusPageId)}`, input);
  }

  async delete(statusPageId: number): Promise<void> {
    await this.client.request('DELETE', `/status-pages/${id(statusPageId)}`);
  }
}
