---
id: hooks-state-starting-function
title: "useState: a starting value made once"
track: hooks
order: 3
challenge:
  instructions: "Click Like a few times and watch the console: \"Making the id...\" shows on every click, because makeId() runs on every draw. Change the useState line so makeId only runs the first time."
  files:
    App.jsx: |
      import { useState } from 'react';

      // Makes a random id, like "id-4821".
      // Pretend this is slow, hard work.
      function makeId() {
        console.log('Making the id...');
        const randomNumber = Math.floor(Math.random() * 10000);
        return 'id-' + randomNumber;
      }

      function App() {
        // makeId() runs on EVERY draw here, even though only the first id is kept
        const [id] = useState(makeId());
        const [likes, setLikes] = useState(0);

        return (
          <div>
            <p id="id">Your id - {id}</p>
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
    - type: element-text
      selector: "#id"
      contains: id-
      label: The page shows an id, like "Your id - id-4821"
      message: Keep makeId - just give useState a function that calls it.
    - type: after-click
      selector: "#like"
      times: 3
      then:
        type: element-text
        selector: "#likes"
        text: Likes - 3
      label: Three clicks on Like show "Likes - 3"
    - type: custom
      code: |
        const idLines = window.__previewConsole.filter((line) => line.indexOf('Making the id') !== -1);
        return idLines.length === 1;
      label: After those clicks, "Making the id..." is in the console only once
      message: "Write useState(() => makeId()) - with the arrow, React only calls makeId the first time."
    - type: custom
      code: |
        const idBefore = document.querySelector('#id').textContent;
        document.querySelector('#like').click();
        return new Promise((resolve) => {
          window.__previewRealSetTimeout(() => resolve(document.querySelector('#id').textContent === idBefore), 200);
        });
      label: Another click on Like doesn't change the id
    - type: no-errors
  hints:
    - "useState(makeId()) - the brackets () mean 'call it NOW'. And the component runs on every draw."
    - "Give useState a function to call later, instead of the result. React only calls it on the first draw."
    - "Change the line to const [id] = useState(() => makeId());"
  solution:
    App.jsx: |
      import { useState } from 'react';

      // Makes a random id, like "id-4821".
      // Pretend this is slow, hard work.
      function makeId() {
        console.log('Making the id...');
        const randomNumber = Math.floor(Math.random() * 10000);
        return 'id-' + randomNumber;
      }

      function App() {
        // A function: React only calls it on the first draw
        const [id] = useState(() => makeId());
        const [likes, setLikes] = useState(0);

        return (
          <div>
            <p id="id">Your id - {id}</p>
            <button id="like" onClick={() => setLikes(likes + 1)}>Like</button>
            <p id="likes">Likes - {likes}</p>
          </div>
        );
      }

      export default App;
quiz:
  - question: App draws 3 times. How many times does loadList run?
    code: |
      function App() {
        const [items, setItems] = useState(loadList());
        ...
      }
    options:
      - "1"
      - "3"
      - "0"
    answer: 1
    explanation: The brackets in loadList() mean "call it now", and App runs on every draw. So loadList runs 3 times - React just ignores the result after the first.
  - question: Now App draws 3 times with this line. How many times does loadList run?
    code: |
      const [items, setItems] = useState(() => loadList());
    options:
      - "1"
      - "3"
      - "0"
    answer: 0
    explanation: You gave React a recipe, not a cake. React only runs the recipe on the first draw, so loadList runs once.
  - question: What does useState(loadList) do - the name, with no brackets?
    options:
      - It breaks, because loadList is never called
      - The same as useState(() => loadList()) - React calls it on the first draw only
      - It calls loadList on every draw
    answer: 1
    explanation: Without brackets, you give React the function itself, to call later. React calls it once, on the first draw.
---

# useState: a starting value made once

The value you give `useState` is the **starting value**: what the state is on
the very first draw. After that, React ignores it and uses the remembered value.

Usually that's a simple thing, like `0` or `''`. But sometimes making the
starting value is **work**: making a random id, reading a saved list, building a
big table. Look at this:

```jsx
function App() {
  const [id] = useState(makeId());
  ...
}
```

It works. The id never changes. But there's hidden waste.

## The problem: the work happens on every draw

`App` is a function, and React calls it on **every draw**. Every time, JavaScript
reads the line `useState(makeId())` from left to right:

1. It sees `makeId()`. The brackets `()` mean **"call it now"**. So it does.
2. It gives the result to `useState`.
3. `useState` says: *"I already have an id. Thanks, I'll ignore that."*

So `makeId` runs on every draw, and its result goes **straight in the bin**.

**Analogy:** you bake a cake for a party. Every time the doorbell rings, you
bake a **new** cake... and throw it away, because the first one is still on the
table. Lots of work for nothing.

## The fix: give a recipe, not a cake

Give `useState` a **function** instead of a value. A function is like a
**recipe**: instructions for later. React only uses the recipe on the first draw.

```jsx
// ❌ Calls makeId on EVERY draw (the result is thrown away after the first)
const [id] = useState(makeId());

// ✅ Gives React a recipe. React calls it on the FIRST draw only.
const [id] = useState(() => makeId());
```

`() => makeId()` doesn't call `makeId`. It's a small arrow function that
**can** call it, when someone runs it. React runs it only once.

## What React does, step by step

1. **Draw 1.** `useState` gets the recipe. This is the first draw, so React
   runs it → `makeId()` runs → "id-4821". React remembers it.
2. **You click Like.** `likes` changes, so React draws again.
3. **Draw 2.** `App` runs again. `useState` gets the recipe again, but React
   already has an id, so it **doesn't run it**. `makeId` is never called.
4. Same for draw 3, 4, 5... The id stays "id-4821".

See it in the challenge. Click Like three times and watch the **Draws** counter
above the preview: App goes from ×1 to ×4 (the first draw, plus one per click).
Before the fix, the console shows "Making the id..." 4 times, once per draw.
After the fix, it shows it only **once**.

This is how real apps make a random id that must stay the same:

```jsx
const [guid] = useState(() => newGuid());
```

You may also see `useState(makeId)` (the function's name, no brackets). That's
the same idea: a function for React to call later.

## Remember

- The value given to `useState` only matters on the **first draw**.
- `useState(makeId())` still runs `makeId` on **every** draw (and throws the result away).
- For a starting value that takes work, give a function: `useState(() => makeId())`.
