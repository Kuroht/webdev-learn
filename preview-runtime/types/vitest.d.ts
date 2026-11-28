// A small, simplified description of Vitest, for the editor's TypeScript checks in the testing
// lessons. Only what the lessons use. The preview runs the real Vitest `expect` and `vi.fn`
// (see test-runtime.ts).
/* eslint-disable @typescript-eslint/no-explicit-any */

type AnyFunction = (...args: any[]) => any;

// A fake function: it remembers how it was called, and you choose what it gives back.
export interface Mock<T extends AnyFunction = AnyFunction> {
  (...args: Parameters<T>): ReturnType<T>;
  mock: { calls: Parameters<T>[]; results: { type: string; value: unknown }[] };
  mockReturnValue(value: ReturnType<T>): this;
  mockReturnValueOnce(value: ReturnType<T>): this;
  mockResolvedValue(value: Awaited<ReturnType<T>>): this;
  mockResolvedValueOnce(value: Awaited<ReturnType<T>>): this;
  mockRejectedValue(error: unknown): this;
  mockRejectedValueOnce(error: unknown): this;
  mockImplementation(implementation: T): this;
  mockClear(): this;
  mockReset(): this;
}

export interface Assertion {
  not: Assertion;
  resolves: AsyncAssertion;
  rejects: AsyncAssertion;
  toBe(expected: unknown): void;
  toEqual(expected: unknown): void;
  toStrictEqual(expected: unknown): void;
  toBeTruthy(): void;
  toBeFalsy(): void;
  toBeNull(): void;
  toBeUndefined(): void;
  toBeDefined(): void;
  toHaveLength(length: number): void;
  toContain(item: unknown): void;
  toMatch(pattern: string | RegExp): void;
  toMatchObject(expected: object): void;
  toBeGreaterThan(value: number): void;
  toBeLessThan(value: number): void;
  toThrow(expected?: string | RegExp): void;
  toHaveBeenCalled(): void;
  toHaveBeenCalledTimes(times: number): void;
  toHaveBeenCalledWith(...args: unknown[]): void;
  toHaveBeenLastCalledWith(...args: unknown[]): void;
  // From jest-dom (for page elements):
  toBeInTheDocument(): void;
  toHaveTextContent(text: string | RegExp): void;
  toBeDisabled(): void;
  toBeEnabled(): void;
  toBeVisible(): void;
  toHaveValue(value: string | number): void;
  toHaveClass(...classNames: string[]): void;
  toHaveAttribute(name: string, value?: string): void;
}

// expect(promise).resolves / .rejects: the same checks, but you await them.
export interface AsyncAssertion {
  toBe(expected: unknown): Promise<void>;
  toEqual(expected: unknown): Promise<void>;
  toThrow(expected?: string | RegExp): Promise<void>;
  toBeTruthy(): Promise<void>;
  toBeFalsy(): Promise<void>;
}

export function expect(actual: unknown): Assertion;
export namespace expect {
  function any(constructor: unknown): any;
  function objectContaining(object: object): any;
  function arrayContaining(items: unknown[]): any;
  function stringContaining(text: string): any;
}

export function describe(name: string, body: () => void): void;
export function it(name: string, run: () => void | Promise<void>): void;
export const test: typeof it;
export function beforeEach(run: () => void | Promise<void>): void;
export function afterEach(run: () => void | Promise<void>): void;

export const vi: {
  fn<T extends AnyFunction = AnyFunction>(implementation?: T): Mock<T>;
  spyOn(object: object, method: string): Mock;
  mock(path: string, factory: () => unknown): void;
  // Says "this imported function is a mock now", so TypeScript allows .mockResolvedValue(...).
  mocked<T extends AnyFunction>(item: T): Mock<T>;
  clearAllMocks(): void;
  resetAllMocks(): void;
  restoreAllMocks(): void;
};
