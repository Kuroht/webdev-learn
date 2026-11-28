---
id: react-components
title: Your first component
track: react
order: 1
challenge:
  instructions: In App.jsx, make the App component show an <h1> that says "Hello React".
  files:
    App.jsx: |
      function App() {
        return (
          <div>
            {/* Add an <h1> that says "Hello React" below this line */}

          </div>
        );
      }

      export default App;
    main.jsx: |
      import { createRoot } from 'react-dom/client';
      import App from './App';

      // Find <div id="root"> in index.html and draw the App component inside it.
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
      selector: "#root h1"
      message: The App component needs to return an <h1>. Write it inside the <div>.
    - type: element-text
      selector: h1
      text: Hello React
      message: The heading should say "Hello React".
  hints:
    - JSX looks like HTML - <h1>Hello React</h1>
    - Put it between <div> and </div>, under the comment.
  solution:
    App.jsx: |
      function App() {
        return (
          <div>
            <h1>Hello React</h1>
          </div>
        );
      }

      export default App;
---

# Your first component

**React** builds pages out of **components**. A component is a function that
returns what should appear on the page:

```jsx
function Welcome() {
  return <h1>Welcome!</h1>;
}
```

The HTML-like code inside JavaScript is called **JSX**. React turns it into real
page elements.

Rules to remember:

- Component names start with a **capital letter**: `Welcome`, not `welcome`.
- A component returns **one** outer element. Wrap several elements in a `<div>`.
- `export default App` lets other files use the component.

Look at the other tabs: `main.jsx` puts your `App` into the page, inside
`<div id="root">` from `index.html`. Real React projects start exactly like this.
