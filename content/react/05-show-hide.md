---
id: react-show-hide
title: Showing and hiding
track: react
order: 5
challenge:
  instructions: The answer is always visible. Show it only when isOpen is true, so the button can show and hide it.
  files:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        const [isOpen, setIsOpen] = useState(false);

        return (
          <div>
            <h1>What is 6 × 7?</h1>
            <button onClick={() => setIsOpen(!isOpen)}>Show answer</button>
            {/* Only show this when isOpen is true */}
            <p className="answer">42</p>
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
      selector: .answer
      count: 0
      label: The answer is hidden at first
      message: "Wrap the answer like this - {isOpen && <p className=\"answer\">42</p>}"
    - type: after-click
      selector: button
      then:
        type: element-exists
        selector: .answer
      label: After one click, the answer shows
    - type: after-click
      selector: button
      then:
        type: element-exists
        selector: .answer
        count: 0
      label: After a second click, it's hidden again
  hints:
    - "{condition && <p>...</p>} shows the <p> only when the condition is true."
    - "Replace the <p> line with - {isOpen && <p className=\"answer\">42</p>}"
  solution:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        const [isOpen, setIsOpen] = useState(false);

        return (
          <div>
            <h1>What is 6 × 7?</h1>
            <button onClick={() => setIsOpen(!isOpen)}>Show answer</button>
            {/* Only show this when isOpen is true */}
            {isOpen && <p className="answer">42</p>}
          </div>
        );
      }

      export default App;
---

# Showing and hiding

Often you only want to show something **sometimes**: a menu when it's open,
an error when something went wrong, an answer after a click.

In JSX, use `&&`:

```jsx
{isLoggedIn && <p>Welcome back!</p>}
```

- If `isLoggedIn` is `true`, React shows the `<p>`.
- If it's `false`, React shows **nothing**.

Combined with state, a button can switch it on and off:

```jsx
const [isOpen, setIsOpen] = useState(false);

<button onClick={() => setIsOpen(!isOpen)}>Menu</button>
{isOpen && <nav>…</nav>}
```

`!isOpen` means "the opposite of isOpen": `true` becomes `false`, and `false` becomes `true`.
