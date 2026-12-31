// Exercise: build a miniature test framework — assertions + a test runner.
// Architect interviews love this: it exposes whether you understand what
// frameworks do for you (isolation, reporting, failure capture) vs. magic.

export class AssertionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AssertionError';
  }
}

function fmt(value: unknown): string {
  return typeof value === 'string' ? JSON.stringify(value) : String(value);
}

/** Structural equality for primitives, arrays, and plain objects. */
export function deepEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) {
    return false;
  }
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const aKeys = Object.keys(a);
  const bKeys = Object.keys(b);
  if (aKeys.length !== bKeys.length) return false;
  return aKeys.every(
    (k) =>
      Object.prototype.hasOwnProperty.call(b, k) &&
      deepEqual((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]),
  );
}

export interface Expectation<T> {
  toBe(expected: T): void;
  toEqual(expected: T): void;
  toBeTruthy(): void;
  toBeFalsy(): void;
  toContain(item: unknown): void;
  toThrow(messagePart?: string): void;
}

export function expect<T>(actual: T): Expectation<T> {
  return {
    toBe(expected) {
      if (!Object.is(actual, expected)) {
        throw new AssertionError(`expected ${fmt(actual)} to be ${fmt(expected)}`);
      }
    },
    toEqual(expected) {
      if (!deepEqual(actual, expected)) {
        throw new AssertionError(
          `expected ${JSON.stringify(actual)} to equal ${JSON.stringify(expected)}`,
        );
      }
    },
    toBeTruthy() {
      if (!actual) throw new AssertionError(`expected ${fmt(actual)} to be truthy`);
    },
    toBeFalsy() {
      if (actual) throw new AssertionError(`expected ${fmt(actual)} to be falsy`);
    },
    toContain(item) {
      const ok =
        (Array.isArray(actual) && actual.includes(item)) ||
        (typeof actual === 'string' && typeof item === 'string' && actual.includes(item));
      if (!ok) {
        throw new AssertionError(`expected ${fmt(actual)} to contain ${fmt(item)}`);
      }
    },
    toThrow(messagePart) {
      if (typeof actual !== 'function') {
        throw new AssertionError('toThrow expects a function');
      }
      try {
        (actual as () => void)();
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        if (messagePart && !message.includes(messagePart)) {
          throw new AssertionError(
            `expected error "${message}" to contain "${messagePart}"`,
          );
        }
        return;
      }
      throw new AssertionError('expected function to throw, but it did not');
    },
  };
}

export interface TestResult {
  name: string;
  status: 'passed' | 'failed';
  error?: string;
  durationMs: number;
}

export interface RunSummary {
  total: number;
  passed: number;
  failed: number;
  results: TestResult[];
}

type TestFn = () => void | Promise<void>;

/**
 * Minimal runner: register tests with `test()`, execute with `run()`.
 * Each test is isolated by try/catch — one failure never stops the suite,
 * which is the core contract of every real framework.
 */
export class MiniRunner {
  private tests: { name: string; fn: TestFn }[] = [];

  test(name: string, fn: TestFn): void {
    this.tests.push({ name, fn });
  }

  async run(): Promise<RunSummary> {
    const results: TestResult[] = [];
    for (const { name, fn } of this.tests) {
      const start = performance.now();
      try {
        await fn();
        results.push({ name, status: 'passed', durationMs: performance.now() - start });
      } catch (err) {
        results.push({
          name,
          status: 'failed',
          error: err instanceof Error ? err.message : String(err),
          durationMs: performance.now() - start,
        });
      }
    }
    const passed = results.filter((r) => r.status === 'passed').length;
    return { total: results.length, passed, failed: results.length - passed, results };
  }
}
