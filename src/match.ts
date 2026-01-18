import type { Res } from './res';

interface Match<T, E, O> {
  ok: (ok: T) => O;
  err: (err: E) => O;
}

export function match<T, E extends {}, O>(res: Res<T, E>, match: Match<T, E, O>): O {
  const [ok, err] = res;
  return err !== null ? match.err(err) : match.ok(ok as T);
}
