---
id: testing-components
title: "Testing a component: render and screen"
track: testing
order: 3
challenge:
  instructions: "ProductCard works, but only its name is tested. In ProductCard.test.tsx, add 3 tests - 1) it shows the price '49.00 €', 2) it shows 'Sold out' when stock is 0, 3) it does NOT show 'Sold out' when there is stock (use queryByText and .not.toBeInTheDocument()). Put the words Sold out in the names of tests 2 and 3."
  files:
    features/products/types.ts: |
      // The shapes of the products feature
      export type Product = {
        id: number;
        name: string;
        price: number;
        stock: number; // how many are left in the shop
      };
    features/products/components/ProductCard.tsx: |
      import type { Product } from '../types';

      type ProductCardProps = {
        product: Product;
      };

      // One product of the shop: its name, its price, and a warning when none are left
      function ProductCard({ product }: ProductCardProps) {
        return (
          <div>
            <h2>{product.name}</h2>
            <p>{product.price.toFixed(2)} €</p>
            {product.stock === 0 && <p>Sold out</p>}
            <button>Add to cart</button>
          </div>
        );
      }

      export default ProductCard;
    features/products/components/ProductCard.test.tsx: |
      // Tests for ProductCard (ProductCard.tsx): what the user sees on a product's card.
      import { describe, it, expect } from 'vitest';
      import { render, screen } from '@testing-library/react';
      import type { Product } from '../types';
      import ProductCard from './ProductCard';

      const keyboard: Product = { id: 1, name: 'Keyboard', price: 49, stock: 5 };

      describe('ProductCard', () => {
        it('shows the name as a heading', () => {
          render(<ProductCard product={keyboard} />);

          expect(screen.getByRole('heading', { name: 'Keyboard' })).toBeInTheDocument();
        });

        // Write your 3 tests here

      });
  readonly:
    - features/products/types.ts
    - features/products/components/ProductCard.tsx
  checks:
    - type: tests-pass
      count: 4
      label: 4 tests pass (the given one + your 3)
      message: "Write 3 more it(...) tests inside describe('ProductCard'). If one is ❌, read its reason in the report."
    - type: tests-pass
      name: Sold out
      label: A test has "Sold out" in its name
      message: "Name your tests like it('shows Sold out when stock is 0', ...)."
    - type: code-includes
      file: features/products/components/ProductCard.test.tsx
      text: 49.00 €
      label: A test looks for the price text '49.00 €'
    - type: code-includes
      file: features/products/components/ProductCard.test.tsx
      text: "stock: 0"
      label: "A test draws a product with stock: 0"
    - type: code-includes
      file: features/products/components/ProductCard.test.tsx
      text: queryByText(
      label: A test uses queryByText to look for something that is NOT there
    - type: code-includes
      file: features/products/components/ProductCard.test.tsx
      text: .not.toBeInTheDocument()
      label: A test checks .not.toBeInTheDocument()
    - type: no-type-errors
      message: Read the type errors in the console - each one says the line.
  hints:
    - "The price - render(<ProductCard product={keyboard} />); then expect(screen.getByText('49.00 €')).toBeInTheDocument();"
    - "A product with no stock - const soldOutKeyboard: Product = { id: 1, name: 'Keyboard', price: 49, stock: 0 };"
    - "Is there - expect(screen.getByText('Sold out')).toBeInTheDocument();"
    - "Is NOT there - expect(screen.queryByText('Sold out')).not.toBeInTheDocument(); getByText would stop the test with an error instead."
  solution:
    features/products/components/ProductCard.test.tsx: |
      // Tests for ProductCard (ProductCard.tsx): what the user sees on a product's card.
      import { describe, it, expect } from 'vitest';
      import { render, screen } from '@testing-library/react';
      import type { Product } from '../types';
      import ProductCard from './ProductCard';

      const keyboard: Product = { id: 1, name: 'Keyboard', price: 49, stock: 5 };

      describe('ProductCard', () => {
        it('shows the name as a heading', () => {
          render(<ProductCard product={keyboard} />);

          expect(screen.getByRole('heading', { name: 'Keyboard' })).toBeInTheDocument();
        });

        it('shows the price with two decimals', () => {
          render(<ProductCard product={keyboard} />);

          expect(screen.getByText('49.00 €')).toBeInTheDocument();
        });

        it('shows Sold out when stock is 0', () => {
          const soldOutKeyboard: Product = { id: 1, name: 'Keyboard', price: 49, stock: 0 };

          render(<ProductCard product={soldOutKeyboard} />);

          expect(screen.getByText('Sold out')).toBeInTheDocument();
        });

        it('does not show Sold out when there is stock', () => {
          render(<ProductCard product={keyboard} />);

          // queryByText gives null when it finds nothing, instead of stopping the test
          expect(screen.queryByText('Sold out')).not.toBeInTheDocument();
        });
      });
quiz:
  - question: The card has no "Sold out" text. What happens?
    code: |
      render(<ProductCard product={keyboard} />); // stock: 5
      expect(screen.getByText('Sold out')).not.toBeInTheDocument();
    options:
      - The test passes
      - The test fails - getByText stops with an error when it finds nothing
    answer: 1
    explanation: getByText means "it must be there". When it isn't, the test fails right there, before .not even runs. To check that something is NOT there, use queryByText - it gives null instead.
  - question: Which way of finding the button is closest to what a user does?
    options:
      - "container.querySelector('.btn-primary')"
      - "screen.getByRole('button', { name: 'Add to cart' })"
    answer: 1
    explanation: A user sees "a button that says Add to cart". They never see class names. Tests that find things like users do keep working when you change the styling.
---

# Testing a component: render and screen

A function gives back a value, so you check the value. A **component** gives
back a piece of **page**. So how do you check it?

The same way a **user** would: draw it, then **look at the screen**. Does it
show the name? The price? "Sold out"?

> **Test what the user sees, not the code inside.**

A user doesn't know your state is called `stock`, or that you used an `&&`. They
see text and buttons. If your tests check only that, you can rewrite the inside
of the component, and the tests still pass as long as the screen looks right.

The tools for this come from **Testing Library** (`@testing-library/react`).

## Step 1: render

**`render(...)`** draws a component into a test page, just for this test:

```tsx
import { render, screen } from '@testing-library/react';

render(<ProductCard product={keyboard} />);   // Arrange: draw the card
```

After each test, the page is cleaned up, so the next test starts empty.

## Step 2: screen, to find things

**`screen`** is the drawn page. You ask it for things like a person would:

```tsx
screen.getByText('49.00 €');                              // the element with this text
screen.getByRole('button', { name: 'Add to cart' });      // the button that says "Add to cart"
screen.getByRole('heading', { name: 'Keyboard' });        // the heading (h1, h2...) "Keyboard"
```

A **role** is what an element *is* for the user: `button`, `heading`,
`textbox` (an input), `listitem` (an `<li>`)... The `name` is the text the user
reads on it. Prefer `getByRole`: it's how people (and screen readers) see a page.

## Step 3: check it

**jest-dom** adds matchers made for pages:

```tsx
expect(screen.getByText('49.00 €')).toBeInTheDocument();      // it is on the page
expect(screen.getByRole('button')).toHaveTextContent('Add');  // its text contains "Add"
```

## getBy or queryBy?

- **`getBy...`** means "it **must** be there". If it isn't, the test fails at once:
  `Unable to find an element with the text: Sold out`.
- **`queryBy...`** means "maybe". It gives back the element, or **`null`**.

So, to check that something is **not** there:

```tsx
// ❌ getByText fails before .not even runs
expect(screen.getByText('Sold out')).not.toBeInTheDocument();

// ✅ queryByText gives null, and null is "not in the document"
expect(screen.queryByText('Sold out')).not.toBeInTheDocument();
```

## Test each case

"Sold out" depends on `stock`. So test **both** sides: one test with
`stock: 0` (it shows), one with stock (it doesn't). A test for only one side
would miss half the bugs.

## Remember

- Test what the **user sees**: `render(<Component />)`, then look at `screen`.
- Find like a person: `getByRole('button', { name: '...' })`, `getByText('...')`.
- `getBy` = must be there. `queryBy` = maybe (gives `null`), for "is NOT there".
- `toBeInTheDocument()`, `toHaveTextContent('...')` check the page.
