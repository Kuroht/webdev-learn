---
id: react-lists
title: Lists with map
track: react
order: 7
challenge:
  instructions: Use fruits.map() to show one <li> for each fruit. Give each <li> a key.
  files:
    App.jsx: |
      const fruits = ['Apple', 'Banana', 'Cherry'];

      function App() {
        return (
          <ul>
            {/* Use fruits.map(...) to show one <li> per fruit */}
          </ul>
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
      selector: li
      count: 3
      label: There is one <li> per fruit
      message: "Inside the <ul>, write {fruits.map((fruit) => <li key={fruit}>{fruit}</li>)}"
    - type: element-text
      selector: li
      text: Banana
      label: The fruits' names are shown
      message: Show the fruit's name inside each <li>.
  hints:
    - ".map() runs once for every item, and turns it into something else - here, an <li>."
    - "{fruits.map((fruit) => <li key={fruit}>{fruit}</li>)}"
  solution:
    App.jsx: |
      const fruits = ['Apple', 'Banana', 'Cherry'];

      function App() {
        return (
          <ul>
            {fruits.map((fruit) => <li key={fruit}>{fruit}</li>)}
          </ul>
        );
      }

      export default App;
---

# Lists with map

To show a list in React, turn an **array of data** into an **array of elements**
with `.map()`:

```jsx
const pets = ['Cat', 'Dog'];

function PetList() {
  return (
    <ul>
      {pets.map((pet) => <li key={pet}>{pet}</li>)}
    </ul>
  );
}
```

- `pets.map((pet) => …)` runs the arrow function once per pet.
- Each time, it gives back an `<li>`. React shows them all.
- `key={pet}`: every item in a list needs a **unique key**, so React can tell them
  apart when the list changes. Forget it, and the console shows a warning.
