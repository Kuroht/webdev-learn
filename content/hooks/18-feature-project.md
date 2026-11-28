---
id: hooks-feature-project
title: "Project: a to-dos feature"
track: hooks
order: 18
challenge:
  instructions: "Build the to-dos feature, one layer per file (each file says what belongs in it). The page must show the 3 to-dos from https://api.example.com/todos in <li>s, with className=\"done\" on the ones that are done. An input (id=\"new-todo\") and an Add button (id=\"add\") POST the new to-do, then reload the list. The Add button is disabled while saving. Work from the bottom up - api, read hook, action hook, page hook, component, page."
  files:
    features/todos/api/todos.js: |
      // The API layer of the to-dos feature.
      // Plain functions that talk to the server, and nothing else:
      //   getTodos()       - asks https://api.example.com/todos for the list
      //   createTodo(todo) - sends a new to-do ({ title }) to the same address
      // No React here.

    features/todos/hooks/useFetchTodos.js: |
      // The read hook of the to-dos feature.
      // Loads the to-dos when the page appears.
      // Returns { todos, isLoading, error, reload }.

    features/todos/hooks/useSaveTodo.js: |
      // The action hook of the to-dos feature.
      // Does nothing until save(todo) is called.
      // Returns { save, isSaving }; save gives back true if it worked, false if not.

    features/todos/hooks/useTodosPage.js: |
      // The page hook of the to-dos feature.
      // 1. ALL hooks first (the read hook, the action hook, the page's own state)
      // 2. Values worked out from the state (if any)
      // 3. Handlers (what happens when Add is clicked)
      // 4. Return everything the page needs

    features/todos/components/TodoList.jsx: |
      // A piece of the screen: draws the to-dos it gets through props.
      // A done to-do gets className="done".

    features/todos/pages/TodosPage.jsx: |
      // The page: calls the page hook and draws. No loading or saving code here.
      function TodosPage() {
        return <h2>My to-dos</h2>;
      }

      export default TodosPage;
    features/todos/index.js: |
      // The front door of the to-dos feature: what the rest of the app may import.
      export { default as TodosPage } from './pages/TodosPage';
    App.jsx: |
      import { TodosPage } from './features/todos';

      function App() {
        return (
          <div>
            <h1>To-do app</h1>
            <TodosPage />
          </div>
        );
      }

      export default App;
    main.jsx: |
      import { createRoot } from 'react-dom/client';
      import App from './App';

      createRoot(document.getElementById('root')).render(<App />);
    index.html: |
      <body>
        <div id="root"></div>
      </body>
  readonly:
    - features/todos/index.js
    - App.jsx
    - main.jsx
    - index.html
  checks:
    - type: element-exists
      selector: li
      count: 3
      label: The page shows the 3 to-dos from the server
      message: "The chain is - getTodos (api) → useFetchTodos → useTodosPage → TodosPage → <TodoList todos={...} /> → one <li> per to-do."
    - type: element-text
      selector: li
      contains: Learn fetch
      label: "\"Learn fetch\" is in the list"
    - type: element-exists
      selector: li.done
      count: 2
      label: The 2 done to-dos have the class "done"
      message: "In TodoList - className={todo.done ? 'done' : ''} on each <li>."
    - type: after-type
      selector: "#new-todo"
      text: Learn hooks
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
    - type: code-includes
      file: features/todos/api/todos.js
      text: POST
      label: "api - createTodo sends a POST"
    - type: code-includes
      file: features/todos/hooks/useFetchTodos.js
      text: getTodos(
      label: "Read hook - useFetchTodos calls getTodos"
    - type: code-includes
      file: features/todos/hooks/useSaveTodo.js
      text: createTodo(
      label: "Action hook - useSaveTodo calls createTodo"
    - type: code-includes
      file: features/todos/hooks/useTodosPage.js
      text: useFetchTodos(
      label: "Page hook - useTodosPage uses the read hook"
    - type: code-includes
      file: features/todos/hooks/useTodosPage.js
      text: useSaveTodo(
      label: "Page hook - useTodosPage uses the action hook"
    - type: code-includes
      file: features/todos/components/TodoList.jsx
      text: .map(
      label: "Component - TodoList draws the list with map"
    - type: code-includes
      file: features/todos/pages/TodosPage.jsx
      text: useTodosPage()
      label: "Page - TodosPage gets everything from useTodosPage()"
    - type: code-includes
      file: features/todos/pages/TodosPage.jsx
      text: <TodoList
      label: "Page - TodosPage draws the TodoList component"
    - type: code-includes
      file: features/todos/pages/TodosPage.jsx
      text: disabled=
      label: "Page - the Add button can be disabled (while saving)"
      message: "Give the Add button disabled={page.isSaving}."
    - type: no-errors
  hints:
    - "Copy the shape of the products feature from the last lessons - same files, same code, with todos instead of products. createTodo sends { title }."
    - "Every file needs its imports - useFetchTodos imports { getTodos } from '../api/todos'; useTodosPage imports the two hooks from './useFetchTodos' and './useSaveTodo'; the page imports TodoList from '../components/TodoList'."
    - "Don't forget export - export async function getTodos(), export function useFetchTodos(), ... and export default TodoList; at the end of the component."
    - "Page hook - const [newTitle, setNewTitle] = useState(''); and async function handleAdd() { const worked = await save({ title: newTitle }); if (worked) { setNewTitle(''); reload(); } }"
  solution:
    features/todos/api/todos.js: |
      // The API layer of the to-dos feature.
      // Plain functions that talk to the server, and nothing else:
      //   getTodos()       - asks https://api.example.com/todos for the list
      //   createTodo(todo) - sends a new to-do ({ title }) to the same address
      // No React here.

      export async function getTodos() {
        const response = await fetch('https://api.example.com/todos');
        // A failed answer is not an error for fetch, so we throw one ourselves
        if (!response.ok) {
          throw new Error('Could not load the to-dos');
        }
        return await response.json();
      }

      export async function createTodo(todo) {
        const response = await fetch('https://api.example.com/todos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(todo),
        });
        if (!response.ok) {
          throw new Error('Could not save the to-do');
        }
        return await response.json();
      }
    features/todos/hooks/useFetchTodos.js: |
      import { useState, useEffect, useCallback } from 'react';
      import { getTodos } from '../api/todos';

      // The read hook of the to-dos feature.
      // Loads the to-dos when the page appears.
      // Returns { todos, isLoading, error, reload }.
      export function useFetchTodos() {
        const [todos, setTodos] = useState([]);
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
            setError(loadError.message);
          } finally {
            setIsLoading(false);
          }
        }, []);

        useEffect(() => {
          reload();
        }, [reload]);

        return { todos, isLoading, error, reload };
      }
    features/todos/hooks/useSaveTodo.js: |
      import { useState, useCallback } from 'react';
      import { createTodo } from '../api/todos';

      // The action hook of the to-dos feature.
      // Does nothing until save(todo) is called.
      // Returns { save, isSaving }; save gives back true if it worked, false if not.
      export function useSaveTodo() {
        const [isSaving, setIsSaving] = useState(false);

        const save = useCallback(async (todo) => {
          setIsSaving(true);
          try {
            await createTodo(todo);
            return true;
          } catch (saveError) {
            return false;
          } finally {
            // Runs even after a return: the button never stays disabled
            setIsSaving(false);
          }
        }, []);

        return { save, isSaving };
      }
    features/todos/hooks/useTodosPage.js: |
      import { useState } from 'react';
      import { useFetchTodos } from './useFetchTodos';
      import { useSaveTodo } from './useSaveTodo';

      // The page hook of the to-dos feature.
      export function useTodosPage() {
        // 1. ALL hooks first, no returns above this block
        const { todos, isLoading, error, reload } = useFetchTodos();
        const { save, isSaving } = useSaveTodo();
        const [newTitle, setNewTitle] = useState('');
        const [message, setMessage] = useState('');

        // 2. Values worked out from the state: none needed here

        // 3. Handlers
        async function handleAdd() {
          // An empty title is not a to-do
          if (newTitle.trim() === '') {
            return;
          }
          const worked = await save({ title: newTitle });
          if (!worked) {
            setMessage('Could not add the to-do.');
            return;
          }
          setMessage('');
          setNewTitle('');
          reload();
        }

        // 4. Everything the page needs
        return {
          todos,
          isLoading,
          error,
          newTitle,
          setNewTitle,
          message,
          isSaving,
          handleAdd,
        };
      }
    features/todos/components/TodoList.jsx: |
      // A piece of the screen: draws the to-dos it gets through props.
      // A done to-do gets className="done".
      function TodoList(props) {
        return (
          <ul>
            {props.todos.map((todo) => (
              <li key={todo.id} className={todo.done ? 'done' : ''}>
                {todo.done && '✓ '}{todo.title}
              </li>
            ))}
          </ul>
        );
      }

      export default TodoList;
    features/todos/pages/TodosPage.jsx: |
      import TodoList from '../components/TodoList';
      import { useTodosPage } from '../hooks/useTodosPage';

      // The page: calls the page hook and draws. No loading or saving code here.
      function TodosPage() {
        const page = useTodosPage();

        let addButtonText = 'Add';
        if (page.isSaving) {
          addButtonText = 'Adding...';
        }

        return (
          <div>
            <h2>My to-dos</h2>
            <input id="new-todo" placeholder="New to-do" value={page.newTitle} onChange={(event) => page.setNewTitle(event.target.value)} />
            <button id="add" onClick={page.handleAdd} disabled={page.isSaving}>{addButtonText}</button>
            {page.message && <p className="error">{page.message}</p>}

            {page.isLoading && <p>Loading...</p>}
            {page.error && <p className="error">{page.error}</p>}
            {!page.isLoading && <TodoList todos={page.todos} />}
          </div>
        );
      }

      export default TodosPage;
quiz:
  - question: The list stays on "Loading..." forever. Which file do you open first?
    options:
      - hooks/useFetchTodos.js
      - components/TodoList.jsx
      - index.js
    answer: 0
    explanation: The read hook owns isLoading, and turns it off in finally. The component only draws what it gets.
  - question: Which file should call createTodo?
    options:
      - useSaveTodo.js (the action hook)
      - TodoList.jsx (the component)
      - TodosPage.jsx (the page)
    answer: 0
    explanation: The action hook calls the api and tracks isSaving. The page hook calls save, and the page and component only draw.
  - question: Which of these never shows up in the Draws counter?
    options:
      - TodosPage
      - TodoList
      - useTodosPage
    answer: 2
    explanation: The counter counts components. useTodosPage is a hook, so it runs inside TodosPage's draw and has no count of its own.
---

# Project: a to-dos feature

Time to build a whole feature on your own: a to-do list that loads from the
server and lets you add a new to-do. No new ideas today, only the pieces from
the last four lessons, put together.

The front door (`index.js`) and an empty page are ready. Every other file
starts with a comment saying what belongs in it.

## The map

```
features/todos/
  api/todos.js              ← getTodos(), createTodo(todo)
  hooks/useFetchTodos.js    ← read hook:   { todos, isLoading, error, reload }
  hooks/useSaveTodo.js      ← action hook: { save, isSaving }
  hooks/useTodosPage.js     ← page hook:   everything the page needs
  components/TodoList.jsx   ← draws the list it gets via props
  pages/TodosPage.jsx       ← calls useTodosPage(), draws
  index.js                  ← the front door (done)
```

Why this shape? Each file has one job, so when something goes wrong, the map
tells you which file to open. Stuck on "Loading..."? The read hook. The Add
button never switches off? The action hook, or the page.

## Build it from the bottom up

Like a house: foundations first, roof last. Each layer only uses the layers
below it, so you can build them in order:

1. **api** - `getTodos()` and `createTodo(todo)`. Plain `fetch`, throw if
   `!response.ok`.
2. **Read hook** - `useFetchTodos`: state, `reload` in `useCallback` with
   try/catch/finally, `useEffect(() => { reload(); }, [reload])`.
3. **Action hook** - `useSaveTodo`: `isSaving`, and a `save` that returns true
   or false.
4. **Page hook** - `useTodosPage`: hooks first, then `handleAdd`, then one
   `return`.
5. **Component** - `TodoList`: one `<li>` per to-do, `className="done"` when
   it's done.
6. **Page** - `TodosPage`: `const page = useTodosPage();`, the input, the Add
   button and `<TodoList todos={page.todos} />`.

## Keep each layer in its lane

```jsx
// ❌ A component that loads its own data: hard to find, hard to reuse
function TodoList() {
  useEffect(() => { fetch('https://api.example.com/todos')... }, []);
}

// ✅ The component only draws what it is given
function TodoList(props) {
  return <ul>{props.todos.map((todo) => <li key={todo.id}>{todo.title}</li>)}</ul>;
}
```

## What happens when you click Add

1. `handleAdd` (page hook) calls `save({ title: newTitle })` (action hook).
2. `setIsSaving(true)` → **draw**: the Add button is disabled.
3. `createTodo` (api) sends the POST. It works: `finally` turns `isSaving`
   off, and `save` gives back `true`.
4. `handleAdd` clears the input and calls `reload()` (read hook).
5. **Draw**: "Loading...". The list arrives → **draw**: the fresh list.

As in the last lessons, the practice API doesn't really store the new to-do:
after the reload you still see 3. With a real server, it would be there.

In the Draws counter you'll see App, TodosPage and TodoList, but none of your
hooks. A hook is not a component: it runs inside TodosPage's draw.

## Remember

- A feature = **api** → **read/action hooks** → **page hook** → **components** → **page**.
- Build from the bottom up; each layer only uses the layers below it.
- When something breaks, the map tells you which file to open.
