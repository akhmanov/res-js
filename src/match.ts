import type { Res } from './res';

interface Match<T, O> {
  ok: (ok: T) => O;
  err: (err: Error) => O;
}

export function match<T, O>(res: Res<T>, match: Match<T, O>): O {
  const [ok, err] = res;
  return err !== null ? match.err(err) : match.ok(ok);
}
