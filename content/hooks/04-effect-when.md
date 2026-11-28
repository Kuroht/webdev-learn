---
id: hooks-effect-when
title: "useEffect: when does it run?"
track: hooks
order: 4
challenge:
  instructions: "The effect should search each time the text changes. But it has no list, so it also runs when you click Like. Add a list to the effect so it only runs when searchText changes."
  files:
    App.jsx: |
      import { useState, useEffect } from 'react';

      function App() {
        const [searchText, setSearchText] = useState('');
        const [likes, setLikes] = useState(0);

        // No list: this runs after EVERY draw - even after a click on Like!
        useEffect(() => {
          console.log('Searching for ' + searchText);
        });

        return (
          <div>
            <input
              id="search"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search"
            />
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
    - type: after-type
      selector: "#search"
      text: cat
      then:
        type: console-includes
        text: Searching for cat
      label: Typing "cat" logs "Searching for cat"
      message: The effect must run again when searchText changes. Put searchText in its list - [searchText].
    - type: after-type
      selector: "#search"
      text: dog
      then:
        type: console-includes
        text: Searching for dog
      label: Typing "dog" logs "Searching for dog"
      message: An empty list [] only runs once. Put searchText in the list - [searchText].
    - type: custom
      code: |
        function countSearches() {
          const searchLines = window.__previewConsole.filter((line) => line.indexOf('Searching for') !== -1);
          return searchLines.length;
        }
        const countBefore = countSearches();
        document.querySelector('#like').click();
        return new Promise((resolve) => {
          window.__previewRealSetTimeout(() => resolve(countSearches() === countBefore), 200);
        });
      label: Clicking Like does NOT search again
      message: "With no list, the effect runs after every draw. Add [searchText] at the end - }, [searchText]);"
    - type: no-errors
  hints:
    - "No list = after every draw. [] = only after the first draw. [searchText] = after the first draw, and again when searchText changes."
    - "The list goes after the function, before the last bracket - useEffect(() => { ... }, [searchText]);"
  solution:
    App.jsx: |
      import { useState, useEffect } from 'react';

      function App() {
        const [searchText, setSearchText] = useState('');
        const [likes, setLikes] = useState(0);

        // Runs after the first draw, and again only when searchText changes
        useEffect(() => {
          console.log('Searching for ' + searchText);
        }, [searchText]);

        return (
          <div>
            <input
              id="search"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search"
            />
            <button id="like" onClick={() => setLikes(likes + 1)}>Like</button>
            <p id="likes">Likes - {likes}</p>
          </div>
        );
      }

      export default App;
quiz:
  - question: You click a button that changes some state 3 times. How many times does "Hello" show in the console?
    code: |
      useEffect(() => {
        console.log('Hello');
      }, []);
    options:
      - "1"
      - "4"
      - "3"
    answer: 0
    explanation: An empty list [] means "only after the first draw". The 3 clicks draw again, but the effect never runs again.
  - question: Now with no list. App draws 4 times (the first draw + 3 clicks). How many times does the effect run?
    code: |
      useEffect(() => {
        console.log('Hello');
      });
    options:
      - "1"
      - "4"
      - "3"
    answer: 1
    explanation: No list means "after every draw". 4 draws, so 4 times.
  - question: This effect uses userId. What goes in the list at the end?
    code: |
      useEffect(() => {
        console.log('Loading user ' + userId);
      }, ???);
    options:
      - "[]"
      - "[userId]"
      - No list at all
    answer: 1
    explanation: Put in the list every value the effect uses. Then it runs again when userId changes, and not on other draws.
---

# useEffect: when does it run?

An **effect** is code that runs **after** React has drawn the screen: loading
data, starting a timer, writing to the console. You put it in `useEffect`.

The hard part isn't *what* it does. It's **when** it runs. And that is decided
by one small thing: the **list** at the end, after the function.

## The three forms

```jsx
// 1. No list: after EVERY draw
useEffect(() => { ... });

// 2. Empty list: only after the FIRST draw
useEffect(() => { ... }, []);

// 3. A list with values: after the first draw,
//    and again whenever one of those values changed
useEffect(() => { ... }, [searchText]);
```

The list is called the **dependency list**: the values the effect *depends on*.
Think of it as a **doorbell list**: *"wake me up when one of these changes"*.

All three run after the **first** draw. They differ in when they run **again**:

- **No list:** again after **every** draw.
- **`[]`:** **never** again.
- **`[searchText]`:** again only when `searchText` is **different** from the last draw.

## What React does, step by step

A search box and a Like button, with `useEffect(..., [searchText])`:

1. **Draw 1.** `searchText` is `''`. After drawing, React runs the effect
   (always after the first draw). Console: "Searching for ".
2. **You type "c".** `searchText` changes → **draw 2**.
3. After draw 2, React compares the list: last time `''`, now `'c'`.
   **Different** → it runs the effect. Console: "Searching for c".
4. **You type "a", then "t".** Each letter is one more draw, and one more search.
   The last one logs "Searching for cat".
5. **You click Like.** `likes` changes → one more draw.
6. After that draw, React compares: last time `'cat'`, now `'cat'`. **Same** →
   it **skips** the effect. Nothing new in the console.

With **no list**, step 6 would run the effect too: a search after every Like.
With **`[]`**, step 3 would skip it: the search would never run again.

In the challenge, click Like and watch the **Draws** counter above the preview.
App goes up by one, but (after your fix) no new "Searching for" line appears.
A new draw does **not** always mean the effect runs.

## Which one do I pick?

Ask: *"Which values does my effect use?"* Put **those** in the list.

```jsx
// ❌ Wrong: no list, so it searches again when you click Like
useEffect(() => {
  console.log('Searching for ' + searchText);
});

// ❌ Wrong: [] runs once, so it ignores everything you type
useEffect(() => {
  console.log('Searching for ' + searchText);
}, []);

// ✅ Right: it uses searchText, so searchText is in the list
useEffect(() => {
  console.log('Searching for ' + searchText);
}, [searchText]);
```

`[]` is right when the effect uses **no** changing values, like loading the
product list once when the page opens.

## Remember

- No list → after **every** draw. `[]` → only after the **first** draw.
- `[a, b]` → after the first draw, and again when `a` or `b` **changed**.
- Put in the list **every value your effect uses**.
