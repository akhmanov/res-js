export type Ok<T> = [T, null];
export type Err<T> = [null, T];
export type Res<T, E> = Ok<T> | Err<E>;

export function ok<T>(value: T): Ok<T> {
  return [value, null];
}

export function err<E>(error: E): Err<E> {
  return [null, error];
}
