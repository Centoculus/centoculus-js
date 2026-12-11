/** Base class of every error the SDK throws. */
export class CentoculusError extends Error {
  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}

/** The request never got an answer (network failure, DNS, timeout). */
export class ConnectionError extends CentoculusError {
  constructor(message: string, readonly cause?: unknown) {
    super(message);
  }
}

/** The API answered with an error status. */
export class ApiError extends CentoculusError {
  constructor(
    message: string,
    readonly status: number,
    readonly body: unknown,
    readonly headers: Headers,
  ) {
    super(message);
  }

  /** Request id of the answer, for support requests. */
  get requestId(): string | null {
    return this.headers.get('x-request-id');
  }
}

/** 401: the token is missing, wrong or revoked. */
export class AuthenticationError extends ApiError {}

/** 403: the token lacks the scope, or the account may not do this. */
export class PermissionDeniedError extends ApiError {}

/** 404: no such resource, or not visible to this account. */
export class NotFoundError extends ApiError {}

/** 402: the plan does not include this. */
export class PlanLimitError extends ApiError {}

/** 422: the input was refused; `errors` lists the messages per field. */
export class ValidationError extends ApiError {
  get errors(): Record<string, string[]> {
    const body = this.body as { errors?: Record<string, string[]> } | null;

    return body?.errors ?? {};
  }
}

/** 429: too many requests; retried automatically before this is thrown. */
export class RateLimitError extends ApiError {
  /** Seconds to wait as the API said (Retry-After), if it did. */
  get retryAfter(): number | null {
    const value = this.headers.get('retry-after');

    return value === null ? null : Number(value);
  }
}

/** 5xx: a fault on the server; retried automatically before this is thrown. */
export class ServerError extends ApiError {}

export function errorFor(status: number, body: unknown, headers: Headers): ApiError {
  const message = (body as { message?: string } | null)?.message || `Centoculus API answered ${status}`;
  const Kind =
    status === 401 ? AuthenticationError
    : status === 402 ? PlanLimitError
    : status === 403 ? PermissionDeniedError
    : status === 404 ? NotFoundError
    : status === 422 ? ValidationError
    : status === 429 ? RateLimitError
    : status >= 500 ? ServerError
    : ApiError;

  return new Kind(message, status, body, headers);
}
