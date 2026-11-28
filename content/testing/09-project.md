---
id: testing-project
title: "Project: test a whole feature"
track: testing
order: 9
challenge:
  instructions: "The todos feature is finished and works. Write its tests, two in each test file (6 in total). 1) components/TodoList.test.tsx - it shows every todo; and typing a title and clicking Add calls onAdd with that title (use userEvent). 2) hooks/useFetchTodos.test.tsx - it loads the todos; and it gives back the error when the server fails (renderHook + waitFor). 3) hooks/useSaveTodo.test.tsx - save gives back true and createTodo was called with the todo; and save gives back false when the server fails (act)."
  files:
    features/todos/components/TodoList.test.tsx: |
      import { describe, it, expect, vi } from 'vitest';
      import { render, screen } from '@testing-library/react';
      import userEvent from '@testing-library/user-event';
      import type { Todo } from '../types';
      import TodoList from './TodoList';

      // Two todos to draw in the tests
      const todos: Todo[] = [
        { id: 1, title: 'Learn HTML', done: true },
        { id: 2, title: 'Learn testing', done: false },
      ];

      describe('TodoList', () => {
        // Test 1: 'shows every todo'

        // Test 2: 'calls onAdd with the typed title'
      });
    features/todos/hooks/useFetchTodos.test.tsx: |
      import { describe, it, expect, vi, beforeEach } from 'vitest';
      import { renderHook, waitFor } from '@testing-library/react';
      import { getTodos } from '../api/todos';
      import { useFetchTodos } from './useFetchTodos';

      // Fake the whole api file (both functions), the same way in every test file of the feature
      vi.mock('../api/todos', () => ({
        getTodos: vi.fn(),
        createTodo: vi.fn(),
      }));

      beforeEach(() => {
        vi.clearAllMocks();
      });

      describe('useFetchTodos', () => {
        // Test 1: 'loads the todos'

        // Test 2: 'gives back the error when the server fails'
      });
    features/todos/hooks/useSaveTodo.test.tsx: |
      import { describe, it, expect, vi, beforeEach } from 'vitest';
      import { renderHook, act } from '@testing-library/react';
      import { createTodo } from '../api/todos';
      import type { NewTodo } from '../types';
      import { useSaveTodo } from './useSaveTodo';

      // Fake the whole api file (both functions), the same way in every test file of the feature
      vi.mock('../api/todos', () => ({
        getTodos: vi.fn(),
        createTodo: vi.fn(),
      }));

      // The todo both tests try to save
      const newTodo: NewTodo = { title: 'Buy milk' };

      beforeEach(() => {
        vi.clearAllMocks();
      });

      describe('useSaveTodo', () => {
        // Test 1: 'saves the todo and gives back true'

        // Test 2: 'gives back false when the server fails'
      });
    features/todos/components/TodoList.tsx: |
      import { useState } from 'react';
      import type { Todo } from '../types';

      type TodoListProps = {
        todos: Todo[];
        onAdd: (title: string) => void;
      };

      // Shows the todos, and a small form to add one.
      // It doesn't save anything itself: it tells the page with onAdd.
      function TodoList({ todos, onAdd }: TodoListProps) {
        const [title, setTitle] = useState('');

        function handleAdd() {
          // An empty title is not a todo: don't tell the page
          if (title.trim() === '') {
            return;
          }
          onAdd(title);
          setTitle('');
        }

        return (
          <div>
            <ul>
              {todos.map((todo) => <li key={todo.id}>{todo.title}</li>)}
            </ul>
            <input placeholder="New todo" value={title} onChange={(event) => setTitle(event.target.value)} />
            <button onClick={handleAdd}>Add</button>
          </div>
        );
      }

      export default TodoList;
    features/todos/hooks/useFetchTodos.ts: |
      import { useState, useEffect, useCallback } from 'react';
      import { getTodos } from '../api/todos';
      import type { Todo } from '../types';

      // What the read hook gives back to the page
      type FetchTodosResult = {
        todos: Todo[];
        isLoading: boolean;
        error: string;
        reload: () => Promise<void>;
      };

      // The read hook of the todos feature: loads the todos when the page appears.
      export function useFetchTodos(): FetchTodosResult {
        const [todos, setTodos] = useState<Todo[]>([]);
        const [isLoading, setIsLoading] = useState(true);
        const [error, setError] = useState('');

        const reload = useCallback(async (): Promise<void> => {
          setIsLoading(true);
          setError('');
          try {
            const data = await getTodos();
            setTodos(data);
          } catch (loadError) {
            let message = 'Could not load the todos';
            if (loadError instanceof Error) {
              message = loadError.message;
            }
            setTodos([]);
            setError(message);
          } finally {
            setIsLoading(false);
          }
        }, []);

        useEffect(() => {
          void reload();
        }, [reload]);

        return { todos, isLoading, error, reload };
      }
    features/todos/hooks/useSaveTodo.ts: |
      import { useState, useCallback } from 'react';
      import { createTodo } from '../api/todos';
      import type { NewTodo } from '../types';

      // What the action hook gives back to the page
      type SaveTodoResult = {
        save: (todo: NewTodo) => Promise<boolean>;
        isSaving: boolean;
      };

      // The action hook of the todos feature: saves a todo when the page asks.
      export function useSaveTodo(): SaveTodoResult {
        const [isSaving, setIsSaving] = useState(false);

        // Returns true if it worked and false if not, so the page decides what comes next
        const save = useCallback(async (todo: NewTodo): Promise<boolean> => {
          setIsSaving(true);
          try {
            await createTodo(todo);
            return true;
          } catch (saveError) {
            return false;
          } finally {
            setIsSaving(false);
          }
        }, []);

        return { save, isSaving };
      }
    features/todos/api/todos.ts: |
      import type { Todo, NewTodo } from '../types';

      // The API layer of the todos feature.
      // Only plain functions that talk to the server go in this file.

      export async function getTodos(): Promise<Todo[]> {
        const response = await fetch('https://api.example.com/todos');
        // A failed answer is not an error for fetch, so we throw one ourselves
        if (!response.ok) {
          throw new Error('Could not load the todos');
        }
        return await response.json();
      }

      export async function createTodo(newTodo: NewTodo): Promise<Todo> {
        const response = await fetch('https://api.example.com/todos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newTodo),
        });
        if (!response.ok) {
          throw new Error('Could not save the todo');
        }
        return await response.json();
      }
    features/todos/types.ts: |
      // The shapes of the todos feature.

      // A todo, as the server stores it
      export type Todo = {
        id: number;
        title: string;
        done: boolean;
      };

      // A todo we are about to create: only the title, the server gives the id and done: false
      export type NewTodo = {
        title: string;
      };
  readonly:
    - features/todos/components/TodoList.tsx
    - features/todos/hooks/useFetchTodos.ts
    - features/todos/hooks/useSaveTodo.ts
    - features/todos/api/todos.ts
    - features/todos/types.ts
  checks:
    - type: tests-pass
      count: 6
      label: Six tests, and all of them pass
      message: "Two tests in each of the three test files. If one fails, read the red reason under it in the report."
    - type: tests-pass
      name: "TodoList ›"
      label: TodoList.test.tsx has passing tests
      message: "Write your it(...) inside describe('TodoList', ...) in components/TodoList.test.tsx."
    - type: tests-pass
      name: "useFetchTodos ›"
      label: useFetchTodos.test.tsx has passing tests
      message: "Write your it(...) inside describe('useFetchTodos', ...) in hooks/useFetchTodos.test.tsx."
    - type: tests-pass
      name: "useSaveTodo ›"
      label: useSaveTodo.test.tsx has passing tests
      message: "Write your it(...) inside describe('useSaveTodo', ...) in hooks/useSaveTodo.test.tsx."
    - type: code-includes
      file: features/todos/components/TodoList.test.tsx
      text: render(
      label: The component test draws TodoList with render
      message: "render(<TodoList todos={todos} onAdd={vi.fn()} />);"
    - type: code-includes
      file: features/todos/components/TodoList.test.tsx
      text: userEvent.setup(
      label: The component test types and clicks with userEvent
      message: "const user = userEvent.setup(); then await user.type(...) and await user.click(...)"
    - type: code-includes
      file: features/todos/components/TodoList.test.tsx
      text: toHaveBeenCalledWith(
      label: The component test checks what onAdd was called with
      message: "expect(onAdd).toHaveBeenCalledWith('Buy milk');"
    - type: code-includes
      file: features/todos/hooks/useFetchTodos.test.tsx
      text: renderHook(
      label: The read-hook test runs the hook with renderHook
    - type: code-includes
      file: features/todos/hooks/useFetchTodos.test.tsx
      text: waitFor(
      label: The read-hook test waits with waitFor
      message: "await waitFor(() => expect(result.current.isLoading).toBe(false));"
    - type: code-includes
      file: features/todos/hooks/useFetchTodos.test.tsx
      text: mockRejectedValue(
      label: The read-hook test also tests a server failure
    - type: code-includes
      file: features/todos/hooks/useSaveTodo.test.tsx
      text: act(async
      label: The action-hook test calls save inside act
      message: "await act(async () => { saved = await result.current.save(newTodo); });"
    - type: code-includes
      file: features/todos/hooks/useSaveTodo.test.tsx
      text: toHaveBeenCalledWith(
      label: The action-hook test checks what createTodo was called with
      message: "expect(createTodo).toHaveBeenCalledWith(newTodo);"
    - type: code-includes
      file: features/todos/hooks/useSaveTodo.test.tsx
      text: mockRejectedValue(
      label: The action-hook test also tests a server failure
    - type: no-type-errors
  hints:
    - "TodoList, test 2 - const onAdd = vi.fn(); const user = userEvent.setup(); render(<TodoList todos={todos} onAdd={onAdd} />); await user.type(screen.getByPlaceholderText('New todo'), 'Buy milk'); await user.click(screen.getByRole('button', { name: 'Add' }));"
    - "useFetchTodos - vi.mocked(getTodos).mockResolvedValue([...]); const { result } = renderHook(() => useFetchTodos()); await waitFor(() => expect(result.current.isLoading).toBe(false)); then check result.current.todos (or error)."
    - "useSaveTodo - const { result } = renderHook(() => useSaveTodo()); let saved = false; await act(async () => { saved = await result.current.save(newTodo); }); expect(saved).toBe(true);"
    - "Lost? Lessons 3-8 each show one of these tests. Copy their shape: Arrange (the fake's answer), Act (draw / run / save), Assert (expect)."
  solution:
    features/todos/components/TodoList.test.tsx: |
      import { describe, it, expect, vi } from 'vitest';
      import { render, screen } from '@testing-library/react';
      import userEvent from '@testing-library/user-event';
      import type { Todo } from '../types';
      import TodoList from './TodoList';

      // Two todos to draw in the tests
      const todos: Todo[] = [
        { id: 1, title: 'Learn HTML', done: true },
        { id: 2, title: 'Learn testing', done: false },
      ];

      describe('TodoList', () => {
        it('shows every todo', () => {
          render(<TodoList todos={todos} onAdd={vi.fn()} />);

          expect(screen.getByText('Learn HTML')).toBeInTheDocument();
          expect(screen.getByText('Learn testing')).toBeInTheDocument();
        });

        it('calls onAdd with the typed title', async () => {
          // Arrange: a fake onAdd that remembers how it was called
          const onAdd = vi.fn();
          const user = userEvent.setup();
          render(<TodoList todos={todos} onAdd={onAdd} />);

          // Act: type a title and click Add, like a person
          await user.type(screen.getByPlaceholderText('New todo'), 'Buy milk');
          await user.click(screen.getByRole('button', { name: 'Add' }));

          // Assert
          expect(onAdd).toHaveBeenCalledWith('Buy milk');
        });
      });
    features/todos/hooks/useFetchTodos.test.tsx: |
      import { describe, it, expect, vi, beforeEach } from 'vitest';
      import { renderHook, waitFor } from '@testing-library/react';
      import { getTodos } from '../api/todos';
      import { useFetchTodos } from './useFetchTodos';

      // Fake the whole api file (both functions), the same way in every test file of the feature
      vi.mock('../api/todos', () => ({
        getTodos: vi.fn(),
        createTodo: vi.fn(),
      }));

      beforeEach(() => {
        vi.clearAllMocks();
      });

      describe('useFetchTodos', () => {
        it('loads the todos', async () => {
          // Arrange: the fake server answers with one todo
          vi.mocked(getTodos).mockResolvedValue([{ id: 1, title: 'Learn HTML', done: true }]);

          // Act
          const { result } = renderHook(() => useFetchTodos());

          // Assert: wait until loading is over, then look
          await waitFor(() => expect(result.current.isLoading).toBe(false));
          expect(result.current.todos).toEqual([{ id: 1, title: 'Learn HTML', done: true }]);
          expect(result.current.error).toBe('');
          expect(getTodos).toHaveBeenCalledTimes(1);
        });

        it('gives back the error when the server fails', async () => {
          // Arrange: the fake server fails
          vi.mocked(getTodos).mockRejectedValue(new Error('Server is down'));

          // Act
          const { result } = renderHook(() => useFetchTodos());

          // Assert
          await waitFor(() => expect(result.current.isLoading).toBe(false));
          expect(result.current.error).toBe('Server is down');
          expect(result.current.todos).toEqual([]);
        });
      });
    features/todos/hooks/useSaveTodo.test.tsx: |
      import { describe, it, expect, vi, beforeEach } from 'vitest';
      import { renderHook, act } from '@testing-library/react';
      import { createTodo } from '../api/todos';
      import type { NewTodo } from '../types';
      import { useSaveTodo } from './useSaveTodo';

      // Fake the whole api file (both functions), the same way in every test file of the feature
      vi.mock('../api/todos', () => ({
        getTodos: vi.fn(),
        createTodo: vi.fn(),
      }));

      // The todo both tests try to save
      const newTodo: NewTodo = { title: 'Buy milk' };

      beforeEach(() => {
        vi.clearAllMocks();
      });

      describe('useSaveTodo', () => {
        it('saves the todo and gives back true', async () => {
          // Arrange: the fake server saves it
          vi.mocked(createTodo).mockResolvedValue({ id: 4, title: 'Buy milk', done: false });
          const { result } = renderHook(() => useSaveTodo());

          // Act: save, and let React finish its updates
          let saved = false;
          await act(async () => {
            saved = await result.current.save(newTodo);
          });

          // Assert
          expect(saved).toBe(true);
          expect(createTodo).toHaveBeenCalledWith(newTodo);
        });

        it('gives back false when the server fails', async () => {
          // Arrange: the fake server fails
          vi.mocked(createTodo).mockRejectedValue(new Error('Server is down'));
          const { result } = renderHook(() => useSaveTodo());

          // Act
          let saved = true;
          await act(async () => {
            saved = await result.current.save(newTodo);
          });

          // Assert
          expect(saved).toBe(false);
          expect(result.current.isSaving).toBe(false);
        });
      });
quiz:
  - question: TodoList gets its todos as a prop and never calls the server. Does its test need vi.mock?
    options:
      - Yes, every test file needs vi.mock
      - No - give it todos and a vi.fn() for onAdd, and it never touches the server
    answer: 1
    explanation: vi.mock is only for files that would reach the server. A component that only uses props is tested with props - plain data and vi.fn().
  - question: Which tool fits which test?
    options:
      - "Component: render + userEvent. Read hook: renderHook + waitFor. Action hook: renderHook + act."
      - "Component: renderHook + act. Read hook: render + userEvent. Action hook: waitFor."
      - All three use render + userEvent
    answer: 0
    explanation: A component is drawn and clicked like a person would. A read hook loads by itself, so we wait. An action hook waits for our own call to save, inside act.
---

# Project: test a whole feature

Time to put it all together. Here is a small, **finished** feature:
`features/todos/`. It works. Nobody touches its code. Your job is to write
the **tests** that prove it works - and that will shout if someone breaks it
later.

```
features/todos/
  api/todos.ts               getTodos, createTodo (talk to the server)
  hooks/useFetchTodos.ts     the read hook
  hooks/useFetchTodos.test.tsx    ← you write this
  hooks/useSaveTodo.ts       the action hook
  hooks/useSaveTodo.test.tsx      ← you write this
  components/TodoList.tsx    draws the list and an "Add" form
  components/TodoList.test.tsx    ← you write this
  types.ts                   Todo, NewTodo
```

Each test file sits **next to** the file it tests, with the same name plus
`.test`. Like in real projects: open a folder, and you see the code and its
tests side by side.

## Three kinds of tests, three sets of tools

- **A component** (`TodoList`): draw it with `render`, click and type with
  `userEvent`, and give it a `vi.fn()` as its prop.
- **A read hook** (`useFetchTodos`): run it with `renderHook`, wait with
  `waitFor`, and fake the api file with `vi.mock`.
- **An action hook** (`useSaveTodo`): run it with `renderHook`, call `save`
  inside `act`, and fake the api file with `vi.mock`.

## What to test in each file

**`TodoList.test.tsx`** - the component, like a person uses it:
- It shows every todo it receives (`getByText`).
- You type "Buy milk" and click **Add**: `onAdd` was called with `'Buy milk'`.

**`useFetchTodos.test.tsx`** - the read hook:
- The fake answers with todos: after loading, the hook has them, and `error` is `''`.
- The fake fails: after loading, `error` has the message, and `todos` is `[]`.

**`useSaveTodo.test.tsx`** - the action hook:
- The fake works: `save` gives back `true`, and `createTodo` got our todo.
- The fake fails: `save` gives back `false`.

The `vi.mock` lines are already written for you. Both hook test files fake
the **same** api file, so they give the same fake: both functions.

## Every test, the same shape

```tsx
it('does something', async () => {
  // Arrange: prepare - the fake's answer, a vi.fn(), the data
  // Act: draw the component, run the hook, click, save...
  // Assert: expect(...) what should be true now
});
```

If you're stuck, find the lesson that showed that kind of test, and copy its
shape. That's what real developers do too: look at a test next door, and
write the new one the same way.

## Reading the report

When you run, the preview shows **"Tests: 6 passed, 0 failed"** and one line
per test, named `describe › it`, like `useSaveTodo › gives back false when
the server fails`. A ❌ line has the reason under it, in red. Read it: it
says what was expected and what was received.

A good habit: once a test passes, **break the code on purpose** in your head
("what if save always returned true?") and ask: would one of my tests turn
red? If yes, your tests are doing their job.

## Remember

- Test files go **next to** the file they test: `useSaveTodo.test.tsx`.
- Components: **render + userEvent**. Read hooks: **renderHook + waitFor**.
  Action hooks: **renderHook + act**.
- Fake the server with **vi.mock**, and test the success **and** the failure.
- Every test: **Arrange, Act, Assert**.
