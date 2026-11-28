---
id: react-inputs
title: Inputs with state
track: react
order: 8
challenge:
  instructions: Keep what's typed in a name state (value + onChange), and show "Hello, <name>!" in the paragraph.
  files:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        // 1. Create a name state, starting as ''
        // 2. Connect it to the input with value and onChange
        // 3. Show it in the paragraph

        return (
          <div>
            <input placeholder="Your name" />
            <p>Hello, !</p>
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
      selector: input
      text: Ana
      then:
        type: element-text
        selector: p
        text: Hello, Ana!
      label: Typing "Ana" shows "Hello, Ana!"
      message: "Show the state in the text - <p>Hello, {name}!</p>"
    - type: after-type
      selector: input
      text: Ben
      then:
        type: element-text
        selector: p
        text: Hello, Ben!
      label: It updates while you type
  hints:
    - "const [name, setName] = useState('');"
    - "<input value={name} onChange={(event) => setName(event.target.value)} />"
  solution:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        const [name, setName] = useState('');

        return (
          <div>
            <input
              placeholder="Your name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <p>Hello, {name}!</p>
          </div>
        );
      }

      export default App;
---

# Inputs with state

In React, an input's text usually lives in **state**. Two props connect them:

```jsx
const [city, setCity] = useState('');

<input
  value={city}
  onChange={(event) => setCity(event.target.value)}
/>
<p>You typed: {city}</p>
```

- `value={city}` - the box always shows what's in the state.
- `onChange` runs on every key press. `event.target.value` is the new text,
  and `setCity` stores it.

This is called a **controlled input**: React controls what's in the box.
Now the typed text can be used anywhere in the component.
