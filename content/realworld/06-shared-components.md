---
id: realworld-shared-components
title: Shared components
track: realworld
order: 6
challenge:
  tailwind: true
  instructions: "ProductsPage makes its own buttons and its own popup, each with its own colours (and no dark mode). Use the app's shared ones from components/ui instead. 1) Each Delete button becomes a <Button> with variant=\"danger\" (keep its id and onClick). 2) The hand-made popup becomes a <Modal> - isOpen when there is a product to delete, title like \"Delete Keyboard?\", onClose cancels. 3) Inside it - a Cancel <Button> (id=\"cancel-delete\") and a danger <Button> (id=\"confirm-delete\") that says Yes, delete. Don't change Button.tsx or Modal.tsx: read them to see their props."
  files:
    features/products/pages/ProductsPage.tsx: |
      import { useState } from 'react';
      import type { Product } from '../types';
      import { pageWrapper, pageTitle, productList, card, cardTitle, buttonRow } from '../styles/productsClass';

      // In a real app the list comes from the read hook. Here it lives in state,
      // so Delete can take a product out of it.
      const startingProducts: Product[] = [
        { id: 1, name: 'Keyboard', price: 49 },
        { id: 2, name: 'Mouse', price: 19 },
        { id: 3, name: 'Monitor', price: 199 },
      ];

      function ProductsPage() {
        const [products, setProducts] = useState<Product[]>(startingProducts);
        // The product waiting for "Are you sure?", or null when nothing is waiting
        const [productToDelete, setProductToDelete] = useState<Product | null>(null);

        function handleConfirmDelete() {
          if (productToDelete === null) {
            return;
          }
          // Keep every product except the one being deleted
          const remaining: Product[] = [];
          for (const product of products) {
            if (product.id !== productToDelete.id) {
              remaining.push(product);
            }
          }
          setProducts(remaining);
          setProductToDelete(null);
        }

        function handleCancel() {
          setProductToDelete(null);
        }

        let productName = '';
        if (productToDelete !== null) {
          productName = productToDelete.name;
        }

        return (
          <div className={pageWrapper}>
            <h2 className={pageTitle}>Products</h2>
            <ul className={productList}>
              {products.map((product) => (
                <li key={product.id} className={card}>
                  <h3 className={cardTitle}>{product.name}</h3>
                  {/* A hand-made button: its own classes, its own red */}
                  <button id={'delete-' + product.id} className="rounded bg-red-600 px-3 py-1 text-white" onClick={() => setProductToDelete(product)}>Delete</button>
                </li>
              ))}
            </ul>

            {/* A hand-made popup: no dark mode, no close button */}
            {productToDelete !== null && (
              <div className="fixed inset-0 flex items-center justify-center bg-black/50">
                <div className="rounded bg-white p-6">
                  <p className="mb-4 font-bold">Delete {productName}?</p>
                  <div className={buttonRow}>
                    <button id="cancel-delete" className="rounded bg-gray-300 px-3 py-1" onClick={handleCancel}>Cancel</button>
                    <button id="confirm-delete" className="rounded bg-red-500 px-3 py-1 text-white" onClick={handleConfirmDelete}>Yes, delete</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      }

      export default ProductsPage;
    components/ui/Button.tsx: |
      import type { ReactNode } from 'react';

      // SHARED: every feature uses this button, so all buttons in the app look the same.

      // The classes every button has
      const baseButton = 'rounded-md px-4 py-2 text-sm font-semibold text-white disabled:opacity-50';
      // The normal action (info = blue)
      const primaryColours = 'bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500';
      // Something that can't be undone, like deleting (danger = red)
      const dangerColours = 'bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-500';

      type ButtonProps = {
        children: ReactNode;
        onClick?: () => void;
        variant?: 'primary' | 'danger';
        disabled?: boolean;
        id?: string;
      };

      function Button({ children, onClick, variant = 'primary', disabled = false, id }: ButtonProps) {
        let colourClasses = primaryColours;
        if (variant === 'danger') {
          colourClasses = dangerColours;
        }

        return (
          <button id={id} type="button" className={baseButton + ' ' + colourClasses} onClick={onClick} disabled={disabled}>
            {children}
          </button>
        );
      }

      export default Button;
    components/ui/Modal.tsx: |
      import type { ReactNode } from 'react';

      // SHARED: every popup in the app is this one, so they all look and close the same way.

      // The see-through black layer that covers the page behind the popup
      const overlay = 'fixed inset-0 flex items-center justify-center bg-black/50 p-4';
      // The box in the middle
      const panel = 'w-full max-w-sm rounded-lg border border-gray-200 bg-white p-6 shadow-lg dark:border-gray-700 dark:bg-gray-900';
      // The title at the top of the box
      const titleClass = 'mb-4 text-lg font-bold text-gray-900 dark:text-white';
      // The × in the corner
      const closeButton = 'float-right text-xl text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white';

      type ModalProps = {
        isOpen: boolean;
        title: string;
        onClose: () => void;
        children: ReactNode;
      };

      function Modal({ isOpen, title, onClose, children }: ModalProps) {
        // Closed: draw nothing at all
        if (!isOpen) {
          return null;
        }

        // role="dialog" tells screen readers (and the checks) that this is a popup
        return (
          <div className={overlay}>
            <div className={panel} role="dialog" aria-label={title}>
              <button type="button" className={closeButton} onClick={onClose} aria-label="Close">×</button>
              <h2 className={titleClass}>{title}</h2>
              {children}
            </div>
          </div>
        );
      }

      export default Modal;
    features/products/styles/productsClass.ts: |
      // The Tailwind classes of the products feature.

      // The whole products page
      export const pageWrapper = 'min-h-screen bg-gray-50 p-6 dark:bg-gray-950';
      // The "Products" heading
      export const pageTitle = 'mb-4 text-2xl font-bold text-gray-900 dark:text-white';
      // The <ul> that holds the cards
      export const productList = 'grid gap-3';
      // One product: its name on the left, its button on the right
      export const card = 'flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900';
      // A product's name, inside a card
      export const cardTitle = 'font-semibold text-gray-900 dark:text-white';
      // The row of buttons at the bottom of a popup
      export const buttonRow = 'mt-4 flex justify-end gap-2';
      // Quiet grey text, like the question in a popup
      export const mutedText = 'text-gray-600 dark:text-gray-300';
    features/products/types.ts: |
      // The shapes of the products feature.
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
    - components/ui/Button.tsx
    - components/ui/Modal.tsx
    - features/products/styles/productsClass.ts
    - features/products/types.ts
    - features/products/index.ts
    - App.tsx
    - main.tsx
    - index.html
  checks:
    - type: element-exists
      selector: li
      count: 3
      label: The page shows the 3 products
    - type: after-click
      selector: "#delete-1"
      then:
        type: element-text
        selector: "[role=dialog] h2"
        contains: Delete Keyboard
      label: "Delete on Keyboard opens the shared Modal, titled \"Delete Keyboard?\""
      message: "Use <Modal isOpen={productToDelete !== null} title={'Delete ' + productName + '?'} onClose={handleCancel}> instead of the hand-made popup."
    - type: has-class
      selector: "#confirm-delete"
      class: dark:bg-red-600
      label: "\"Yes, delete\" is the shared danger Button (it has dark mode)"
      message: "Inside the Modal - <Button id=\"confirm-delete\" variant=\"danger\" onClick={handleConfirmDelete}>Yes, delete</Button>"
    - type: after-click
      selector: "#cancel-delete"
      then:
        type: custom
        label: Cancel closes the Modal and keeps all 3 products
        code: "return document.querySelector('[role=dialog]') === null && document.querySelectorAll('li').length === 3;"
      label: Cancel closes the Modal and keeps all 3 products
      message: "The Cancel Button needs id=\"cancel-delete\" and onClick={handleCancel}."
    - type: after-click
      selector: "#delete-2"
      then:
        type: after-click
        selector: "#confirm-delete"
        then:
          type: custom
          label: "\"Yes, delete\" removes Mouse and closes the Modal"
          code: "return document.querySelector('[role=dialog]') === null && document.querySelectorAll('li').length === 2 && !document.querySelector('#root').textContent.includes('Mouse');"
      label: "Delete on Mouse, then \"Yes, delete\" - Mouse is gone and the Modal closed"
      message: "The danger Button inside the Modal needs onClick={handleConfirmDelete}."
    - type: has-class
      selector: "#delete-1"
      class: dark:bg-red-600
      label: The Delete buttons are the shared danger Button
      message: "<Button id={'delete-' + product.id} variant=\"danger\" onClick={() => setProductToDelete(product)}>Delete</Button>"
    - type: code-includes
      file: features/products/pages/ProductsPage.tsx
      text: components/ui/Button
      label: ProductsPage imports the shared Button
      message: "The page is 3 folders deep - import Button from '../../../components/ui/Button';"
    - type: code-includes
      file: features/products/pages/ProductsPage.tsx
      text: components/ui/Modal
      label: ProductsPage imports the shared Modal
      message: "import Modal from '../../../components/ui/Modal';"
    - type: code-includes
      file: features/products/pages/ProductsPage.tsx
      text: variant="danger"
      label: The delete buttons use variant="danger"
    - type: no-type-errors
      label: No type errors
      message: "Read the red line. A missing prop (Modal needs isOpen, title, onClose) or a misspelled variant are the usual ones."
    - type: no-errors
  hints:
    - "The page is in features/products/pages/, so the shared folder is 3 levels up - import Button from '../../../components/ui/Button'; and the same for Modal."
    - "A Delete button - <Button id={'delete-' + product.id} variant=\"danger\" onClick={() => setProductToDelete(product)}>Delete</Button>"
    - "The popup - <Modal isOpen={productToDelete !== null} title={'Delete ' + productName + '?'} onClose={handleCancel}> ... </Modal>. No {productToDelete !== null && ...} around it: the Modal decides itself, with isOpen."
    - "Inside the Modal, the two buttons go in <div className={buttonRow}>. Cancel has no variant (it's primary), Yes, delete has variant=\"danger\"."
  solution:
    features/products/pages/ProductsPage.tsx: |
      import { useState } from 'react';
      import type { Product } from '../types';
      import { pageWrapper, pageTitle, productList, card, cardTitle, buttonRow, mutedText } from '../styles/productsClass';
      import Button from '../../../components/ui/Button';
      import Modal from '../../../components/ui/Modal';

      // In a real app the list comes from the read hook. Here it lives in state,
      // so Delete can take a product out of it.
      const startingProducts: Product[] = [
        { id: 1, name: 'Keyboard', price: 49 },
        { id: 2, name: 'Mouse', price: 19 },
        { id: 3, name: 'Monitor', price: 199 },
      ];

      function ProductsPage() {
        const [products, setProducts] = useState<Product[]>(startingProducts);
        // The product waiting for "Are you sure?", or null when nothing is waiting
        const [productToDelete, setProductToDelete] = useState<Product | null>(null);

        function handleConfirmDelete() {
          if (productToDelete === null) {
            return;
          }
          // Keep every product except the one being deleted
          const remaining: Product[] = [];
          for (const product of products) {
            if (product.id !== productToDelete.id) {
              remaining.push(product);
            }
          }
          setProducts(remaining);
          setProductToDelete(null);
        }

        function handleCancel() {
          setProductToDelete(null);
        }

        let productName = '';
        if (productToDelete !== null) {
          productName = productToDelete.name;
        }

        return (
          <div className={pageWrapper}>
            <h2 className={pageTitle}>Products</h2>
            <ul className={productList}>
              {products.map((product) => (
                <li key={product.id} className={card}>
                  <h3 className={cardTitle}>{product.name}</h3>
                  <Button id={'delete-' + product.id} variant="danger" onClick={() => setProductToDelete(product)}>Delete</Button>
                </li>
              ))}
            </ul>

            {/* The shared popup: it draws nothing while isOpen is false */}
            <Modal isOpen={productToDelete !== null} title={'Delete ' + productName + '?'} onClose={handleCancel}>
              <p className={mutedText}>This can't be undone.</p>
              <div className={buttonRow}>
                <Button id="cancel-delete" onClick={handleCancel}>Cancel</Button>
                <Button id="confirm-delete" variant="danger" onClick={handleConfirmDelete}>Yes, delete</Button>
              </div>
            </Modal>
          </div>
        );
      }

      export default ProductsPage;
quiz:
  - question: What does this Modal draw while isOpen is false?
    code: |
      <Modal isOpen={false} title="Delete Mouse?" onClose={handleCancel}>
        <p>This can't be undone.</p>
      </Modal>
    options:
      - Nothing - Modal returns null when it's closed
      - The box, but hidden behind the page
      - Only the title
    answer: 0
    explanation: The first thing Modal does is check isOpen. When it's false, it returns null, which draws nothing - not even its children.
  - question: "Button's props say variant?: 'primary' | 'danger'. What happens with this line?"
    code: |
      <Button variant="red">Delete</Button>
    options:
      - TypeScript underlines it - "red" isn't one of the allowed words
      - It works and the button is red
      - It works and the button is blue
    answer: 0
    explanation: "The union type allows only 'primary' or 'danger'. TypeScript catches the typo before anyone sees a wrong button."
  - question: The designers want rounder buttons everywhere. With a shared Button, how many files change?
    options:
      - One - Button.tsx
      - One per feature
      - One per button in the app
    answer: 0
    explanation: Every feature draws the same Button. Change its classes once, and every button in the app follows.
---

# Shared components

Every feature needs buttons. Many need a popup ("Are you sure?"). If each
feature makes its own, you get this:

- The products page has a **red-600** Delete button with square corners.
- The users page has a **red-500** one with round corners.
- One popup has dark mode. The other forgot it. One closes with ×, the other doesn't.

The app looks patched together. And a fix ("buttons need a focus outline")
must be made in **every** copy.

## The fix: components/ui

Real projects keep the pieces that **every** feature uses in one shared folder,
**outside** the features:

```
components/
  ui/
    Button.tsx   ← the app's one button
    Modal.tsx    ← the app's one popup
features/
  products/      ← uses Button and Modal
  users/         ← uses the same Button and Modal
```

- **Same look everywhere.** Every button is the same button.
- **Fix in one place.** Change `Button.tsx`, and every button in the app follows.
- **Less code in features.** The page says *what* it wants (a danger button),
  not *how* to draw it.

In this lesson they are **ready-made** (read-only). Open them: they're short.
To use a shared component, you only need its **props type**. It's the instructions:

```tsx
type ButtonProps = {
  children: ReactNode;               // what's inside: <Button>Delete</Button>
  onClick?: () => void;              // ? means optional
  variant?: 'primary' | 'danger';    // only these two words are allowed
  disabled?: boolean;
  id?: string;
};
```

`ReactNode` is TypeScript's name for "anything React can draw": text, a number,
JSX, or nothing. `'primary' | 'danger'` is a **union** of two words, so
`variant="red"` gets a red underline before you even run it.

```tsx
// ❌ Hand-made: its own classes, its own red, no dark mode
<button className="rounded bg-red-600 px-3 py-1 text-white" onClick={handleDelete}>Delete</button>

// ✅ Shared: say what it is, and the Button knows how it looks
<Button variant="danger" onClick={handleDelete}>Delete</Button>
```

## The Modal: open or closed is a prop

Before, the page decided whether to draw the popup: `{isOpen && <div>...</div>}`.
The Modal takes that job: you **always** write it, and pass `isOpen`.

```tsx
<Modal isOpen={productToDelete !== null} title="Delete Mouse?" onClose={handleCancel}>
  <p>This can't be undone.</p>      {/* children: the inside of the box */}
</Modal>
```

## What React does, step by step

1. **Draw 1**: `productToDelete` is `null`, so `isOpen` is `false`. Modal returns
   `null`: no popup.
2. You click **Delete** on Mouse: `setProductToDelete(mouse)`.
3. **Draw 2**: `isOpen` is `true`. Modal draws the dark layer, the box, the ×,
   the title "Delete Mouse?", and the children.
4. You click **Cancel** (or the ×): `onClose` runs `handleCancel`, which sets `null`.
5. **Draw 3**: `isOpen` is `false` again. The popup is gone.

Watch the Draws counter: ProductsPage goes up by one on each click. So do
Button and Modal, because a parent's draw draws its children too.

## Remember

- Pieces every feature uses live in **`components/ui/`**, outside the features.
- Features use `<Button>` and `<Modal>` instead of making their own.
- Read a shared component's **props type** to know how to use it.
