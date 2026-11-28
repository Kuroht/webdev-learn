---
id: react-several-states
title: More than one state
track: react
order: 4
challenge:
  instructions: Likes already work. Add a second state for dislikes, so the 👎 button counts up "Dislikes - <number>" on its own.
  files:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        const [likes, setLikes] = useState(0);
        // Add a second state for dislikes here

        return (
          <div>
            <button id="like" onClick={() => setLikes(likes + 1)}>👍</button>
            <button id="dislike">👎</button>
            <p id="likes">Likes - {likes}</p>
            <p id="dislikes">Dislikes - 0</p>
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
    - type: after-click
      selector: "#like"
      times: 2
      then:
        type: element-text
        selector: "#likes"
        text: Likes - 2
      label: Two likes show "Likes - 2"
    - type: after-click
      selector: "#dislike"
      then:
        type: element-text
        selector: "#dislikes"
        text: Dislikes - 1
      label: One dislike shows "Dislikes - 1"
      message: "const [dislikes, setDislikes] = useState(0); then onClick={() => setDislikes(dislikes + 1)}"
    - type: element-text
      selector: "#likes"
      text: Likes - 2
      label: Disliking doesn't change the likes
  hints:
    - Call useState once for each separate value.
    - "Show the state in the paragraph - <p id=\"dislikes\">Dislikes - {dislikes}</p>"
  solution:
    App.jsx: |
      import { useState } from 'react';

      function App() {
        const [likes, setLikes] = useState(0);
        const [dislikes, setDislikes] = useState(0);

        return (
          <div>
            <button id="like" onClick={() => setLikes(likes + 1)}>👍</button>
            <button id="dislike" onClick={() => setDislikes(dislikes + 1)}>👎</button>
            <p id="likes">Likes - {likes}</p>
            <p id="dislikes">Dislikes - {dislikes}</p>
          </div>
        );
      }

      export default App;
---

# More than one state

A component can have as many states as it needs. Just call `useState` again:

```jsx
const [name, setName] = useState('');
const [age, setAge] = useState(0);
const [isMember, setIsMember] = useState(false);
```

Each state is independent: changing one doesn't touch the others.

Tip: give each pair clear names, `thing` and `setThing`. When you read
`setIsMember(true)` later, you know exactly what it does.
