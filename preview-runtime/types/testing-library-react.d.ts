// A small, simplified description of @testing-library/react, for the editor's TypeScript checks
// in the testing lessons. Only what the lessons use. The preview runs the real library.
import type { ReactNode } from 'react';

type TextMatch = string | RegExp;
type RoleOptions = { name?: TextMatch };

// Ways to find elements, like a person would: by their text, their role, their label...
// getBy...: exactly one, or the test fails. queryBy...: one or null. findBy...: waits for it.
export interface Queries {
  getByText(text: TextMatch): HTMLElement;
  queryByText(text: TextMatch): HTMLElement | null;
  findByText(text: TextMatch): Promise<HTMLElement>;
  getAllByText(text: TextMatch): HTMLElement[];
  queryAllByText(text: TextMatch): HTMLElement[];
  getByRole(role: string, options?: RoleOptions): HTMLElement;
  queryByRole(role: string, options?: RoleOptions): HTMLElement | null;
  findByRole(role: string, options?: RoleOptions): Promise<HTMLElement>;
  getAllByRole(role: string, options?: RoleOptions): HTMLElement[];
  queryAllByRole(role: string, options?: RoleOptions): HTMLElement[];
  findAllByRole(role: string, options?: RoleOptions): Promise<HTMLElement[]>;
  getByLabelText(text: TextMatch): HTMLElement;
  getByPlaceholderText(text: TextMatch): HTMLElement;
  getByTestId(id: string): HTMLElement;
}

export const screen: Queries & { debug(): void };

export function render(ui: ReactNode): Queries & {
  container: HTMLElement;
  unmount(): void;
  rerender(ui: ReactNode): void;
};

// Runs a hook inside a small test component. result.current is what the hook returned last.
export function renderHook<Result, Props = undefined>(
  callback: (props: Props) => Result,
  options?: { initialProps?: Props }
): {
  result: { current: Result };
  rerender(props?: Props): void;
  unmount(): void;
};

// Tries the callback again and again (for up to 1 second) until it stops failing.
export function waitFor<T>(callback: () => T | Promise<T>, options?: { timeout?: number }): Promise<T>;
export function act(callback: () => void | Promise<void>): Promise<void>;
export function cleanup(): void;

export const fireEvent: {
  click(element: Element): boolean;
  change(element: Element, init?: { target: { value: string } }): boolean;
  submit(element: Element): boolean;
};
