---
id: react-functions-as-props
title: Passing functions as props
track: react
order: 13
challenge:
  instructions: App gives LikeButton a function called onLike. In LikeButton.jsx, call it when the button is clicked.
  files:
    LikeButton.jsx: |
      // A button that tells its parent when it was clicked,
      // by calling props.onLike (a function the parent gave it).
      function LikeButton(props) {
        return <button>❤️ Like</button>;
      }

      export default LikeButton;
    App.jsx: |
      import { useState } from 'react';
      import LikeButton from './LikeButton';

      function App() {
        const [likes, setLikes] = useState(0);

        return (
          <div>
            <LikeButton onLike={() => setLikes(likes + 1)} />
            <p>Likes - {likes}</p>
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
    - App.jsx
    - main.jsx
    - index.html
  checks:
    - type: after-click
      selector: button
      times: 3
      then:
        type: element-text
        selector: p
        text: Likes - 3
      label: Three clicks show "Likes - 3"
      message: "In LikeButton - <button onClick={props.onLike}>"
  hints:
    - props.onLike is a function, just like setLikes. Give it to onClick.
    - "<button onClick={props.onLike}>❤️ Like</button>"
  solution:
    LikeButton.jsx: |
      // A button that tells its parent when it was clicked,
      // by calling props.onLike (a function the parent gave it).
      function LikeButton(props) {
        return <button onClick={props.onLike}>❤️ Like</button>;
      }

      export default LikeButton;
---

# Passing functions as props

Props can be **functions**. That's how a child component talks back to its parent:

```jsx
function App() {
  const [count, setCount] = useState(0);
  return <PlusButton onPlus={() => setCount(count + 1)} />;
}

function PlusButton(props) {
  return <button onClick={props.onPlus}>+1</button>;
}
```

- The **parent** owns the state and decides what should happen.
- The **child** just calls `props.onPlus` when it's clicked.

By habit, these props are named `on…`: `onClick`, `onChange`, `onDelete`, `onSave`.
`App.jsx` is locked in this lesson: you only change `LikeButton.jsx`.
