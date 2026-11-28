---
id: testing-action-hook
title: Testing an action hook
track: testing
order: 8
challenge:
  instructions: "Write two tests for useSaveProduct, inside the describe. 1) 'saves the product and gives back true' - the fake createProduct works; save(newProduct) gives back true, and createProduct was called with newProduct. 2) 'gives back false when the server fails' - the fake fails with new Error('Server is down'); save gives back false. Call save inside await act(async () => { ... })."
  files:
    features/products/hooks/useSaveProduct.test.tsx: |
      import { describe, it, expect, vi, beforeEach } from 'vitest';
      import { renderHook, act } from '@testing-library/react';
      import { createProduct } from '../api/products';
      import type { NewProduct } from '../types';
      import { useSaveProduct } from './useSaveProduct';

      // The hook calls createProduct: fake it, so no test saves on the real server
      vi.mock('../api/products', () => ({
        createProduct: vi.fn(),
      }));

      // The product both tests try to save
      const newProduct: NewProduct = { name: 'Lamp', price: 30 };

      beforeEach(() => {
        vi.clearAllMocks();
      });

      describe('useSaveProduct', () => {
        // Test 1: 'saves the product and gives back true'

        // Test 2: 'gives back false when the server fails'
      });
    features/products/hooks/useSaveProduct.ts: |
      import { useState, useCallback } from 'react';
      import { createProduct } from '../api/products';
      import type { NewProduct } from '../types';

      // What the action hook gives back to the page
      type SaveProductResult = {
        save: (product: NewProduct) => Promise<boolean>;
        isSaving: boolean;
      };

      // The action hook of the products feature.
      // It does nothing on its own: it saves a product only when the page asks.
      export function useSaveProduct(): SaveProductResult {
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
    features/products/api/products.ts: |
      import type { Product, NewProduct } from '../types';

      // The API layer of the products feature.
      // Only plain functions that talk to the server go in this file.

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
      // The shapes of the products feature.

      // A product, as the server stores it
      export type Product = {
        id: number;
        name: string;
        price: number;
      };

      // A product we are about to create: no id yet, the server gives the id
      export type NewProduct = Omit<Product, 'id'>;
  readonly:
    - features/products/hooks/useSaveProduct.ts
    - features/products/api/products.ts
    - features/products/types.ts
  checks:
    - type: tests-pass
      count: 2
      label: Two tests, and both pass
      message: "Write two it(...) inside the describe. If one fails, read the red reason under it in the report."
    - type: tests-pass
      name: saves the product and gives back true
      label: "A test called 'saves the product and gives back true' passes"
    - type: tests-pass
      name: gives back false when the server fails
      label: "A test called 'gives back false when the server fails' passes"
    - type: code-includes
      file: features/products/hooks/useSaveProduct.test.tsx
      text: renderHook(
      label: The tests run the hook with renderHook
      message: "const { result } = renderHook(() => useSaveProduct());"
    - type: code-includes
      file: features/products/hooks/useSaveProduct.test.tsx
      text: act(async
      label: The tests call save inside act
      message: "await act(async () => { saved = await result.current.save(newProduct); });"
    - type: code-includes
      file: features/products/hooks/useSaveProduct.test.tsx
      text: toHaveBeenCalledWith(
      label: The first test checks what createProduct was called with
      message: "expect(createProduct).toHaveBeenCalledWith(newProduct);"
    - type: code-includes
      file: features/products/hooks/useSaveProduct.test.tsx
      text: mockRejectedValue(
      label: The second test makes the fake fail with mockRejectedValue
    - type: no-type-errors
  hints:
    - "Arrange - vi.mocked(createProduct).mockResolvedValue({ id: 4, name: 'Lamp', price: 30 }); - then const { result } = renderHook(() => useSaveProduct());"
    - "Act - let saved = false; await act(async () => { saved = await result.current.save(newProduct); });"
    - "Assert - expect(saved).toBe(true); expect(createProduct).toHaveBeenCalledWith(newProduct);"
    - "Test 2 is the same, but with vi.mocked(createProduct).mockRejectedValue(new Error('Server is down')); and expect(saved).toBe(false);"
  solution:
    features/products/hooks/useSaveProduct.test.tsx: |
      import { describe, it, expect, vi, beforeEach } from 'vitest';
      import { renderHook, act } from '@testing-library/react';
      import { createProduct } from '../api/products';
      import type { NewProduct } from '../types';
      import { useSaveProduct } from './useSaveProduct';

      // The hook calls createProduct: fake it, so no test saves on the real server
      vi.mock('../api/products', () => ({
        createProduct: vi.fn(),
      }));

      // The product both tests try to save
      const newProduct: NewProduct = { name: 'Lamp', price: 30 };

      beforeEach(() => {
        vi.clearAllMocks();
      });

      describe('useSaveProduct', () => {
        it('saves the product and gives back true', async () => {
          // Arrange: the fake server saves it and answers with the new product
          vi.mocked(createProduct).mockResolvedValue({ id: 4, name: 'Lamp', price: 30 });
          const { result } = renderHook(() => useSaveProduct());

          // Act: save, and let React finish its updates
          let saved = false;
          await act(async () => {
            saved = await result.current.save(newProduct);
          });

          // Assert
          expect(saved).toBe(true);
          expect(createProduct).toHaveBeenCalledWith(newProduct);
          expect(result.current.isSaving).toBe(false);
        });

        it('gives back false when the server fails', async () => {
          // Arrange: the fake server fails
          vi.mocked(createProduct).mockRejectedValue(new Error('Server is down'));
          const { result } = renderHook(() => useSaveProduct());

          // Act
          let saved = true;
          await act(async () => {
            saved = await result.current.save(newProduct);
          });

          // Assert
          expect(saved).toBe(false);
          expect(result.current.isSaving).toBe(false);
        });
      });
quiz:
  - question: Why do we need waitFor in a read hook test, but not in an action hook test?
    options:
      - A read hook loads by itself after the draw, so we wait for it. With an action hook WE call save and await it, so we know when it's done.
      - Action hooks are faster
      - waitFor only works with useEffect
    answer: 0
    explanation: Nobody tells us when a read hook's effect has finished, so waitFor keeps checking. save is our own call - await act(...) waits for it and for React's updates.
  - question: What does this check prove that expect(saved).toBe(true) doesn't?
    code: |
      expect(createProduct).toHaveBeenCalledWith(newProduct);
    options:
      - Nothing more
      - That the hook really sent OUR product to the api - not nothing, and not a different object
      - That the server stored it
    answer: 1
    explanation: A broken save could return true without calling the api, or send the wrong data. toHaveBeenCalledWith checks what the fake received. (The server is fake, so nothing is really stored.)
---

# Testing an action hook

Last lesson, the hook loaded **by itself**, so we waited with `waitFor`. An
**action hook** like `useSaveProduct` is different: it does nothing until
someone calls `save`. In the test, **we** are that someone.

What do we want to know?

- When the server works: does `save` give back **`true`**? And did it send
  **our product** to `createProduct`?
- When the server fails: does `save` give back **`false`** (instead of crashing)?

## act: "let React finish before we look"

`save` changes the hook's state: `isSaving` becomes `true`, then `false`.
Each change means a new draw. We must let React **finish those draws**
before we look at the results.

**`act`** does that. Anything that changes state goes inside it, and
`await act(...)` only ends when React has finished updating.

```tsx
const { result } = renderHook(() => useSaveProduct());

let saved = false; // outside, so we can read it after act
await act(async () => {
  // Inside act: the call that changes state
  saved = await result.current.save(newProduct);
});

expect(saved).toBe(true);
```

Why `let saved` outside? Because `act` gives back nothing useful. We keep
`save`'s answer in a variable, and check it after.

Without `act`, React prints a warning in red: *"An update was not wrapped in
act(...)"*. It means: "you looked before I finished".

## What happens, step by step

1. `vi.mocked(createProduct).mockResolvedValue({...})` - the fake will work.
2. `renderHook` - draw 1: `isSaving` is `false`, nothing is saved.
3. `act` starts. `save(newProduct)` sets `isSaving: true` and calls the fake.
4. The fake answers. `save` gives back `true`, and `finally` sets
   `isSaving: false`.
5. `act` ends only after React has drawn the changes. Now we look.

## Did it send the right thing?

`saved` being `true` isn't enough. A broken hook could return `true` without
calling the api at all! The fake remembers what it received, so we ask it:

```tsx
// The fake createProduct was called with exactly this product
expect(createProduct).toHaveBeenCalledWith(newProduct);
```

**`toHaveBeenCalledWith(...)`** passes when the fake was called with those
values (equal ones, like `toEqual`).

## The failure path

```tsx
// The fake server fails: save should catch it and give back false
vi.mocked(createProduct).mockRejectedValue(new Error('Server is down'));
```

The page relies on that `false` to show "Could not save". And we can also
check `result.current.isSaving` is `false` again - never stuck on "Saving...".

## Remember

- An action hook does nothing alone: **the test calls `save`**.
- Wrap it in **`await act(async () => { ... })`**, so React finishes before you look.
- Check the answer (`true` / `false`) **and** what was sent: **`toHaveBeenCalledWith`**.
