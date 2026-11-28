---
id: react-objects-in-state
title: Objects in state
track: react
order: 10
challenge:
  instructions: The first-name box works. Make the last-name box work the same way (copy the object with ...person and change only last).
  files:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        const [person, setPerson] = useState({ first: '', last: '' });

        return (
          <div>
            <input
              id="first"
              placeholder="First name"
              value={person.first}
              onChange={(event) => setPerson({ ...person, first: event.target.value })}
            />
            <input
              id="last"
              placeholder="Last name"
              value={person.last}
            />
            <p>{person.first} {person.last}</p>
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
      selector: "#first"
      text: Ana
      then:
        type: after-type
        selector: "#last"
        text: Silva
        then:
          type: element-text
          selector: p
          text: Ana Silva
      label: Typing both names shows "Ana Silva"
      message: "Give the last-name input an onChange too - setPerson({ ...person, last: event.target.value })"
    - type: after-type
      selector: "#last"
      text: Lee
      then:
        type: element-text
        selector: p
        text: Ana Lee
      label: Changing the last name keeps the first name
      message: Copy the old object with ...person, so the first name isn't lost.
  hints:
    - "...person copies all the old values. Then last: … replaces just that one."
    - "onChange={(event) => setPerson({ ...person, last: event.target.value })}"
  solution:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        const [person, setPerson] = useState({ first: '', last: '' });

        return (
          <div>
            <input
              id="first"
              placeholder="First name"
              value={person.first}
              onChange={(event) => setPerson({ ...person, first: event.target.value })}
            />
            <input
              id="last"
              placeholder="Last name"
              value={person.last}
              onChange={(event) => setPerson({ ...person, last: event.target.value })}
            />
            <p>{person.first} {person.last}</p>
          </div>
        );
      }

      export default App;
---

# Objects in state

State can hold an **object**, to keep related values together:

```jsx
const [user, setUser] = useState({ name: '', email: '' });
```

To change one value, make a **new** object: copy the old one, then replace one
property:

```jsx
setUser({ ...user, email: 'ana@example.com' });
```

- `...user` (the **spread** operator) copies every property of `user`.
- `email: …` after it replaces just the email.

Never change the old object directly (`user.email = …`): React wouldn't notice,
and the page wouldn't update.
