---
id: hooks-effect-cleanup
title: "useEffect: cleaning up"
track: hooks
order: 5
challenge:
  instructions: "The Clock writes \"tick\" every 100 ms. Click \"Show / hide the clock\": the clock disappears, but the ticks go on forever! Return a cleanup function from the effect that stops the interval."
  files:
    App.jsx: |
      import { useState, useEffect } from 'react';

      function Clock() {
        useEffect(() => {
          // Every 100 ms, write "tick" in the console
          setInterval(() => {
            console.log('tick');
          }, 100);
          // Stop the interval here, when the Clock disappears
        }, []);

        return <p id="clock">The clock is running</p>;
      }

      function App() {
        const [isShown, setIsShown] = useState(true);

        return (
          <div>
            <button id="toggle" onClick={() => setIsShown(!isShown)}>Show / hide the clock</button>
            {isShown && <Clock />}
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
    - type: custom
      code: |
        function countTicks() {
          const tickLines = window.__previewConsole.filter((line) => line.indexOf('tick') !== -1);
          return tickLines.length;
        }
        const ticksBefore = countTicks();
        return new Promise((resolve) => {
          window.__previewRealSetTimeout(() => resolve(countTicks() > ticksBefore), 400);
        });
      label: While the clock is shown, it writes "tick"
      message: Keep the setInterval - the clock must still tick while it's on the screen.
    - type: after-click
      selector: "#toggle"
      then:
        type: element-exists
        selector: "#clock"
        count: 0
      label: Clicking the button hides the clock
    - type: custom
      code: |
        function countTicks() {
          const tickLines = window.__previewConsole.filter((line) => line.indexOf('tick') !== -1);
          return tickLines.length;
        }
        const ticksBefore = countTicks();
        return new Promise((resolve) => {
          window.__previewRealSetTimeout(() => resolve(countTicks() === ticksBefore), 400);
        });
      label: Once the clock is hidden, the ticks stop
      message: "Keep the id - const intervalId = setInterval(...); - and at the end of the effect write return () => clearInterval(intervalId);"
    - type: no-errors
  hints:
    - "setInterval gives back an id number. Keep it - const intervalId = setInterval(() => { ... }, 100);"
    - "clearInterval(intervalId) stops that interval."
    - "If the effect returns a function, React calls it when the Clock disappears. At the end of the effect, write return () => clearInterval(intervalId);"
  solution:
    App.jsx: |
      import { useState, useEffect } from 'react';

      function Clock() {
        useEffect(() => {
          // Every 100 ms, write "tick" in the console
          const intervalId = setInterval(() => {
            console.log('tick');
          }, 100);
          // The cleanup: React calls this when the Clock disappears
          return () => clearInterval(intervalId);
        }, []);

        return <p id="clock">The clock is running</p>;
      }

      function App() {
        const [isShown, setIsShown] = useState(true);

        return (
          <div>
            <button id="toggle" onClick={() => setIsShown(!isShown)}>Show / hide the clock</button>
            {isShown && <Clock />}
          </div>
        );
      }

      export default App;
quiz:
  - question: When does React call the cleanup function?
    options:
      - Right after the effect runs
      - When the component disappears, and before the effect runs again
      - Never - you have to call it yourself
    answer: 1
    explanation: React keeps the cleanup for later. It calls it when the component leaves the screen, and before running the effect again.
  - question: This Clock has no cleanup. You show it, hide it, and show it again. How many intervals are ticking now?
    code: |
      useEffect(() => {
        setInterval(() => {
          console.log('tick');
        }, 1000);
      }, []);
    options:
      - "1"
      - "2"
      - "0"
    answer: 1
    explanation: Hiding the Clock doesn't stop the first interval - nobody told the browser to. Showing it again starts a second one. Now both tick.
  - question: Same steps, but the effect ends with return () => clearInterval(intervalId). How many intervals are ticking now?
    options:
      - "1"
      - "2"
      - "0"
    answer: 0
    explanation: When the Clock was hidden, React called the cleanup and the first interval stopped. Only the new one ticks.
---

# useEffect: cleaning up

Some effects **start** something that keeps going on its own: a timer that
ticks every second, a listener that waits for key presses, a connection to a
chat. Starting is easy. The trouble is **stopping**.

## The problem: the clock that never stops

```jsx
function Clock() {
  useEffect(() => {
    setInterval(() => {
      console.log('tick');
    }, 1000);
  }, []);

  return <p>The clock is running</p>;
}
```

Show the `Clock`, then hide it (with `{isShown && <Clock />}`). The clock is gone
from the screen... but the console keeps saying **tick, tick, tick**. Forever.

Why? `setInterval` belongs to the **browser**, not to React. React removed the
`<p>`, but nobody told the browser to stop the interval. Show and hide the clock
five times, and you have **five** intervals ticking at once.

**Analogy:** you go into a room and switch on the light. When you leave the
room, you must **switch it off**. Otherwise it stays on all night, and every
visit adds one more light.

## The fix: return a cleanup function

An effect can **return a function**. React keeps it, and calls it when the
component **disappears**. This function is called the **cleanup**.

```jsx
useEffect(() => {
  // Start: setInterval gives back an id number for this interval
  const intervalId = setInterval(() => {
    console.log('tick');
  }, 1000);

  // Clean up: React calls this when the Clock disappears
  return () => clearInterval(intervalId);
}, []);
```

- `setInterval` gives back an **id** (just a number) for that interval.
- `clearInterval(intervalId)` tells the browser: *"stop that one"*.
- `return () => ...` hands React the "switch off the light" job, for later.

## What React does, step by step

1. **Draw 1.** `App` shows the `Clock`. After drawing, React runs the effect:
   the interval starts. React **keeps the cleanup** for later.
2. Every second: "tick".
3. **You click "hide".** `isShown` becomes `false` → draw 2. The `Clock` is
   no longer in the JSX.
4. React removes the `Clock` from the screen, and **calls its cleanup**:
   `clearInterval(intervalId)`. The ticks stop.
5. **You click "show" again.** A brand-new `Clock` appears, its effect starts a
   new interval, and React keeps the new cleanup. Still only **one** interval.

In the challenge, watch the **Draws** counter above the preview. Each click
draws App again. When the clock comes back, Clock's number goes up too: it's a
brand-new Clock, so its effect runs again and starts a new interval.

The cleanup also runs **before the effect runs again** (when a value in its list
changed): React switches off the old one before starting the new one.

```jsx
// (tick is a small function that does console.log('tick'))

// ❌ Wrong: starts an interval and forgets it
useEffect(() => {
  setInterval(tick, 1000);
}, []);

// ✅ Right: starts it, and says how to stop it
useEffect(() => {
  const intervalId = setInterval(tick, 1000);
  return () => clearInterval(intervalId);
}, []);
```

## Remember

- If an effect **starts** something that keeps going, it must also **stop** it.
- Return a **cleanup function** from the effect. React calls it when the component disappears.
- `setInterval` gives an id; `clearInterval(id)` stops it.
