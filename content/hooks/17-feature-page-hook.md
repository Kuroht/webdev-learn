---
id: hooks-feature-page-hook
title: "The page hook: useProductsPage"
track: hooks
order: 17
challenge:
  instructions: "Move all the logic out of the page into hooks/useProductsPage.js: the read and action hooks, the states, a visibleProducts list filtered by the search text (with useMemo), and handleSave. Return everything the page needs. Then make the page thin - const page = useProductsPage(); - and draw the list with <ProductList products={...} />. Typing in the search box should now filter the list."
  files:
    features/products/hooks/useProductsPage.js: |
      import { useState, useMemo } from 'react';

      // The page hook of the products feature.
      // ALL the logic of the products page lives here: its state, the read
      // and action hooks, the values worked out from them, and the click handlers.
      // The page only draws what this hook returns.

    features/products/pages/ProductsPage.jsx: |
      import { useState } from 'react';
      import { useFetchProducts } from '../hooks/useFetchProducts';
      import { useSaveProduct } from '../hooks/useSaveProduct';

      // This page does everything: it loads, saves, remembers and draws.
      // Move the logic into the page hook, so this file only draws.
      function ProductsPage() {
        const { products, isLoading, error, reload } = useFetchProducts();
        const { save, isSaving } = useSaveProduct();
        const [searchText, setSearchText] = useState('');
        const [name, setName] = useState('');
        const [price, setPrice] = useState('');
        const [message, setMessage] = useState('');

        async function handleSave() {
          const worked = await save({ name: name, price: Number(price) });
          if (!worked) {
            setMessage('Could not save the product.');
            return;
          }
          setMessage('Saved!');
          reload();
        }

        let saveButtonText = 'Save';
        if (isSaving) {
          saveButtonText = 'Saving...';
        }

        return (
          <div>
            <input id="search" placeholder="Search" value={searchText} onChange={(event) => setSearchText(event.target.value)} />

            <input id="name" placeholder="Name" value={name} onChange={(event) => setName(event.target.value)} />
            <input id="price" type="number" placeholder="Price" value={price} onChange={(event) => setPrice(event.target.value)} />
            <button id="save" onClick={handleSave} disabled={isSaving}>{saveButtonText}</button>
            <p id="message">{message}</p>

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
    features/products/components/ProductList.jsx: |
      // A piece of the screen: it gets the products through props, and only draws them.
      function ProductList(props) {
        return (
          <ul>
            {props.products.map((product) => <li key={product.id}>{product.name} - {product.price} €</li>)}
          </ul>
        );
      }

      export default ProductList;
    features/products/hooks/useFetchProducts.js: |
      import { useState, useEffect, useCallback } from 'react';
      import { getProducts } from '../api/products';

      // The read hook: loads the products and returns { products, isLoading, error, reload }.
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
            setIsLoading(false);
          }
        }, []);

        useEffect(() => {
          reload();
        }, [reload]);

        return { products, isLoading, error, reload };
      }
    features/products/hooks/useSaveProduct.js: |
      import { useState, useCallback } from 'react';
      import { createProduct } from '../api/products';

      // The action hook: does nothing until save(product) is called. save returns true or false.
      export function useSaveProduct() {
        const [isSaving, setIsSaving] = useState(false);

        const save = useCallback(async (product) => {
          setIsSaving(true);
          try {
            await createProduct(product);
            return true;
          } catch (saveError) {
            return false;
          } finally {
            setIsSaving(false);
          }
        }, []);

        return { save, isSaving };
      }
    features/products/api/products.js: |
      // The API layer: plain functions that talk to the server.

      export async function getProducts() {
        const response = await fetch('https://api.example.com/products');
        if (!response.ok) {
          throw new Error('Could not load the products');
        }
        return await response.json();
      }

      export async function createProduct(product) {
        const response = await fetch('https://api.example.com/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(product),
        });
        if (!response.ok) {
          throw new Error('Could not save the product');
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
    - features/products/hooks/useFetchProducts.js
    - features/products/hooks/useSaveProduct.js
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
      message: "Return visibleProducts from the page hook, and give it to the list - <ProductList products={page.visibleProducts} />"
    - type: after-type
      selector: "#name"
      text: Lamp
      then:
        type: after-type
        selector: "#price"
        text: "25"
        then:
          type: after-click
          selector: "#save"
          then:
            type: custom
            label: Saving still sends a POST, then reloads the list
            code: "return new Promise((resolve) => window.__previewRealSetTimeout(() => { const requests = window.__previewRequests; const getCount = requests.filter((request) => request === 'GET /products').length; resolve(requests.includes('POST /products') && getCount === 2); }, 600));"
      label: Save still works (POST, then the list loads again)
      message: Move handleSave into the page hook as it is, return it, and use page.handleSave on the button.
    - type: element-text
      selector: "#message"
      text: Saved!
      label: After saving, the page still says "Saved!"
    - type: after-type
      selector: "#search"
      text: mo
      then:
        type: element-exists
        selector: li
        count: 2
      label: Typing "mo" in the search box leaves 2 products (Mouse and Monitor)
      message: "In the page hook, filter the products whose name includes the search text (compare both in lower case), and draw that list."
    - type: code-includes
      file: features/products/hooks/useProductsPage.js
      text: useMemo(
      label: The page hook works out the filtered list with useMemo
      message: "const visibleProducts = useMemo(() => { ... }, [products, searchText]);"
    - type: code-includes
      file: features/products/pages/ProductsPage.jsx
      text: useProductsPage()
      label: The page gets everything from useProductsPage()
    - type: code-includes
      file: features/products/pages/ProductsPage.jsx
      text: <ProductList
      label: The page draws the ProductList component
      message: "Import it - import ProductList from '../components/ProductList'; - and use it instead of the <ul>."
    - type: no-errors
  hints:
    - "Start the page hook with the hooks the page had - useFetchProducts(), useSaveProduct() and the four useState lines. Import the two hooks from './useFetchProducts' and './useSaveProduct' (same folder)."
    - "The filter - const search = searchText.toLowerCase(); return products.filter((product) => product.name.toLowerCase().includes(search)); - inside useMemo."
    - "Copy handleSave into the hook, then return an object with everything the page uses - searchText, setSearchText, visibleProducts, isLoading, error, name, setName, price, setPrice, message, isSaving, handleSave."
    - "In the page, replace the hooks with const page = useProductsPage(); and write page.something everywhere - page.searchText, page.handleSave..."
  solution:
    features/products/hooks/useProductsPage.js: |
      import { useState, useMemo } from 'react';
      import { useFetchProducts } from './useFetchProducts';
      import { useSaveProduct } from './useSaveProduct';

      // The page hook of the products feature.
      // ALL the logic of the products page lives here: its state, the read
      // and action hooks, the values worked out from them, and the click handlers.
      // The page only draws what this hook returns.
      export function useProductsPage() {
        // 1. ALL hooks first, no returns above this block
        const { products, isLoading, error, reload } = useFetchProducts();
        const { save, isSaving } = useSaveProduct();
        const [searchText, setSearchText] = useState('');
        const [name, setName] = useState('');
        const [price, setPrice] = useState('');
        const [message, setMessage] = useState('');

        // 2. Values worked out from the state.
        // useMemo: only filter again when the products or the search text change
        const visibleProducts = useMemo(() => {
          const search = searchText.toLowerCase();
          return products.filter((product) => product.name.toLowerCase().includes(search));
        }, [products, searchText]);

        // 3. Handlers
        async function handleSave() {
          const worked = await save({ name: name, price: Number(price) });
          if (!worked) {
            setMessage('Could not save the product.');
            return;
          }
          setMessage('Saved!');
          reload();
        }

        // 4. Everything the page needs
        return {
          searchText,
          setSearchText,
          visibleProducts,
          isLoading,
          error,
          name,
          setName,
          price,
          setPrice,
          message,
          isSaving,
          handleSave,
        };
      }
    features/products/pages/ProductsPage.jsx: |
      import ProductList from '../components/ProductList';
      import { useProductsPage } from '../hooks/useProductsPage';

      // The page only draws: all the logic is in useProductsPage.
      function ProductsPage() {
        const page = useProductsPage();

        let saveButtonText = 'Save';
        if (page.isSaving) {
          saveButtonText = 'Saving...';
        }

        return (
          <div>
            <input id="search" placeholder="Search" value={page.searchText} onChange={(event) => page.setSearchText(event.target.value)} />

            <input id="name" placeholder="Name" value={page.name} onChange={(event) => page.setName(event.target.value)} />
            <input id="price" type="number" placeholder="Price" value={page.price} onChange={(event) => page.setPrice(event.target.value)} />
            <button id="save" onClick={page.handleSave} disabled={page.isSaving}>{saveButtonText}</button>
            <p id="message">{page.message}</p>

            {page.isLoading && <p>Loading...</p>}
            {page.error && <p className="error">{page.error}</p>}
            {!page.isLoading && <ProductList products={page.visibleProducts} />}
          </div>
        );
      }

      export default ProductsPage;
quiz:
  - question: The list is showing. You type one letter in the Name box. Does useMemo filter the products again?
    code: |
      const visibleProducts = useMemo(() => {
        const search = searchText.toLowerCase();
        return products.filter((product) => product.name.toLowerCase().includes(search));
      }, [products, searchText]);
    options:
      - Yes, it filters on every draw
      - No - products and searchText didn't change
    answer: 1
    explanation: The page draws again (name changed), but useMemo only runs its function when something in its list changes. It hands back the same list.
  - question: What's wrong with this page hook?
    code: |
      export function useProductsPage() {
        const { products, isLoading, error, reload } = useFetchProducts();
        if (isLoading) {
          return { isLoading };
        }
        const [searchText, setSearchText] = useState('');
        ...
      }
    options:
      - Nothing, it's fine
      - The useState is below a return, so it's skipped while loading
      - A hook can't return an object
    answer: 1
    explanation: While loading, the useState never runs, so React's hook count breaks (lesson 1). That's why the page hook puts ALL hooks first, before any if or return.
  - question: In the products feature, where does the search filter live?
    options:
      - In the page hook, useProductsPage
      - In the api file, products.js
      - In the page, ProductsPage.jsx
    answer: 0
    explanation: The filter is logic, so it goes in the page hook. The api only talks to the server, and the page only draws.
---

# The page hook: useProductsPage

Look at the page in the challenge. It loads, saves, remembers four things and
handles a click... **and** draws. To change how a button looks, you scroll past
the logic. To fix the logic, you scroll past the drawing.

Think of a theatre. The **actors** on stage only perform. Behind the stage, the
**crew** moves the scenery and hands them props at the right time. The page
should be the actor; a hook is the crew.

## The page hook

A **page hook** holds **all the logic** of one page. By habit it's named after
the page: `ProductsPage` → `useProductsPage`. It's written in four parts,
always in this order:

```js
export function useProductsPage() {
  // 1. ALL hooks first, no returns above this block
  const { products, isLoading, error, reload } = useFetchProducts(); // read hook
  const { save, isSaving } = useSaveProduct();                       // action hook
  const [searchText, setSearchText] = useState('');                  // the page's own state

  // 2. Values worked out from the state
  const visibleProducts = useMemo(() => { /* filter by searchText */ }, [products, searchText]);

  // 3. Handlers: what happens on a click
  async function handleSave() { /* await save(...), then reload() */ }

  // 4. Everything the page needs
  return { searchText, setSearchText, visibleProducts, isLoading, error, isSaving, handleSave };
}
```

Why "all hooks first"? Remember lesson 1: React counts hooks **by order**. If
a `return` or `if` sits above a hook, the count breaks. Putting every hook in
block 1 makes that mistake impossible.

**`useMemo`** (lesson 8) keeps the filtered list. It only filters again when
`products` or `searchText` change, not on every draw.

## The page becomes thin

```jsx
// ✅ One line of logic. The rest is drawing.
function ProductsPage() {
  const page = useProductsPage();
  return (
    <div>
      <input value={page.searchText} onChange={(event) => page.setSearchText(event.target.value)} />
      <ProductList products={page.visibleProducts} />
    </div>
  );
}
```

`page.` in front of every name shows clearly where each value comes from.
And `ProductList` is a **component**: it receives the products through props
and only draws them.

## What React does, step by step

1. **Draw 1.** React calls `ProductsPage`, which calls `useProductsPage`,
   which calls the read hook. `visibleProducts` is `[]`, and the page shows
   "Loading...".
2. The products arrive. **Draw 2**: `useMemo` filters with `''`: all 3 show.
3. You type "m": `setSearchText('m')`. **Draw 3**: `searchText` changed, so
   `useMemo` filters again: Mouse and Monitor.
4. You type in the *name* box: **draw 4**. The products and search didn't
   change, so `useMemo` hands back the same list without filtering.

Watch the Draws counter while you type in the *name* box: ProductsPage and
ProductList both go up by one per letter. `useMemo` saves the filtering work,
not the draw. And `useProductsPage` is not in the counter: a hook is not a
component, it runs inside ProductsPage's draw.

## Why it helps

- **Finding things:** looks wrong → the page or a component. Acts wrong → the
  page hook.
- **Small files**, each with one job.
- **Testing:** you can test the hook's logic without drawing anything.

## Remember

- The **page hook** holds all the page's logic: hooks first, then values,
  then handlers, then one `return`.
- The **page** only calls the page hook and draws **components**.
- Components get their data through **props**.
