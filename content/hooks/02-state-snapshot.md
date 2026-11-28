---
id: hooks-state-snapshot
title: "useState: a photo of this moment"
track: hooks
order: 2
challenge:
  instructions: The "+3" button should add 3, but it only adds 1. Change the three setCount lines to the updater form, so each one starts from the newest value.
  files:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        const [count, setCount] = useState(0);

        // Should add 3... but count is the same number in all three lines!
        function addThree() {
          setCount(count + 1);
          setCount(count + 1);
          setCount(count + 1);
        }

        return (
          <div>
            <p id="count">Count - {count}</p>
            <button id="add-three" onClick={addThree}>+3</button>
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
      selector: "#add-three"
      then:
        type: element-text
        selector: "#count"
        text: Count - 3
      label: One click on "+3" shows "Count - 3"
      message: "Write each line as setCount((oldCount) => oldCount + 1); - React gives oldCount the newest value."
    - type: after-click
      selector: "#add-three"
      then:
        type: element-text
        selector: "#count"
        text: Count - 6
      label: A second click shows "Count - 6"
      message: All three lines need the updater form, not just one.
    - type: no-errors
  hints:
    - "In one click, count is a photo - it's 0 in all three lines. So all three say 'make it 0 + 1'."
    - "Give setCount a function instead of a number. React calls it with the newest value."
    - "Each line becomes setCount((oldCount) => oldCount + 1);"
  solution:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        const [count, setCount] = useState(0);

        // The updater form: each line starts from the newest value, so this adds 3
        function addThree() {
          setCount((oldCount) => oldCount + 1);
          setCount((oldCount) => oldCount + 1);
          setCount((oldCount) => oldCount + 1);
        }

        return (
          <div>
            <p id="count">Count - {count}</p>
            <button id="add-three" onClick={addThree}>+3</button>
          </div>
        );
      }

      export default App;
quiz:
  - question: count starts at 0. After one click, what does the screen show?
    code: |
      function handleClick() {
        setCount(count + 5);
        setCount(count + 5);
      }
    options:
      - "5"
      - "10"
      - "0"
    answer: 0
    explanation: In this click, count is a photo - it's 0 in both lines. Both notes say "make it 0 + 5", so the count becomes 5.
  - question: count starts at 0. Now with the updater form - after one click, what does the screen show?
    code: |
      function handleClick() {
        setCount((oldCount) => oldCount + 5);
        setCount((oldCount) => oldCount + 5);
      }
    options:
      - "5"
      - "10"
      - "0"
    answer: 1
    explanation: Each updater starts from the newest value. The first gives 0 + 5 = 5, the second gives 5 + 5 = 10.
  - question: count is 0. What does the console.log show?
    code: |
      function handleClick() {
        setCount(count + 1);
        console.log(count);
      }
    options:
      - "0"
      - "1"
    answer: 0
    explanation: setCount only leaves a note for the next draw. In this click, count is still the photo of this draw - 0.
---

# useState: a photo of this moment

You already use `useState`. But it hides a surprise that catches everyone once.
Look at this button. It should add 3:

```jsx
const [count, setCount] = useState(0);

function addThree() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}
```

Click it once... and the count shows **1**, not 3. Why?

## `count` is a photo

Think of each draw as a **photo**. When React draws your component, it takes a
photo of the state **at that moment**. In that photo, `count` is `0`. Forever.

`setCount` does **not** change `count` right away. It only leaves React a
**note**: *"next time you draw, use this value"*. The new value appears in the
**next** photo (the next draw), not in this one.

So inside one click, `count` is the same number in every line.

## What React does, step by step

1. **Draw 1.** `count` is `0`. React shows "Count - 0".
2. **You click.** `addThree` runs. Its `count` is `0` (the photo of draw 1).
3. Line 1: `setCount(0 + 1)` → note: *"make it 1"*.
4. Line 2: `setCount(0 + 1)` → note: *"make it 1"*. (Still 0! Same photo.)
5. Line 3: `setCount(0 + 1)` → note: *"make it 1"*.
6. **Draw 2.** React reads its notes: 1, 1, 1. The last one wins: `count` is `1`.

You can see the photo with a `console.log`:

```jsx
function handleClick() {
  setCount(count + 1);
  console.log(count); // still 0 - this is the old photo!
}
```

## The fix: the updater form

Instead of a **number**, give `setCount` a **function**. This is called the
**updater form**. React calls your function with the **newest** value, even
the one from the note just before:

```jsx
setCount((oldCount) => oldCount + 1);
```

Read it as: *"take whatever the count is now, and add 1"*.

Now each note is a small function: *"add 1 to whatever it is"*. Before draw 2,
React works through the notes **in order**. Each one starts from the answer of
the one before:

1. Note 1 gets `0` → gives `1`.
2. Note 2 gets `1` (the newest!) → gives `2`.
3. Note 3 gets `2` → gives `3`.
4. **Draw 2.** `count` is `3`.

Try it in the challenge. Click "+3" and watch the **Draws** counter above the
preview: App goes up by **one** per click, not three. Three notes, but only
**one** new draw.

```jsx
// ❌ Wrong: uses the photo, so the three lines all say "0 + 1"
setCount(count + 1);

// ✅ Right: uses the newest value, so the lines add up
setCount((oldCount) => oldCount + 1);
```

**When do you need it?** When the new value is **made from the old one**, like
"add 1" or "add an item to the list". It matters most with several setters in a
row, or with code that runs later, like a timer. When in doubt, use the updater
form. It is always safe.

## Remember

- The state value is a **photo of this draw**. It doesn't change until the next draw.
- `setCount(...)` leaves a note for the **next** draw; it doesn't change `count` now.
- To build on the newest value, use the **updater form**: `setCount((oldCount) => oldCount + 1)`.
