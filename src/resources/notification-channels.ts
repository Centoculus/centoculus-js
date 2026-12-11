import type { Page } from '../pagination.js';
import type { NotificationChannel, NotificationChannelCreate, NotificationChannelUpdate } from '../types.js';
import { id, Resource } from './base.js';

/** Where alerts go: e-mail, Slack, Teams, Telegram, webhooks, SMS … */
export class NotificationChannels extends Resource {
  list(query: { customer_id?: number; per_page?: number; page?: number } = {}): Promise<Page<NotificationChannel>> {
    return this.listPage<NotificationChannel>('/notification-channels', query);
  }

  iterate(): AsyncGenerator<NotificationChannel> {
    return this.iteratePages<NotificationChannel>('/notification-channels');
  }

  get(channelId: number): Promise<NotificationChannel> {
    return this.data('GET', `/notification-channels/${id(channelId)}`);
  }

  create(input: NotificationChannelCreate): Promise<NotificationChannel> {
    return this.data('POST', '/notification-channels', input);
  }

  update(channelId: number, input: NotificationChannelUpdate): Promise<NotificationChannel> {
    return this.data('PUT', `/notification-channels/${id(channelId)}`, input);
  }

  async delete(channelId: number): Promise<void> {
    await this.client.request('DELETE', `/notification-channels/${id(channelId)}`);
  }

  /** Sends a test message through the channel. */
  test(channelId: number, options: { event?: string } = {}): Promise<unknown> {
    return this.client.request('POST', `/notification-channels/${id(channelId)}/test`, { body: options });
  }
}
