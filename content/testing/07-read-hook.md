---
id: testing-read-hook
title: "Testing a read hook: renderHook and waitFor"
track: testing
order: 7
challenge:
  instructions: "Write two tests for useFetchProducts, inside the describe. 1) 'loads the products' - the fake gives back two products; after loading, the hook has them, error is '', and getProducts was called once. 2) 'gives back the error when the server fails' - the fake fails with new Error('Server is down'); after loading, error is 'Server is down' and products is []."
  files:
    features/products/hooks/useFetchProducts.test.tsx: |
      import { describe, it, expect, vi, beforeEach } from 'vitest';
      import { renderHook, waitFor } from '@testing-library/react';
      import { getProducts } from '../api/products';
      import { useFetchProducts } from './useFetchProducts';

      // The hook calls getProducts: fake it, so no test talks to the real server
      vi.mock('../api/products', () => ({
        getProducts: vi.fn(),
      }));

      beforeEach(() => {
        vi.clearAllMocks();
      });

      describe('useFetchProducts', () => {
        // Test 1: 'loads the products'

        // Test 2: 'gives back the error when the server fails'
      });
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
    - features/products/hooks/useFetchProducts.ts
    - features/products/api/products.ts
    - features/products/types.ts
  checks:
    - type: tests-pass
      count: 2
      label: Two tests, and both pass
      message: "Write two it(...) inside the describe. If one fails, read the red reason under it in the report."
    - type: tests-pass
      name: loads the products
      label: "A test called 'loads the products' passes"
    - type: tests-pass
      name: gives back the error when the server fails
      label: "A test called 'gives back the error when the server fails' passes"
    - type: code-includes
      file: features/products/hooks/useFetchProducts.test.tsx
      text: renderHook(
      label: The tests run the hook with renderHook
      message: "const { result } = renderHook(() => useFetchProducts());"
    - type: code-includes
      file: features/products/hooks/useFetchProducts.test.tsx
      text: waitFor(
      label: The tests wait for the loading to end with waitFor
      message: "await waitFor(() => expect(result.current.isLoading).toBe(false));"
    - type: code-includes
      file: features/products/hooks/useFetchProducts.test.tsx
      text: mockRejectedValue(
      label: The error test makes the fake fail with mockRejectedValue
    - type: code-includes
      file: features/products/hooks/useFetchProducts.test.tsx
      text: toHaveBeenCalledTimes(1)
      label: The first test checks that getProducts was called once
      message: "expect(getProducts).toHaveBeenCalledTimes(1);"
    - type: no-type-errors
  hints:
    - "Each test has the same three parts - Arrange (vi.mocked(getProducts).mockResolvedValue([...])), Act (const { result } = renderHook(() => useFetchProducts());), Assert (wait, then expect)."
    - "Before you look at products or error, wait - await waitFor(() => expect(result.current.isLoading).toBe(false)); - and don't forget async on the it(...) function."
    - "Then - expect(result.current.products).toEqual([...the same two products...]); expect(result.current.error).toBe(''); expect(getProducts).toHaveBeenCalledTimes(1);"
    - "Error test - vi.mocked(getProducts).mockRejectedValue(new Error('Server is down')); then, after waitFor - expect(result.current.error).toBe('Server is down'); expect(result.current.products).toEqual([]);"
  solution:
    features/products/hooks/useFetchProducts.test.tsx: |
      import { describe, it, expect, vi, beforeEach } from 'vitest';
      import { renderHook, waitFor } from '@testing-library/react';
      import { getProducts } from '../api/products';
      import { useFetchProducts } from './useFetchProducts';

      // The hook calls getProducts: fake it, so no test talks to the real server
      vi.mock('../api/products', () => ({
        getProducts: vi.fn(),
      }));

      beforeEach(() => {
        vi.clearAllMocks();
      });

      describe('useFetchProducts', () => {
        it('loads the products', async () => {
          // Arrange: the fake server answers with two products
          vi.mocked(getProducts).mockResolvedValue([
            { id: 1, name: 'Teapot', price: 25 },
            { id: 2, name: 'Cup', price: 8 },
          ]);

          // Act: run the hook
          const { result } = renderHook(() => useFetchProducts());

          // Assert: wait until loading is over, then look at what the hook gives back
          await waitFor(() => expect(result.current.isLoading).toBe(false));
          expect(result.current.products).toEqual([
            { id: 1, name: 'Teapot', price: 25 },
            { id: 2, name: 'Cup', price: 8 },
          ]);
          expect(result.current.error).toBe('');
          expect(getProducts).toHaveBeenCalledTimes(1);
        });

        it('gives back the error when the server fails', async () => {
          // Arrange: the fake server fails
          vi.mocked(getProducts).mockRejectedValue(new Error('Server is down'));

          // Act
          const { result } = renderHook(() => useFetchProducts());

          // Assert
          await waitFor(() => expect(result.current.isLoading).toBe(false));
          expect(result.current.error).toBe('Server is down');
          expect(result.current.products).toEqual([]);
        });
      });
quiz:
  - question: Right after renderHook, with no waitFor, what is result.current.isLoading?
    code: |
      vi.mocked(getProducts).mockResolvedValue([{ id: 1, name: 'Cup', price: 8 }]);
      const { result } = renderHook(() => useFetchProducts());
      console.log(result.current.isLoading);
    options:
      - "true"
      - "false"
    answer: 0
    explanation: The fake answers a moment later, like a real server. Right after the first draw the hook is still loading. That's why we wait with waitFor before we look.
  - question: Why is this test wrong?
    code: |
      const { result } = renderHook(() => useFetchProducts());
      const { isLoading, products } = result.current;
      await waitFor(() => expect(isLoading).toBe(false));
    options:
      - It's fine
      - isLoading was copied before the wait, so it stays true forever and waitFor gives up after 1 second
      - renderHook can't be used with waitFor
    answer: 1
    explanation: Taking the values out is like taking a photo - the photo never changes. result.current always holds the newest values, so read result.current inside waitFor and after it.
---

# Testing a read hook: renderHook and waitFor

In real projects, most tests are tests of **hooks**. That makes sense: the
hooks do the work (load, save, handle errors), and the pages only draw.

But there's a problem. A hook can only run **inside a component**. If you
call `useFetchProducts()` straight from a test, React stops you with an error.

## renderHook: a tiny invisible component

**`renderHook`** makes a tiny component that draws **nothing**. Its only job
is to run your hook, and keep what the hook gave back.

```tsx
// Draws a tiny invisible component that calls useFetchProducts()
const { result } = renderHook(() => useFetchProducts());

// result.current = what the hook gave back on its LAST draw
console.log(result.current.isLoading); // true: still loading
```

Why `.current`? Every time the hook draws again, the newest values are put in
`result.current`. It's a box that always holds the latest answer.

## waitFor: "try again until it's true"

The fake server answers a moment later. So right after `renderHook`,
`isLoading` is still `true`.

**`waitFor`** runs your check again and again - for up to **1 second** -
until it passes. If it never passes, the test fails with the check's reason.

```tsx
// Keeps trying until isLoading is false (or gives up after 1 second)
await waitFor(() => expect(result.current.isLoading).toBe(false));

// Now the loading is over: look at the results
expect(result.current.products).toEqual([{ id: 1, name: 'Cup', price: 8 }]);
```

## What happens, step by step

1. `vi.mocked(getProducts).mockResolvedValue([...])` - the fake is ready.
2. `renderHook` - **draw 1** of the invisible component. The hook starts
   with `isLoading: true`, and its effect calls the fake `getProducts`.
3. `waitFor` checks: `isLoading` is `true` - not yet. It tries again a moment later.
4. The fake answers. The hook sets the products and `isLoading: false` -
   **draw 2**. `result.current` now holds the new values.
5. `waitFor` checks again: `false` - it passes, and the test goes on.
6. We check `products`, `error`, and that **the server was asked once**:
   `expect(getProducts).toHaveBeenCalledTimes(1)`.

## Arrange, Act, Assert

Every hook test has the same three parts, so it's easy to read:

```tsx
it('loads the products', async () => {
  vi.mocked(getProducts).mockResolvedValue([...]);           // Arrange: the fake's answer
  const { result } = renderHook(() => useFetchProducts());   // Act: run the hook
  await waitFor(() => expect(result.current.isLoading).toBe(false)); // Assert: wait...
  expect(result.current.products).toEqual([...]);            // ...then look
});
```

The **error test** is the same, but the fake fails:
`mockRejectedValue(new Error('Server is down'))`. Then the hook should give
back that message in `error`, and an empty list.

```tsx
// ❌ Copies the values once, like a photo: isLoading stays true forever
const { isLoading } = result.current;

// ✅ Always read result.current, so you get the newest values
await waitFor(() => expect(result.current.isLoading).toBe(false));
```

## Remember

- **`renderHook(() => useX())`** runs a hook in a tiny invisible component.
- **`result.current`** is what the hook gave back last - always read it fresh.
- **`await waitFor(...)`** tries again (up to 1 second) until loading is over.
- Test the success **and** the error: `mockResolvedValue` and `mockRejectedValue`.
