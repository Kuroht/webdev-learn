---
id: hooks-memo
title: "useMemo: remember a calculation"
track: hooks
order: 8
challenge:
  instructions: Typing a note makes the fruit list filter again, for nothing (watch "Filtering..." in the console). Wrap the filtering in useMemo, so it only runs again when search changes.
  files:
    App.jsx: |
      import { useState, useMemo } from 'react';

      const fruits = ['Apple', 'Banana', 'Cherry', 'Grape', 'Lemon', 'Mango', 'Orange', 'Pear'];

      // Pretend this is slow. The console shows every time it runs.
      function filterFruits(allFruits, search) {
        console.log('Filtering...');
        const found = [];
        for (const fruit of allFruits) {
          if (fruit.toLowerCase().includes(search.toLowerCase())) {
            found.push(fruit);
          }
        }
        return found;
      }

      function App() {
        const [search, setSearch] = useState('');
        const [note, setNote] = useState('');

        // This runs on EVERY draw - even when only the note changed
        const visibleFruits = filterFruits(fruits, search);

        return (
          <div>
            <input id="search" placeholder="Search fruits" value={search} onChange={(event) => setSearch(event.target.value)} />
            <ul>
              {visibleFruits.map((fruit) => <li key={fruit}>{fruit}</li>)}
            </ul>
            <input id="note" placeholder="Write a note" value={note} onChange={(event) => setNote(event.target.value)} />
            <p id="note-text">Note - {note}</p>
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
    - type: element-exists
      selector: li
      count: 8
      label: At the start, the list shows all 8 fruits
    - type: after-type
      selector: "#note"
      text: Buy more pears
      then:
        type: custom
        code: "return window.__previewConsole.filter((line) => line.includes('Filtering')).length === 1"
      label: Typing a note does NOT filter again ("Filtering..." is logged only once)
      message: "Wrap the call in useMemo - const visibleFruits = useMemo(() => filterFruits(fruits, search), [search]);"
    - type: after-type
      selector: "#search"
      text: an
      then:
        type: element-exists
        selector: li
        count: 3
      label: Typing "an" in the search still filters the list (3 fruits)
      message: Put search in the list at the end - [search] - so the filtering runs again when the search changes.
    - type: no-errors
  hints:
    - The line to change is const visibleFruits = filterFruits(fruits, search);
    - useMemo takes a function that returns the result, and a list of the inputs to watch.
    - "const visibleFruits = useMemo(() => filterFruits(fruits, search), [search]);"
  solution:
    App.jsx: |
      import { useState, useMemo } from 'react';

      const fruits = ['Apple', 'Banana', 'Cherry', 'Grape', 'Lemon', 'Mango', 'Orange', 'Pear'];

      // Pretend this is slow. The console shows every time it runs.
      function filterFruits(allFruits, search) {
        console.log('Filtering...');
        const found = [];
        for (const fruit of allFruits) {
          if (fruit.toLowerCase().includes(search.toLowerCase())) {
            found.push(fruit);
          }
        }
        return found;
      }

      function App() {
        const [search, setSearch] = useState('');
        const [note, setNote] = useState('');

        // Only filter again when search changes. Otherwise reuse the last result.
        const visibleFruits = useMemo(() => filterFruits(fruits, search), [search]);

        return (
          <div>
            <input id="search" placeholder="Search fruits" value={search} onChange={(event) => setSearch(event.target.value)} />
            <ul>
              {visibleFruits.map((fruit) => <li key={fruit}>{fruit}</li>)}
            </ul>
            <input id="note" placeholder="Write a note" value={note} onChange={(event) => setNote(event.target.value)} />
            <p id="note-text">Note - {note}</p>
          </div>
        );
      }

      export default App;
quiz:
  - question: After the first draw, you type 5 letters in the note box. How many times has filterFruits run in total?
    code: |
      const visibleFruits = useMemo(() => filterFruits(fruits, search), [search]);
    options:
      - "1"
      - "6"
      - "5"
    answer: 0
    explanation: App draws 6 times, but search never changed. React ran the calculation on the first draw only, and reused the result after that.
  - question: With an empty list, you type "an" in the search box. What happens to the fruit list?
    code: |
      const visibleFruits = useMemo(() => filterFruits(fruits, search), []);
    options:
      - It filters, and shows the 3 fruits with "an"
      - It never changes - it keeps the result from the first draw
    answer: 1
    explanation: With [], React never calculates again. search is missing from the list, so React never notices it changed.
  - question: Which one is worth a useMemo?
    options:
      - price + tax
      - Filtering a list of 10,000 products
      - Joining a first name and a last name
    answer: 1
    explanation: useMemo has its own cost. It only pays off for slow calculations, like going through a big list.
---

# useMemo: remember a calculation

Remember: every time a state changes, React **calls your component again** to
draw it. And it runs **all** the code inside. Every line. Every time.

Usually that's fine. But imagine one line is a **slow calculation**, like
filtering a list of 10,000 products. Now you type one letter in a *different*
box, and React draws again... and filters all 10,000 products again. The search
didn't change, so the answer is the same! That's wasted work.

## The sticky note

Picture a maths teacher. You ask *"what's 4,817 × 39?"*. She works it out and
writes the answer on a **sticky note**.

You ask the same question again. She doesn't calculate again: she just reads the
sticky note. Only when you ask a **different question** does she calculate again
and write a new note.

`useMemo` is that sticky note. (A **memo** is a note to help you remember.)

```jsx
const visibleProducts = useMemo(
  () => filterProducts(products, search), // how to calculate the answer
  [products, search]                      // the "question": recalculate when these change
);
```

- The first part is a **function** that calculates the result.
- The list at the end holds the **inputs** - everything the calculation uses.
  It works like the list in `useEffect`.

## What React does, step by step

1. **Draw 1:** there's no sticky note yet. React runs the calculation and keeps
   the result, together with `search` (empty).
2. You type in the **note** box. **Draw 2:** React looks at the list:
   `search` is still empty, the same as last time. So it **skips** the
   calculation and gives back the kept result.
3. You type `an` in the **search** box. **Draw 3:** `search` changed! React runs
   the calculation again and keeps the new result.

In the challenge, type in the note box and watch the **Draws** counter above
the preview: App goes up by one for each letter. After your fix, the console
still shows "Filtering..." only once. The component draws, but the calculation
is skipped.

## The common mistake

```jsx
// ❌ Forgot search in the list: the list never filters again
const visibleFruits = useMemo(() => filterFruits(fruits, search), []);

// ✅ Every input the calculation uses goes in the list
const visibleFruits = useMemo(() => filterFruits(fruits, search), [search]);
```

Why isn't `fruits` in the list? In the challenge it lives **outside** the
component, so it never changes. Only values that can change between draws
(state, props) need to go in the list.

## When NOT to use it

`useMemo` isn't free: React has to store the result and compare the list every
draw. For small, quick calculations, that costs **more** than just doing them:

```jsx
// ❌ Not worth it: adding two numbers is instant
const total = useMemo(() => price + tax, [price, tax]);

// ✅ Just calculate it
const total = price + tax;
```

Don't sprinkle `useMemo` everywhere. Use it when a calculation is **really slow**
(big lists, heavy maths), or you've seen it slow the page down.

## Remember

- Every draw runs **all** the code in the component again.
- `useMemo(() => calculate(), [inputs])` keeps the last result and only
  calculates again when an **input changed**.
- Put **every** input the calculation uses in the list.
- Only for **slow** calculations. Quick ones don't need it.
