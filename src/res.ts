export type Ok<T> = [T, null];
export type Err = [null, Error];
export type Res<T> = Ok<T> | Err;

export function ok<T>(value: T): Ok<T> {
  return [value, null];
}

export function err(error: Error): Err {
  return [null, error];
}
