export type Ok<T> = [T, null];
export type Err<E extends {}> = [null, E];
export type Res<T, E extends {}> = Ok<T> | Err<E>;

export function ok<T>(value: T): Ok<T> {
  return [value, null];
}

export function err<E extends {}>(error: E): Err<E> {
  return [null, error];
}
