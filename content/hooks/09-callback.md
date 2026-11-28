---
id: hooks-callback
title: "useCallback: the same function every draw"
track: hooks
order: 9
challenge:
  instructions: LikeButton is wrapped in memo, but typing a comment still draws it again (watch "Drawing the button" in the console). Wrap handleLike in useCallback, so LikeButton gets the same function and can skip drawing.
  files:
    App.jsx: |
      import { useState, useCallback } from 'react';
      import LikeButton from './LikeButton';

      function App() {
        const [likes, setLikes] = useState(0);
        const [comment, setComment] = useState('');

        // A NEW function on every draw, so memo can't skip LikeButton
        function handleLike() {
          setLikes(likes + 1);
        }

        return (
          <div>
            <img src="dog.jpg" alt="A happy dog" width="200" />
            <p id="likes">Likes - {likes}</p>
            <LikeButton onLike={handleLike} />
            <input id="comment" placeholder="Write a comment" value={comment} onChange={(event) => setComment(event.target.value)} />
          </div>
        );
      }

      export default App;
    LikeButton.jsx: |
      import { memo } from 'react';

      function LikeButton({ onLike }) {
        // Shows in the console every time this component is drawn
        console.log('Drawing the button');
        return <button id="like" onClick={onLike}>Like</button>;
      }

      // memo - "skip drawing me again if my props are the same as last time"
      export default memo(LikeButton);
    main.jsx: |
      import { createRoot } from 'react-dom/client';
      import App from './App';

      createRoot(document.getElementById('root')).render(<App />);
    index.html: |
      <body>
        <div id="root"></div>
      </body>
  readonly:
    - LikeButton.jsx
    - main.jsx
    - index.html
  checks:
    - type: after-type
      selector: "#comment"
      text: What a cute dog
      then:
        type: custom
        code: "return window.__previewConsole.filter((line) => line.includes('Drawing the button')).length === 1"
      label: Typing a comment does NOT draw the button again ("Drawing the button" is logged only once)
      message: "Wrap the function in useCallback - const handleLike = useCallback(() => { setLikes(likes + 1); }, [likes]);"
    - type: after-click
      selector: "#like"
      times: 2
      then:
        type: element-text
        selector: "#likes"
        text: Likes - 2
      label: Clicking Like twice shows "Likes - 2"
      message: The function uses likes, so put likes in the list at the end - [likes]. With an empty list, it keeps seeing the old likes (0).
    - type: no-errors
  hints:
    - "Change function handleLike() { ... } into const handleLike = useCallback(() => { ... }, [likes]);"
    - The list at the end holds every value the function uses. handleLike uses likes.
  solution:
    App.jsx: |
      import { useState, useCallback } from 'react';
      import LikeButton from './LikeButton';

      function App() {
        const [likes, setLikes] = useState(0);
        const [comment, setComment] = useState('');

        // The SAME function on every draw, until likes changes
        const handleLike = useCallback(() => {
          setLikes(likes + 1);
        }, [likes]);

        return (
          <div>
            <img src="dog.jpg" alt="A happy dog" width="200" />
            <p id="likes">Likes - {likes}</p>
            <LikeButton onLike={handleLike} />
            <input id="comment" placeholder="Write a comment" value={comment} onChange={(event) => setComment(event.target.value)} />
          </div>
        );
      }

      export default App;
quiz:
  - question: LikeButton is wrapped in memo. After the first draw, you type 4 letters in the comment box. How many times has LikeButton drawn in total?
    code: |
      function handleLike() {
        setLikes(likes + 1);
      }
      ...
      <LikeButton onLike={handleLike} />
    options:
      - "1"
      - "5"
    answer: 1
    explanation: Every draw of App makes a new handleLike. A new function is never "the same", so memo can't skip - LikeButton draws every time App does.
  - question: Same thing, but now with useCallback. How many times has LikeButton drawn?
    code: |
      const handleLike = useCallback(() => {
        setLikes(likes + 1);
      }, [likes]);
    options:
      - "1"
      - "5"
    answer: 0
    explanation: likes didn't change, so React gives back the same function. memo sees the same prop and skips LikeButton.
  - question: likes starts at 0. You click Like 3 times. What does the screen show?
    code: |
      const handleLike = useCallback(() => {
        setLikes(likes + 1);
      }, []);
    options:
      - Likes - 1
      - Likes - 3
    answer: 0
    explanation: With an empty list, the function is kept from draw 1, where likes is 0. Every click says "make it 0 + 1".
---

# useCallback: the same function every draw

Every draw runs all the code in your component again. That includes this line:

```jsx
function handleLike() {
  setLikes(likes + 1);
}
```

So every draw makes a **brand new** `handleLike` function. It's like printing a
form again: **same text, different sheet of paper**. If you compare two sheets,
JavaScript says they're **not the same**:

```jsx
const first = () => {};
const second = () => {};
console.log(first === second); // false - two different functions
```

Most of the time, that doesn't matter at all. It only matters with `memo`.

## What is memo?

`memo` wraps a component and tells React: **"skip drawing me again if my props
are the same as last time."** It saves work when a parent draws often.

```jsx
function LikeButton({ onLike }) {
  return <button onClick={onLike}>Like</button>;
}

export default memo(LikeButton);
```

Careful: `memo` is **not** a hook (its name doesn't start with `use`). It
doesn't go inside a component. It wraps the whole component, on the export line.

But if the parent passes a **new** function every draw, the prop is never "the
same", so `memo` draws it every time anyway. It's useless!

## The fix: useCallback

`useCallback` gives back the **same function** every draw, until one of its
inputs changes:

```jsx
const handleLike = useCallback(() => {
  setLikes(likes + 1);
}, [likes]); // make a new function only when likes changes
```

The list at the end works like in `useEffect` and `useMemo`: put in **every
value the function uses**.

## What React does, step by step

1. **Draw 1:** React makes `handleLike` and keeps it. `LikeButton` draws.
2. You type in the comment box. **Draw 2:** `likes` didn't change, so React
   gives back the **same** `handleLike`. `memo` sees the same prop and **skips**
   drawing `LikeButton`.
3. You click Like. `likes` becomes 1. **Draw 3:** `likes` changed, so React
   makes a new `handleLike` (one that knows `likes` is 1). `LikeButton` draws
   again, and that's correct.

In the challenge, watch the **Draws** counter above the preview. Type in the
comment box: App goes up by one per letter. Before the fix, LikeButton goes up
too. After the fix, LikeButton stays at ×1. Then click Like: both go up.

## The common mistake

```jsx
// ❌ Empty list: the function keeps the likes from draw 1 (0) forever.
//    Every click sets likes to 0 + 1 = 1.
const handleLike = useCallback(() => setLikes(likes + 1), []);

// ✅ The function uses likes, so likes goes in the list
const handleLike = useCallback(() => setLikes(likes + 1), [likes]);
```

Like `useMemo`, don't put it on every function. Use it when you pass a function
to a `memo` component (or to a `useEffect` list - next lesson).

## Remember

- Every draw makes **new** functions inside the component.
- `memo` skips drawing a component when its props are the same, but a new
  function is never "the same".
- `useCallback(fn, [inputs])` keeps the same function until an input changes.
