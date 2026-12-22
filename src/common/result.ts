export type ResultError = {
  code:
    | 'BAD_REQUEST'
    | 'UNAUTHORIZED'
    | 'FORBIDDEN'
    | 'NOT_FOUND'
    | 'CONFLICT'
    | 'UNPROCESSABLE_ENTITY';
  message: string;
};

export type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export class Success<T> {
  readonly ok = true;
  constructor(
    readonly value: T,
    readonly pagination?: Pagination,
  ) {}
}

export class Failure {
  readonly ok = false;
  constructor(readonly error: ResultError) {}
}

export type Result<T> = Success<T> | Failure;

export function ok<T>(value: T) {
  return new Success(value);
}

export function paginated<T>(
  items: T[],
  page: number,
  limit: number,
  total: number,
) {
  return new Success(items, {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit),
  });
}

export function err(error: ResultError) {
  return new Failure(error);
}
