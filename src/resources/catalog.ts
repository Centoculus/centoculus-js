import type { CheckTypes, Location } from '../types.js';
import { Resource } from './base.js';

/** What can be chosen: check locations and monitor types. */
export class Catalog extends Resource {
  locations(): Promise<Location[]> {
    return this.data('GET', '/locations');
  }

  checkTypes(): Promise<CheckTypes> {
    return this.data('GET', '/check-types');
  }
}
