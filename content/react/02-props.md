---
id: react-props
title: Props
track: react
order: 2
challenge:
  instructions: Make Greeting show "Hello " and the name it receives (in Greeting.jsx). Then add a second Greeting for Ben (in App.jsx).
  files:
    Greeting.jsx: |
      // Show "Hello " followed by the name this component receives.
      function Greeting(props) {
        return <p>Hello!</p>;
      }

      export default Greeting;
    App.jsx: |
      import Greeting from './Greeting';

      function App() {
        return (
          <div>
            <Greeting name="Ana" />
            {/* Add a second Greeting for Ben here */}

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
      text: Hello Ana
      message: "In Greeting.jsx, show the name with {props.name} - <p>Hello {props.name}</p>"
    - type: element-exists
      selector: p
      count: 2
      message: "In App.jsx, add a second greeting - <Greeting name=\"Ben\" />"
    - type: element-text
      selector: p
      text: Hello Ben
      message: The second greeting should say "Hello Ben".
  hints:
    - Inside Greeting, props.name is the name that was passed in.
    - "Curly braces put JavaScript inside JSX - <p>Hello {props.name}</p>"
    - "In App.jsx, copy the first Greeting and change the name - <Greeting name=\"Ben\" />"
  solution:
    Greeting.jsx: |
      // Show "Hello " followed by the name this component receives.
      function Greeting(props) {
        return <p>Hello {props.name}</p>;
      }

      export default Greeting;
    App.jsx: |
      import Greeting from './Greeting';

      function App() {
        return (
          <div>
            <Greeting name="Ana" />
            <Greeting name="Ben" />
          </div>
        );
      }

      export default App;
---

# Props

Components become really useful when you can give them **inputs**.
In React, these inputs are called **props** (short for *properties*).

```jsx
function Badge(props) {
  return <span>⭐ {props.label}</span>;
}

// Using it:
<Badge label="Winner" />
<Badge label="Fast" />
```

- You pass props like HTML attributes: `label="Winner"`.
- The component receives them all in one object: `props`.
- `{ … }` (curly braces) put JavaScript *inside* JSX: `{props.label}`.

This lesson has **two files** you can edit. `App.jsx` imports `Greeting`
from `Greeting.jsx` with `import Greeting from './Greeting'`.
