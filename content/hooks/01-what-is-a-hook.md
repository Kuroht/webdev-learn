---
id: hooks-what-is-a-hook
title: What is a hook?
track: hooks
order: 1
challenge:
  instructions: Clicking "Show the photo" breaks the app, because the likes hook only runs some of the time. Move it to the top of App, so it runs every time.
  files:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        const [isOpen, setIsOpen] = useState(false);

        if (!isOpen) {
          return <button id="toggle" onClick={() => setIsOpen(true)}>Show the photo</button>;
        }

        // This hook only runs when the photo is open, so React loses count!
        const [likes, setLikes] = useState(0);

        return (
          <div>
            <img src="cat.jpg" alt="A sleeping cat" width="200" />
            <button id="like" onClick={() => setLikes(likes + 1)}>Like</button>
            <p id="likes">Likes - {likes}</p>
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
      selector: "#toggle"
      then:
        type: after-click
        selector: "#like"
        then:
          type: element-text
          selector: "#likes"
          text: Likes - 1
      label: Open the photo, click Like, and it says "Likes - 1"
      message: Move the line with useState(0) up, right under the first useState - above the if.
    - type: no-errors
      message: The red error says a hook didn't run every time. Hooks go at the top, before any if or return.
  hints:
    - The problem is the line const [likes, setLikes] = useState(0); - it's below an early return.
    - Cut that line, and paste it right below const [isOpen, setIsOpen] = useState(false);
  solution:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        // All the hooks first, at the top. They run every time, in the same order.
        const [isOpen, setIsOpen] = useState(false);
        const [likes, setLikes] = useState(0);

        if (!isOpen) {
          return <button id="toggle" onClick={() => setIsOpen(true)}>Show the photo</button>;
        }

        return (
          <div>
            <img src="cat.jpg" alt="A sleeping cat" width="200" />
            <button id="like" onClick={() => setLikes(likes + 1)}>Like</button>
            <p id="likes">Likes - {likes}</p>
          </div>
        );
      }

      export default App;
quiz:
  - question: How does React know which useState is which?
    options:
      - By the variable names, like count and name
      - By the order the hooks run in - first, second, third...
      - By the starting value, like 0 or ''
    answer: 1
    explanation: React only counts - the first useState gets box 1, the second gets box 2. That's why hooks must run every time, in the same order.
  - question: Which of these breaks the rules of hooks?
    code: |
      function Menu(props) {
        if (props.isOpen) {
          const [choice, setChoice] = useState('');
        }
        return <p>Menu</p>;
      }
    options:
      - Nothing, this is fine
      - The useState inside the if
      - Returning a <p>
    answer: 1
    explanation: When isOpen is false, the useState is skipped, so React's box count goes wrong. Call the hook at the top, always, and use the if only to decide what to show.
---

# What is a hook?

A component is a function. Every time something changes, React **calls it again**
to draw the screen. We call that a **draw** (React calls it a *render*).

But a normal function **forgets everything** when it ends. So how does a counter
remember that it's at 3?

That's what **hooks** are for. A hook is a special function that gives your
component a **power**, like *remembering a value*. You already know two:

- `useState` - remember a value, and draw again when it changes.
- `useEffect` - do something after the draw (like loading data).

You can spot a hook easily: **its name starts with `use`**.

## How React remembers: numbered boxes

Picture a row of **numbered boxes** next to your component. React keeps each
memory in a box:

```jsx
function Profile() {
  const [name, setName] = useState('Ana'); // box 1
  const [age, setAge] = useState(30);      // box 2
  ...
}
```

Here's the surprise: React **doesn't know the names** `name` and `age`. It only
counts: *"the first `useState` gets box 1, the second gets box 2"*.

Every draw, React counts again, from the top: first hook → box 1, second hook →
box 2. That only works if the hooks run **every time, in the same order**.

## The two rules of hooks

1. **Only call hooks at the top of your component.** Never inside an `if`, a
   loop, or after an early `return`. If a hook is skipped once, every box after
   it gets the wrong number, and React gets confused.
2. **Only call hooks inside components** (or inside your own hooks, a later
   lesson). Not in normal functions.

```jsx
// ❌ Wrong: this hook is skipped when isOpen is false
if (isOpen) {
  const [likes, setLikes] = useState(0);
}

// ✅ Right: always call it. Decide what to SHOW later, with if or &&.
const [likes, setLikes] = useState(0);
```

## Remember

- A **hook** is a function starting with `use` that gives a component a power.
- React matches hooks to their memories **by order**, not by name.
- So: all hooks **at the top**, before any `if` or `return`.
