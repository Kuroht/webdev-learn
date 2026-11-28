---
id: testing-matchers
title: expect and its matchers
track: testing
order: 2
challenge:
  instructions: "filterProducts works, but it has no tests yet. In products.test.ts, inside describe('filterProducts'), write 3 tests - 1) searching 'mo' gives 2 products (use toHaveLength), 2) searching 'MOUSE' in big letters gives exactly [mouse] (use toEqual), 3) searching 'mo' leaves the keyboard out (use .not.toContain)."
  files:
    features/products/types.ts: |
      // The shapes of the products feature
      export type Product = {
        id: number;
        name: string;
        price: number;
      };
    features/products/utils/products.ts: |
      import type { Product } from '../types';

      // The products whose name contains the search text (big or small letters)
      export function filterProducts(products: Product[], search: string): Product[] {
        const searchText = search.toLowerCase();
        const matchingProducts: Product[] = [];
        for (const product of products) {
          if (product.name.toLowerCase().includes(searchText)) {
            matchingProducts.push(product);
          }
        }
        return matchingProducts;
      }

      // The product with this id, or null when there is none
      export function findProduct(products: Product[], id: number): Product | null {
        for (const product of products) {
          if (product.id === id) {
            return product;
          }
        }
        return null;
      }

      // Stops with an error when a price is impossible, so a bad price never reaches the cart
      export function checkPrice(price: number): void {
        if (price < 0) {
          throw new Error('A price cannot be negative');
        }
      }
    features/products/utils/products.test.ts: |
      // Tests for the product helpers (products.ts): filterProducts, findProduct and checkPrice.
      import { describe, it, expect } from 'vitest';
      import type { Product } from '../types';
      import { checkPrice, filterProducts, findProduct } from './products';

      // The same three products for every test
      const keyboard: Product = { id: 1, name: 'Keyboard', price: 49 };
      const mouse: Product = { id: 2, name: 'Mouse', price: 19 };
      const monitor: Product = { id: 3, name: 'Monitor', price: 199 };
      const products = [keyboard, mouse, monitor];

      describe('findProduct', () => {
        it('gives back the product with that id', () => {
          expect(findProduct(products, 2)).toBe(mouse);
        });

        it('gives back null when no product has that id', () => {
          expect(findProduct(products, 99)).toBeNull();
        });
      });

      describe('checkPrice', () => {
        it('stops with an error when the price is negative', () => {
          expect(() => checkPrice(-5)).toThrow('A price cannot be negative');
        });
      });

      describe('filterProducts', () => {
        // Write your 3 tests here, one it(...) each

      });
  readonly:
    - features/products/types.ts
    - features/products/utils/products.ts
  checks:
    - type: tests-pass
      count: 6
      label: 6 tests pass (the 3 given + your 3)
      message: "Write 3 it(...) tests inside describe('filterProducts'). If one is ❌, read its reason in the report."
    - type: code-includes
      file: features/products/utils/products.test.ts
      text: filterProducts(
      label: Your tests call filterProducts
    - type: code-includes
      file: features/products/utils/products.test.ts
      text: toHaveLength(
      label: A test counts the results with toHaveLength
    - type: code-includes
      file: features/products/utils/products.test.ts
      text: toEqual(
      label: A test compares a whole list with toEqual
    - type: code-includes
      file: features/products/utils/products.test.ts
      text: .not.toContain(
      label: A test checks that a product is left out, with .not.toContain
    - type: no-type-errors
      message: Read the type errors in the console - each one says the line.
  hints:
    - "Copy the shape of a given test - it('finds the products that contain the search', () => { ... });"
    - "const result = filterProducts(products, 'mo'); then expect(result).toHaveLength(2);"
    - "For the list - expect(filterProducts(products, 'MOUSE')).toEqual([mouse]); - toBe would fail here, because filter makes a NEW list."
    - "expect(filterProducts(products, 'mo')).not.toContain(keyboard);"
  solution:
    features/products/utils/products.test.ts: |
      // Tests for the product helpers (products.ts): filterProducts, findProduct and checkPrice.
      import { describe, it, expect } from 'vitest';
      import type { Product } from '../types';
      import { checkPrice, filterProducts, findProduct } from './products';

      // The same three products for every test
      const keyboard: Product = { id: 1, name: 'Keyboard', price: 49 };
      const mouse: Product = { id: 2, name: 'Mouse', price: 19 };
      const monitor: Product = { id: 3, name: 'Monitor', price: 199 };
      const products = [keyboard, mouse, monitor];

      describe('findProduct', () => {
        it('gives back the product with that id', () => {
          expect(findProduct(products, 2)).toBe(mouse);
        });

        it('gives back null when no product has that id', () => {
          expect(findProduct(products, 99)).toBeNull();
        });
      });

      describe('checkPrice', () => {
        it('stops with an error when the price is negative', () => {
          expect(() => checkPrice(-5)).toThrow('A price cannot be negative');
        });
      });

      describe('filterProducts', () => {
        it('finds the products that contain the search', () => {
          const result = filterProducts(products, 'mo');

          expect(result).toHaveLength(2);
        });

        it('ignores big and small letters', () => {
          const result = filterProducts(products, 'MOUSE');

          // toEqual: a new list, but with the same things inside
          expect(result).toEqual([mouse]);
        });

        it('leaves out the products that do not match', () => {
          const result = filterProducts(products, 'mo');

          expect(result).not.toContain(keyboard);
        });
      });
quiz:
  - question: Does this test pass?
    code: |
      const wanted = { name: 'Mouse' };
      expect({ name: 'Mouse' }).toBe(wanted);
    options:
      - Yes - both say name 'Mouse'
      - No - they are two different boxes
    answer: 1
    explanation: toBe asks "is it the very same box?". These are two objects that only look alike. toEqual would pass - it compares what's inside.
  - question: Why does this check need the arrow () => ?
    code: |
      expect(() => checkPrice(-5)).toThrow();
    options:
      - It doesn't - expect(checkPrice(-5)).toThrow() works the same
      - So expect can run checkPrice itself and catch the error
      - Because checkPrice is async
    answer: 1
    explanation: Without the arrow, checkPrice(-5) runs first and its error crashes the test before expect even starts. With the arrow, expect gets a function to run and watch.
  - question: Which check says "the list has no Keyboard in it"?
    options:
      - expect(result).not.toContain(keyboard)
      - expect(result).toContain(null)
      - expect(result).toHaveLength(0)
    answer: 0
    explanation: .not flips any check - "not to contain the keyboard". toHaveLength(0) would say the list is completely empty, which is a different claim.
---

# expect and its matchers

`expect(value)` takes the value you want to check. The word after it, like
`.toBe(...)`, says **how** to check it. These words are called **matchers**
(they check if the value *matches* what you want). There are many, but a handful
do most of the work.

## toBe and toEqual: the same box, or the same contents?

Picture each object or list as a **box**. Two boxes can hold the same things and
still be **two different boxes**.

```ts
const mouse = { id: 2, name: 'Mouse' };

expect(mouse).toBe(mouse);                       // ✅ the very same box
expect({ id: 2, name: 'Mouse' }).toBe(mouse);    // ❌ a different box (same contents!)
expect({ id: 2, name: 'Mouse' }).toEqual(mouse); // ✅ same contents
```

- **`toBe`** - "is it the **very same** box?" Use it for numbers, text,
  `true`/`false`... and when you want *that exact object*.
- **`toEqual`** - "does it have the **same things inside**?" Use it for objects
  and lists you build again, like the result of a filter.

A filter always makes a **new** list. So `expect(filterProducts(...)).toBe([mouse])`
fails, even when the list holds just the mouse. Use `toEqual([mouse])`.

## Checking lists

```ts
const result = filterProducts(products, 'mo');   // Mouse and Monitor

expect(result).toHaveLength(2);      // it has 2 things in it
expect(result).toContain(mouse);     // the mouse is in it
```

## Nothing there: toBeNull

```ts
expect(findProduct(products, 99)).toBeNull();    // no product 99 → null
```

## The opposite: .not

Put **`.not`** before any matcher to flip it:

```ts
expect(result).not.toContain(keyboard);  // the keyboard is NOT in it
```

## Errors: toThrow, and why the arrow

`checkPrice(-5)` **throws** an error on purpose. To test that, wrap the call in
an arrow function:

```ts
// ❌ checkPrice runs right here, its error crashes the test, expect never sees it
expect(checkPrice(-5)).toThrow();

// ✅ expect gets a function. It runs it itself, catches the error, and checks it
expect(() => checkPrice(-5)).toThrow('A price cannot be negative');
```

The text inside `toThrow('...')` is optional. With it, the test also checks the
error's message.

## Read the report

Each matcher explains itself when it fails:

```
expected [ { id: 2, name: 'Mouse', price: 19 } ] to have a length of 2 but got 1
expected { id: 2, name: 'Mouse', price: 19 } to be null
```

## Remember

- `toBe` = the very same box. `toEqual` = the same things inside (use it for new lists and objects).
- Lists: `toHaveLength(n)`, `toContain(item)`. Nothing there: `toBeNull()`.
- `.not` flips any matcher.
- Errors: `expect(() => code()).toThrow()` - the arrow lets expect run the code itself.
