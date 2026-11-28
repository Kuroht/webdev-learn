---
id: async-project-user-search
title: "Project: user search"
track: async
order: 11
challenge:
  instructions: Build a user search. When Search is clicked, load https://api.example.com/users?search=<text>, show each user as <li>Name - City</li>, and show <p id="empty">No users found</p> when there are none.
  files:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        // 1. Keep the search text in state (connect it to the input)
        // 2. When Search is clicked, fetch https://api.example.com/users?search=<text>
        // 3. Show each user as <li>Name - City</li>
        // 4. If nothing was found, show <p id="empty">No users found</p>

        return (
          <div>
            <input id="search" placeholder="Search by name" />
            <button id="go">Search</button>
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
      selector: "#search"
      text: an
      then:
        type: after-click
        selector: "#go"
        then:
          type: element-exists
          selector: li
          count: 2
      label: Searching "an" finds 2 users
      message: "Fetch \"https://api.example.com/users?search=\" + searchText, then save the array in state and map it to <li> items."
    - type: element-text
      selector: li
      text: Ana Silva - Lisbon
      label: A result says "Ana Silva - Lisbon"
      message: "Write each item like <li key={user.id}>{user.name} - {user.city}</li>"
    - type: after-type
      selector: "#search"
      text: zzz
      then:
        type: after-click
        selector: "#go"
        then:
          type: element-text
          selector: "#empty"
          text: No users found
      label: Searching "zzz" says "No users found"
      message: "Show <p id=\"empty\">No users found</p> when a search found nothing."
    - type: custom
      code: "return document.querySelectorAll('li').length === 0"
      label: The old results are gone after the second search
      message: Replace the results with the new ones (setUsers(data)), don't add to them.
    - type: no-errors
  hints:
    - "Two states - const [searchText, setSearchText] = useState(''); and const [users, setUsers] = useState([]);"
    - "Connect the input - value={searchText} onChange={(event) => setSearchText(event.target.value)}"
    - "Search on click - <button id=\"go\" onClick={search}>, with async function search() { ... } inside App."
    - "To know if a search happened yet, add const [hasSearched, setHasSearched] = useState(false);"
  solution:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        const [searchText, setSearchText] = useState('');
        const [users, setUsers] = useState([]);
        const [hasSearched, setHasSearched] = useState(false);

        async function search() {
          const response = await fetch("https://api.example.com/users?search=" + searchText);
          const data = await response.json();
          setUsers(data);
          setHasSearched(true);
        }

        return (
          <div>
            <input
              id="search"
              placeholder="Search by name"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
            />
            <button id="go" onClick={search}>Search</button>
            <ul>
              {users.map((user) => <li key={user.id}>{user.name} - {user.city}</li>)}
            </ul>
            {hasSearched && users.length === 0 && <p id="empty">No users found</p>}
          </div>
        );
      }

      export default App;
---

# Project: user search

Time to put it all together: state, events, `fetch` and lists, in one small app.

The practice API can search its users. Add `?search=` and some text to the
address:

```
https://api.example.com/users?search=an
```

It answers with an array of the users whose name contains that text (big or
small letters don't matter). For "an" that's Ana Silva and Dana Kim. For
"zzz" it's an empty array: `[]`.

Your app needs:

- an input whose text is kept in **state**,
- a Search button that **fetches** with that text,
- the results as a **list**: `<li>Ana Silva - Lisbon</li>`,
- a "No users found" message when a search finds nothing (but not before
  the first search!).

Take it one step at a time, and watch the checks turn green.

**Extra challenges** (not checked): show "Searching..." while it loads, or
search as you type, with `useEffect` and `[searchText]`.
