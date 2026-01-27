import { describe, expect, it } from 'vitest';
import { all } from './all';
import { err, ok } from './res';

describe('all', () => {
  it('should return all values if all results are ok', () => {
    const r1 = ok(1);
    const r2 = ok('test');
    const r3 = ok(true);

    const [val, error] = all([r1, r2, r3]);

    expect(error).toBeNull();
    expect(val).toEqual([1, 'test', true]);
  });

  it('should return the first error if any result is an error', () => {
    const r1 = ok(1);
    const errorInstance = new Error('failed');
    const r2 = err(errorInstance);
    const r3 = ok(true);

    const [val, error] = all([r1, r2, r3]);

    expect(val).toBeNull();
    expect(error).toBe(errorInstance);
  });

  it('should return the first error encountered', () => {
    const error1 = new Error('error 1');
    const error2 = new Error('error 2');

    const [val, error] = all([err(error1), err(error2)]);

    expect(val).toBeNull();
    expect(error).toBe(error1);
  });

  it('should return an empty array for an empty input', () => {
    const [val, error] = all([]);

    expect(error).toBeNull();
    expect(val).toEqual([]);
  });
});
