---
id: realworld-typed-props
title: Props with types
track: realworld
order: 1
challenge:
  instructions: "The page is broken, and TypeScript can't help yet because ProductCard's props have no type. 1) In ProductCard.tsx, write type ProductCardProps with name (text), price (a number), isOnSale (optional, true/false) and children (optional, a ReactNode), and use it for props. 2) Then TypeScript points at the mistakes in ProductsPage.tsx, one at a time (fix one, and it shows the next). There are two."
  files:
    features/products/components/ProductCard.tsx: |
      // Describe the props of the card here, with a type


      // The card that shows one product
      function ProductCard(props) {
        return (
          <div className="product-card">
            <h2>{props.name}</h2>
            <p className="price">{props.price.toFixed(2)} €</p>
            {props.isOnSale && <p className="sale">On sale!</p>}
            <div className="extra">{props.children}</div>
          </div>
        );
      }

      export default ProductCard;
    features/products/pages/ProductsPage.tsx: |
      import ProductCard from '../components/ProductCard';

      function ProductsPage() {
        return (
          <div>
            <ProductCard name="Keyboard" price={49} />
            <ProductCard nmae="Mouse" price="19" isOnSale={true}>
              <button>Add to cart</button>
            </ProductCard>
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
    - type: code-includes
      file: features/products/components/ProductCard.tsx
      text: ProductCardProps
      label: ProductCard has a props type called ProductCardProps
      message: "Write type ProductCardProps = { ... }; above the component, and use it - function ProductCard(props: ProductCardProps)"
    - type: element-text
      selector: h2
      text: Mouse
      label: The second card shows the name "Mouse"
      message: "Once props has a type, TypeScript underlines the misspelled prop in ProductsPage.tsx. It should be name, not nmae."
    - type: element-text
      selector: .price
      text: 19.00 €
      label: The Mouse card shows its price, "19.00 €"
      message: "The price must be a number, so toFixed works. In ProductsPage.tsx write price={19}, not price=\"19\"."
    - type: element-exists
      selector: .sale
      count: 1
      label: Only the Mouse card says "On sale!"
      message: isOnSale is optional - the Keyboard card leaves it out, and that's fine.
    - type: element-text
      selector: .extra button
      text: Add to cart
      label: The Mouse card shows its children (the "Add to cart" button)
      message: "Add children?: ReactNode; to the type, and import it at the top - import type { ReactNode } from 'react';"
    - type: no-type-errors
      message: Read the type errors in the console - each one says the file and the line.
    - type: no-errors
  hints:
    - "At the top of ProductCard.tsx - import type { ReactNode } from 'react';"
    - "The type - type ProductCardProps = { name: string; price: number; isOnSale?: boolean; children?: ReactNode; };"
    - "Use it - function ProductCard(props: ProductCardProps) { ... }"
    - "In ProductsPage.tsx, the second card should be - <ProductCard name=\"Mouse\" price={19} isOnSale={true}>"
  solution:
    features/products/components/ProductCard.tsx: |
      import type { ReactNode } from 'react';

      // Describe the props of the card here, with a type
      // The ? marks a prop the caller may leave out
      type ProductCardProps = {
        name: string;
        price: number;
        isOnSale?: boolean;
        children?: ReactNode;
      };

      // The card that shows one product
      function ProductCard(props: ProductCardProps) {
        return (
          <div className="product-card">
            <h2>{props.name}</h2>
            <p className="price">{props.price.toFixed(2)} €</p>
            {props.isOnSale && <p className="sale">On sale!</p>}
            <div className="extra">{props.children}</div>
          </div>
        );
      }

      export default ProductCard;
    features/products/pages/ProductsPage.tsx: |
      import ProductCard from '../components/ProductCard';

      function ProductsPage() {
        return (
          <div>
            <ProductCard name="Keyboard" price={49} />
            <ProductCard name="Mouse" price={19} isOnSale={true}>
              <button>Add to cart</button>
            </ProductCard>
          </div>
        );
      }

      export default ProductsPage;
quiz:
  - question: ProductCard has the type below. Which line gives a type error?
    code: |
      type ProductCardProps = {
        name: string;
        price: number;
        isOnSale?: boolean;
      };
    options:
      - "<ProductCard name=\"Lamp\" price={25} />"
      - "<ProductCard name=\"Lamp\" price=\"25\" />"
      - "<ProductCard name=\"Lamp\" price={25} isOnSale={true} />"
    answer: 1
    explanation: price="25" is text, but the type says price is a number. Leaving out isOnSale is fine, because the ? makes it optional.
  - question: A props type has a type error somewhere. Does the page still run in the preview?
    options:
      - Yes - type errors are warnings in the editor; the code still runs
      - No - nothing runs until every type error is fixed
    answer: 0
    explanation: TypeScript checks your code while you write it. The page runs anyway - and if the error is real, it may break while it runs, like the Mouse card here.
  - question: What type do you give the children prop?
    options:
      - string
      - ReactNode
      - any
    answer: 1
    explanation: children can be text, a tag, several tags or nothing. ReactNode means "anything React can draw".
---

# Props with types

In the React track, you wrote components in `.jsx` files. Real projects write
them in **`.tsx`** files: the same JSX, plus TypeScript. (Files without JSX,
like the api or hooks, are **`.ts`**.)

Why bother? Picture a big project: 200 components, 5 people. You write
`<ProductCard nmae="Mouse" />`. One letter is wrong. Plain JavaScript says
nothing. The card just shows **no name**, and someone finds out weeks later.

With types, the editor underlines the mistake **while you type**.

## Describe the props with a type

You already know object types from the TypeScript track. Props are just an
object, so you describe them the same way. By habit, the type is called
**the component's name + `Props`**:

```tsx
import type { ReactNode } from 'react';

type ProductCardProps = {
  name: string;          // must be given, and must be text
  price: number;         // must be given, and must be a number
  isOnSale?: boolean;    // the ? means: the caller may leave it out
  children?: ReactNode;  // whatever is put between <ProductCard> and </ProductCard>
};

function ProductCard(props: ProductCardProps) {
  return <h2>{props.name}</h2>;
}
```

- A prop with **`?`** is **optional**. If it's left out, its value is `undefined`.
- **`ReactNode`** means "anything React can draw": text, a tag, several tags,
  or nothing. It's the type for `children`.
- **`import type`** imports only a type. It's gone when the code runs.

## What TypeScript now catches

```tsx
// ❌ Each of these lines is underlined
<ProductCard price={19} />                 // name is missing
<ProductCard nmae="Mouse" price={19} />    // nmae doesn't exist (a typo)
<ProductCard name="Mouse" price="19" />    // "19" is text, not a number

// ✅ Right
<ProductCard name="Mouse" price={19} />
```

Remember: `price="19"` (in quotes) passes **text**. `price={19}` (in braces)
passes a **number**.

## Without a type: props is "any"

`function ProductCard(props)` without a type gives `props` the type **`any`**.
`any` means "don't check anything". In strict mode, TypeScript even complains:
*"Parameter 'props' implicitly has an 'any' type"*. That's its way of saying:
"tell me what this is, or I can't help you."

In the challenge, the price arrives as text. `"19".toFixed(2)` is not a thing,
so the page crashes. With a props type, TypeScript shows you the wrong line
**before** you run anything.

**Note:** type errors don't stop the preview. The page still runs, and the
errors are listed in the console. Fix them all: each one is a bug waiting.

## Why it helps in a big project

- The type is a **label on the box**: anyone can read what the card needs,
  without reading its code.
- If you rename a prop, TypeScript lists **every** place that must change.
- The editor **suggests** the props as you type `<ProductCard `.

## Remember

- Components go in **`.tsx`** files. Describe the props with `type NameProps = { ... }`.
- **`?`** makes a prop optional. `children` has the type **`ReactNode`**.
- TypeScript catches a missing prop, a typo, or a wrong type, **while you write**.
