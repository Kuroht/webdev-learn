// A small, simplified description of @testing-library/user-event, for the editor's TypeScript
// checks in the testing lessons. The preview runs the real library.

// Acts like a real person: a click is mouse-down, mouse-up, click; typing is one key at a time.
export interface UserEvent {
  click(element: Element): Promise<void>;
  type(element: Element, text: string): Promise<void>;
  clear(element: Element): Promise<void>;
  selectOptions(element: Element, values: string | string[]): Promise<void>;
  keyboard(text: string): Promise<void>;
}

declare const userEvent: UserEvent & { setup(): UserEvent };
export default userEvent;
export { userEvent };
