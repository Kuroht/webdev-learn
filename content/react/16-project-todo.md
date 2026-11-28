---
id: react-project-todo
title: "Project: a React to-do app"
track: react
order: 16
challenge:
  instructions: Build a to-do app - see the list in the comment in App.jsx and in the lesson.
  files:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        // Your to-do app! You need:
        // - state for the list of todos, and for the text in the box
        // - an <input id="new-todo"> and a <button id="add">
        // - a <ul> with one <li> per todo
        // - clicking an <li> toggles the class "done"
        // - a <p id="remaining"> that says "Left - <number of todos not done>"
        return <h1>To do</h1>;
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
    - type: after-type
      selector: "#new-todo"
      text: Milk
      then:
        type: after-click
        selector: "#add"
        then:
          type: element-text
          selector: li
          text: Milk
      label: Adding "Milk" puts it in the list
    - type: custom
      code: "return document.querySelector('#new-todo').value === ''"
      label: The box is cleared after adding
    - type: after-type
      selector: "#new-todo"
      text: Bread
      then:
        type: after-click
        selector: "#add"
        then:
          type: element-exists
          selector: li
          count: 2
      label: A second todo can be added
    - type: element-text
      selector: "#remaining"
      text: Left - 2
      label: It says "Left - 2"
    - type: after-click
      selector: li
      then:
        type: has-class
        selector: li
        class: done
      label: Clicking a todo marks it done
    - type: element-text
      selector: "#remaining"
      text: Left - 1
      label: Done todos don't count - "Left - 1"
  hints:
    - "Store each todo as an object - { text: 'Milk', done: false }"
    - "To toggle one, map over the todos and flip done for the one that was clicked - { ...todo, done: !todo.done }"
    - "Left - count with filter - todos.filter((todo) => !todo.done).length"
  solution:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        // Each todo is an object - { text: 'Milk', done: false }
        const [todos, setTodos] = useState([]);
        const [text, setText] = useState('');

        function addTodo() {
          // Don't add empty todos
          if (text === '') {
            return;
          }
          setTodos([...todos, { text: text, done: false }]);
          setText('');
        }

        function toggleTodo(indexToToggle) {
          // A new array where only the clicked todo is flipped
          const newTodos = todos.map((todo, index) => {
            if (index === indexToToggle) {
              return { ...todo, done: !todo.done };
            }
            return todo;
          });
          setTodos(newTodos);
        }

        const remaining = todos.filter((todo) => !todo.done).length;

        return (
          <div>
            <h1>To do</h1>
            <input id="new-todo" value={text} onChange={(event) => setText(event.target.value)} />
            <button id="add" onClick={addTodo}>Add</button>
            <ul>
              {todos.map((todo, index) => (
                <li key={index} className={todo.done ? 'done' : ''} onClick={() => toggleTodo(index)}>
                  {todo.text}
                </li>
              ))}
            </ul>
            <p id="remaining">Left - {remaining}</p>
          </div>
        );
      }

      export default App;
---

# Project: a React to-do app

Use everything from the React track to build a real little app.

It needs:

1. An input `#new-todo` and a button `#add` that adds the typed text as a todo,
   then clears the box.
2. A `<ul>` with one `<li>` per todo.
3. Clicking an `<li>` toggles it between done and not done (the class `done`).
4. A `<p id="remaining">` that shows how many todos are **not** done: `Left - 2`.

Tip: store each todo as an object, `{ text: 'Milk', done: false }`.
Then the list is an array of objects in state: add with `[...todos, newTodo]`,
toggle with `map`, and count with `filter`.

When it works, try adding a ✕ button to delete todos!
