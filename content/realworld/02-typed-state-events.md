---
id: realworld-typed-state-events
title: Typed state and events
track: realworld
order: 2
challenge:
  instructions: "The search page crashes and is full of type errors. Give each piece of state and each event the right type - search starts as '', selected is a Product or null, handleChange gets a ChangeEvent<HTMLInputElement>, and handleSubmit gets a SubmitEvent<HTMLFormElement>. Then typing filters the list, Choose picks a product, and Pick the first picks the first match."
  files:
    features/products/pages/ProductsPage.tsx: |
      import { useState } from 'react';
      import type { Product } from '../types';

      // In a real app these come from the server. Here they are written by hand.
      const allProducts: Product[] = [
        { id: 1, name: 'Keyboard', price: 49 },
        { id: 2, name: 'Mouse', price: 19 },
        { id: 3, name: 'Monitor', price: 199 },
      ];

      function ProductsPage() {
        const [search, setSearch] = useState();
        const [selected, setSelected] = useState(null);

        // The products whose name contains the search text (big or small letters)
        const matchingProducts = allProducts.filter((product) => {
          return product.name.toLowerCase().includes(search.toLowerCase());
        });

        function handleChange(event) {
          setSearch(event.target.value);
        }

        function handleSubmit(event) {
          // Stop the browser from reloading the page
          event.preventDefault();
          if (matchingProducts.length > 0) {
            setSelected(matchingProducts[0]);
          }
        }

        return (
          <div>
            <form onSubmit={handleSubmit}>
              <input id="search" placeholder="Search" value={search} onChange={handleChange} />
              <button id="pick-first" type="submit">Pick the first</button>
            </form>
            <ul>
              {matchingProducts.map((product) => (
                <li key={product.id}>
                  {product.name} <button onClick={() => setSelected(product)}>Choose</button>
                </li>
              ))}
            </ul>
            {selected && <p id="selected">Chosen: {selected.name}</p>}
            {!selected && <p id="selected">Nothing chosen yet</p>}
          </div>
        );
      }

      export default ProductsPage;
    features/products/types.ts: |
      // The shapes of the products feature
      export type Product = {
        id: number;
        name: string;
        price: number;
      };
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
    - features/products/types.ts
    - features/products/index.ts
    - App.tsx
    - main.tsx
    - index.html
  checks:
    - type: element-exists
      selector: li
      count: 3
      label: At the start, all 3 products show
      message: "search starts as undefined, and undefined.toLowerCase() crashes. Start it as text - useState('')"
    - type: after-type
      selector: "#search"
      text: mo
      then:
        type: element-exists
        selector: li
        count: 2
      label: Typing "mo" leaves 2 products (Mouse and Monitor)
      message: handleChange should put event.target.value into search.
    - type: after-click
      selector: "li:nth-child(2) button"
      then:
        type: element-text
        selector: "#selected"
        text: "Chosen: Monitor"
      label: Clicking Choose next to Monitor shows "Chosen - Monitor"
      message: "selected must be able to hold a Product - useState<Product | null>(null)"
    - type: after-click
      selector: "#pick-first"
      then:
        type: element-text
        selector: "#selected"
        text: "Chosen: Mouse"
      label: Clicking "Pick the first" chooses Mouse, the first match
    - type: code-includes
      file: features/products/pages/ProductsPage.tsx
      text: Product | null
      label: selected has the type Product | null
    - type: code-includes
      file: features/products/pages/ProductsPage.tsx
      text: ChangeEvent<HTMLInputElement>
      label: handleChange's event has the type ChangeEvent<HTMLInputElement>
    - type: no-type-errors
      message: Read the type errors in the console - each one says the line.
    - type: no-errors
  hints:
    - "At the top - import type { ChangeEvent, SubmitEvent } from 'react';"
    - "const [search, setSearch] = useState(''); - TypeScript guesses string from ''."
    - "const [selected, setSelected] = useState<Product | null>(null);"
    - "function handleChange(event: ChangeEvent<HTMLInputElement>) and function handleSubmit(event: SubmitEvent<HTMLFormElement>)"
  solution:
    features/products/pages/ProductsPage.tsx: |
      import { useState } from 'react';
      import type { ChangeEvent, SubmitEvent } from 'react';
      import type { Product } from '../types';

      // In a real app these come from the server. Here they are written by hand.
      const allProducts: Product[] = [
        { id: 1, name: 'Keyboard', price: 49 },
        { id: 2, name: 'Mouse', price: 19 },
        { id: 3, name: 'Monitor', price: 199 },
      ];

      function ProductsPage() {
        // TypeScript guesses string from ''
        const [search, setSearch] = useState('');
        // null means "nothing chosen yet"
        const [selected, setSelected] = useState<Product | null>(null);

        // The products whose name contains the search text (big or small letters)
        const matchingProducts = allProducts.filter((product) => {
          return product.name.toLowerCase().includes(search.toLowerCase());
        });

        function handleChange(event: ChangeEvent<HTMLInputElement>) {
          setSearch(event.target.value);
        }

        function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
          // Stop the browser from reloading the page
          event.preventDefault();
          if (matchingProducts.length > 0) {
            setSelected(matchingProducts[0]);
          }
        }

        return (
          <div>
            <form onSubmit={handleSubmit}>
              <input id="search" placeholder="Search" value={search} onChange={handleChange} />
              <button id="pick-first" type="submit">Pick the first</button>
            </form>
            <ul>
              {matchingProducts.map((product) => (
                <li key={product.id}>
                  {product.name} <button onClick={() => setSelected(product)}>Choose</button>
                </li>
              ))}
            </ul>
            {selected && <p id="selected">Chosen: {selected.name}</p>}
            {!selected && <p id="selected">Nothing chosen yet</p>}
          </div>
        );
      }

      export default ProductsPage;
quiz:
  - question: What type does TypeScript give count here?
    code: |
      const [count, setCount] = useState(0);
    options:
      - number
      - any
      - It needs useState<number>(0), or it has no type
    answer: 0
    explanation: TypeScript guesses the type from the starting value. 0 is a number, so count is a number, and setCount('hi') would be an error.
  - question: Which line gives a type error?
    code: |
      const [selected, setSelected] = useState(null);
      setSelected(mouse); // mouse is a Product
    options:
      - The first line
      - The second line
      - Neither
    answer: 1
    explanation: From null alone, TypeScript guesses the box can only ever hold null. Say what else it may hold - useState<Product | null>(null).
  - question: The user has not chosen anything yet. What is in selected?
    code: |
      const [selected, setSelected] = useState<Product | null>(null);
    options:
      - null
      - An empty Product
      - undefined
    answer: 0
    explanation: The starting value is null - "nothing chosen yet". That's why the page checks selected && ... before reading selected.name.
---

# Typed state and events

Props now have types. The other things a component works with are its
**state** (`useState`) and the **events** it handles (`onChange`,
`onSubmit`). Let's give those types too.

## TypeScript can often guess

```tsx
const [search, setSearch] = useState('');      // '' is text → search is a string
const [count, setCount] = useState(0);         // 0 → count is a number
const [isOpen, setIsOpen] = useState(false);   // false → isOpen is a boolean
```

TypeScript **guesses** the type from the starting value. This is called
**inference** (guessing the type for you). So for simple values you write
nothing extra. `setCount('hi')` is still an error: `count` is a number.

You *can* write it out, `useState<string>('')`. The `<string>` is the type
the box holds (generics, from the TypeScript track). It means the same thing.

## When it can't guess: write it in < >

```tsx
const [products, setProducts] = useState<Product[]>([]);
```

From an empty `[]`, TypeScript can't tell **what** the list will hold. So
you tell it: a list of `Product`.

The same with **"nothing chosen yet"**:

```tsx
// ❌ From null alone, the box can only ever hold null
const [selected, setSelected] = useState(null);
setSelected(mouse); // error

// ✅ A Product, or null (nothing chosen yet)
const [selected, setSelected] = useState<Product | null>(null);
```

`Product | null` is a **union** (from the TypeScript track): either one.
Because it may be `null`, TypeScript makes you check before you read
`selected.name`. That's exactly what `{selected && ...}` does.

And `useState()` with **no** starting value? The box starts as `undefined`.
Calling `search.toLowerCase()` on it crashes. Always give a starting value.

## Typing events

When you write the handler **inline**, TypeScript guesses the event:

```tsx
<input onChange={(event) => setSearch(event.target.value)} /> // ✅ guessed
```

When the handler is a **separate function**, write the type yourself.
Import the types from `react`:

```tsx
import type { ChangeEvent, SubmitEvent } from 'react';

// A change in an <input>
function handleChange(event: ChangeEvent<HTMLInputElement>) {
  setSearch(event.target.value); // TypeScript knows target is an input: it has .value
}

// A <form> being sent (a click on its submit button, or Enter)
function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
  event.preventDefault(); // stop the browser from reloading the page
}
```

The pattern is **`WhatHappened<WhichElement>`**. Older code and tutorials
use `FormEvent<HTMLFormElement>` for submit. It works the same, but new
React versions mark it as old (struck through in the editor).

## What React does, step by step

1. **Draw 1.** `search` is `''`. Every name contains `''`, so all 3 show.
2. You type **m**. `handleChange` runs, `setSearch('m')` → **draw 2**.
3. You type **o**. `setSearch('mo')` → **draw 3**: Mouse and Monitor.
4. You click **Choose** next to Monitor. `setSelected(monitor)` → **draw 4**:
   "Chosen: Monitor".

Watch the Draws counter: ProductsPage goes up by one for every letter and
every click.

## Remember

- TypeScript **guesses** state types from the start value: `useState('')` is a string.
- Write the type when it can't guess: `useState<Product[]>([])`, `useState<Product | null>(null)`.
- Handlers in their own function get a type: `ChangeEvent<HTMLInputElement>`, `SubmitEvent<HTMLFormElement>`.
