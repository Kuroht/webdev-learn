---
id: react-conditional-classes
title: Changing classes with state
track: react
order: 6
challenge:
  instructions: Give the <li> the className "done" when isDone is true (and no class when it's false).
  files:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        const [isDone, setIsDone] = useState(false);

        return (
          <ul>
            <li onClick={() => setIsDone(!isDone)}>Water the plants</li>
          </ul>
        );
      }

      export default App;
    style.css: |
      li {
        cursor: pointer;
      }
      .done {
        text-decoration: line-through;
        color: gray;
      }
    main.jsx: |
      import { createRoot } from 'react-dom/client';
      import App from './App';

      createRoot(document.getElementById('root')).render(<App />);
    index.html: |
      <body>
        <div id="root"></div>
      </body>
  readonly:
    - style.css
    - main.jsx
    - index.html
  checks:
    - type: element-exists
      selector: li.done
      count: 0
      label: The task starts not done
    - type: after-click
      selector: li
      then:
        type: has-class
        selector: li
        class: done
      label: Clicking marks it done
      message: "<li className={isDone ? 'done' : ''} …>"
    - type: after-click
      selector: li
      then:
        type: element-exists
        selector: li.done
        count: 0
      label: Clicking again marks it not done
  hints:
    - In JSX the class attribute is called className (class is a JavaScript word).
    - "A ternary picks the class - className={isDone ? 'done' : ''}"
  solution:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        const [isDone, setIsDone] = useState(false);

        return (
          <ul>
            <li className={isDone ? 'done' : ''} onClick={() => setIsDone(!isDone)}>Water the plants</li>
          </ul>
        );
      }

      export default App;
---

# Changing classes with state

In JSX, the `class` attribute is written **`className`** (because `class` already
means something in JavaScript).

To change the look based on state, choose the class with a ternary:

```jsx
<button className={isActive ? 'active' : ''}>Menu</button>
<p className={hasError ? 'error' : 'ok'}>{message}</p>
```

Keep the actual styles in CSS (like the locked `style.css` here). React only
decides **which** class an element gets. This works the same with Tailwind classes:
`className={isOpen ? 'block' : 'hidden'}`.
