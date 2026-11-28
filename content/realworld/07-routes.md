---
id: realworld-routes
title: Pages and routes
track: realworld
order: 7
challenge:
  tailwind: true
  instructions: "The list works, but clicking a product goes nowhere: there's no route for one product yet. 1) In routes.tsx, give routes the type RouteObject[] (from react-router) and add a second route - '/products/:id' shows ProductPage. 2) In ProductPage.tsx, read the id from the address with useParams, and turn it into a number. Then click a product: its page opens; click the back link: the list is back."
  files:
    features/products/routes.tsx: |
      import ProductsPage from './pages/ProductsPage';

      // The routes of the products feature: which address shows which page.
      // 1. Import the type of one route from react-router, and give routes that type (a list of them)
      // 2. Import ProductPage, and add its route: the address of one product, with its id
      export const routes = [
        { path: '/products', element: <ProductsPage /> },
      ];
    features/products/pages/ProductPage.tsx: |
      import { Link } from 'react-router';
      import { useFetchProducts } from '../hooks/useFetchProducts';
      import { pageWrapper, pageTitle, mutedText, link } from '../styles/productsClass';

      // The page of ONE product. Its address has the id in it, like /products/2
      function ProductPage() {
        const { products, isLoading } = useFetchProducts();
        // Read the id from the address here, and turn it into a number
        const productId = 0;

        // Wait for the list first, or we'd say "not found" while it's still loading
        if (isLoading) {
          return <p className={mutedText}>Loading...</p>;
        }

        // The practice API has no address for one product, so we look for it in the list
        const product = products.find((item) => item.id === productId);

        // A wrong id in the address, like /products/99 or /products/abc
        if (product === undefined) {
          return (
            <div className={pageWrapper}>
              <h2 id="product-name" className={pageTitle}>Product not found</h2>
              <Link id="back" to="/products" className={link}>← All products</Link>
            </div>
          );
        }

        return (
          <div className={pageWrapper}>
            <h2 id="product-name" className={pageTitle}>{product.name}</h2>
            <p className={mutedText}>{product.price} €</p>
            <Link id="back" to="/products" className={link}>← All products</Link>
          </div>
        );
      }

      export default ProductPage;
    features/products/pages/ProductsPage.tsx: |
      import { Link } from 'react-router';
      import { useFetchProducts } from '../hooks/useFetchProducts';
      import { pageWrapper, pageTitle, productList, card, mutedText, errorText, link } from '../styles/productsClass';

      // The list of products. Each name is a link to that product's page.
      function ProductsPage() {
        const { products, isLoading, error } = useFetchProducts();

        return (
          <div className={pageWrapper}>
            <h2 className={pageTitle}>Products</h2>
            {isLoading && <p className={mutedText}>Loading...</p>}
            {error !== '' && <p className={errorText}>{error}</p>}
            <ul className={productList}>
              {products.map((product) => (
                <li key={product.id} className={card}>
                  {/* A Link changes the address. The router then shows the page for it. */}
                  <Link id={'product-link-' + product.id} to={'/products/' + product.id} className={link}>
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      }

      export default ProductsPage;
    features/products/styles/productsClass.ts: |
      // The Tailwind classes of the products feature.

      // The whole page
      export const pageWrapper = 'min-h-screen bg-gray-50 p-6 dark:bg-gray-950';
      // The big heading of a page
      export const pageTitle = 'mb-4 text-2xl font-bold text-gray-900 dark:text-white';
      // The <ul> that holds the cards
      export const productList = 'grid gap-3';
      // The box around one product
      export const card = 'rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900';
      // A link to another page (info = blue)
      export const link = 'font-semibold text-blue-500 hover:underline dark:text-blue-400';
      // Quiet grey text: prices, "Loading..."
      export const mutedText = 'mb-4 text-gray-600 dark:text-gray-300';
      // The error message (danger = red)
      export const errorText = 'text-red-500 dark:text-red-400';
    features/products/types.ts: |
      // The shapes of the products feature.
      export type Product = {
        id: number;
        name: string;
        price: number;
      };
    features/products/api/products.ts: |
      import type { Product } from '../types';

      // The API layer: plain functions that talk to the server, and nothing else.
      export async function getProducts(): Promise<Product[]> {
        const response = await fetch('https://api.example.com/products');
        // A failed answer is not an error for fetch, so we throw one ourselves
        if (!response.ok) {
          throw new Error('Could not load the products');
        }
        return await response.json();
      }
    features/products/hooks/useFetchProducts.ts: |
      import { useState, useEffect, useCallback } from 'react';
      import { getProducts } from '../api/products';
      import type { Product } from '../types';

      // The read hook: loads the products and returns { products, isLoading, error, reload }.
      export function useFetchProducts() {
        const [products, setProducts] = useState<Product[]>([]);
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
            setError('Could not load the products');
          } finally {
            setIsLoading(false);
          }
        }, []);

        useEffect(() => {
          // void: we start the loading, but don't wait for it here
          void reload();
        }, [reload]);

        return { products, isLoading, error, reload };
      }
    features/products/index.ts: |
      // The front door of the products feature: what the rest of the app may import.
      export { routes } from './routes';
    App.tsx: |
      import { createMemoryRouter, RouterProvider } from 'react-router';
      import type { RouteObject } from 'react-router';
      import { routes as productRoutes } from './features/products';

      // Every feature brings its own routes. App puts them all in one list.
      // (With a users feature, it would be [...productRoutes, ...userRoutes].)
      const allRoutes: RouteObject[] = [...productRoutes];

      // The preview has no address bar, so this router keeps the address in memory.
      // It starts at /products. A real app reads the browser's address bar instead.
      const router = createMemoryRouter(allRoutes, { initialEntries: ['/products'] });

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
    - features/products/pages/ProductsPage.tsx
    - features/products/styles/productsClass.ts
    - features/products/types.ts
    - features/products/api/products.ts
    - features/products/hooks/useFetchProducts.ts
    - features/products/index.ts
    - App.tsx
    - main.tsx
    - index.html
  checks:
    - type: element-exists
      selector: li a
      count: 3
      label: At /products, the list shows 3 product links
      message: "Keep the first route in routes.tsx - { path: '/products', element: <ProductsPage /> }"
    - type: after-click
      selector: "#product-link-2"
      then:
        type: element-text
        selector: "#product-name"
        text: Mouse
      label: Clicking Mouse opens its page, with the heading "Mouse"
      message: "Add { path: '/products/:id', element: <ProductPage /> }. In ProductPage - const params = useParams<'id'>(); then const productId = Number(params.id);"
    - type: after-click
      selector: "#back"
      then:
        type: element-exists
        selector: li a
        count: 3
      label: The back link goes back to the list
    - type: code-includes
      file: features/products/routes.tsx
      text: RouteObject
      label: routes has the type RouteObject[]
      message: "import type { RouteObject } from 'react-router'; then export const routes: RouteObject[] = [ ... ];"
    - type: code-includes
      file: features/products/routes.tsx
      text: /products/:id
      label: "There is a route with a path parameter - /products/:id"
    - type: code-includes
      file: features/products/pages/ProductPage.tsx
      text: useParams
      label: ProductPage reads the id with useParams
      message: "Import it - import { Link, useParams } from 'react-router'; - and call it at the top of ProductPage."
    - type: code-includes
      file: features/products/pages/ProductPage.tsx
      text: Number(
      label: The id is turned into a number
      message: "useParams gives text, like '2'. The products have number ids, so - Number(params.id)."
    - type: no-type-errors
      label: No type errors
      message: "Read the red line. In routes.tsx, ProductPage must be imported. In ProductPage, compare a number with a number."
  hints:
    - "Two more imports at the top of routes.tsx - import type { RouteObject } from 'react-router'; and import ProductPage from './pages/ProductPage';"
    - "Then export const routes: RouteObject[] = [ ... ]; with a second object in the list - { path: '/products/:id', element: <ProductPage /> }"
    - "In ProductPage, replace const productId = 0; with two lines - const params = useParams<'id'>(); and const productId = Number(params.id);"
    - "useParams is a hook: call it at the top, next to useFetchProducts, before any return."
  solution:
    features/products/routes.tsx: |
      import type { RouteObject } from 'react-router';
      import ProductsPage from './pages/ProductsPage';
      import ProductPage from './pages/ProductPage';

      // The routes of the products feature: which address shows which page.
      export const routes: RouteObject[] = [
        { path: '/products', element: <ProductsPage /> },
        // :id is a path parameter - it matches /products/1, /products/2, ...
        { path: '/products/:id', element: <ProductPage /> },
      ];
    features/products/pages/ProductPage.tsx: |
      import { Link, useParams } from 'react-router';
      import { useFetchProducts } from '../hooks/useFetchProducts';
      import { pageWrapper, pageTitle, mutedText, link } from '../styles/productsClass';

      // The page of ONE product. Its address has the id in it, like /products/2
      function ProductPage() {
        const { products, isLoading } = useFetchProducts();
        // At /products/2, params is { id: '2' } - text, not a number
        const params = useParams<'id'>();
        // Number('2') is 2. A missing or wrong id gives NaN, which matches no product.
        const productId = Number(params.id);

        // Wait for the list first, or we'd say "not found" while it's still loading
        if (isLoading) {
          return <p className={mutedText}>Loading...</p>;
        }

        // The practice API has no address for one product, so we look for it in the list
        const product = products.find((item) => item.id === productId);

        // A wrong id in the address, like /products/99 or /products/abc
        if (product === undefined) {
          return (
            <div className={pageWrapper}>
              <h2 id="product-name" className={pageTitle}>Product not found</h2>
              <Link id="back" to="/products" className={link}>← All products</Link>
            </div>
          );
        }

        return (
          <div className={pageWrapper}>
            <h2 id="product-name" className={pageTitle}>{product.name}</h2>
            <p className={mutedText}>{product.price} €</p>
            <Link id="back" to="/products" className={link}>← All products</Link>
          </div>
        );
      }

      export default ProductPage;
quiz:
  - question: "The route is { path: '/products/:id' } and the address is /products/2. What does useParams<'id'>() give?"
    options:
      - "{ id: '2' } - text"
      - "{ id: 2 } - a number"
      - "2"
    answer: 0
    explanation: An address is text, so every path parameter is text. Turn it into a number yourself with Number(params.id).
  - question: The address is /products/abc. What does the page show?
    code: |
      const productId = Number(params.id);   // Number('abc')
      const product = products.find((item) => item.id === productId);
      if (product === undefined) {
        return <h2>Product not found</h2>;
      }
    options:
      - Product not found
      - The first product
      - The app crashes
    answer: 0
    explanation: Number('abc') is NaN ("not a number"). No product has the id NaN, so find gives undefined, and the page says so.
  - question: Why does this lesson use createMemoryRouter?
    options:
      - The preview has no address bar, so the address is kept in memory
      - Memory routers are faster than real ones
      - Because the products are stored in memory
    answer: 0
    explanation: A real app reads the address bar of the browser. The preview has none, so the router keeps the address in memory and starts at /products.
---

# Pages and routes

A real app has many **pages**: the product list, one product, the cart... Each
page has its own **address**, like `/products` or `/products/2`. You can
bookmark it, share it, and use the Back button.

The piece that matches an address to a page is the **router** (from the
`react-router` library). Each "this address → this page" pair is a **route**.

## Each feature brings its own routes

The products feature knows its pages, so it lists its routes in its own
`routes.tsx`:

```tsx
import type { RouteObject } from 'react-router';

export const routes: RouteObject[] = [
  { path: '/products', element: <ProductsPage /> },     // the list
  { path: '/products/:id', element: <ProductPage /> },  // one product
];
```

- `RouteObject` is the type of **one route**, so `RouteObject[]` is a list of them.
  Misspell `path` and TypeScript tells you straight away.
- The file is `.tsx` because `element` holds JSX.
- The feature's front door, `index.ts`, exports `routes`. **App** puts every
  feature's routes in one list and gives them to the router. App doesn't need
  to know the pages.

**Why memory?** A real app's router reads the browser's address bar. The
preview has **no address bar**, so we use `createMemoryRouter`: it keeps the
address in memory, starting at `/products`.

## Links change the address

Use `<Link>`, not `<a href>`. An `<a>` loads the whole site again. A `<Link>`
only changes the address, and the router draws the new page.

```tsx
<Link to={'/products/' + product.id}>{product.name}</Link>
```

## :id - a path parameter

`:id` in a path means "**any value here**". `/products/:id` matches
`/products/1`, `/products/2`... The page reads the value with the
`useParams` hook:

```tsx
const params = useParams<'id'>();       // at /products/2: { id: '2' }
const productId = Number(params.id);    // 2
```

An address is **text**, so `params.id` is a string: `'2'`, not `2`. It can also
be `undefined`. Always convert it yourself.

```tsx
// ❌ '2' === 2 is false: the product is never found (TypeScript warns you)
products.find((item) => item.id === params.id);

// ✅ Compare a number with a number
products.find((item) => item.id === Number(params.id));
```

## What happens, step by step

1. The app starts at `/products`. The router finds that route and draws
   **ProductsPage**: 3 links.
2. You click **Mouse**. The `<Link>` changes the address to `/products/2`.
3. The router finds `/products/:id` and draws **ProductPage** instead.
4. `useParams` gives `{ id: '2' }`. `Number` turns it into `2`.
5. The products load, `find` finds Mouse, and the heading says **Mouse**.
6. You click **← All products**: the address is `/products` again, and the
   list is back.

A wrong address, like `/products/abc`? `Number('abc')` is `NaN` (not a number),
nothing matches, and the page says "Product not found". Always handle that case.

## Remember

- A **route** = a path + the page to draw. Each feature exports its routes from
  `routes.tsx`, typed `RouteObject[]`; App combines them.
- `<Link to="...">` changes the page without reloading the site.
- `useParams` values are **strings** (or `undefined`): convert them, and handle
  an id that matches nothing.
