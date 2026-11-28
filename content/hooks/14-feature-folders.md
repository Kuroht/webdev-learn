---
id: hooks-feature-folders
title: Organising code by feature
track: hooks
order: 14
challenge:
  instructions: "The products page calls fetch itself. Move the server call into features/products/api/products.js - write export async function getProducts() there (it returns the array, and throws if the answer isn't ok). Then import getProducts in the page and use it instead of fetch."
  files:
    features/products/api/products.js: |
      // The API layer of the products feature.
      // Only plain functions that talk to the server go in this file.
      // No React here: no useState, no useEffect, no JSX.

    features/products/pages/ProductsPage.jsx: |
      import { useState, useEffect } from 'react';

      function ProductsPage() {
        const [products, setProducts] = useState([]);

        useEffect(() => {
          async function load() {
            // This page talks to the server itself. Move these lines to the api file!
            const response = await fetch('https://api.example.com/products');
            const data = await response.json();
            setProducts(data);
          }
          load();
        }, []);

        return (
          <ul>
            {products.map((product) => <li key={product.id}>{product.name} - {product.price} €</li>)}
          </ul>
        );
      }

      export default ProductsPage;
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
    - features/products/index.js
    - App.jsx
    - main.jsx
    - index.html
  checks:
    - type: element-exists
      selector: li
      count: 3
      label: The page still shows the 3 products
      message: The page should still put the products in state. Check that getProducts returns the array (return data;).
    - type: code-includes
      file: features/products/api/products.js
      text: fetch
      label: The api file talks to the server (it uses fetch)
      message: Put the fetch call inside getProducts, in features/products/api/products.js.
    - type: code-includes
      file: features/products/api/products.js
      text: response.ok
      label: getProducts checks response.ok
      message: "If the answer isn't ok, throw an error - if (!response.ok) { throw new Error('Could not load the products'); }"
    - type: code-includes
      file: features/products/pages/ProductsPage.jsx
      text: getProducts
      label: The page uses getProducts
      message: "Import it at the top of the page - import { getProducts } from '../api/products'; - and call it in load()."
    - type: no-errors
      message: Check the import path. From pages/ProductsPage.jsx, the api file is '../api/products'.
  hints:
    - "In the api file - export async function getProducts() { ... } - with the fetch lines inside."
    - "Inside getProducts - await fetch, then if (!response.ok) { throw new Error('Could not load the products'); }, then return await response.json();"
    - "In the page - import { getProducts } from '../api/products'; - the two dots mean \"go up one folder\" (from pages/ to products/)."
    - "Then load() becomes two lines - const data = await getProducts(); setProducts(data);"
  solution:
    features/products/api/products.js: |
      // The API layer of the products feature.
      // Only plain functions that talk to the server go in this file.
      // No React here: no useState, no useEffect, no JSX.

      export async function getProducts() {
        const response = await fetch('https://api.example.com/products');
        // A failed answer is not an error for fetch, so we throw one ourselves
        if (!response.ok) {
          throw new Error('Could not load the products');
        }
        return await response.json();
      }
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
          <ul>
            {products.map((product) => <li key={product.id}>{product.name} - {product.price} €</li>)}
          </ul>
        );
      }

      export default ProductsPage;
quiz:
  - question: The server moved to a new address. Which file do you change?
    options:
      - features/products/api/products.js
      - features/products/pages/ProductsPage.jsx
      - features/products/components/ProductList.jsx
    answer: 0
    explanation: Only the api layer talks to the server, so the address lives there and nowhere else. One file to change.
  - question: The page is in features/products/pages/. How does it import getProducts from features/products/api/products.js?
    options:
      - "import { getProducts } from './api/products';"
      - "import { getProducts } from '../api/products';"
      - "import { getProducts } from '../../api/products';"
    answer: 1
    explanation: Imports start from the importing file's folder. '..' goes up from pages/ to products/, then into api/.
  - question: Which line does NOT belong in api/products.js?
    options:
      - "const response = await fetch('https://api.example.com/products');"
      - "const [products, setProducts] = useState([]);"
      - "throw new Error('Could not load the products');"
    answer: 1
    explanation: The api file only talks to the server. No React in it - state belongs in a hook.
---

# Organising code by feature

You now know the hooks. The next question is: **where does all this code go?**

In a small exercise, everything fits in `App.jsx`. A real app has dozens of
screens. If you keep everything in a few big files, finding one line feels like
looking for a sock in a messy room.

## The idea: one folder per feature

Think of a kitchen. Forks go in the cutlery drawer, pots in the pot cupboard.
You never search: you **know** where each thing lives.

We do the same with code. A **feature** is one part of the app that does one
thing for the user: *products*, *to-dos*, *invoices*. Each feature gets its own
folder, and inside it, one drawer per kind of job:

```
App.jsx
features/
  products/
    api/products.js              ← talks to the server. Nothing else.
    hooks/useFetchProducts.js    ← React logic: loads the products
    hooks/useSaveProduct.js      ← React logic: saves a product
    hooks/useProductsPage.js     ← React logic: everything the page needs
    components/ProductList.jsx   ← pieces of the screen. Get data via props.
    pages/ProductsPage.jsx       ← the page: uses a hook, draws components
    utils/price.js               ← small helper functions (no React)
    index.js                     ← the front door
```

- **api** - plain functions like `getProducts()`. They call `fetch` and return
  the data. No React inside.
- **hooks** - all the "thinking": what to remember, when to load, what to do
  on a click.
- **components** - the drawing. They receive data through props.
- **pages** - the whole screen. **Thin** (very little code): it asks a hook for
  everything and draws.
- **utils** - tiny helpers with no React, like formatting a price.
- **index.js** - the **front door**: it says what the rest of the app may use.

In the next lessons, `hooks/` gets three kinds of hooks, one per file: a
**read hook** (`useFetchProducts`, loads), an **action hook**
(`useSaveProduct`, saves) and a **page hook** (`useProductsPage`, everything
the page needs).

## Why bother?

- **You always know where to look.** A bug with the server? Open `api/`. The
  list looks wrong? Open `components/`.
- **Each file does one job**, so each file is small and easy to read.
- **Reuse.** Another page can call `getProducts()` without copying any code.
- **Testing.** A plain function like `getProducts()` is easy to test alone.

## The front door: index.js

Other parts of the app shouldn't dig inside your folders. They go through the
front door:

```js
// features/products/index.js
export { default as ProductsPage } from './pages/ProductsPage';
```

```jsx
// App.jsx - importing a folder loads its index.js
import { ProductsPage } from './features/products';
```

## Step 1: the API layer

Today we start at the bottom: move the server call out of the page.

```js
// ❌ The page talks to the server itself
const response = await fetch('https://api.example.com/products');
const data = await response.json();
```

```js
// ✅ api/products.js: one plain function. The page just calls getProducts().
export async function getProducts() {
  const response = await fetch('https://api.example.com/products');
  if (!response.ok) {
    throw new Error('Could not load the products'); // the page can catch it
  }
  return await response.json();
}
```

Imports are **relative to the file** doing the importing. The page is in
`pages/`, so it goes up one folder (`..`) and into `api/`:
`import { getProducts } from '../api/products';`

## Remember

- One folder per **feature**; inside it, one folder per kind of job.
- **api** functions only talk to the server: no React, no JSX.
- The rest of the app imports a feature through its **index.js**.
