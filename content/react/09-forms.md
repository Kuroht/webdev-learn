---
id: react-forms
title: Forms in React
track: react
order: 9
challenge:
  instructions: Finish handleSubmit - stop the page from reloading, then set the message to "Thanks, <name>!".
  files:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        const [name, setName] = useState('');
        const [message, setMessage] = useState('');

        function handleSubmit(event) {
          // 1. stop the page from reloading
          // 2. set the message to "Thanks, <name>!"
        }

        return (
          <form onSubmit={handleSubmit}>
            <input value={name} onChange={(event) => setName(event.target.value)} />
            <button type="submit">Join</button>
            <p>{message}</p>
          </form>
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
        type: after-click
        selector: button
        then:
          type: element-text
          selector: p
          text: Thanks, Ana!
      label: Submitting shows "Thanks, Ana!"
      message: "event.preventDefault(); setMessage(`Thanks, ${name}!`);"
  hints:
    - "event.preventDefault() stops the browser's normal form behaviour (reloading the page)."
    - "setMessage(`Thanks, ${name}!`);"
  solution:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        const [name, setName] = useState('');
        const [message, setMessage] = useState('');

        function handleSubmit(event) {
          // Without this, the browser reloads the page and the state is lost.
          event.preventDefault();
          setMessage(`Thanks, ${name}!`);
        }

        return (
          <form onSubmit={handleSubmit}>
            <input value={name} onChange={(event) => setName(event.target.value)} />
            <button type="submit">Join</button>
            <p>{message}</p>
          </form>
        );
      }

      export default App;
---

# Forms in React

Put `onSubmit` on the `<form>`, not `onClick` on the button. Then both clicking
the button and pressing Enter work:

```jsx
function handleSubmit(event) {
  event.preventDefault();   // don't reload the page
  console.log('Sending', email);
}

<form onSubmit={handleSubmit}>
  <input value={email} onChange={(event) => setEmail(event.target.value)} />
  <button type="submit">Subscribe</button>
</form>
```

Because the input is controlled (its text is in state), `handleSubmit` can simply
read `email`. No need to search the page for the input.
