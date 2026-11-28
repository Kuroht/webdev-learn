---
id: react-adding-to-lists
title: Adding to a list
track: react
order: 11
challenge:
  instructions: Finish addItem - add the typed text to the items (make a new array with ...items), then clear the box.
  files:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        const [items, setItems] = useState([]);
        const [text, setText] = useState('');

        function addItem() {
          // 1. add text to the end of items (as a new array)
          // 2. clear the box
        }

        return (
          <div>
            <input value={text} onChange={(event) => setText(event.target.value)} />
            <button onClick={addItem}>Add</button>
            <ul>
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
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
      text: Milk
      then:
        type: after-click
        selector: button
        then:
          type: element-text
          selector: li
          text: Milk
      label: Adding "Milk" puts it in the list
      message: "setItems([...items, text]);"
    - type: custom
      code: "return document.querySelector('input').value === ''"
      label: The box is cleared after adding
      message: "setText('');"
    - type: after-type
      selector: input
      text: Eggs
      then:
        type: after-click
        selector: button
        then:
          type: element-exists
          selector: li
          count: 2
      label: A second item is added at the end
  hints:
    - "[...items, text] makes a new array with all the old items, plus text at the end."
    - Like objects, arrays in state are never changed directly (no items.push!).
  solution:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        const [items, setItems] = useState([]);
        const [text, setText] = useState('');

        function addItem() {
          // A new array: all the old items, plus text at the end
          setItems([...items, text]);
          setText('');
        }

        return (
          <div>
            <input value={text} onChange={(event) => setText(event.target.value)} />
            <button onClick={addItem}>Add</button>
            <ul>
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        );
      }

      export default App;
---

# Adding to a list

Arrays in state work like objects: **never change them directly** (no `push`).
Make a **new** array instead:

```jsx
const [names, setNames] = useState(['Ana']);

setNames([...names, 'Ben']);      // add at the end   → ['Ana', 'Ben']
setNames(['Zoe', ...names]);      // add at the start → ['Zoe', 'Ana']
```

`...names` spreads the old items into the new array.

Why not `names.push('Ben')`? It changes the old array, and React compares old and
new to decide whether to redraw. Same array = "nothing changed" = no update.
