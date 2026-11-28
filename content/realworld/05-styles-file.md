---
id: realworld-styles-file
title: A styles file, with dark mode
track: realworld
order: 5
challenge:
  tailwind: true
  instructions: "The same long class strings are copied into ProductCard and ProductsPage, and none of them has a dark: partner. 1) In styles/productsClass.ts, write the constants the comments list (pageWrapper is done, as an example). Give every colour its dark: partner. 2) In ProductCard.tsx and ProductsPage.tsx, import the constants and replace every long className=\"...\" with className={theConstant}."
  files:
    features/products/styles/productsClass.ts: |
      // The Tailwind classes of the products feature, written once, here.
      // Each constant has a short comment saying where it is used.
      // Every colour has a partner for dark mode.

      // The whole products page: light grey behind everything
      export const pageWrapper = 'min-h-screen bg-gray-50 p-6 dark:bg-gray-950';

      // Write the other constants below. Copy each class string from the components,
      // then add the dark mode partner of every colour:
      //   pageTitle      - the "Products" heading (text gray-900, white in dark mode)
      //   productList    - the <ul> that holds the cards (no colours)
      //   card           - the box around one product, and around the total
      //                    (background white / gray-900, border gray-200 / gray-700)
      //   cardTitle      - a product's name (text gray-900 / white)
      //   mutedText      - quiet grey text: prices, the total, "Loading..." (gray-600 / gray-300)
      //   goodPriceBadge - the "Good price" label (success = emerald-500 / emerald-600)
      //   errorText      - the error message (danger = red-500 / red-400)
    features/products/components/ProductCard.tsx: |
      import type { Product } from '../types';

      type ProductCardProps = {
        product: Product;
      };

      // One product, drawn as a card
      function ProductCard({ product }: ProductCardProps) {
        let isGoodPrice = false;
        if (product.price < 50) {
          isGoodPrice = true;
        }

        return (
          <li className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
            <p className="text-gray-600">{product.price} €</p>
            {isGoodPrice && <span className="mt-2 inline-block rounded bg-emerald-500 px-2 py-1 text-xs font-bold text-white">Good price</span>}
          </li>
        );
      }

      export default ProductCard;
    features/products/pages/ProductsPage.tsx: |
      import { useFetchProducts } from '../hooks/useFetchProducts';
      import ProductCard from '../components/ProductCard';

      function ProductsPage() {
        const { products, isLoading, error } = useFetchProducts();

        let total = 0;
        for (const product of products) {
          total = total + product.price;
        }

        return (
          <div className="min-h-screen bg-gray-50 p-6 dark:bg-gray-950">
            <h2 className="mb-4 text-2xl font-bold text-gray-900">Products</h2>
            {isLoading && <p className="text-gray-600">Loading...</p>}
            {error !== '' && <p className="text-red-500">{error}</p>}
            <ul className="mb-4 grid gap-3">
              {products.map((product) => <ProductCard key={product.id} product={product} />)}
            </ul>
            <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-gray-600">Total: {total} €</p>
            </div>
          </div>
        );
      }

      export default ProductsPage;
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
      export { default as ProductsPage } from './pages/ProductsPage';
    App.tsx: |
      import { ProductsPage } from './features/products';

      function App() {
        return <ProductsPage />;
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
    - features/products/api/products.ts
    - features/products/hooks/useFetchProducts.ts
    - features/products/index.ts
    - App.tsx
    - main.tsx
    - index.html
  checks:
    - type: element-exists
      selector: li
      count: 3
      label: The page shows the 3 products
    - type: has-class
      selector: li
      class: bg-white
      label: A card is white in light mode
      message: The card constant still needs bg-white.
    - type: has-class
      selector: li
      class: dark:bg-gray-900
      label: A card is dark grey in dark mode
      message: "Give the card constant the dark partner of bg-white - dark:bg-gray-900 - and use className={card} on the <li>."
    - type: has-class
      selector: li
      class: dark:border-gray-700
      label: A card's border has a dark partner
      message: "border-gray-200 needs its partner - dark:border-gray-700."
    - type: has-class
      selector: h3
      class: dark:text-white
      label: A product's name is white in dark mode
      message: "cardTitle needs text-gray-900 and dark:text-white. Use className={cardTitle} on the <h3>."
    - type: has-class
      selector: h2
      class: dark:text-white
      label: The "Products" heading is white in dark mode
      message: "pageTitle needs dark:text-white. Use className={pageTitle} on the <h2>."
    - type: has-class
      selector: span
      class: bg-emerald-500
      label: "\"Good price\" is green - the success colour"
      message: The goodPriceBadge constant keeps bg-emerald-500.
    - type: code-includes
      file: features/products/styles/productsClass.ts
      text: export const card
      label: The styles file has a card constant
      message: "Write it like pageWrapper - export const card = '...';"
    - type: code-includes
      file: features/products/components/ProductCard.tsx
      text: className={card}
      label: ProductCard uses the card constant
      message: "Import it at the top - import { card, cardTitle, mutedText, goodPriceBadge } from '../styles/productsClass'; - then write className={card} on the <li>."
    - type: code-includes
      file: features/products/components/ProductCard.tsx
      text: className={cardTitle}
      label: ProductCard uses the cardTitle constant
    - type: code-includes
      file: features/products/pages/ProductsPage.tsx
      text: className={card}
      label: The total box uses the same card constant
      message: The box around the total has the same classes as a card, so it uses className={card} too.
    - type: code-includes
      file: features/products/pages/ProductsPage.tsx
      text: className={pageTitle}
      label: ProductsPage uses the pageTitle constant
    - type: no-type-errors
      label: No type errors
      message: "A red line often means a constant isn't imported, or its name is spelled differently in the two files."
  hints:
    - "One constant per line, like the example - export const cardTitle = 'text-lg font-semibold text-gray-900 dark:text-white';"
    - "The partners - bg-white → dark:bg-gray-900, text-gray-900 → dark:text-white, border-gray-200 → dark:border-gray-700, text-gray-600 → dark:text-gray-300."
    - "In ProductsPage, import { pageWrapper, pageTitle, productList, card, mutedText, errorText } from '../styles/productsClass'; - the page goes up one folder (..) and into styles/."
    - "Without quotes - className={card} uses the constant. className=\"card\" would be the plain word card, which Tailwind doesn't know."
  solution:
    features/products/styles/productsClass.ts: |
      // The Tailwind classes of the products feature, written once, here.
      // Each constant has a short comment saying where it is used.
      // Every colour has a partner for dark mode.

      // The whole products page: light grey behind everything
      export const pageWrapper = 'min-h-screen bg-gray-50 p-6 dark:bg-gray-950';

      // The "Products" heading
      export const pageTitle = 'mb-4 text-2xl font-bold text-gray-900 dark:text-white';

      // The <ul> that holds the cards
      export const productList = 'mb-4 grid gap-3';

      // The box around one product, and around the total
      export const card = 'rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900';

      // A product's name, inside a card
      export const cardTitle = 'text-lg font-semibold text-gray-900 dark:text-white';

      // Quiet grey text: prices, the total, "Loading..."
      export const mutedText = 'text-gray-600 dark:text-gray-300';

      // The "Good price" label (success = emerald)
      export const goodPriceBadge = 'mt-2 inline-block rounded bg-emerald-500 px-2 py-1 text-xs font-bold text-white dark:bg-emerald-600';

      // The error message (danger = red)
      export const errorText = 'text-red-500 dark:text-red-400';
    features/products/components/ProductCard.tsx: |
      import type { Product } from '../types';
      import { card, cardTitle, mutedText, goodPriceBadge } from '../styles/productsClass';

      type ProductCardProps = {
        product: Product;
      };

      // One product, drawn as a card
      function ProductCard({ product }: ProductCardProps) {
        let isGoodPrice = false;
        if (product.price < 50) {
          isGoodPrice = true;
        }

        return (
          <li className={card}>
            <h3 className={cardTitle}>{product.name}</h3>
            <p className={mutedText}>{product.price} €</p>
            {isGoodPrice && <span className={goodPriceBadge}>Good price</span>}
          </li>
        );
      }

      export default ProductCard;
    features/products/pages/ProductsPage.tsx: |
      import { useFetchProducts } from '../hooks/useFetchProducts';
      import ProductCard from '../components/ProductCard';
      import { pageWrapper, pageTitle, productList, card, mutedText, errorText } from '../styles/productsClass';

      function ProductsPage() {
        const { products, isLoading, error } = useFetchProducts();

        let total = 0;
        for (const product of products) {
          total = total + product.price;
        }

        return (
          <div className={pageWrapper}>
            <h2 className={pageTitle}>Products</h2>
            {isLoading && <p className={mutedText}>Loading...</p>}
            {error !== '' && <p className={errorText}>{error}</p>}
            <ul className={productList}>
              {products.map((product) => <ProductCard key={product.id} product={product} />)}
            </ul>
            <div className={card}>
              <p className={mutedText}>Total: {total} €</p>
            </div>
          </div>
        );
      }

      export default ProductsPage;
quiz:
  - question: The computer is in dark mode. What does this card look like?
    code: |
      <li className="bg-white text-gray-900">Keyboard</li>
    options:
      - A white card on the page - nothing changes, because it has no dark classes
      - A dark card - Tailwind makes it dark by itself
      - The card disappears
    answer: 0
    explanation: Tailwind only changes what you tell it to. Without dark:bg-gray-900 the card stays white, so it glares on a dark page.
  - question: Which class is right for an error message?
    options:
      - text-red-500 dark:text-red-400
      - text-emerald-500 dark:text-emerald-400
      - text-blue-500 dark:text-blue-400
    answer: 0
    explanation: Colours go by meaning - danger is red, success is emerald, info is blue. People learn the meaning, so keep it the same everywhere.
  - question: "This line is at the top of productsClass.ts, outside any component. When is the string made?"
    code: |
      export const card = 'rounded-lg border bg-white p-4 dark:bg-gray-900';
    options:
      - Once, when the file is loaded
      - Again on every draw of every card
    answer: 0
    explanation: Code outside a component runs once, when the file loads. Every draw of every card reuses the same string.
---

# A styles file, with dark mode

Tailwind classes are short. But a real card needs **many** of them:

```tsx
<li className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
```

Now picture that string **copied** into five components. Three problems:

1. **Hard to read.** The JSX drowns in classes. You can't see the structure.
2. **Hard to change.** Rounder corners? Find and fix all five copies. Miss one,
   and one card looks different.
3. **Easy to forget dark mode.** Someone copies an old string without the
   `dark:` classes. In dark mode, one white card glares on a black page.

## The fix: a styles file

Real projects keep a feature's classes in **one file**, in its `styles/`
folder: `features/products/styles/productsClass.ts`.

```ts
// The box around one product, and around the total
export const card = 'rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900';

// A product's name, inside a card
export const cardTitle = 'text-lg font-semibold text-gray-900 dark:text-white';
```

- A **constant** is a `const` with a name. Here, each one holds a class string.
- Each has a **short comment** saying where it's used.
- They're **at module level**: outside any component, at the top of the file.
  That code runs **once**, when the file is loaded. A string written inside a
  component is made again on every draw.

Components import the names and use them **without quotes**:

```tsx
import { card, cardTitle } from '../styles/productsClass';

<li className={card}>
  <h3 className={cardTitle}>{product.name}</h3>
</li>
```

```tsx
// ❌ The plain word "card" - Tailwind has no class called card
<li className="card">

// ✅ Curly braces: the value of the constant card
<li className={card}>
```

## Every colour gets a dark partner

`dark:` in front of a class means "only in dark mode". The rule in real
projects: **every** background, text and border colour gets its partner.

- `bg-white` → `dark:bg-gray-900`
- `text-gray-900` → `dark:text-white`
- `text-gray-600` → `dark:text-gray-300`
- `border-gray-200` → `dark:border-gray-700`

With a styles file you write each pair **once**. Every component that uses
`card` is right in both modes.

## Colours by meaning

Don't pick a colour because it looks nice today. Pick it by what it **means**,
the same everywhere in the app:

- **info** - `blue-500`
- **success** - `emerald-500` (saved, good price, done)
- **danger** - `red-500` (errors, delete)
- **warning** - `amber-500`
- **neutrals** (normal text, borders, backgrounds) - `gray`

People learn quickly: red means danger. Don't make a "Saved!" message red.

Try it: switch Windows to dark mode (Settings → Personalization → Colors). The
preview follows, so you can see every card change.

## Remember

- Long class strings live in the feature's **styles file**, as named constants
  at module level, each with a short comment.
- Components write `className={card}` - curly braces, no quotes.
- **Every** colour gets its `dark:` partner; colours go by **meaning**.
