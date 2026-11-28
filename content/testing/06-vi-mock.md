---
id: testing-vi-mock
title: "Faking a whole file: vi.mock"
track: testing
order: 6
challenge:
  instructions: "ProductsPage.test.tsx talks to the real server, so its test fails. 1) Fake the api file with vi.mock, so getProducts becomes a fake function. 2) In the first test, make the fake give back Teapot (25) and Cup (8). 3) Write a second test called 'shows the error when the server fails' - make getProducts fail with new Error('Server is down'), and check that the page shows Server is down."
  files:
    features/products/pages/ProductsPage.test.tsx: |
      import { describe, it, expect, vi, beforeEach } from 'vitest';
      import { render, screen } from '@testing-library/react';
      import { getProducts } from '../api/products';
      import ProductsPage from './ProductsPage';

      // 1) Fake the api file here, so no test talks to the real server

      // The fakes remember every call: forget them before each test
      beforeEach(() => {
        vi.clearAllMocks();
      });

      describe('ProductsPage', () => {
        it('shows the products from the server', async () => {
          // 2) Make getProducts give back two products: Teapot (25) and Cup (8)

          render(<ProductsPage />);

          // The products arrive a moment later, so we wait for them with findByText
          expect(await screen.findByText('Teapot - 25 €')).toBeInTheDocument();
          expect(screen.getByText('Cup - 8 €')).toBeInTheDocument();
        });

        // 3) Write the second test here: 'shows the error when the server fails'
      });
    features/products/pages/ProductsPage.tsx: |
      import { useFetchProducts } from '../hooks/useFetchProducts';

      function ProductsPage() {
        const { products, isLoading, error } = useFetchProducts();

        if (isLoading) {
          return <p>Loading...</p>;
        }
        if (error) {
          return <p className="error">{error}</p>;
        }
        return (
          <ul>
            {products.map((product) => <li key={product.id}>{product.name} - {product.price} €</li>)}
          </ul>
        );
      }

      export default ProductsPage;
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

      // The read hook of the products feature: loads the products when the page appears.
      export function useFetchProducts(): FetchProductsResult {
        const [products, setProducts] = useState<Product[]>([]);
        const [isLoading, setIsLoading] = useState(true);
        const [error, setError] = useState('');

        const reload = useCallback(async (): Promise<void> => {
          setIsLoading(true);
          setError('');
          try {
            const data = await getProducts();
            setProducts(data);
          } catch (loadError) {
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
          void reload();
        }, [reload]);

        return { products, isLoading, error, reload };
      }
    features/products/api/products.ts: |
      import type { Product } from '../types';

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
    features/products/types.ts: |
      // The shapes of the products feature.

      // A product, as the server stores it
      export type Product = {
        id: number;
        name: string;
        price: number;
      };
  readonly:
    - features/products/pages/ProductsPage.tsx
    - features/products/hooks/useFetchProducts.ts
    - features/products/api/products.ts
    - features/products/types.ts
  checks:
    - type: tests-pass
      count: 2
      label: Both tests pass
      message: "Read the red reason under each failing test. No fake yet? Add vi.mock('../api/products', ...) under the imports. Only one test? Write the second one."
    - type: tests-pass
      name: shows the error when the server fails
      label: "There is a test called 'shows the error when the server fails'"
      message: "Write a second it(...) inside the describe, with exactly that name."
    - type: code-includes
      file: features/products/pages/ProductsPage.test.tsx
      text: vi.mock(
      label: The test file fakes the api file with vi.mock
      message: "Under the imports - vi.mock('../api/products', () => ({ getProducts: vi.fn() }));"
    - type: code-includes
      file: features/products/pages/ProductsPage.test.tsx
      text: mockResolvedValue(
      label: The fake gives back products with mockResolvedValue
      message: "In the first test - vi.mocked(getProducts).mockResolvedValue([...]);"
    - type: code-includes
      file: features/products/pages/ProductsPage.test.tsx
      text: mockRejectedValue(
      label: The fake fails with mockRejectedValue
      message: "In the second test - vi.mocked(getProducts).mockRejectedValue(new Error('Server is down'));"
    - type: no-type-errors
  hints:
    - "Under the imports - vi.mock('../api/products', () => ({ getProducts: vi.fn() })); - the path is the same one the test file uses to import getProducts."
    - "First test - vi.mocked(getProducts).mockResolvedValue([{ id: 1, name: 'Teapot', price: 25 }, { id: 2, name: 'Cup', price: 8 }]);"
    - "Second test - make the fake fail with vi.mocked(getProducts).mockRejectedValue(new Error('Server is down')); then render(<ProductsPage />); and expect(await screen.findByText('Server is down')).toBeInTheDocument();"
  solution:
    features/products/pages/ProductsPage.test.tsx: |
      import { describe, it, expect, vi, beforeEach } from 'vitest';
      import { render, screen } from '@testing-library/react';
      import { getProducts } from '../api/products';
      import ProductsPage from './ProductsPage';

      // Fake the api file, so no test talks to the real server
      vi.mock('../api/products', () => ({
        getProducts: vi.fn(),
      }));

      // The fakes remember every call: forget them before each test
      beforeEach(() => {
        vi.clearAllMocks();
      });

      describe('ProductsPage', () => {
        it('shows the products from the server', async () => {
          // The fake server answers with two products
          vi.mocked(getProducts).mockResolvedValue([
            { id: 1, name: 'Teapot', price: 25 },
            { id: 2, name: 'Cup', price: 8 },
          ]);

          render(<ProductsPage />);

          // The products arrive a moment later, so we wait for them with findByText
          expect(await screen.findByText('Teapot - 25 €')).toBeInTheDocument();
          expect(screen.getByText('Cup - 8 €')).toBeInTheDocument();
        });

        it('shows the error when the server fails', async () => {
          // The fake server fails
          vi.mocked(getProducts).mockRejectedValue(new Error('Server is down'));

          render(<ProductsPage />);

          expect(await screen.findByText('Server is down')).toBeInTheDocument();
        });
      });
quiz:
  - question: Why do we fake the api file instead of calling the real server in a test?
    options:
      - Because the real server is slow, its data changes, and it may be down - the test would fail even when our code is fine
      - Because fetch doesn't work inside tests
      - Because TypeScript doesn't allow it
    answer: 0
    explanation: A test should only fail when OUR code is wrong. With a fake, the answer is always the same, it's instant, and we can even make it fail on purpose.
  - question: There is no beforeEach with vi.clearAllMocks(). Test 1 calls getProducts once, then test 2 runs. What does this line in test 2 say?
    code: |
      // in test 2, after the page loaded once
      expect(getProducts).toHaveBeenCalledTimes(1);
    options:
      - It passes - one call
      - It fails - the fake remembers 2 calls, one from each test
    answer: 1
    explanation: A fake keeps a list of every call, across tests. vi.clearAllMocks() in beforeEach empties that list before each test, so every test starts fresh.
  - question: The products arrive from a fake that answers after a moment. Which line waits for them?
    options:
      - "screen.getByText('Teapot - 25 €')"
      - "await screen.findByText('Teapot - 25 €')"
    answer: 1
    explanation: getBy looks right now, and fails if the text isn't there yet. findBy keeps looking (for up to 1 second) until it appears - don't forget the await.
---

# Faking a whole file: vi.mock

`ProductsPage` loads its products from a server. How do we test it?

If the test calls the **real server**, three bad things can happen:

- It's **slow**. Hundreds of tests, each waiting for the network.
- The data **changes**. Someone adds a product, and your test breaks.
- The server is **down**. Your test fails, but your code is fine!

And how would you test "the page shows an error when the server fails"?
You can't switch the real server off whenever you want.

Think of a movie with a dangerous scene. They don't risk the real actor:
they use a **stunt double** who looks the same. In a test, we give the page a
stunt double for the server.

## vi.mock: "give them a fake instead"

In the feature, only `api/products.ts` talks to the server. So we replace
**that one file** with a fake:

```tsx
import { getProducts } from '../api/products';
import ProductsPage from './ProductsPage';

// Anyone who imports '../api/products' now gets this object instead of the real file
vi.mock('../api/products', () => ({
  getProducts: vi.fn(), // a fake function, like the vi.fn() you used for props
}));
```

**`vi.mock(path, factory)`** says: "when anyone imports this file, give them
what this function returns". The path is written **from the test file**,
like an import. Now the page's hook calls our fake `getProducts`, not the
real one.

## Choosing what the fake gives back

`getProducts` is `async`: it gives back a **Promise**. So the fake must too:

```tsx
// "When called, give back a Promise that ends with this list" - like the server answering
vi.mocked(getProducts).mockResolvedValue([{ id: 1, name: 'Teapot', price: 25 }]);

// "When called, give back a Promise that FAILS with this error" - like the server breaking
vi.mocked(getProducts).mockRejectedValue(new Error('Server is down'));
```

**`vi.mocked(getProducts)`** changes nothing while the test runs. It only
tells TypeScript: "this is a fake now", so it lets you use `.mockResolvedValue`.

```tsx
// ❌ No answer chosen: the fake gives back undefined, and the page crashes on undefined.map
render(<ProductsPage />);

// ✅ Choose the answer FIRST (Arrange), then draw the page (Act)
vi.mocked(getProducts).mockResolvedValue([{ id: 1, name: 'Teapot', price: 25 }]);
render(<ProductsPage />);
```

## What happens, step by step

1. **Vitest moves every `vi.mock` to the top of the file**, above the imports.
   It does this for you, because imports run first: the fake must be ready
   *before* the page's hook imports `getProducts`.
2. The imports run. The hook gets the fake `getProducts`.
3. The test chooses the answer with `mockResolvedValue`.
4. `render` draws the page: "Loading...". The hook calls the fake.
5. A moment later the fake answers, and the page draws the list.
6. **`await screen.findByText(...)`** waits for the text to appear (up to
   1 second). `getByText` would look right away, see "Loading...", and fail.

## Fakes remember: clear them before each test

A fake keeps a list of **every call**. Test 2 would still see the calls from
test 1. So, like real projects, we empty those lists before each test:

```tsx
beforeEach(() => {
  vi.clearAllMocks(); // every fake forgets its calls
});
```

## Remember

- A test shouldn't talk to the real server: **fake the api file** with `vi.mock`.
- Choose the answer with **`mockResolvedValue`** (works) or **`mockRejectedValue`** (fails).
- Data that arrives later: **`await screen.findByText(...)`**.
- **`vi.clearAllMocks()`** in `beforeEach`, so each test starts fresh.
