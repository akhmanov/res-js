import { ok, type Res } from './res';

export function all<T extends readonly Res<unknown>[] | []>(
  results: T,
): Res<{ [K in keyof T]: T[K] extends Res<infer U> ? U : never }> {
  const values = [];

  for (const result of results) {
    const [val, err] = result as Res<unknown>;
    if (err !== null) {
      return [null, err];
    }
    values.push(val);
  }

  return ok(values) as Res<{ [K in keyof T]: T[K] extends Res<infer U> ? U : never }>;
}
