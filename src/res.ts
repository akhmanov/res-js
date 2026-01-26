export type Ok<T> = [T, null];
export type Err = [null, Error];
export type Res<T> = Ok<T> | Err;

export function ok(): Ok<void>;
export function ok<T>(value: T): Ok<T>;
export function ok<T>(value?: T): Ok<T> | Ok<void> {
  return [value as T, null];
}

export function err(error: Error): Err {
  return [null, error];
}
