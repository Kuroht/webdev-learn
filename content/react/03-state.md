---
id: react-state
title: State with useState
track: react
order: 3
challenge:
  instructions: The + button doesn't work yet. Use useState so the count goes up by 1 on every click.
  files:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        // This doesn't work: React doesn't redraw the page when a normal variable changes.
        let count = 0;

        return (
          <div>
            <p>Count: {count}</p>
            <button onClick={() => { count = count + 1; }}>+</button>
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
      selector: p
      text: "Count: 0"
      message: The count should start at 0.
    - type: after-click
      selector: button
      times: 2
      then:
        type: element-text
        selector: p
        text: "Count: 2"
      message: "Clicking + twice should show \"Count: 2\". Use useState and setCount."
  hints:
    - "Replace the let line with - const [count, setCount] = useState(0);"
    - "In onClick, call the setter - onClick={() => setCount(count + 1)}"
  solution:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        // State: React redraws the page every time setCount changes count.
        const [count, setCount] = useState(0);

        return (
          <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>+</button>
          </div>
        );
      }

      export default App;
---

# State with useState

**State** is data that can change while the page is open: a counter,
the text in a search box, whether a menu is open…

When state changes, React **redraws** the component with the new value.
A normal variable can't do that - React doesn't notice when it changes.

```jsx
import { useState } from 'react';

function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <button onClick={() => setLikes(likes + 1)}>
      👍 {likes}
    </button>
  );
}
```

- `useState(0)` creates state that starts at `0`.
- It gives back two things: the current value (`likes`) and a function to change it (`setLikes`).
- `onClick={() => …}` runs when the button is clicked.
- Calling `setLikes(…)` changes the value **and** redraws the button.
