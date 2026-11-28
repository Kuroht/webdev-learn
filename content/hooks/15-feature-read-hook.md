---
id: hooks-feature-read-hook
title: "A read hook: useFetchProducts"
track: hooks
order: 15
challenge:
  instructions: "Move the loading out of the page into hooks/useFetchProducts.js. The hook returns { products, isLoading, error, reload }, with reload in useCallback and try/catch/finally. In the page, show <p>Loading...</p> while loading, the list after, and a Refresh button (id=\"refresh\") that calls reload."
  files:
    features/products/hooks/useFetchProducts.js: |
      import { useState, useEffect, useCallback } from 'react';
      import { getProducts } from '../api/products';

      // The read hook of the products feature.
      // It loads the products when the page appears, and gives back
      // the list, whether it is still loading, any error, and a way to load again.

    features/products/pages/ProductsPage.jsx: |
      import { useState, useEffect } from 'react';
      import { getProducts } from '../api/products';

      function ProductsPage() {
        const [products, setProducts] = useState([]);

        useEffect(() => {
          async function load() {
            const data = await getProducts();
            setProducts(data);
          }
          load();
        }, []);

        return (
          <div>
            <ul>
              {products.map((product) => <li key={product.id}>{product.name} - {product.price} €</li>)}
            </ul>
          </div>
        );
      }

      export default ProductsPage;
    features/products/api/products.js: |
      // The API layer of the products feature.
      // Only plain functions that talk to the server go in this file.

      export async function getProducts() {
        const response = await fetch('https://api.example.com/products');
        // A failed answer is not an error for fetch, so we throw one ourselves
        if (!response.ok) {
          throw new Error('Could not load the products');
        }
        return await response.json();
      }
    features/products/index.js: |
      // The front door of the products feature: what the rest of the app may import.
      export { default as ProductsPage } from './pages/ProductsPage';
    App.jsx: |
      import { ProductsPage } from './features/products';

      function App() {
        return (
          <div>
            <h1>Products</h1>
            <ProductsPage />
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
    - features/products/api/products.js
    - features/products/index.js
    - App.jsx
    - main.jsx
    - index.html
  checks:
    - type: element-exists
      selector: li
      count: 3
      label: The page shows the 3 products
      message: Return products from the hook, and draw them in the page with products.map.
    - type: after-click
      selector: "#refresh"
      then:
        type: custom
        label: The server was asked twice
        code: "return window.__previewRequests.filter((request) => request === 'GET /products').length === 2;"
      label: Clicking Refresh loads the products again (2 requests in total)
      message: "The products should load once when the page appears, and once more per click. Give the button onClick={reload}, and check the effect has [reload] at the end."
    - type: element-exists
      selector: li
      count: 3
      label: After Refresh, the 3 products are back
      message: In finally, set isLoading back to false, so the list shows again.
    - type: code-includes
      file: features/products/hooks/useFetchProducts.js
      text: useCallback(
      label: The hook keeps reload the same with useCallback
      message: "Wrap reload in useCallback - const reload = useCallback(async () => { ... }, []);"
    - type: code-includes
      file: features/products/hooks/useFetchProducts.js
      text: finally
      label: The hook turns isLoading off in finally
      message: Use try/catch/finally, and call setIsLoading(false) in finally.
    - type: code-includes
      file: features/products/pages/ProductsPage.jsx
      text: useFetchProducts
      label: The page uses the useFetchProducts hook
      message: "In the page - import { useFetchProducts } from '../hooks/useFetchProducts'; - and call it at the top."
    - type: code-includes
      file: features/products/pages/ProductsPage.jsx
      text: Loading...
      label: The page shows "Loading..." while it waits
    - type: no-errors
  hints:
    - "The hook starts with three states - products ([]), isLoading (true) and error ('')."
    - "const reload = useCallback(async () => { setIsLoading(true); try { ... } catch (loadError) { ... } finally { setIsLoading(false); } }, []);"
    - "Then, in the hook - useEffect(() => { reload(); }, [reload]); - and at the end - return { products, isLoading, error, reload };"
    - "In the page - const { products, isLoading, error, reload } = useFetchProducts(); - then {isLoading && <p>Loading...</p>} and <button id=\"refresh\" onClick={reload}>Refresh</button>"
  solution:
    features/products/hooks/useFetchProducts.js: |
      import { useState, useEffect, useCallback } from 'react';
      import { getProducts } from '../api/products';

      // The read hook of the products feature.
      // It loads the products when the page appears, and gives back
      // the list, whether it is still loading, any error, and a way to load again.
      export function useFetchProducts() {
        const [products, setProducts] = useState([]);
        const [isLoading, setIsLoading] = useState(true);
        const [error, setError] = useState('');

        // useCallback keeps the same reload between draws, so the effect below runs only once
        const reload = useCallback(async () => {
          setIsLoading(true);
          setError('');
          try {
            const data = await getProducts();
            setProducts(data);
          } catch (loadError) {
            setProducts([]);
            setError(loadError.message);
          } finally {
            // Success or failure: we are not loading anymore
            setIsLoading(false);
          }
        }, []);

        useEffect(() => {
          reload();
        }, [reload]);

        return { products, isLoading, error, reload };
      }
    features/products/pages/ProductsPage.jsx: |
      import { useFetchProducts } from '../hooks/useFetchProducts';

      function ProductsPage() {
        const { products, isLoading, error, reload } = useFetchProducts();

        return (
          <div>
            <button id="refresh" onClick={reload}>Refresh</button>
            {isLoading && <p>Loading...</p>}
            {error && <p className="error">{error}</p>}
            {!isLoading && (
              <ul>
                {products.map((product) => <li key={product.id}>{product.name} - {product.price} €</li>)}
              </ul>
            )}
          </div>
        );
      }

      export default ProductsPage;
quiz:
  - question: The page opens and nobody clicks. How many times does ProductsPage draw?
    options:
      - "1"
      - "2"
      - "4"
    answer: 1
    explanation: Draw 1 shows "Loading...". When the products arrive, setProducts and setIsLoading(false) are grouped into one more draw, with the list.
  - question: The server fails. What does the page show?
    code: |
      const reload = useCallback(async () => {
        setIsLoading(true);
        try {
          setProducts(await getProducts());
          setIsLoading(false);
        } catch (loadError) {
          setError(loadError.message);
        }
      }, []);
    options:
      - The error, and no "Loading..."
      - The error, and "Loading..." forever
      - A red crash
    answer: 1
    explanation: When getProducts throws, the line setIsLoading(false) is skipped. Putting it in finally makes it run after success AND after failure.
  - question: What does a read hook like useFetchProducts give back?
    options:
      - "{ products, isLoading, error, reload }"
      - "{ save, isSaving }"
      - Only the products
    answer: 0
    explanation: The data, whether it's still loading, what went wrong, and a way to load again. { save, isSaving } is what an action hook gives back (next lesson).
---

# A read hook: useFetchProducts

Last lesson, the server call moved to `api/`. But look at the page: it still
has `useState`, `useEffect`, a `load` function... and no loading message, no
error, no way to load again. Adding all that would make the page long and
messy.

Think of a waiter. You don't walk into the kitchen to cook your soup. You ask
the waiter, and the waiter brings it, and tells you "it's coming" while you
wait. A **read hook** is that waiter: the page asks, the hook does the work.

## The shape of a read hook

A **read hook** loads data when the page appears. By habit its name is
`useFetch` + what it loads. It always gives back the same four things:

- the **data** (`products`),
- **`isLoading`** - `true` while waiting for the server,
- **`error`** - what went wrong (`''` when all is fine),
- **`reload`** - a function to load again (after a save, or a Refresh button).

```js
export function useFetchProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // true: we load straight away
  const [error, setError] = useState('');           // '' means no error

  const reload = useCallback(async () => {
    setIsLoading(true);
    setError('');                   // start clean
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (loadError) {
      setProducts([]);              // it failed: an empty list...
      setError(loadError.message);  // ...and the reason, for the page to show
    } finally {
      setIsLoading(false);          // runs after try OR catch: never stuck loading
    }
  }, []);

  useEffect(() => { reload(); }, [reload]); // load when the page appears
  return { products, isLoading, error, reload };
}
```

**`finally`** runs at the end whether it worked or failed. That's the safe
place to turn `isLoading` off.

## Why useCallback?

The effect needs `reload` in its list. A normal function is **new on every
draw**, so the effect would run after every draw: load, draw, load, draw...
forever. `useCallback(..., [])` keeps the **same** `reload` every time, so the
effect runs only once.

## What React does, step by step

1. **Draw 1.** The hook starts: `products` is `[]`, `isLoading` is `true`.
   The page shows "Loading...".
2. After the draw, the effect runs `reload()`. The request is on its way.
3. The products arrive: `setProducts(...)`, then `finally` sets `isLoading`
   to `false`. React groups these two changes into **one** draw.
4. **Draw 2.** The page shows the list.
5. You click **Refresh**: `reload()` runs again, `isLoading` becomes `true`
   (draw 3: "Loading..."), the products arrive (draw 4: the list).

Watch the Draws counter: ProductsPage stops at ×2 after loading, and each
click on Refresh adds 2. `useFetchProducts` is not in the counter: a hook is
not a component, it runs inside ProductsPage's draw.

## The page gets short

```jsx
// ✅ One line gives the page everything it needs
const { products, isLoading, error, reload } = useFetchProducts();
```

The page no longer knows *how* products are loaded. It only draws. And any
other page can use the same hook.

## Remember

- A **read hook** loads on its own and returns `{ products, isLoading, error, reload }`.
- `reload` goes in **useCallback**, and the effect is `useEffect(() => { reload(); }, [reload])`.
- Turn `isLoading` off in **finally**, so it's never stuck on "Loading...".
