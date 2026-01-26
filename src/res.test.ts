import { describe, expect, it } from 'vitest';

import { err, ok, type Res } from './res';
import { wrap } from './wrap';

describe('res(ok/err)', () => {
  it('ok: wraps value', () => {
    expect(ok(1)).toEqual([1, null]);
  });

  it('ok: works without arguments', () => {
    expect(ok()).toEqual([undefined, null]);
  });

  it('err: wraps error', () => {
    const error = new Error('error');
    expect(err(error)).toEqual([null, error]);
  });

  it('res: ok case', () => {
    const fn = (): Res<string> => ok('ok');
    const [val, error] = fn();

    if (error) {
      expect.fail(`Expected success branch`);
    }

    const s: string = val;
    expect(s).toEqual('ok');
  });

  it('res: err case', () => {
    const fn = (): Res<string> => err(new Error('error'));
    const [_, error] = fn();

    if (!error) {
      expect.fail(`Expected error branch`);
    }

    const e: Error = error;
    expect(e).toEqual(new Error('error'));
  });
});

describe('wrap additional cases', () => {
  it('wrap: works with void sync function', () => {
    const result = wrap(() => {
      // do nothing
    });
    expect(result).toEqual(ok(undefined));
  });

  it('wrap: works with void async function', async () => {
    const result = await wrap(async () => {
      // do nothing
    });
    expect(result).toEqual(ok(undefined));
  });
});
