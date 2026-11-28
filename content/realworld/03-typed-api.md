---
id: realworld-typed-api
title: "A typed feature: types.ts and the api"
track: realworld
order: 3
challenge:
  instructions: "The page crashes, and TypeScript can't see why: the api functions give back any. 1) In types.ts, write Product (id, name, price) and NewProduct (a Product without the id). 2) In api/products.ts, give getProducts the return type Promise<Product[]>, and createProduct the input newProduct: NewProduct and the return type Promise<Product>. 3) Now TypeScript points at two mistakes in ProductsPage.tsx - fix them."
  files:
    features/products/types.ts: |
      // The shapes of the products feature. Every file of the feature imports them from here.

      // Write Product here (id, name and price)


      // Write NewProduct here: a Product without the id

    features/products/api/products.ts: |
      import type { Product, NewProduct } from '../types';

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

      export async function createProduct(newProduct) {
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
    features/products/pages/ProductsPage.tsx: |
      import { useState, useEffect } from 'react';
      import type { Product } from '../types';
      import { getProducts, createProduct } from '../api/products';

      function ProductsPage() {
        const [products, setProducts] = useState<Product[]>([]);

        useEffect(() => {
          async function load() {
            const data = await getProducts();
            setProducts(data.items);
          }
          load();
        }, []);

        async function handleAdd() {
          const savedProduct = await createProduct({ name: 'Lamp', price: '25' });
          // The server answers with the new product, id included: add it to the list
          setProducts([...products, savedProduct]);
        }

        return (
          <div>
            <button id="add" onClick={handleAdd}>Add a lamp</button>
            <ul>
              {products.map((product) => <li key={product.id}>{product.name} - {product.price} €</li>)}
            </ul>
          </div>
        );
      }

      export default ProductsPage;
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
    - features/products/index.ts
    - App.tsx
    - main.tsx
    - index.html
  checks:
    - type: element-exists
      selector: li
      count: 3
      label: The page shows the 3 products
      message: "getProducts gives back a list (Product[]), not an object with items. Once it has its return type, TypeScript underlines data.items in the page - use setProducts(data)."
    - type: after-click
      selector: "#add"
      then:
        type: element-text
        selector: li
        text: Lamp - 25 €
      label: Clicking "Add a lamp" adds "Lamp - 25 €" to the list
      message: "The price of a NewProduct is a number - price: 25, not price: '25'."
    - type: code-includes
      file: features/products/api/products.ts
      text: Promise<Product[]>
      label: getProducts says it gives back Promise<Product[]>
    - type: code-includes
      file: features/products/api/products.ts
      text: Promise<Product>
      label: createProduct says it gives back Promise<Product>
    - type: code-includes
      file: features/products/types.ts
      text: Omit<Product
      label: NewProduct is made with Omit (a Product without the id)
      message: "export type NewProduct = Omit<Product, 'id'>;"
    - type: no-type-errors
      message: Read the type errors in the console - each one says the file and the line.
    - type: no-errors
  hints:
    - "In types.ts - export type Product = { id: number; name: string; price: number; };"
    - "Below it - export type NewProduct = Omit<Product, 'id'>;"
    - "In the api - export async function getProducts(): Promise<Product[]> { ... } and export async function createProduct(newProduct: NewProduct): Promise<Product> { ... }"
    - "In the page - setProducts(data); and createProduct({ name: 'Lamp', price: 25 })"
  solution:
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
    features/products/pages/ProductsPage.tsx: |
      import { useState, useEffect } from 'react';
      import type { Product } from '../types';
      import { getProducts, createProduct } from '../api/products';

      function ProductsPage() {
        const [products, setProducts] = useState<Product[]>([]);

        useEffect(() => {
          async function load() {
            const data = await getProducts();
            setProducts(data);
          }
          load();
        }, []);

        async function handleAdd() {
          const savedProduct = await createProduct({ name: 'Lamp', price: 25 });
          // The server answers with the new product, id included: add it to the list
          setProducts([...products, savedProduct]);
        }

        return (
          <div>
            <button id="add" onClick={handleAdd}>Add a lamp</button>
            <ul>
              {products.map((product) => <li key={product.id}>{product.name} - {product.price} €</li>)}
            </ul>
          </div>
        );
      }

      export default ProductsPage;
quiz:
  - question: What does Omit<Product, 'id'> describe?
    code: |
      type Product = { id: number; name: string; price: number };
      type NewProduct = Omit<Product, 'id'>;
    options:
      - "{ name: string; price: number }"
      - "{ id: number }"
      - "{ id?: number; name: string; price: number }"
    answer: 0
    explanation: Omit takes a type and leaves some properties out. A NewProduct is a Product without the id - the server gives the id.
  - question: getProducts has no return type, so it gives back Promise<any>. The page writes data.itms (a typo). What does TypeScript say?
    options:
      - Nothing - any switches the checks off
      - An error under itms
    answer: 0
    explanation: any means "don't check". With Promise<Product[]>, TypeScript knows data is a list of products and underlines the typo.
  - question: Can TypeScript check that the server really sends a list of products?
    options:
      - Yes, while the code runs
      - No - Promise<Product[]> is a promise you make; TypeScript trusts it
    answer: 1
    explanation: Types are only checked while you write code. The server's answer arrives later. That's why the type at the API edge must match what the server really sends.
---

# A typed feature: types.ts and the api

You know the feature folder from the hooks track: `features/products/` with
`api/`, `hooks/`, `pages/`... In TypeScript, a feature gets one more file:
**`types.ts`**.

## types.ts: the shapes, written once

`types.ts` describes the **shapes** of the feature's data. Every other file
imports them from there, so a shape is written in **one** place.

```ts
// features/products/types.ts

// A product, as the server stores it
export type Product = {
  id: number;
  name: string;
  price: number;
};

// A product we are about to create: no id yet
export type NewProduct = Omit<Product, 'id'>;
```

**`Omit<Product, 'id'>`** means **"a Product without the `id`"**. When you
create a product, you don't know its id yet. The server gives the id. So
`NewProduct` is `{ name: string; price: number }`, without typing it twice.
If `Product` gets a new property one day, `NewProduct` gets it too.

## The api: plain functions with types

```ts
// features/products/api/products.ts
import type { Product, NewProduct } from '../types';

export async function getProducts(): Promise<Product[]> {
  const response = await fetch('https://api.example.com/products');
  if (!response.ok) {
    throw new Error('Could not load the products'); // fetch doesn't fail on 404 or 500 by itself
  }
  return await response.json();
}

// createProduct(newProduct: NewProduct): Promise<Product> - same idea, with a POST
```

- **`Promise<Product[]>`** reads: "a Promise that, when it's done, gives a
  list of products". An `async` function always gives back a Promise.
- `createProduct` takes a **`NewProduct`** (no id) and gives back a
  **`Product`** (the server's answer, **with** the id).

## Why the types go right here, at the edge

`response.json()` gives back **`any`**: TypeScript has no idea what the server
sent. And `any` spreads. Every file that uses the data stops being checked.

```tsx
// ❌ getProducts() without a return type: data is any
setProducts(data.items); // no warning... and a crash: there is no items

// ✅ getProducts(): Promise<Product[]> - data is Product[]
setProducts(data.items); // underlined: Product[] has no items
```

The api file is the **edge**: the line between your app and the server. Put
the type there **once**, and the hooks and pages behind it are all checked.
They trust it.

**Careful:** TypeScript can't look at the real server. `Promise<Product[]>`
is a promise *you* make. Write it to match what the server really sends.

## Remember

- **`types.ts`** holds the feature's shapes. Everyone imports them from there.
- **`Omit<Product, 'id'>`** is a Product without the id - the server gives the id.
- Give every api function a return type, like **`Promise<Product[]>`**. That turns `any` into real types for the whole feature.
