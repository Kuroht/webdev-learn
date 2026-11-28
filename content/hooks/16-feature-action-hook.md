---
id: hooks-feature-action-hook
title: "An action hook: useSaveProduct"
track: hooks
order: 16
challenge:
  instructions: "Make the Save button work. 1) In the api file, write createProduct(product), which POSTs the product to https://api.example.com/products. 2) In hooks/useSaveProduct.js, write useSaveProduct, which returns { save, isSaving }; save returns true if it worked and false if not. 3) In the page, call save in handleSave; if it worked, show Saved! in #message and call reload(). While saving, the button is disabled and says Saving..."
  files:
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

      // Write the function that sends a new product to the server here

    features/products/hooks/useSaveProduct.js: |
      import { useState, useCallback } from 'react';

      // The action hook of the products feature.
      // It does nothing on its own: it saves a product only when the page asks.

    features/products/pages/ProductsPage.jsx: |
      import { useState } from 'react';
      import { useFetchProducts } from '../hooks/useFetchProducts';

      function ProductsPage() {
        const { products, isLoading, error, reload } = useFetchProducts();
        const [name, setName] = useState('');
        const [price, setPrice] = useState('');
        const [message, setMessage] = useState('');

        async function handleSave() {
          // 1. Save { name, price } with the action hook
          // 2. If it worked, show 'Saved!' and reload the list
        }

        return (
          <div>
            <input id="name" placeholder="Name" value={name} onChange={(event) => setName(event.target.value)} />
            <input id="price" type="number" placeholder="Price" value={price} onChange={(event) => setPrice(event.target.value)} />
            <button id="save" onClick={handleSave}>Save</button>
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
    - features/products/index.js
    - App.jsx
    - main.jsx
    - index.html
  checks:
    - type: element-exists
      selector: li
      count: 3
      label: The page shows the 3 products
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
            label: The product was sent, then the list was loaded again
            code: "return new Promise((resolve) => window.__previewRealSetTimeout(() => { const requests = window.__previewRequests; const getCount = requests.filter((request) => request === 'GET /products').length; resolve(requests.includes('POST /products') && getCount === 2); }, 600));"
      label: "Type a name and a price, click Save: it sends a POST, then reloads the list"
      message: "createProduct needs method 'POST'. In handleSave - const worked = await save({ name: name, price: Number(price) }); - and if worked, call reload()."
    - type: element-text
      selector: "#message"
      text: Saved!
      label: After saving, the page says "Saved!"
      message: If save returned true, call setMessage('Saved!').
    - type: element-exists
      selector: li
      count: 3
      label: The reloaded list is back (still 3 - the practice API doesn't really store it)
      message: The list should show again after reload. Check that handleSave calls reload().
    - type: code-includes
      file: features/products/api/products.js
      text: POST
      label: createProduct sends a POST request
    - type: code-includes
      file: features/products/hooks/useSaveProduct.js
      text: createProduct(
      label: useSaveProduct calls createProduct from the api file
      message: "Import it at the top - import { createProduct } from '../api/products'; - and call it inside save."
    - type: code-includes
      file: features/products/hooks/useSaveProduct.js
      text: return false
      label: save returns false when it fails
      message: In the catch block, return false, so the page knows it didn't work.
    - type: code-includes
      file: features/products/hooks/useSaveProduct.js
      text: finally
      label: isSaving is turned off in finally
    - type: code-includes
      file: features/products/pages/ProductsPage.jsx
      text: disabled=
      label: The Save button can be disabled (while saving)
      message: "Give the button disabled={isSaving}, and show 'Saving...' as its text while isSaving is true."
    - type: no-errors
  hints:
    - "createProduct is like getProducts, plus a second input for fetch - { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(product) }"
    - "In the hook - const [isSaving, setIsSaving] = useState(false); - then const save = useCallback(async (product) => { ... }, []); and return { save, isSaving };"
    - "Inside save - setIsSaving(true); try { await createProduct(product); return true; } catch (saveError) { return false; } finally { setIsSaving(false); }"
    - "In the page - const { save, isSaving } = useSaveProduct(); - and the price from an input is text, so send Number(price)."
  solution:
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
    features/products/hooks/useSaveProduct.js: |
      import { useState, useCallback } from 'react';
      import { createProduct } from '../api/products';

      // The action hook of the products feature.
      // It does nothing on its own: it saves a product only when the page asks.
      export function useSaveProduct() {
        const [isSaving, setIsSaving] = useState(false);

        // Returns true if it worked and false if not, so the page decides what comes next
        const save = useCallback(async (product) => {
          setIsSaving(true);
          try {
            await createProduct(product);
            return true;
          } catch (saveError) {
            return false;
          } finally {
            // Runs even after a return: the button never stays stuck on "Saving..."
            setIsSaving(false);
          }
        }, []);

        return { save, isSaving };
      }
    features/products/pages/ProductsPage.jsx: |
      import { useState } from 'react';
      import { useFetchProducts } from '../hooks/useFetchProducts';
      import { useSaveProduct } from '../hooks/useSaveProduct';

      function ProductsPage() {
        const { products, isLoading, error, reload } = useFetchProducts();
        const { save, isSaving } = useSaveProduct();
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
          // Ask the server again, so the list shows what is really stored
          reload();
        }

        let saveButtonText = 'Save';
        if (isSaving) {
          saveButtonText = 'Saving...';
        }

        return (
          <div>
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
quiz:
  - question: The page appears and nobody clicks Save. What does useSaveProduct send to the server?
    options:
      - The product, straight away
      - Nothing - it waits until the page calls save
    answer: 1
    explanation: An action hook is like a doorbell. A read hook loads on its own; an action hook does nothing until someone calls save.
  - question: Why does save return true or false, instead of showing "Saved!" itself?
    options:
      - So the page decides what happens next
      - Because a hook can't change state
      - Because true and false are faster
    answer: 0
    explanation: One page shows a message, another closes a form. The hook only says if it worked, so any page can use it.
  - question: The save worked, so the try block runs return true. Does finally still run setIsSaving(false)?
    code: |
      try {
        await createProduct(product);
        return true;
      } catch (saveError) {
        return false;
      } finally {
        setIsSaving(false);
      }
    options:
      - Yes - finally runs even after a return
      - No - return ends the function straight away
    answer: 0
    explanation: finally always runs, after try or catch, even when they return. That's why the button never stays stuck on "Saving...".
---

# An action hook: useSaveProduct

The page can now **read** products. Next, it must **save** a new one. Saving
needs its own little bit of state ("am I saving right now?") and its own
try/catch. If we write that inside the page, the page grows messy again.

## Two kinds of hooks

- A **read hook** (`useFetch...`) works **on its own**: it loads as soon as the
  page appears.
- An **action hook** (`useSave...`) does **nothing until you call it**. Like a
  doorbell: it sits there until someone presses it.

An action hook gives back two things:

- **`save`** - the function that does the work,
- **`isSaving`** - `true` while the server is busy.

```js
export function useSaveProduct() {
  const [isSaving, setIsSaving] = useState(false); // nothing happens yet

  const save = useCallback(async (product) => {
    setIsSaving(true);
    try {
      await createProduct(product); // the api function sends the POST
      return true;                  // "it worked"
    } catch (saveError) {
      return false;                 // "it failed" - no crash
    } finally {
      setIsSaving(false);           // runs even after a return
    }
  }, []);

  return { save, isSaving };
}
```

`save` answers **true or false**. The hook doesn't decide what happens next:
the **page** does (show a message, reload the list, close a form...). That
keeps the hook small, and another page can use the same `save` and do
something different after it.

## Why isSaving? Because people click twice

The server takes a moment. People don't see anything happen, so they click
again... and the product is saved **twice**. The fix: switch the button off
while saving, and tell them it's busy.

```jsx
// ❌ Nothing stops a second click
<button onClick={handleSave}>Save</button>

// ✅ Disabled while saving (saveButtonText is 'Saving...' while isSaving is true)
<button onClick={handleSave} disabled={isSaving}>{saveButtonText}</button>
```

## What React does, step by step

1. You type a name and a price, and click **Save**. `handleSave` calls `save(...)`.
2. `setIsSaving(true)` → **draw**: the button is grey and says "Saving...".
3. The server answers: the POST worked. `finally` sets `isSaving` back to
   `false`, and `save` gives back `true`.
4. Back in `handleSave`: it worked, so `setMessage('Saved!')` and `reload()`.
5. **Draw**: "Saved!", the button is back to normal, "Loading..." while the
   list loads again. Then a last **draw** with the fresh list.

Watch the Draws counter while you test: every letter you type adds one draw
to ProductsPage (each letter is a `setName` or `setPrice`). One click on Save
adds three: "Saving...", then "Saved!" with "Loading...", then the list.

Why `reload()`? The server is the boss of the data. Asking it again means the
page shows what is **really** stored.

**Note:** the practice API pretends to save, but doesn't really remember the
new product. So after the reload you still see **3** products. That's normal
here; with a real server, your product would be in the list.

## Remember

- An **action hook** does nothing until called. It returns `{ save, isSaving }`.
- `save` returns **true/false**; the page decides what to do next.
- **Disable** the button while saving, so nobody saves twice.
