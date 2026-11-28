---
id: testing-user-event
title: Clicking and typing in a test
track: testing
order: 4
challenge:
  instructions: "In ProductSearch.test.tsx, add 2 tests that use the search like a person - 1) typing 'mo' in the Search box leaves 2 products, and Keyboard is gone. 2) typing 'mo' and then clicking Clear empties the box (toHaveValue('')) and shows all 3 products again. Start each test with const user = userEvent.setup(); and await every user action."
  files:
    features/products/types.ts: |
      // The shapes of the products feature
      export type Product = {
        id: number;
        name: string;
        price: number;
      };
    features/products/components/ProductSearch.tsx: |
      import { useState } from 'react';
      import type { ChangeEvent } from 'react';
      import type { Product } from '../types';

      type ProductSearchProps = {
        products: Product[];
      };

      // A search box over a list of products. Clear empties the box, so every product shows again.
      function ProductSearch({ products }: ProductSearchProps) {
        const [search, setSearch] = useState('');

        // The products whose name contains the search text (big or small letters)
        const matchingProducts = products.filter((product) => {
          return product.name.toLowerCase().includes(search.toLowerCase());
        });

        function handleChange(event: ChangeEvent<HTMLInputElement>) {
          setSearch(event.target.value);
        }

        return (
          <div>
            <label htmlFor="search">Search</label>
            <input id="search" value={search} onChange={handleChange} />
            <button onClick={() => setSearch('')}>Clear</button>
            <ul>
              {matchingProducts.map((product) => (
                <li key={product.id}>{product.name}</li>
              ))}
            </ul>
          </div>
        );
      }

      export default ProductSearch;
    features/products/components/ProductSearch.test.tsx: |
      // Tests for ProductSearch (ProductSearch.tsx): typing filters the list, Clear shows it all again.
      import { describe, it, expect } from 'vitest';
      import { render, screen } from '@testing-library/react';
      import userEvent from '@testing-library/user-event';
      import type { Product } from '../types';
      import ProductSearch from './ProductSearch';

      const products: Product[] = [
        { id: 1, name: 'Keyboard', price: 49 },
        { id: 2, name: 'Mouse', price: 19 },
        { id: 3, name: 'Monitor', price: 199 },
      ];

      describe('ProductSearch', () => {
        it('shows every product at the start', () => {
          render(<ProductSearch products={products} />);

          expect(screen.getAllByRole('listitem')).toHaveLength(3);
        });

        // Write your 2 tests here

      });
  readonly:
    - features/products/types.ts
    - features/products/components/ProductSearch.tsx
  checks:
    - type: tests-pass
      count: 3
      label: 3 tests pass (the given one + your 2)
      message: "Write 2 more it(...) tests. A test that clicks or types must be async - it('...', async () => { ... })."
    - type: code-includes
      file: features/products/components/ProductSearch.test.tsx
      text: userEvent.setup()
      label: Your tests make a user with userEvent.setup()
    - type: code-includes
      file: features/products/components/ProductSearch.test.tsx
      text: await user.type(
      label: A test types with await user.type(...)
    - type: code-includes
      file: features/products/components/ProductSearch.test.tsx
      text: await user.click(
      label: A test clicks with await user.click(...)
    - type: code-includes
      file: features/products/components/ProductSearch.test.tsx
      text: toHaveValue(
      label: A test checks the box is empty with toHaveValue
    - type: no-type-errors
      message: Read the type errors in the console - each one says the line.
  hints:
    - "The test function must be async - it('typing filters the list', async () => { ... });"
    - "Inside - const user = userEvent.setup(); then render(<ProductSearch products={products} />);"
    - "Type - await user.type(screen.getByRole('textbox', { name: 'Search' }), 'mo'); then expect(screen.getAllByRole('listitem')).toHaveLength(2); and expect(screen.queryByText('Keyboard')).not.toBeInTheDocument();"
    - "Click - await user.click(screen.getByRole('button', { name: 'Clear' })); then expect(searchBox).toHaveValue('');"
  solution:
    features/products/components/ProductSearch.test.tsx: |
      // Tests for ProductSearch (ProductSearch.tsx): typing filters the list, Clear shows it all again.
      import { describe, it, expect } from 'vitest';
      import { render, screen } from '@testing-library/react';
      import userEvent from '@testing-library/user-event';
      import type { Product } from '../types';
      import ProductSearch from './ProductSearch';

      const products: Product[] = [
        { id: 1, name: 'Keyboard', price: 49 },
        { id: 2, name: 'Mouse', price: 19 },
        { id: 3, name: 'Monitor', price: 199 },
      ];

      describe('ProductSearch', () => {
        it('shows every product at the start', () => {
          render(<ProductSearch products={products} />);

          expect(screen.getAllByRole('listitem')).toHaveLength(3);
        });

        it('typing filters the list', async () => {
          const user = userEvent.setup();
          render(<ProductSearch products={products} />);

          await user.type(screen.getByRole('textbox', { name: 'Search' }), 'mo');

          expect(screen.getAllByRole('listitem')).toHaveLength(2);
          expect(screen.queryByText('Keyboard')).not.toBeInTheDocument();
        });

        it('Clear empties the box and shows every product again', async () => {
          const user = userEvent.setup();
          render(<ProductSearch products={products} />);
          const searchBox = screen.getByRole('textbox', { name: 'Search' });

          await user.type(searchBox, 'mo');
          await user.click(screen.getByRole('button', { name: 'Clear' }));

          expect(searchBox).toHaveValue('');
          expect(screen.getAllByRole('listitem')).toHaveLength(3);
        });
      });
quiz:
  - question: What is wrong with this test?
    code: |
      it('typing filters the list', async () => {
        const user = userEvent.setup();
        render(<ProductSearch products={products} />);
        user.type(screen.getByRole('textbox'), 'mo');
        expect(screen.getAllByRole('listitem')).toHaveLength(2);
      });
    options:
      - Nothing, it's fine
      - The await before user.type is missing, so expect checks before the typing is done
      - It should use getByText instead of getByRole
    answer: 1
    explanation: user.type types one key at a time and gives back a Promise. Without await, the test goes straight on, while the list still shows all 3 products.
  - question: Why must the test function be async?
    code: |
      it('Clear empties the box', async () => { ... });
    options:
      - So the test runs faster
      - Because you can only use await inside an async function
    answer: 1
    explanation: await only works inside an async function. The test runner then waits for the whole test to finish before it moves on to the next one.
---

# Clicking and typing in a test

Last lesson you **looked** at a component. But most components do things:
you type in a search box, you click a button, the list changes.

To test that, the test has to **use** the component, like a person would. That's
what **user-event** (`@testing-library/user-event`) is for: a pretend user that
clicks and types.

## Step 1: make a user

```tsx
import userEvent from '@testing-library/user-event';

const user = userEvent.setup();   // a fresh pretend user, for this test
```

Call **`userEvent.setup()`** at the start of each test that clicks or types.

## Step 2: act, and await it

```tsx
await user.type(screen.getByRole('textbox', { name: 'Search' }), 'mo');  // type "mo"
await user.click(screen.getByRole('button', { name: 'Clear' }));         // click Clear
```

- **`user.type(element, text)`** clicks into the box, then presses the keys one
  by one: `m`, then `o`. React's `onChange` sees each key, like with a real person.
- **`user.click(element)`** moves the mouse, presses, releases: a real click.

A `textbox` is an `<input>`. Its `name` is the text of its `<label>`, so
`{ name: 'Search' }` finds the input labelled "Search".

## Why await?

A real person takes time to type. user-event does too: it presses one key, lets
React draw, presses the next. So `user.type` gives back a **Promise** ("I'll be
done soon").

```tsx
// ❌ No await: the test checks the list while the typing hasn't happened yet
user.type(searchBox, 'mo');
expect(screen.getAllByRole('listitem')).toHaveLength(2);   // still 3!

// ✅ await: wait until "mo" is typed, THEN check
await user.type(searchBox, 'mo');
expect(screen.getAllByRole('listitem')).toHaveLength(2);
```

And `await` only works inside an **`async`** function, so the test becomes
`it('...', async () => { ... })`.

## What happens, step by step

1. `render(...)` draws ProductSearch: an empty box and 3 products.
2. `await user.type(searchBox, 'mo')` presses `m`: `onChange` runs, `search`
   becomes `'m'`, React draws again. Then `o`: `search` is `'mo'`, another draw.
3. Now the list has 2 items: Mouse and Monitor.
4. `await user.click(clearButton)` runs `setSearch('')`. React draws all 3 again.
5. `expect(searchBox).toHaveValue('')` checks what's written in the box.

Arrange (render), Act (type, click), Assert (expect). The same three steps as always.

## Remember

- `const user = userEvent.setup();` at the start of the test.
- `await user.type(box, 'text')` and `await user.click(button)` act like a person.
- Always **await** them, and make the test `async`.
- `toHaveValue('...')` checks what's in an input.
