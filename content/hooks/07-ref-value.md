---
id: hooks-ref-value
title: "useRef: a box that doesn't redraw"
track: hooks
order: 7
challenge:
  instructions: "Click Start, then Stop: the stopwatch keeps going! The interval id is kept in a let variable, which is made again (empty) on every draw. Keep it in a ref instead - useRef(null) and .current."
  files:
    App.jsx: |
      import { useState, useRef } from 'react';

      function App() {
        // Counts tenths of a second
        const [tenths, setTenths] = useState(0);
        // A normal variable: it is made again, empty, on every draw!
        let intervalId = null;

        function start() {
          intervalId = setInterval(() => {
            setTenths((oldTenths) => oldTenths + 1);
          }, 100);
        }

        function stop() {
          clearInterval(intervalId);
        }

        return (
          <div>
            <p id="time">Tenths - {tenths}</p>
            <button id="start" onClick={start}>Start</button>
            <button id="stop" onClick={stop}>Stop</button>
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
      selector: "#start"
      then:
        type: custom
        code: |
          const timeBefore = document.querySelector('#time').textContent;
          return new Promise((resolve) => {
            window.__previewRealSetTimeout(() => resolve(document.querySelector('#time').textContent !== timeBefore), 400);
          });
        label: the time goes up
      label: After clicking Start, the time goes up
      message: Keep the setInterval in start - it must still count.
    - type: after-click
      selector: "#stop"
      then:
        type: custom
        code: |
          const timeBefore = document.querySelector('#time').textContent;
          return new Promise((resolve) => {
            window.__previewRealSetTimeout(() => resolve(document.querySelector('#time').textContent === timeBefore), 400);
          });
        label: the time stays the same
      label: After clicking Stop, the time stays the same
      message: "Keep the id in a ref - const intervalRef = useRef(null); then intervalRef.current = setInterval(...) and clearInterval(intervalRef.current)."
    - type: no-errors
  hints:
    - "Each tick changes tenths, so React draws again. Every draw runs let intervalId = null; again, so stop() only sees null."
    - "Replace the let line with const intervalRef = useRef(null); - a ref keeps its value from one draw to the next."
    - "In start - intervalRef.current = setInterval(...); and in stop - clearInterval(intervalRef.current);"
  solution:
    App.jsx: |
      import { useState, useRef } from 'react';

      function App() {
        // Counts tenths of a second
        const [tenths, setTenths] = useState(0);
        // A ref: the same box on every draw, so the id is not lost
        const intervalRef = useRef(null);

        function start() {
          intervalRef.current = setInterval(() => {
            setTenths((oldTenths) => oldTenths + 1);
          }, 100);
        }

        function stop() {
          clearInterval(intervalRef.current);
        }

        return (
          <div>
            <p id="time">Tenths - {tenths}</p>
            <button id="start" onClick={start}>Start</button>
            <button id="stop" onClick={stop}>Stop</button>
          </div>
        );
      }

      export default App;
quiz:
  - question: This component has no state. You click the button 3 times. What does the screen show?
    code: |
      function App() {
        const clicksRef = useRef(0);

        function handleClick() {
          clicksRef.current = clicksRef.current + 1;
        }

        return <button onClick={handleClick}>Clicks - {clicksRef.current}</button>;
      }
    options:
      - Clicks - 0
      - Clicks - 3
    answer: 0
    explanation: The ref does count to 3, but changing .current never draws again. So the screen still shows the first draw - 0.
  - question: You need to keep a timer id, so you can stop the timer later. It is never shown on screen. What do you use?
    options:
      - A let variable
      - useRef
      - useState
    answer: 1
    explanation: A let variable is made again, empty, on every draw. State would work, but it draws again for nothing. A ref keeps it quietly.
---

# useRef: a box that doesn't redraw

In the last lesson, a ref held an **element**. But a ref's `.current` can hold
**anything**: a number, some text, a timer id. That makes a ref a second way to
**remember** something, next to `useState`. So what's the difference?

## Three ways to keep a value

Remember: on every draw, React calls your component function **again, from the
top**. So:

- **`let` variable:** made again **from scratch** on every draw. It forgets.
- **State (`useState`):** remembered between draws. Changing it **draws again**.
- **Ref (`useRef`):** remembered between draws. Changing `.current` does
  **not** draw again.

**Analogy:** state is the **scoreboard** at a match: change it, and everyone
sees it. A ref is a **note in your pocket**: it stays with you, but nobody on the
screen sees it change. A `let` variable is a note written on your **hand**:
it's washed off every time the component draws.

## The problem: a stopwatch that won't stop

```jsx
let intervalId = null; // ❌ made again, empty, on every draw

function start() {
  intervalId = setInterval(() => {
    setTenths((oldTenths) => oldTenths + 1);
  }, 100);
}

function stop() {
  clearInterval(intervalId);
}
```

## What React does, step by step

1. **Draw 1.** `let intervalId = null`. Each draw makes its **own** `start`
   and `stop` functions, and they use **that draw's** `intervalId`. The buttons
   get draw 1's `start` and `stop`.
2. **You click Start.** Draw 1's `intervalId` becomes, say, `7`.
3. **100 ms later**, a tick: `setTenths` → React draws again.
4. **Draw 2.** The function runs from the top: `let intervalId = null` - a
   **new**, empty variable. The buttons now get draw 2's `stop`, which sees `null`.
5. **You click Stop.** `clearInterval(null)` does nothing. The id `7` was on
   draw 1's "hand", and it's gone. The stopwatch keeps going.

In the challenge, click Start and watch the **Draws** counter above the
preview. App goes up about 10 times a second: every tick changes `tenths`, so
React draws again. And every one of those draws runs `let intervalId = null`
again. Once you've fixed it, Stop works, and the counter stops going up.

## The fix: keep the id in a ref

```jsx
const intervalRef = useRef(null); // ✅ the SAME box on every draw

function start() {
  intervalRef.current = setInterval(() => {
    setTenths((oldTenths) => oldTenths + 1);
  }, 100);
}

function stop() {
  clearInterval(intervalRef.current); // the id is still in the box
}
```

Now, at step 4, React hands back **the same box** it made on draw 1, with `7`
still inside. Stop finds it, and the stopwatch stops.

Why not state? It would work, but the id is **never shown on screen**. Putting
it in state would draw again for nothing. A ref keeps it quietly.

**Which one?** If the screen should **show** it → state. If you only need to
**remember** it for later (a timer id, the previous value) → ref.

## Remember

- A `let` variable inside a component is made **again, empty**, on every draw.
- A ref keeps its `.current` between draws, and changing it does **not** draw again.
- Use state for what's **shown**; use a ref for what's only **remembered** (like a timer id).
