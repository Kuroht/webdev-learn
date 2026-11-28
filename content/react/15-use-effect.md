---
id: react-use-effect
title: Side effects with useEffect
track: react
order: 15
challenge:
  instructions: Use useEffect to set document.title to "Count - <count>" every time count changes.
  files:
    App.jsx: |
      import { useState, useEffect } from 'react';

      function App() {
        const [count, setCount] = useState(0);

        // Add a useEffect here that sets document.title

        return <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>;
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
      code: "return document.title === 'Count - 0'"
      label: The page title starts as "Count - 0"
      message: "useEffect(() => { document.title = `Count - ${count}`; }, [count]);"
    - type: after-click
      selector: button
      times: 3
      then:
        type: custom
        code: "return document.title === 'Count - 3'"
        label: the page title says "Count - 3"
      label: After 3 clicks, the page title says "Count - 3"
      message: Put count in the list at the end - [count] - so the effect runs again when it changes.
  hints:
    - useEffect takes a function, and a list of values to watch.
    - "useEffect(() => { document.title = `Count - ${count}`; }, [count]);"
  solution:
    App.jsx: |
      import { useState, useEffect } from 'react';

      function App() {
        const [count, setCount] = useState(0);

        // Runs after the first render, and again every time count changes
        useEffect(() => {
          document.title = `Count - ${count}`;
        }, [count]);

        return <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>;
      }

      export default App;
---

# Side effects with useEffect

Components should only **describe** what to show. Things that reach outside -
changing the page title, starting a timer, loading data - are **side effects**.
They go in `useEffect`:

```jsx
useEffect(() => {
  document.title = `${unread} new messages`;
}, [unread]);
```

- The function runs **after** React has drawn the component.
- The list at the end, `[unread]`, says **when** to run it again: whenever
  `unread` changes.
- `[]` (empty list) means "only once, when the component first appears".

The title isn't visible in the preview, but the checks can read it.
