---
id: react-lifting-state
title: Sharing state between components
track: react
order: 14
challenge:
  instructions: "In App, create a chosen state starting as \"nothing\", give each ColorButton onPick={setChosen}, and show \"You picked - <colour>\" in #chosen."
  files:
    App.jsx: |
      import ColorButton from './ColorButton';

      function App() {
        // Create the chosen state here

        return (
          <div>
            <ColorButton color="Red" />
            <ColorButton color="Blue" />
            <ColorButton color="Green" />
            <p id="chosen">You picked - nothing</p>
          </div>
        );
      }

      export default App;
    ColorButton.jsx: |
      // Calls props.onPick with its colour when clicked.
      function ColorButton(props) {
        return <button onClick={() => props.onPick(props.color)}>{props.color}</button>;
      }

      export default ColorButton;
    main.jsx: |
      import { createRoot } from 'react-dom/client';
      import App from './App';

      createRoot(document.getElementById('root')).render(<App />);
    index.html: |
      <body>
        <div id="root"></div>
      </body>
  readonly:
    - ColorButton.jsx
    - main.jsx
    - index.html
  checks:
    - type: element-text
      selector: "#chosen"
      text: You picked - nothing
      label: At first, nothing is picked
    - type: after-click
      selector: button:nth-child(2)
      then:
        type: element-text
        selector: "#chosen"
        text: You picked - Blue
      label: Clicking Blue shows "You picked - Blue"
      message: "Give each button onPick={setChosen}, and show {chosen} in the paragraph."
    - type: after-click
      selector: button:nth-child(3)
      then:
        type: element-text
        selector: "#chosen"
        text: You picked - Green
      label: Clicking Green changes it to Green
  hints:
    - "import { useState } from 'react'; then const [chosen, setChosen] = useState('nothing');"
    - "<ColorButton color=\"Red\" onPick={setChosen} />"
  solution:
    App.jsx: |
      import { useState } from 'react';
      import ColorButton from './ColorButton';

      function App() {
        const [chosen, setChosen] = useState('nothing');

        return (
          <div>
            <ColorButton color="Red" onPick={setChosen} />
            <ColorButton color="Blue" onPick={setChosen} />
            <ColorButton color="Green" onPick={setChosen} />
            <p id="chosen">You picked - {chosen}</p>
          </div>
        );
      }

      export default App;
---

# Sharing state between components

The buttons and the paragraph both need to know the chosen colour. Where should
that state live?

**In their closest common parent.** That's called **lifting state up**:

```jsx
function App() {
  const [size, setSize] = useState('M');   // the state lives in the parent
  return (
    <>
      <SizeButton size="S" onPick={setSize} />  {/* children change it… */}
      <SizeButton size="L" onPick={setSize} />
      <p>Size - {size}</p>                       {/* …and the parent shows it */}
    </>
  );
}
```

Children get the setter as a prop, and call it. The parent redraws, and every
child sees the new value.
