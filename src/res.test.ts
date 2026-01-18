import { describe, expect, it } from 'vitest';

import { err, ok, type Res } from './res';

describe('res(ok/err)', () => {
  it('ok: wraps value', () => {
    expect(ok(1)).toEqual([1, null]);
  });

  it('err: wraps error', () => {
    const error = new Error('error');
    expect(err(error)).toEqual([null, error]);
  });

  it('res: ok case', () => {
    const fn = (): Res<string, Error> => ok('ok');
    const [val, error] = fn();

    if (error) {
      expect.fail(`Expected success branch`);
    }

    const s: string = val;
    expect(s).toEqual('ok');
  });

  it('res: err case', () => {
    const fn = (): Res<string, Error> => err(new Error('error'));
    const [_, error] = fn();

    if (!error) {
      expect.fail(`Expected error branch`);
    }

    const e: Error = error;
    expect(e).toEqual(new Error('error'));
  });
});
