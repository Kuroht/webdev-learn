---
id: realworld-typed-hooks
title: Typed read and action hooks
track: realworld
order: 4
challenge:
  instructions: "The two hooks still look like JavaScript. 1) In useFetchProducts.ts, type the products state as Product[], write type FetchProductsResult for what the hook gives back and use it as the hook's return type, give reload the return type Promise<void>, and call it in the effect with void reload(). 2) In useSaveProduct.ts, type save as (product: NewProduct): Promise<boolean>. 3) TypeScript then finds a mistake in ProductsPage.tsx - fix it."
  files:
    features/products/hooks/useFetchProducts.ts: |
      import { useState, useEffect, useCallback } from 'react';
      import { getProducts } from '../api/products';
      import type { Product } from '../types';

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
            // A caught error has the type unknown (anything can be thrown), so we check it is an Error
            let message = 'Could not load the products';
            if (loadError instanceof Error) {
              message = loadError.message;
            }
            setProducts([]);
            setError(message);
          } finally {
            setIsLoading(false);
          }
        }, []);

        useEffect(() => {
          reload();
        }, [reload]);

        return { products, isLoading, error, reload };
      }
    features/products/hooks/useSaveProduct.ts: |
      import { useState, useCallback } from 'react';
      import { createProduct } from '../api/products';
      import type { NewProduct } from '../types';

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
    features/products/pages/ProductsPage.tsx: |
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
          const worked = await save({ name: name, price: price });
          if (!worked) {
            setMessage('Could not save the product.');
            return;
          }
          setMessage('Saved!');
          // Ask the server again, so the list shows what is really stored
          await reload();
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
    features/products/api/products.ts: |
      import type { Product, NewProduct } from '../types';

      // The API layer of the products feature.
      // Only plain functions that talk to the server go in this file.

      export async function getProducts(): Promise<Product[]> {
        const response = await fetch('https://api.example.com/products');
        // A failed answer is not an error for fetch, so we throw one ourselves
        if (!response.ok) {
          throw new Error('Could not load the products');
        }
        return await response.json();
      }

      export async function createProduct(newProduct: NewProduct): Promise<Product> {
        const response = await fetch('https://api.example.com/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newProduct),
        });
        if (!response.ok) {
          throw new Error('Could not save the product');
        }
        return await response.json();
      }
    features/products/types.ts: |
      // The shapes of the products feature. Every file of the feature imports them from here.

      // A product, as the server stores it
      export type Product = {
        id: number;
        name: string;
        price: number;
      };

      // A product we are about to create: no id yet, the server gives the id
      export type NewProduct = Omit<Product, 'id'>;
    features/products/index.ts: |
      // The front door of the products feature: what the rest of the app may import.
      export { default as ProductsPage } from './pages/ProductsPage';
    App.tsx: |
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
    main.tsx: |
      import { createRoot } from 'react-dom/client';
      import App from './App';

      createRoot(document.getElementById('root')!).render(<App />);
    index.html: |
      <body>
        <div id="root"></div>
      </body>
  readonly:
    - features/products/api/products.ts
    - features/products/types.ts
    - features/products/index.ts
    - App.tsx
    - main.tsx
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
      label: "Type a name and a price, click Save: it sends a POST, then loads the list again"
    - type: element-text
      selector: "#message"
      text: Saved!
      label: After saving, the page says "Saved!"
    - type: code-includes
      file: features/products/hooks/useFetchProducts.ts
      text: useState<Product[]>
      label: The products state is typed as a list of Product
      message: "From [] alone, TypeScript can't tell what the list holds - useState<Product[]>([])"
    - type: code-includes
      file: features/products/hooks/useFetchProducts.ts
      text: FetchProductsResult
      label: The read hook's return shape has a name, FetchProductsResult
      message: "type FetchProductsResult = { products: Product[]; isLoading: boolean; error: string; reload: () => Promise<void>; }; - then export function useFetchProducts(): FetchProductsResult"
    - type: code-includes
      file: features/products/hooks/useFetchProducts.ts
      text: "async (): Promise<void>"
      label: "reload says it gives back Promise<void>"
    - type: code-includes
      file: features/products/hooks/useFetchProducts.ts
      text: void reload()
      label: The effect calls void reload()
      message: "In the effect - void reload(); - 'I know this gives back a Promise, and I don't wait for it here.'"
    - type: code-includes
      file: features/products/hooks/useSaveProduct.ts
      text: Promise<boolean>
      label: "save says it gives back Promise<boolean>"
      message: "const save = useCallback(async (product: NewProduct): Promise<boolean> => { ... }, []);"
    - type: no-type-errors
      message: Read the type errors in the console - each one says the file and the line.
    - type: no-errors
  hints:
    - "In useFetchProducts - const [products, setProducts] = useState<Product[]>([]);"
    - "Above the hook - type FetchProductsResult = { products: Product[]; isLoading: boolean; error: string; reload: () => Promise<void>; }; - then export function useFetchProducts(): FetchProductsResult {"
    - "const reload = useCallback(async (): Promise<void> => { ... }, []); and in the effect - void reload();"
    - "In useSaveProduct - useCallback(async (product: NewProduct): Promise<boolean> => { ... }, []). In the page, the price input is text - send Number(price)."
  solution:
    features/products/hooks/useFetchProducts.ts: |
      import { useState, useEffect, useCallback } from 'react';
      import { getProducts } from '../api/products';
      import type { Product } from '../types';

      // What the read hook gives back to the page
      type FetchProductsResult = {
        products: Product[];
        isLoading: boolean;
        error: string;
        reload: () => Promise<void>;
      };

      // The read hook of the products feature.
      // It loads the products when the page appears, and gives back
      // the list, whether it is still loading, any error, and a way to load again.
      export function useFetchProducts(): FetchProductsResult {
        const [products, setProducts] = useState<Product[]>([]);
        const [isLoading, setIsLoading] = useState(true);
        const [error, setError] = useState('');

        // useCallback keeps the same reload between draws, so the effect below runs only once
        const reload = useCallback(async (): Promise<void> => {
          setIsLoading(true);
          setError('');
          try {
            const data = await getProducts();
            setProducts(data);
          } catch (loadError) {
            // A caught error has the type unknown (anything can be thrown), so we check it is an Error
            let message = 'Could not load the products';
            if (loadError instanceof Error) {
              message = loadError.message;
            }
            setProducts([]);
            setError(message);
          } finally {
            setIsLoading(false);
          }
        }, []);

        useEffect(() => {
          // void: reload gives back a Promise, and we don't wait for it here
          void reload();
        }, [reload]);

        return { products, isLoading, error, reload };
      }
    features/products/hooks/useSaveProduct.ts: |
      import { useState, useCallback } from 'react';
      import { createProduct } from '../api/products';
      import type { NewProduct } from '../types';

      // The action hook of the products feature.
      // It does nothing on its own: it saves a product only when the page asks.
      export function useSaveProduct() {
        const [isSaving, setIsSaving] = useState(false);

        // Returns true if it worked and false if not, so the page decides what comes next
        const save = useCallback(async (product: NewProduct): Promise<boolean> => {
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
    features/products/pages/ProductsPage.tsx: |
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
          // The input gives text, but a NewProduct's price is a number
          const worked = await save({ name: name, price: Number(price) });
          if (!worked) {
            setMessage('Could not save the product.');
            return;
          }
          setMessage('Saved!');
          // Ask the server again, so the list shows what is really stored
          await reload();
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
  - question: What does void mean here?
    code: |
      useEffect(() => {
        void reload();
      }, [reload]);
    options:
      - "\"I know reload gives back a Promise, and I don't wait for it here\""
      - "\"Don't run reload\""
      - "\"reload gives back nothing\""
    answer: 0
    explanation: reload is async, so it gives back a Promise. void says on purpose that we start it and let it finish on its own. reload still runs.
  - question: In the hook, const [products, setProducts] = useState([]); Why does setProducts(data) give a type error?
    options:
      - From [] alone, TypeScript decides the list can never hold anything
      - data is not an array
      - useState can't hold arrays in TypeScript
    answer: 0
    explanation: An empty [] gives TypeScript nothing to guess from. Tell it what the list holds - useState<Product[]>([]).
  - question: Why give the hook a named return type like FetchProductsResult?
    options:
      - So the page (and anyone reading) sees in one place what the hook gives back
      - Because a hook without it doesn't run
      - To make the hook faster
    answer: 0
    explanation: TypeScript could guess the shape, but a name is easy to read and easy to find. And if the hook stops giving back something it promised, the error is in the hook, not in some page.
---

# Typed read and action hooks

You wrote `useFetchProducts` and `useSaveProduct` in JavaScript in the hooks
track. Now the same two hooks in TypeScript. The logic doesn't change: only
**types** are added, in a few exact places.

## 1. The state: say what the empty list holds

```ts
const [products, setProducts] = useState<Product[]>([]); // ✅ a list of products
const [isLoading, setIsLoading] = useState(true);         // guessed: boolean
const [error, setError] = useState('');                   // guessed: string
```

`useState([])` alone is a trap: from an empty list, TypeScript decides it can
**never** hold anything. `setProducts(data)` is then an error.

## 2. The functions: say what they give back

```ts
// reload gives back a Promise that brings no value: Promise<void>
const reload = useCallback(async (): Promise<void> => {
  // ... try / catch / finally, as before
}, []);

// save takes a NewProduct and answers true or false (later, so: a Promise)
const save = useCallback(async (product: NewProduct): Promise<boolean> => {
  // ... return true / return false, as before
}, []);
```

**`void`** as a type means **"no value"**. `Promise<void>` is "a Promise
that ends, but brings nothing back".

## 3. The effect: void reload()

```ts
useEffect(() => {
  void reload(); // start loading; don't wait for it here
}, [reload]);
```

`void` in front of a call means: **"I know this gives back a Promise, and I
don't wait for it here."** You can't `await` inside an effect's function
(it can't be `async`). Real projects use a code checker that warns about a
Promise nobody waits for. `void` says: *on purpose*. `reload` still runs.

## 4. The hook's return type: give the shape a name

```ts
// What the read hook gives back to the page
type FetchProductsResult = {
  products: Product[];
  isLoading: boolean;
  error: string;
  reload: () => Promise<void>; // a function that takes nothing and gives Promise<void>
};

export function useFetchProducts(): FetchProductsResult { ... }
```

TypeScript could guess this shape. Why write it anyway?

- The page's author reads **one** type and knows everything the hook gives.
- If you change the hook and forget `error`, the error shows **in the hook**,
  not in five pages.

It's optional. Do it for hooks that many pages use.

## The payoff: the page is checked

Now the page knows `save` wants a `NewProduct`. An input gives **text**, so:

```tsx
await save({ name: name, price: price });          // ❌ price is a string
await save({ name: name, price: Number(price) });  // ✅ a number
```

## What React does, step by step

1. **Draw 1.** "Loading...". The effect runs `void reload()`: GET /products.
2. The products arrive → **draw 2**: the list.
3. You type and click **Save**. `save(...)` → `isSaving` is `true` → "Saving...".
4. POST /products works: `save` gives back `true`. "Saved!", then
   `reload()` → the second GET /products → the fresh list.

## Remember

- `useState<Product[]>([])`: type an empty list, or it can hold nothing.
- `async (): Promise<void>` for reload, `async (product: NewProduct): Promise<boolean>` for save.
- **`void reload()`** = "it's a Promise, and I don't wait for it here".
- A named return type (`FetchProductsResult`) shows the page what the hook gives.
