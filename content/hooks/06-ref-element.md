---
id: hooks-ref-element
title: "useRef: pointing at an element"
track: hooks
order: 6
challenge:
  instructions: "The \"Write a comment\" button should put the cursor in the comment box. Make a ref with useRef(null), give it to the textarea with ref={...}, and in startComment call .focus() on its .current."
  files:
    App.jsx: |
      import { useRef } from 'react';

      function App() {
        // Make the ref here

        function startComment() {
          // Put the cursor in the comment box here
        }

        return (
          <div>
            <img src="beach.jpg" alt="A sunny beach" width="200" />
            <button id="write" onClick={startComment}>Write a comment</button>
            <textarea id="comment" placeholder="Your comment" />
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
    - type: code-includes
      file: App.jsx
      text: useRef(
      label: You make a ref with useRef(...)
      message: "At the top of App - const commentRef = useRef(null);"
    - type: code-includes
      file: App.jsx
      text: "ref={"
      label: "You give the ref to the textarea with ref={...}"
      message: "Add it to the textarea - <textarea ref={commentRef} ... />"
    - type: after-click
      selector: "#write"
      then:
        type: custom
        code: "return document.activeElement === document.querySelector('#comment')"
      label: Clicking "Write a comment" puts the cursor in the comment box
      message: "In startComment - commentRef.current.focus(); (don't forget .current)"
    - type: no-errors
  hints:
    - "Make a ref at the top of App - const commentRef = useRef(null);"
    - "Connect it to the textarea - <textarea ref={commentRef} id=\"comment\" ... />"
    - "commentRef.current is the real textarea. In startComment - commentRef.current.focus();"
  solution:
    App.jsx: |
      import { useRef } from 'react';

      function App() {
        // Starts empty (null). After the draw, .current is the real textarea.
        const commentRef = useRef(null);

        function startComment() {
          commentRef.current.focus();
        }

        return (
          <div>
            <img src="beach.jpg" alt="A sunny beach" width="200" />
            <button id="write" onClick={startComment}>Write a comment</button>
            <textarea id="comment" placeholder="Your comment" ref={commentRef} />
          </div>
        );
      }

      export default App;
quiz:
  - question: The component is drawing for the first time. What is in commentRef.current on this line?
    code: |
      function App() {
        const commentRef = useRef(null);
        console.log(commentRef.current);
        return <textarea ref={commentRef} />;
      }
    options:
      - "null"
      - The real textarea
      - The JSX <textarea />
    answer: 0
    explanation: During the draw, the box is still empty. React only puts the real textarea in .current after the draw.
  - question: What's wrong with this click handler?
    code: |
      function startComment() {
        commentRef.focus();
      }
    options:
      - Nothing, it works
      - It forgot .current - it should be commentRef.current.focus()
      - It must run in an effect, not in a click handler
    answer: 1
    explanation: commentRef is only the box. The real element is on its shelf, commentRef.current, and that is what has .focus().
---

# useRef: pointing at an element

With React, you describe the screen with JSX, and React builds the real page
for you. Most of the time you never touch the real elements. That's good.

But a few things can only be done **on the real element**. For example:
**put the cursor in a text box**. There's no prop for that. You need to call
`.focus()` on the real element (a **method**: a function that belongs to the
element). So how do you get the real element?

## A ref: a sticky note on an element

`useRef` gives you a **ref**: a small box with one shelf, called **`current`**.

```jsx
const commentRef = useRef(null); // a box. Its .current starts as null (empty)
```

Then you stick that box on an element with the special `ref` prop:

```jsx
<textarea ref={commentRef} />
```

That's like putting a **sticky note** on the textarea that says *"this one"*.
After the draw, React puts the **real textarea** in `commentRef.current`. Now
you can use it like in plain JavaScript:

```jsx
function startComment() {
  commentRef.current.focus(); // the cursor jumps into the textarea
}
```

## What React does, step by step

1. **Draw 1 starts.** `useRef(null)` makes the box. `commentRef.current` is `null`.
2. React reads the JSX and builds the real `<textarea>` on the page.
3. **Draw 1 ends.** React sees `ref={commentRef}` and fills the box:
   `commentRef.current` = the real textarea.
4. **You click the button.** `startComment` runs. The box is full now, so
   `commentRef.current.focus()` works.

So `.current` is **empty while the component is drawing**, and **full after**.
Use it in click handlers and in effects, which run after the draw.

In the challenge, click "Write a comment" and watch the **Draws** counter above
the preview: App stays at ×1. Focusing changes no state, so nothing draws again.

## Two common mistakes

```jsx
// ❌ Wrong: forgot .current - the box itself has no focus method
commentRef.focus();

// ❌ Wrong: in the component body, during the draw, the box is still empty (null)
function App() {
  const commentRef = useRef(null);
  commentRef.current.focus(); // error!
  ...
}

// ✅ Right: in a click handler (or an effect), after the draw
function startComment() {
  commentRef.current.focus();
}
```

Want the cursor in the box as soon as the page opens? Use an effect, because
effects run after the draw:

```jsx
useEffect(() => {
  commentRef.current.focus();
}, []);
```

## Remember

- `useRef(null)` makes a box; `ref={myRef}` puts the real element in `myRef.current`.
- Always go through **`.current`**: `myRef.current.focus()`.
- `.current` is filled **after the draw**: use it in event handlers and effects.
