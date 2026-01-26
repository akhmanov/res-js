import { describe, expect, it } from 'vitest';

import { err, ok } from './res';
import { wrap } from './wrap';

describe('wrap', () => {
  describe('sync', () => {
    it('returns ok result', () => {
      const result = wrap(() => 42);
      expect(result).toEqual(ok(42));
    });

    it('returns err result when throws Error', () => {
      const error = new Error('fail');
      const result = wrap(() => {
        throw error;
      });
      expect(result).toEqual(err(error));
    });

    it('returns err result when throws non-Error', () => {
      const result = wrap(() => {
        // eslint-disable-next-line @typescript-eslint/no-throw-literal
        throw 'fail';
      });
      expect(result).toEqual(err(new Error('fail')));
    });
  });

  describe('async', () => {
    it('returns promise of ok result', async () => {
      const result = await wrap(async () => 42);
      expect(result).toEqual(ok(42));
    });

    it('returns promise of err result when rejects', async () => {
      const error = new Error('fail');
      const result = await wrap(async () => {
        throw error;
      });
      expect(result).toEqual(err(error));
    });

    it('returns promise of err result when rejects with non-Error', async () => {
      const result = await wrap(async () => {
        // eslint-disable-next-line @typescript-eslint/no-throw-literal
        throw 'fail';
      });
      expect(result).toEqual(err(new Error('fail')));
    });

    it('handles manual promise creation', async () => {
      const result = await wrap(() => Promise.resolve(42));
      expect(result).toEqual(ok(42));
    });
  });
});
