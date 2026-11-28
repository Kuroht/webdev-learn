---
id: hooks-reducer
title: "useReducer: one place for all the changes"
track: hooks
order: 12
challenge:
  instructions: The Add buttons work, but "Remove last" and "Empty cart" do nothing - the reducer doesn't know those orders yet. Add the 'removedLast' and 'emptied' cases to cartReducer.
  files:
    App.jsx: |
      import { useReducer } from 'react';

      // The shopkeeper - gets the cart and an order slip (action), gives back the new cart
      function cartReducer(cart, action) {
        if (action.type === 'added') {
          return [...cart, action.product];
        }

        // Add the 'removedLast' and 'emptied' orders here

        // An order we don't know - keep the cart as it is
        return cart;
      }

      function App() {
        const [cart, dispatch] = useReducer(cartReducer, []);

        // Add up the prices
        let total = 0;
        for (const product of cart) {
          total = total + product.price;
        }

        return (
          <div>
            <button id="add-keyboard" onClick={() => dispatch({ type: 'added', product: { name: 'Keyboard', price: 49 } })}>Add keyboard</button>
            <button id="add-mouse" onClick={() => dispatch({ type: 'added', product: { name: 'Mouse', price: 19 } })}>Add mouse</button>
            <button id="remove-last" onClick={() => dispatch({ type: 'removedLast' })}>Remove last</button>
            <button id="empty" onClick={() => dispatch({ type: 'emptied' })}>Empty cart</button>
            <p id="count">Items - {cart.length}</p>
            <p id="total">Total - {total}</p>
          </div>
        );
      }

      export default App;
    main.jsx: |
      import { createRoot } from 'react-dom/client';
      import App from './App';

      createRoot(document.getElementById('root')).render(<App />);
    index.html: |
      <body>
        <div id="root"></div>
      </body>
  readonly:
    - main.jsx
    - index.html
  checks:
    - type: after-click
      selector: "#add-keyboard"
      then:
        type: after-click
        selector: "#add-mouse"
        then:
          type: element-text
          selector: "#total"
          text: Total - 68
      label: Adding a keyboard and a mouse shows "Total - 68"
    - type: after-click
      selector: "#remove-last"
      then:
        type: element-text
        selector: "#total"
        text: Total - 49
      label: Then "Remove last" takes the mouse out - "Total - 49"
      message: "Add a case - if (action.type === 'removedLast') { ... } - that copies the cart, removes the last product with pop(), and returns the copy."
    - type: after-click
      selector: "#empty"
      then:
        type: element-text
        selector: "#count"
        text: Items - 0
      label: Then "Empty cart" shows "Items - 0"
      message: "Add a case - if (action.type === 'emptied') { return []; }"
    - type: no-errors
  hints:
    - Write each new case like the 'added' one - an if that checks action.type and returns the new cart.
    - "Never change the old cart. Make a copy first - const newCart = [...cart]; newCart.pop(); return newCart;"
    - "Emptying is the easiest - return []; (a new, empty cart)."
  solution:
    App.jsx: |
      import { useReducer } from 'react';

      // The shopkeeper - gets the cart and an order slip (action), gives back the new cart
      function cartReducer(cart, action) {
        if (action.type === 'added') {
          return [...cart, action.product];
        }

        if (action.type === 'removedLast') {
          // Copy the cart first - never change the old one
          const newCart = [...cart];
          newCart.pop();
          return newCart;
        }

        if (action.type === 'emptied') {
          return [];
        }

        // An order we don't know - keep the cart as it is
        return cart;
      }

      function App() {
        const [cart, dispatch] = useReducer(cartReducer, []);

        // Add up the prices
        let total = 0;
        for (const product of cart) {
          total = total + product.price;
        }

        return (
          <div>
            <button id="add-keyboard" onClick={() => dispatch({ type: 'added', product: { name: 'Keyboard', price: 49 } })}>Add keyboard</button>
            <button id="add-mouse" onClick={() => dispatch({ type: 'added', product: { name: 'Mouse', price: 19 } })}>Add mouse</button>
            <button id="remove-last" onClick={() => dispatch({ type: 'removedLast' })}>Remove last</button>
            <button id="empty" onClick={() => dispatch({ type: 'emptied' })}>Empty cart</button>
            <p id="count">Items - {cart.length}</p>
            <p id="total">Total - {total}</p>
          </div>
        );
      }

      export default App;
quiz:
  - question: The cart starts empty. You click Add keyboard, then Add mouse, then Remove last. What does the screen show?
    options:
      - Items - 0
      - Items - 1
      - Items - 2
    answer: 1
    explanation: Two products go in, then 'removedLast' takes the mouse out. One product (the keyboard) is left.
  - question: The reducer is written like this. What happens when you click Add keyboard?
    code: |
      if (action.type === 'added') {
        cart.push(action.product);
        return cart;
      }
    options:
      - The keyboard shows in the cart
      - Nothing changes on the screen
      - A red error
    answer: 1
    explanation: push changes the old array, and the reducer returns that same array. React sees the same cart, thinks nothing changed, and doesn't update the screen.
  - question: In a component with useReducer, who decides HOW the cart changes?
    options:
      - The button's onClick
      - The reducer
      - dispatch
    answer: 1
    explanation: The button only sends an order slip with dispatch. The reducer reads it and returns the new cart - all the rules in one place.
---

# useReducer: one place for all the changes

A shopping cart has many buttons: *add*, *remove last*, *empty*... With
`useState`, each button changes the cart in its own way, with its own code,
scattered all over the component. When something goes wrong, where do you look?

`useReducer` puts **all the rules for changing the state in one place**.

## The shop counter

Think of a shop counter. You don't walk behind it and take things yourself.
You hand in an **order slip** - *"add a keyboard"* - and the **shopkeeper**
decides what happens to your cart.

- The order slip is an **action**: an object that says what happened, like
  `{ type: 'added', product: keyboard }`. The `type` is its name.
- Handing it in is called **dispatch** (*send*).
- The shopkeeper is the **reducer**: a function that gets the current state and
  the action, and **returns the new state**.

```jsx
// The shopkeeper - all the rules in one place
function cartReducer(cart, action) {
  if (action.type === 'added') {
    return [...cart, action.product]; // a new cart, with one more product
  }
  if (action.type === 'emptied') {
    return []; // a new, empty cart
  }
  return cart; // an order we don't know - no change
}
```

In the component, `useReducer` gives you the state and the `dispatch` function:

```jsx
const [cart, dispatch] = useReducer(cartReducer, []); // [] - the starting cart

<button onClick={() => dispatch({ type: 'emptied' })}>Empty cart</button>
```

The buttons only **say what happened**. The reducer decides **how the state
changes**.

## What React does, step by step

1. **Draw 1:** `cart` is `[]` (the starting value).
2. You click *Add keyboard*: `dispatch({ type: 'added', product: keyboard })`.
3. React calls `cartReducer([], thatAction)`. It returns `[keyboard]`.
4. **Draw 2:** `cart` is `[keyboard]`.

In the challenge, click *Add keyboard* a few times and watch the Draws counter:
App goes up by one for each click. Every order slip gives a new cart, and a
new cart means a new draw.

## The common mistake

Like with `useState`, the reducer must return a **new** array or object. If it
changes the old one and returns it, React sees the **same** array. It thinks
nothing changed, so the screen doesn't update.

```jsx
// ❌ Changes the old cart (and returns the same array)
cart.pop();
return cart;

// ✅ Copy first, change the copy, return the copy
const newCart = [...cart];
newCart.pop();
return newCart;
```

## Remember

- `useReducer(reducer, startValue)` gives `[state, dispatch]`.
- `dispatch({ type: '...' })` sends an **action** (an order slip).
- The **reducer** gets the state and the action, and **returns the new state** -
  all the rules in one place.
- Never change the old state: return a new one.
