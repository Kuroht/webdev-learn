---
id: realworld-project
title: "Project: a real-world feature"
track: realworld
order: 8
challenge:
  tailwind: true
  instructions: "Build the to-dos feature the real-world way, in TypeScript. Each file says what belongs in it. The list page (/todos) shows the 3 to-dos from https://api.example.com/todos in <li>s, each title a <Link> (id=\"todo-link-1\", ...) to /todos/1, /todos/2... An input (id=\"new-todo\") and the shared <Button> (id=\"add\") POST the new to-do, then reload the list; the Add button is disabled while saving. The detail page (/todos/:id) shows the to-do's title in <h2 id=\"todo-title\">. Classes go in the styles file, with dark mode. Work from the bottom up - types, api, hooks, styles, component, pages, routes."
  files:
    features/todos/types.ts: |
      // The shapes of the to-dos feature.
      //   Todo    - a to-do from the server, like { id: 1, title: 'Learn HTML', done: true }
      //   NewTodo - what we send to save one: only { title }

    features/todos/api/todos.ts: |
      // The API layer of the to-dos feature.
      // Plain typed functions that talk to the server, and nothing else:
      //   getTodos()            - asks https://api.example.com/todos for the list (a Promise of Todo[])
      //   createTodo(newTodo)   - sends a NewTodo to the same address (a Promise of the saved Todo)
      // No React here.

    features/todos/hooks/useFetchTodos.ts: |
      // The read hook of the to-dos feature.
      // Loads the to-dos when it is first used.
      // Returns { todos, isLoading, error, reload }.

    features/todos/hooks/useSaveTodo.ts: |
      // The action hook of the to-dos feature.
      // Does nothing until save(newTodo) is called.
      // Returns { save, isSaving }; save gives back true if it worked, false if not.

    features/todos/hooks/useTodosPage.ts: |
      // The page hook of the list page.
      // 1. ALL hooks first (the read hook, the action hook, the text in the input)
      // 2. Values worked out from the state (like the Add button's text)
      // 3. Handlers (what happens when Add is clicked)
      // 4. Return everything the page needs

    features/todos/styles/todosClass.ts: |
      // The Tailwind classes of the to-dos feature.
      // Named constants, each with a short comment saying where it's used.
      // Every colour gets its partner for dark mode.

    features/todos/components/TodoList.tsx: |
      // A piece of the screen: draws the to-dos it gets through props, one <li> each.
      // Each title is a Link to that to-do's own page.

    features/todos/pages/TodosPage.tsx: |
      // The list page: calls the page hook and draws. No loading or saving code here.
      // Use the shared Button from components/ui for Add.
      function TodosPage() {
        return <h2>My to-dos</h2>;
      }

      export default TodosPage;
    features/todos/pages/TodoPage.tsx: |
      // The page of ONE to-do, at /todos/1, /todos/2...
      // There is no address for one to-do on the server, so use the read hook
      // and find the to-do in the list. Handle an id that matches nothing.
      function TodoPage() {
        return <h2>To-do</h2>;
      }

      export default TodoPage;
    features/todos/routes.tsx: |
      import TodosPage from './pages/TodosPage';

      // The routes of the to-dos feature: which address shows which page.
      // Give the list its type, and add the route of the detail page.
      export const routes = [
        { path: '/todos', element: <TodosPage /> },
      ];
    features/todos/index.ts: |
      // The front door of the to-dos feature: what the rest of the app may import.
      export { routes } from './routes';
    components/ui/Button.tsx: |
      import type { ReactNode } from 'react';

      // SHARED: every feature uses this button, so all buttons in the app look the same.

      // The classes every button has
      const baseButton = 'rounded-md px-4 py-2 text-sm font-semibold text-white disabled:opacity-50';
      // The normal action (info = blue)
      const primaryColours = 'bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500';
      // Something that can't be undone, like deleting (danger = red)
      const dangerColours = 'bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-500';

      type ButtonProps = {
        children: ReactNode;
        onClick?: () => void;
        variant?: 'primary' | 'danger';
        disabled?: boolean;
        id?: string;
      };

      function Button({ children, onClick, variant = 'primary', disabled = false, id }: ButtonProps) {
        let colourClasses = primaryColours;
        if (variant === 'danger') {
          colourClasses = dangerColours;
        }

        return (
          <button id={id} type="button" className={baseButton + ' ' + colourClasses} onClick={onClick} disabled={disabled}>
            {children}
          </button>
        );
      }

      export default Button;
    App.tsx: |
      import { createMemoryRouter, RouterProvider } from 'react-router';
      import type { RouteObject } from 'react-router';
      import { routes as todoRoutes } from './features/todos';

      // Every feature brings its own routes. App puts them all in one list.
      const allRoutes: RouteObject[] = [...todoRoutes];

      // The preview has no address bar, so the router keeps the address in memory.
      const router = createMemoryRouter(allRoutes, { initialEntries: ['/todos'] });

      function App() {
        return <RouterProvider router={router} />;
      }

      export default App;
    main.tsx: |
      import { createRoot } from 'react-dom/client';
      import App from './App';

      createRoot(document.getElementById('root')!).render(<App />);
    index.html: |
      <body>
        <div id="root"></div>
      </body>
  readonly:
    - features/todos/index.ts
    - components/ui/Button.tsx
    - App.tsx
    - main.tsx
    - index.html
  checks:
    - type: element-exists
      selector: li
      count: 3
      label: The list page shows the 3 to-dos from the server
      message: "The chain is - getTodos (api) → useFetchTodos → useTodosPage → TodosPage → <TodoList todos={...} /> → one <li> per to-do."
    - type: element-text
      selector: li
      contains: Learn fetch
      label: "\"Learn fetch\" is in the list"
    - type: after-type
      selector: "#new-todo"
      text: Learn routes
      then:
        type: after-click
        selector: "#add"
        then:
          type: custom
          label: The to-do was sent, then the list was loaded again
          code: "return new Promise((resolve) => window.__previewRealSetTimeout(() => { const requests = window.__previewRequests; const getCount = requests.filter((request) => request === 'GET /todos').length; resolve(requests.includes('POST /todos') && getCount === 2); }, 600));"
      label: "Type a to-do and click Add: it sends a POST, then reloads the list"
      message: "createTodo needs method 'POST'. In the page hook's handleAdd - const worked = await save({ title: newTitle }); - then, if it worked, reload()."
    - type: element-exists
      selector: li
      count: 3
      label: The reloaded list shows again (still 3 - the practice API doesn't really store it)
    - type: after-click
      selector: "#todo-link-3"
      then:
        type: element-text
        selector: "#todo-title"
        text: Learn fetch
      label: "Clicking \"Learn fetch\" opens its own page, with the title in #todo-title"
      message: "Add { path: '/todos/:id', element: <TodoPage /> } to routes.tsx. In TodoPage - useParams<'id'>(), Number(params.id), and find the to-do in the list from useFetchTodos."
    - type: code-includes
      file: features/todos/types.ts
      text: export type Todo
      label: "types - the Todo type"
    - type: code-includes
      file: features/todos/api/todos.ts
      text: Promise<Todo[]>
      label: "api - getTodos returns Promise<Todo[]>"
      message: "Write the return type - export async function getTodos(): Promise<Todo[]> { ... }"
    - type: code-includes
      file: features/todos/api/todos.ts
      text: POST
      label: "api - createTodo sends a POST"
    - type: code-includes
      file: features/todos/hooks/useFetchTodos.ts
      text: getTodos(
      label: "Read hook - useFetchTodos calls getTodos"
    - type: code-includes
      file: features/todos/hooks/useSaveTodo.ts
      text: createTodo(
      label: "Action hook - useSaveTodo calls createTodo"
    - type: code-includes
      file: features/todos/hooks/useTodosPage.ts
      text: useFetchTodos(
      label: "Page hook - useTodosPage uses the read hook"
    - type: code-includes
      file: features/todos/hooks/useTodosPage.ts
      text: useSaveTodo(
      label: "Page hook - useTodosPage uses the action hook"
    - type: code-includes
      file: features/todos/styles/todosClass.ts
      text: "dark:"
      label: "Styles - the styles file has dark mode classes"
    - type: code-includes
      file: features/todos/components/TodoList.tsx
      text: .map(
      label: "Component - TodoList draws the list with map"
    - type: code-includes
      file: features/todos/pages/TodosPage.tsx
      text: useTodosPage()
      label: "List page - TodosPage gets everything from useTodosPage()"
    - type: code-includes
      file: features/todos/pages/TodosPage.tsx
      text: <Button
      label: "List page - Add is the shared Button"
      message: "import Button from '../../../components/ui/Button'; then <Button id=\"add\" onClick={page.handleAdd} disabled={page.isSaving}>"
    - type: code-includes
      file: features/todos/pages/TodosPage.tsx
      text: disabled=
      label: "List page - the Add button is disabled while saving"
    - type: code-includes
      file: features/todos/pages/TodoPage.tsx
      text: useParams
      label: "Detail page - TodoPage reads the id with useParams"
    - type: code-includes
      file: features/todos/routes.tsx
      text: RouteObject
      label: "Routes - typed RouteObject[]"
    - type: no-type-errors
      label: No type errors
      message: "Read the red line and its file. Usual ones - a missing import, a missing export, or a string compared with a number."
  hints:
    - "Copy the shape of the products files from the last lessons - same layers, same code, with todos instead of products. createTodo sends { title }."
    - "Every file needs its imports and exports - useFetchTodos imports { getTodos } from '../api/todos' and type { Todo } from '../types'; the pages import from '../hooks/...', '../styles/todosClass' and '../components/TodoList'."
    - "Page hook - const [newTitle, setNewTitle] = useState(''); and async function handleAdd() { const worked = await save({ title: newTitle }); if (worked) { setNewTitle(''); void reload(); } }"
    - "TodoList's props - type TodoListProps = { todos: Todo[] }; and each item - <li key={todo.id}><Link id={'todo-link-' + todo.id} to={'/todos/' + todo.id}>{todo.title}</Link></li>"
  solution:
    features/todos/types.ts: |
      // The shapes of the to-dos feature.

      // A to-do from the server, like { id: 1, title: 'Learn HTML', done: true }
      export type Todo = {
        id: number;
        title: string;
        done: boolean;
      };

      // What we send to save one: the server adds the id and done
      export type NewTodo = {
        title: string;
      };
    features/todos/api/todos.ts: |
      import type { Todo, NewTodo } from '../types';

      // The API layer of the to-dos feature.
      // Plain typed functions that talk to the server, and nothing else.

      export async function getTodos(): Promise<Todo[]> {
        const response = await fetch('https://api.example.com/todos');
        // A failed answer is not an error for fetch, so we throw one ourselves
        if (!response.ok) {
          throw new Error('Could not load the to-dos');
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
          throw new Error('Could not save the to-do');
        }
        return await response.json();
      }
    features/todos/hooks/useFetchTodos.ts: |
      import { useState, useEffect, useCallback } from 'react';
      import { getTodos } from '../api/todos';
      import type { Todo } from '../types';

      // The read hook of the to-dos feature.
      // Loads the to-dos when it is first used.
      export function useFetchTodos() {
        const [todos, setTodos] = useState<Todo[]>([]);
        const [isLoading, setIsLoading] = useState(true);
        const [error, setError] = useState('');

        // useCallback keeps the same reload between draws, so the effect below runs only once
        const reload = useCallback(async () => {
          setIsLoading(true);
          setError('');
          try {
            const data = await getTodos();
            setTodos(data);
          } catch (loadError) {
            setTodos([]);
            setError('Could not load the to-dos');
          } finally {
            setIsLoading(false);
          }
        }, []);

        useEffect(() => {
          // void: we start the loading, but don't wait for it here
          void reload();
        }, [reload]);

        return { todos, isLoading, error, reload };
      }
    features/todos/hooks/useSaveTodo.ts: |
      import { useState, useCallback } from 'react';
      import { createTodo } from '../api/todos';
      import type { NewTodo } from '../types';

      // The action hook of the to-dos feature.
      // Does nothing until save(newTodo) is called.
      export function useSaveTodo() {
        const [isSaving, setIsSaving] = useState(false);

        // Returns true if it worked and false if not, so the page decides what comes next
        const save = useCallback(async (newTodo: NewTodo): Promise<boolean> => {
          setIsSaving(true);
          try {
            await createTodo(newTodo);
            return true;
          } catch (saveError) {
            return false;
          } finally {
            // Runs even after a return: the button never stays stuck on "Adding..."
            setIsSaving(false);
          }
        }, []);

        return { save, isSaving };
      }
    features/todos/hooks/useTodosPage.ts: |
      import { useState } from 'react';
      import { useFetchTodos } from './useFetchTodos';
      import { useSaveTodo } from './useSaveTodo';

      // The page hook of the list page: everything TodosPage needs.
      export function useTodosPage() {
        // 1. ALL hooks first
        const { todos, isLoading, error, reload } = useFetchTodos();
        const { save, isSaving } = useSaveTodo();
        const [newTitle, setNewTitle] = useState('');

        // 2. Values worked out from the state
        let addButtonText = 'Add';
        if (isSaving) {
          addButtonText = 'Adding...';
        }

        // 3. Handlers
        async function handleAdd() {
          if (newTitle === '') {
            return;
          }
          const worked = await save({ title: newTitle });
          if (!worked) {
            return;
          }
          setNewTitle('');
          // Ask the server again, so the list shows what is really stored
          void reload();
        }

        // 4. Everything the page needs
        return { todos, isLoading, error, newTitle, setNewTitle, isSaving, addButtonText, handleAdd };
      }
    features/todos/styles/todosClass.ts: |
      // The Tailwind classes of the to-dos feature.
      // Named constants, each with a short comment saying where it's used.
      // Every colour gets its partner for dark mode.

      // The whole page, on both pages
      export const pageWrapper = 'min-h-screen bg-gray-50 p-6 dark:bg-gray-950';

      // The big heading of a page
      export const pageTitle = 'mb-4 text-2xl font-bold text-gray-900 dark:text-white';

      // The input and the Add button, side by side
      export const addRow = 'mb-4 flex gap-2';

      // The text box for a new to-do
      export const textInput = 'flex-1 rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 dark:border-gray-600 dark:bg-gray-800 dark:text-white';

      // The <ul> that holds the to-dos
      export const todoList = 'grid gap-2';

      // One to-do in the list
      export const todoItem = 'flex items-center justify-between rounded-lg border border-gray-200 bg-white p-3 dark:border-gray-700 dark:bg-gray-900';

      // A link to another page (info = blue)
      export const link = 'font-semibold text-blue-500 hover:underline dark:text-blue-400';

      // The "Done" label (success = emerald)
      export const doneBadge = 'rounded bg-emerald-500 px-2 py-1 text-xs font-bold text-white dark:bg-emerald-600';

      // Quiet grey text: "Loading...", "Not done yet"
      export const mutedText = 'mb-4 text-gray-600 dark:text-gray-300';

      // The error message (danger = red)
      export const errorText = 'mb-4 text-red-500 dark:text-red-400';
    features/todos/components/TodoList.tsx: |
      import { Link } from 'react-router';
      import type { Todo } from '../types';
      import { todoList, todoItem, link, doneBadge } from '../styles/todosClass';

      type TodoListProps = {
        todos: Todo[];
      };

      // A piece of the screen: draws the to-dos it gets through props, one <li> each.
      function TodoList({ todos }: TodoListProps) {
        return (
          <ul className={todoList}>
            {todos.map((todo) => (
              <li key={todo.id} className={todoItem}>
                {/* Each title is a Link to that to-do's own page */}
                <Link id={'todo-link-' + todo.id} to={'/todos/' + todo.id} className={link}>
                  {todo.title}
                </Link>
                {todo.done && <span className={doneBadge}>Done</span>}
              </li>
            ))}
          </ul>
        );
      }

      export default TodoList;
    features/todos/pages/TodosPage.tsx: |
      import { useTodosPage } from '../hooks/useTodosPage';
      import TodoList from '../components/TodoList';
      import Button from '../../../components/ui/Button';
      import { pageWrapper, pageTitle, addRow, textInput, mutedText, errorText } from '../styles/todosClass';

      // The list page: calls the page hook and draws. No loading or saving code here.
      function TodosPage() {
        const page = useTodosPage();

        return (
          <div className={pageWrapper}>
            <h2 className={pageTitle}>My to-dos</h2>
            <div className={addRow}>
              <input
                id="new-todo"
                className={textInput}
                placeholder="New to-do"
                value={page.newTitle}
                onChange={(event) => page.setNewTitle(event.target.value)}
              />
              <Button id="add" onClick={page.handleAdd} disabled={page.isSaving}>{page.addButtonText}</Button>
            </div>
            {page.isLoading && <p className={mutedText}>Loading...</p>}
            {page.error !== '' && <p className={errorText}>{page.error}</p>}
            {!page.isLoading && <TodoList todos={page.todos} />}
          </div>
        );
      }

      export default TodosPage;
    features/todos/pages/TodoPage.tsx: |
      import { Link, useParams } from 'react-router';
      import { useFetchTodos } from '../hooks/useFetchTodos';
      import { pageWrapper, pageTitle, mutedText, link } from '../styles/todosClass';

      // The page of ONE to-do, at /todos/1, /todos/2...
      function TodoPage() {
        const { todos, isLoading } = useFetchTodos();
        // The id in the address is text, like '3', so we turn it into a number
        const params = useParams<'id'>();
        const todoId = Number(params.id);

        // Wait for the list first, or we'd say "not found" while it's still loading
        if (isLoading) {
          return <p className={mutedText}>Loading...</p>;
        }

        // There is no address for one to-do on the server, so we find it in the list
        const todo = todos.find((item) => item.id === todoId);

        if (todo === undefined) {
          return (
            <div className={pageWrapper}>
              <h2 id="todo-title" className={pageTitle}>To-do not found</h2>
              <Link id="back" to="/todos" className={link}>← All to-dos</Link>
            </div>
          );
        }

        let statusText = 'Not done yet';
        if (todo.done) {
          statusText = 'Done';
        }

        return (
          <div className={pageWrapper}>
            <h2 id="todo-title" className={pageTitle}>{todo.title}</h2>
            <p className={mutedText}>{statusText}</p>
            <Link id="back" to="/todos" className={link}>← All to-dos</Link>
          </div>
        );
      }

      export default TodoPage;
    features/todos/routes.tsx: |
      import type { RouteObject } from 'react-router';
      import TodosPage from './pages/TodosPage';
      import TodoPage from './pages/TodoPage';

      // The routes of the to-dos feature: which address shows which page.
      export const routes: RouteObject[] = [
        { path: '/todos', element: <TodosPage /> },
        // :id matches /todos/1, /todos/2, ...
        { path: '/todos/:id', element: <TodoPage /> },
      ];
quiz:
  - question: "A bug: the server sends the right to-dos, but the \"Done\" label shows on the wrong ones. Which folder do you open first?"
    options:
      - components/ - the drawing of the list
      - api/ - the server calls
      - routes.tsx - the addresses
    answer: 0
    explanation: Each layer has one job. How things look on screen is the component's job, so that's where to start. A wrong answer from the server would point to api/.
  - question: "TodoPage is at /todos/3. Where does it get the to-do from?"
    options:
      - From the read hook's list - it finds the one whose id is Number(params.id)
      - From GET /todos/3
      - From the list page, which passes it as a prop
    answer: 0
    explanation: The practice API has no address for one to-do, so the detail page uses useFetchTodos and finds it in the list. The router draws pages on their own - they don't get props from each other.
  - question: Why is Add a <Button> from components/ui, and not a <button> made in TodosPage?
    options:
      - So it looks like every other button in the app, dark mode included
      - Because a plain <button> can't be disabled
      - Because TypeScript doesn't allow <button> in .tsx files
    answer: 0
    explanation: A plain <button> works too, but then this feature has its own look. The shared Button keeps the whole app the same, and is fixed in one place.
---

# Project: a real-world feature

Time to build a whole feature **the way real projects do**, from an empty
folder: a to-dos feature with a list page and a page for each to-do.

Nothing new here. Every piece is something you did in this track. The goal is
to put them **together**, each in its place.

## The map

```
features/todos/
  types.ts                ← Todo, NewTodo
  api/todos.ts            ← getTodos(): Promise<Todo[]>, createTodo(newTodo)
  hooks/useFetchTodos.ts  ← read hook: { todos, isLoading, error, reload }
  hooks/useSaveTodo.ts    ← action hook: { save, isSaving }
  hooks/useTodosPage.ts   ← page hook: everything the list page needs
  styles/todosClass.ts    ← class constants, with dark mode
  components/TodoList.tsx ← draws the list, gets todos through props
  pages/TodosPage.tsx     ← /todos: the list + the Add form
  pages/TodoPage.tsx      ← /todos/:id: one to-do
  routes.tsx              ← the two routes, RouteObject[]
  index.ts                ← the front door: exports routes (ready)
components/ui/Button.tsx  ← shared, ready-made
```

## Work from the bottom up

Each layer only uses the layers **below** it. So build them in this order,
and every file you write can already use the ones before:

1. **types.ts** - the shapes first. Everything else uses them.
2. **api/todos.ts** - two typed functions. `getTodos` returns
   `Promise<Todo[]>`; `createTodo` POSTs `{ title }`.
3. **hooks** - the read hook, the action hook, then the page hook that uses both.
4. **styles/todosClass.ts** - a constant for each kind of thing on screen.
   Every colour with its `dark:` partner; colours by meaning.
5. **components/TodoList.tsx** - typed props: `{ todos: Todo[] }`. Each title
   is a `<Link>` to `'/todos/' + todo.id`.
6. **pages** - TodosPage calls `useTodosPage()` and draws, with the shared
   `<Button>` for Add. TodoPage reads `useParams<'id'>()`.
7. **routes.tsx** - add the detail route and the `RouteObject[]` type.

The list page draws "My to-dos" until you're done. That's normal: the screen
only fills up once the whole chain is connected.

## The detail page has no API of its own

The practice API has `GET /todos` but **no** `GET /todos/3`. So TodoPage does
what ProductPage did: it uses the **read hook** and **finds** the to-do whose
id is `Number(params.id)`. Don't forget the two other cases: still loading,
and an id that matches nothing.

## What happens, step by step

1. The app starts at `/todos`. The router draws TodosPage.
2. `useTodosPage` calls `useFetchTodos`: `GET /todos`, "Loading...", then 3 `<li>`s.
3. You type "Learn routes" and click **Add**: `save` POSTs it, the button says
   "Adding..." and is disabled. It worked, so the page hook calls `reload()`:
   a second `GET /todos`. (Still 3: the practice API doesn't really store it.)
4. You click **Learn fetch**: the address becomes `/todos/3`, the router draws
   TodoPage, which loads the list, finds id 3, and shows "Learn fetch".

## Remember

- A real feature = **types, api, hooks, styles, components, pages, routes**, one
  job per file, and an `index.ts` front door.
- Build from the **bottom up**: each layer uses only the ones below it.
- Use the **shared** components, and give every colour its **dark** partner.
