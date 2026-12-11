/** Meta block of a paginated list (Laravel paginator). */
export interface PageMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from: number | null;
  to: number | null;
}

/** One page of a list, with the way to the next one. */
export class Page<T> {
  constructor(
    readonly data: T[],
    readonly meta: PageMeta,
    private readonly fetchPage: (page: number) => Promise<Page<T>>,
  ) {}

  get hasMore(): boolean {
    return this.meta.current_page < this.meta.last_page;
  }

  /** The next page, or null on the last one. */
  async next(): Promise<Page<T> | null> {
    return this.hasMore ? this.fetchPage(this.meta.current_page + 1) : null;
  }

  /** Every item of this page and all following ones. */
  async *[Symbol.asyncIterator](): AsyncGenerator<T> {
    let page: Page<T> | null = this;

    while (page !== null) {
      yield* page.data;
      page = await page.next();
    }
  }
}

/** Collects every item of an async iterable into an array. */
export async function collect<T>(items: AsyncIterable<T>): Promise<T[]> {
  const all: T[] = [];

  for await (const item of items) {
    all.push(item);
  }

  return all;
}
