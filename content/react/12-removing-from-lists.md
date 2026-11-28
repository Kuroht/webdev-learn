---
id: react-removing-from-lists
title: Removing from a list
track: react
order: 12
challenge:
  instructions: Make each ✕ button remove its fruit - finish removeFruit with filter.
  files:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        const [fruits, setFruits] = useState(['Apple', 'Banana', 'Cherry']);

        function removeFruit(fruitToRemove) {
          // keep every fruit except fruitToRemove
        }

        return (
          <ul>
            {fruits.map((fruit) => (
              <li key={fruit}>
                {fruit} <button onClick={() => removeFruit(fruit)}>✕</button>
              </li>
            ))}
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
      label: The list starts with 3 fruits
    - type: after-click
      selector: li:first-child button
      then:
        type: element-exists
        selector: li
        count: 2
      label: Clicking ✕ removes an item
      message: "setFruits(fruits.filter((fruit) => fruit !== fruitToRemove));"
    - type: custom
      code: "return !Array.from(document.querySelectorAll('li')).some((li) => li.textContent.includes('Apple'))"
      label: The right fruit (Apple) was removed
      message: Keep the fruits that are NOT the one to remove (use !==).
  hints:
    - filter makes a new array with only the items where the function returns true.
    - "fruits.filter((fruit) => fruit !== fruitToRemove)"
  solution:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        const [fruits, setFruits] = useState(['Apple', 'Banana', 'Cherry']);

        function removeFruit(fruitToRemove) {
          // keep every fruit except fruitToRemove
          setFruits(fruits.filter((fruit) => fruit !== fruitToRemove));
        }

        return (
          <ul>
            {fruits.map((fruit) => (
              <li key={fruit}>
                {fruit} <button onClick={() => removeFruit(fruit)}>✕</button>
              </li>
            ))}
          </ul>
        );
      }

      export default App;
---

# Removing from a list

To remove an item, make a new array **without** it, using `filter`:

```jsx
const [tasks, setTasks] = useState(['Wash', 'Cook', 'Read']);

function removeTask(taskToRemove) {
  setTasks(tasks.filter((task) => task !== taskToRemove));
}
```

`filter` keeps every task where `task !== taskToRemove` is true: so every task
**except** the one to remove.

Notice the button: `onClick={() => removeFruit(fruit)}`. The arrow function is
needed so `removeFruit` runs **on click** with the right fruit, not straight away
while the list is being drawn.
