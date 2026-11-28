---
id: hooks-callback-effect
title: "useCallback + useEffect: load, and load again"
track: hooks
order: 10
challenge:
  instructions: This app loads the products again and again, forever (watch the Draws counter above the preview - App keeps going up). Wrap reload in useCallback with an empty list, so it loads once at the start, and once more for each click on Refresh.
  files:
    App.jsx: |
      import { useState, useEffect, useCallback } from 'react';

      function App() {
        const [products, setProducts] = useState([]);

        // Loads the products. The Refresh button uses it too.
        async function reload() {
          const response = await fetch('https://api.example.com/products');
          const data = await response.json();
          setProducts(data);
        }

        // Load when App first appears, and whenever reload changes
        useEffect(() => {
          reload();
        }, [reload]);

        return (
          <div>
            <button id="refresh" onClick={reload}>Refresh</button>
            <ul>
              {products.map((product) => <li key={product.id}>{product.name}</li>)}
            </ul>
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
    - main.jsx
    - index.html
  checks:
    - type: element-exists
      selector: li
      count: 3
      label: The list shows the 3 products
    - type: custom
      code: "return window.__previewRequests.filter((request) => request === 'GET /products').length === 1"
      label: The products are loaded exactly once at the start
      message: "reload is a new function every draw, so the effect runs after every draw. Wrap it - const reload = useCallback(async () => { ... }, []);"
    - type: after-click
      selector: "#refresh"
      then:
        type: custom
        code: "return window.__previewRequests.filter((request) => request === 'GET /products').length === 2"
      label: Clicking Refresh loads them exactly one more time (2 loads in total)
      message: The Refresh button should use the same reload function - onClick={reload}.
    - type: no-errors
  hints:
    - Only the first line of the function changes, and its end.
    - "async function reload() { ... } becomes const reload = useCallback(async () => { ... }, []);"
    - The list is empty - [] - because reload only uses setProducts, and React promises setProducts never changes.
  solution:
    App.jsx: |
      import { useState, useEffect, useCallback } from 'react';

      function App() {
        const [products, setProducts] = useState([]);

        // Loads the products. The Refresh button uses it too.
        // useCallback keeps the SAME function every draw, so the effect below runs only once.
        const reload = useCallback(async () => {
          const response = await fetch('https://api.example.com/products');
          const data = await response.json();
          setProducts(data);
        }, []);

        // Load when App first appears, and whenever reload changes
        useEffect(() => {
          reload();
        }, [reload]);

        return (
          <div>
            <button id="refresh" onClick={reload}>Refresh</button>
            <ul>
              {products.map((product) => <li key={product.id}>{product.name}</li>)}
            </ul>
          </div>
        );
      }

      export default App;
quiz:
  - question: The page opens and nobody clicks. How many times are the products loaded?
    code: |
      async function reload() {
        const response = await fetch('https://api.example.com/products');
        setProducts(await response.json());
      }

      useEffect(() => {
        reload();
      }, [reload]);
    options:
      - Once
      - Twice
      - Again and again, forever
    answer: 2
    explanation: Every draw makes a new reload, so the effect's list changes every draw. Each load calls setProducts, which draws again, which loads again.
  - question: Now reload is wrapped in useCallback with []. You open the page and click Refresh twice. How many loads in total?
    options:
      - "1"
      - "2"
      - "3"
      - Forever
    answer: 2
    explanation: One load when the page appears (the effect runs once, because reload stays the same). Then one load per click - 1 + 2 = 3.
  - question: "Why can reload's useCallback list be empty - []?"
    options:
      - Because reload only uses setProducts, and set functions never change
      - Because an empty list means "run after every draw"
      - Because async functions never need a list
    answer: 0
    explanation: The list says what to watch. reload uses fetch and setProducts, and neither ever changes, so there is nothing to watch.
---

# useCallback + useEffect: load, and load again

In the Async track you loaded data with a function **inside** `useEffect`. That
works, but nobody else can use that function. What if you also want a
**Refresh** button that loads the data again?

You need **one** loading function, used in **two** places: by the effect (at the
start) and by the button (on click). Real projects do it like this:

```jsx
const reload = useCallback(async () => {
  const response = await fetch('https://api.example.com/products');
  const data = await response.json();
  setProducts(data);
}, []); // [] - the same function forever

useEffect(() => {
  reload(); // load once, when the component first appears
}, [reload]);

return <button onClick={reload}>Refresh</button>; // load again on click
```

Why is `reload` in the effect's list (the `[reload]` at the end of
`useEffect`)? Because the effect **uses** it. Everything from the component
that an effect uses goes in that list.

## Without useCallback: an endless loop

Now imagine `reload` is a plain `async function reload() { ... }`. Remember the
last lesson: every draw makes a **new** function. Watch:

1. **Draw 1:** React makes `reload` (sheet of paper #1). After the draw, the
   effect runs: it's the first time, so it calls `reload()`. Loading starts.
2. The data arrives. `setProducts(data)` changes the state, so React draws again.
3. **Draw 2:** a **new** `reload` (sheet #2). React compares the effect's list:
   sheet #2 is not sheet #1, so `reload` "changed"! The effect runs again and
   loads again.
4. The data arrives, `setProducts` → **draw 3** → new `reload` → load again...

**Forever.** The page keeps loading the same products, about four times a
second. That's an **endless loop**. In the challenge you can see it: the Draws
counter for App never stops going up.

## With useCallback: once

1. **Draw 1:** React makes `reload` and keeps it. The effect runs and loads.
2. The data arrives, `setProducts` → **draw 2**. `useCallback` gives back the
   **same** `reload` (its list `[]` never changes). The effect's list didn't
   change, so the effect **doesn't** run. Done: one load.
3. You click **Refresh**: the button calls the same `reload`. One more load,
   and one more draw when the data arrives.

Watch the Draws counter after the fix: App stops at ×2 (one empty draw, one
with the list). Then it goes up by one for each click on Refresh.

## Why the empty list?

`reload` only uses `fetch` and `setProducts`. React promises that a `set...`
function **never changes**, so there's nothing to watch: `[]`.

```jsx
// ❌ A new function every draw: the effect runs after every draw
async function reload() { ... }

// ✅ The same function every draw: the effect runs once
const reload = useCallback(async () => { ... }, []);
```

## Remember

- One `reload` function, used by the effect **and** by a Refresh button.
- A function made inside the component and put in an effect's list must come
  from `useCallback`. If not, the effect runs after **every** draw.
- `useCallback(async () => { ... }, [])` - the same function, forever.
