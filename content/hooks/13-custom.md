---
id: hooks-custom
title: Your own hook
track: hooks
order: 13
challenge:
  instructions: Faq and DetailsPanel repeat the same open/close code. Write useToggle(startValue) in hooks/useToggle.js - it returns { isOn, toggle } - and use it in both components instead of their own useState.
  files:
    hooks/useToggle.js: |
      // Write your own hook here - useToggle(startValue)
      // It should return { isOn, toggle }
    Faq.jsx: |
      import { useState } from 'react';

      function Faq() {
        const [isOpen, setIsOpen] = useState(false);

        function toggle() {
          setIsOpen(!isOpen);
        }

        return (
          <div>
            <button id="faq-button" onClick={toggle}>What is a hook?</button>
            {isOpen && <p id="faq-answer">A function that gives a component a power.</p>}
          </div>
        );
      }

      export default Faq;
    DetailsPanel.jsx: |
      import { useState } from 'react';

      function DetailsPanel() {
        // This one starts open
        const [isOpen, setIsOpen] = useState(true);

        function toggle() {
          setIsOpen(!isOpen);
        }

        return (
          <div>
            <button id="details-button" onClick={toggle}>Show or hide the details</button>
            {isOpen && <p id="details">Size - M. Colour - blue.</p>}
          </div>
        );
      }

      export default DetailsPanel;
    App.jsx: |
      import Faq from './Faq';
      import DetailsPanel from './DetailsPanel';

      function App() {
        return (
          <div>
            <Faq />
            <DetailsPanel />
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
    - App.jsx
    - main.jsx
    - index.html
  checks:
    - type: code-includes
      file: hooks/useToggle.js
      text: useState
      label: hooks/useToggle.js uses useState
      message: "Inside useToggle - const [isOn, setIsOn] = useState(startValue);"
    - type: code-includes
      file: Faq.jsx
      text: useToggle
      label: Faq uses useToggle
      message: "import useToggle from './hooks/useToggle'; then const { isOn, toggle } = useToggle(false);"
    - type: code-includes
      file: DetailsPanel.jsx
      text: useToggle
      label: DetailsPanel uses useToggle
      message: "import useToggle from './hooks/useToggle'; then const { isOn, toggle } = useToggle(true);"
    - type: after-click
      selector: "#faq-button"
      then:
        type: element-exists
        selector: "#faq-answer"
      label: Clicking the question shows the answer
      message: Show the answer when isOn is true - {isOn && <p id="faq-answer">...</p>}
    - type: after-click
      selector: "#details-button"
      then:
        type: element-exists
        selector: "#details"
        count: 0
      label: The details start open, and clicking the button hides them
      message: "DetailsPanel starts open - useToggle(true)."
    - type: no-errors
  hints:
    - "In hooks/useToggle.js - import { useState } from 'react'; then function useToggle(startValue) { ... } and export default useToggle;"
    - "Inside useToggle, move the code from the components - const [isOn, setIsOn] = useState(startValue); a toggle function that calls setIsOn(!isOn); and return { isOn, toggle };"
    - "In each component - import useToggle from './hooks/useToggle'; and replace the useState line and the toggle function with const { isOn, toggle } = useToggle(false); (true in DetailsPanel). Then use isOn instead of isOpen."
  solution:
    hooks/useToggle.js: |
      import { useState } from 'react';

      // Our own hook - remembers on/off, and gives a function to flip it
      function useToggle(startValue) {
        const [isOn, setIsOn] = useState(startValue);

        function toggle() {
          setIsOn(!isOn);
        }

        return { isOn, toggle };
      }

      export default useToggle;
    Faq.jsx: |
      import useToggle from './hooks/useToggle';

      function Faq() {
        const { isOn, toggle } = useToggle(false);

        return (
          <div>
            <button id="faq-button" onClick={toggle}>What is a hook?</button>
            {isOn && <p id="faq-answer">A function that gives a component a power.</p>}
          </div>
        );
      }

      export default Faq;
    DetailsPanel.jsx: |
      import useToggle from './hooks/useToggle';

      function DetailsPanel() {
        // This one starts open
        const { isOn, toggle } = useToggle(true);

        return (
          <div>
            <button id="details-button" onClick={toggle}>Show or hide the details</button>
            {isOn && <p id="details">Size - M. Colour - blue.</p>}
          </div>
        );
      }

      export default DetailsPanel;
quiz:
  - question: Both components call useToggle(false). You click the button in Faq once. What does DetailsPanel's isOn hold?
    code: |
      function Faq() {
        const { isOn, toggle } = useToggle(false);
        ...
      }

      function DetailsPanel() {
        const { isOn, toggle } = useToggle(false);
        ...
      }
    options:
      - "false"
      - "true"
    answer: 0
    explanation: Sharing the code doesn't share the value. Each component that calls useToggle gets its own box, and only Faq's box flipped.
  - question: Which of these is a custom hook?
    options:
      - A function called formatPrice that adds a € sign
      - A function called useToggle that calls useState and returns { isOn, toggle }
      - A component called Toggle that returns a button
    answer: 1
    explanation: A custom hook is a function whose name starts with use and that calls other hooks. formatPrice calls no hooks, and Toggle returns JSX, so it's a component.
---

# Your own hook

Look at these two components. They're different, but they start with the
**same lines**:

```jsx
const [isOpen, setIsOpen] = useState(false);

function toggle() {
  setIsOpen(!isOpen);
}
```

When you copy the same code into many places, a fix has to be made in many
places too. In plain JavaScript you'd move it into a **function**. You can do
the same with hook code: write **your own hook**.

## A custom hook is just a function

A **custom hook** is a normal function that:

1. Has a name that starts with **`use`** - like `useToggle`.
2. Calls other hooks inside (`useState`, `useEffect`...).
3. **Returns** what the component needs.

```jsx
// hooks/useToggle.js
import { useState } from 'react';

function useToggle(startValue) {
  const [isOn, setIsOn] = useState(startValue); // the memory
  function toggle() {
    setIsOn(!isOn);                            // flip it
  }
  return { isOn, toggle };                     // what the component gets
}

export default useToggle;
```

Now each component needs one line:

```jsx
const { isOn, toggle } = useToggle(false);
```

It's like a **recipe card**: write it once, and every cook in the kitchen can
follow it.

## Why must the name start with `use`?

Because your function calls hooks, the **rules of hooks** apply to it too: call
it at the top, never inside an `if`. The `use` name tells other programmers -
and the tools that check your code - *"this is a hook, follow the rules"*.

```jsx
// ❌ Not a hook name: nobody knows it's a hook, so a mistake won't be caught
function toggleState(startValue) { ... }

// ✅ Starts with use
function useToggle(startValue) { ... }
```

## Each component gets its own memory

Sharing the **code** doesn't mean sharing the **value**. Each component that
calls `useToggle` gets its own boxes:

1. React draws `Faq`. It calls `useToggle(false)`, whose `useState` gets a box
   **in Faq**: `false`.
2. React draws `DetailsPanel`. It calls `useToggle(true)`: a **different** box,
   **in DetailsPanel**: `true`.
3. You click the question in `Faq`. Only Faq's box flips to `true`. The details
   panel doesn't change.

Try it in the challenge and watch the Draws counter: each click on the question
adds one to Faq. DetailsPanel stays the same, because its box didn't change.
And `useToggle` never shows up in the counter: a hook is not a component. It
runs as part of the component that calls it.

## Where to put it

Real projects keep their hooks in a **`hooks/` folder**, one hook per file:
`hooks/useToggle.js`. It's a `.js` file, because a hook has no JSX.

## Remember

- When the same hook code repeats, move it into **your own hook**.
- Its name **starts with `use`**, it can call other hooks, and it **returns**
  what the component needs.
- Every component that calls it gets its **own** memory.
- Keep hooks in a `hooks/` folder.
