---
id: async-react-fetch
title: Fetching data in React
track: async
order: 9
challenge:
  instructions: In App, use useEffect to load https://api.example.com/users once, and put the result in the users state. The list below already shows them.
  files:
    App.jsx: |
      import { useState, useEffect } from 'react';

      function App() {
        const [users, setUsers] = useState([]);

        // Load https://api.example.com/users once, when App first appears,
        // and put the result in users

        return (
          <ul>
            {users.map((user) => <li key={user.id}>{user.name}</li>)}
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
      count: 5
      label: The list shows all 5 users
      message: Call setUsers(data) with the array from the API.
    - type: element-text
      selector: li
      text: Ana Silva
      label: The first user is "Ana Silva"
    - type: no-errors
      message: Give useEffect an empty list at the end - [] - so it only runs once.
  hints:
    - "useEffect(() => { ... }, []); runs once, when the component first appears."
    - "The function you give useEffect can't be async itself. Make an async function inside it, and call it - async function load() { ... } load();"
    - "Inside load - const response = await fetch(\"https://api.example.com/users\"); const data = await response.json(); setUsers(data);"
  solution:
    App.jsx: |
      import { useState, useEffect } from 'react';

      function App() {
        const [users, setUsers] = useState([]);

        useEffect(() => {
          async function load() {
            const response = await fetch("https://api.example.com/users");
            const data = await response.json();
            setUsers(data);
          }
          load();
        }, []);

        return (
          <ul>
            {users.map((user) => <li key={user.id}>{user.name}</li>)}
          </ul>
        );
      }

      export default App;
---

# Fetching data in React

In React, loading data is a **side effect** (it reaches outside the component),
so it goes in `useEffect`. When the data arrives, put it in **state**, and React
draws it.

```jsx
function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function load() {
      const response = await fetch("https://api.example.com/users");
      const data = await response.json();
      setUsers(data);
    }
    load();
  }, []);

  return <p>{users.length} users</p>;
}
```

What happens, step by step:

1. The first time, `users` is `[]` (the starting value), so React draws
   "0 users".
2. Then `useEffect` runs and starts loading.
3. When the data arrives, `setUsers(data)` changes the state, and React draws
   again: "5 users".

**Two things to get right:**

- The empty list `[]` at the end means "only run once". Without it, the effect
  runs after **every** draw: it loads, sets the state, which draws again, which
  loads again… forever.
- The function you give `useEffect` can't be `async` itself. So make an `async`
  function inside it, and call it straight away.
