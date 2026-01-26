import { err, ok, type Res } from '@/res';

export function wrap<T>(fn: () => Promise<T>): Promise<Res<T>>;
export function wrap<T>(fn: () => T): Res<T>;
export function wrap<T>(fn: () => T | Promise<T>): Res<T> | Promise<Res<T>> {
  try {
    const result = fn();

    if (result instanceof Promise) {
      return result
        .then((res) => ok(res))
        .catch((error) => {
          if (error instanceof Error) {
            return err(error);
          }

          return err(new Error(String(error)));
        });
    }

    return ok(result);
  } catch (error) {
    if (error instanceof Error) {
      return err(error);
    }

    return err(new Error(String(error)));
  }
}
