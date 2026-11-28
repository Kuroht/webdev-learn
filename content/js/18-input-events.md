---
id: js-input-events
title: Reacting to typing
track: js
order: 18
challenge:
  instructions: While the user types a name, show "Hello, <name>!" in the preview paragraph. Use the "input" event.
  files:
    script.js: |
      const nameInput = document.querySelector("#name");
      const preview = document.querySelector("#preview");

      // Every time the text changes, update the preview

    index.html: |
      <body>
        <label for="name">Your name</label>
        <input id="name">
        <p id="preview"></p>
      </body>
  readonly:
    - index.html
  checks:
    - type: after-type
      selector: "#name"
      text: Ana
      then:
        type: element-text
        selector: "#preview"
        text: Hello, Ana!
      label: Typing "Ana" shows "Hello, Ana!"
      message: "nameInput.addEventListener(\"input\", () => { preview.textContent = `Hello, ${nameInput.value}!`; });"
    - type: after-type
      selector: "#name"
      text: Ben
      then:
        type: element-text
        selector: "#preview"
        text: Hello, Ben!
      label: It updates while you type
      message: Use the "input" event, so it updates every time the text changes.
  hints:
    - nameInput.value is whatever is typed in the box right now.
    - The "input" event fires on every key press.
  solution:
    script.js: |
      const nameInput = document.querySelector("#name");
      const preview = document.querySelector("#preview");

      nameInput.addEventListener("input", () => {
        preview.textContent = `Hello, ${nameInput.value}!`;
      });
---

# Reacting to typing

Inputs have a **`value`**: the text that's in them right now.

```js
const search = document.querySelector("#search");

search.addEventListener("input", () => {
  console.log("You typed: " + search.value);
});
```

- The `"input"` event fires **every time** the text changes (each key press).
- The `"change"` event fires only when you leave the box.
- `search.value` gives the current text. You can set it too: `search.value = ""` clears it.

Try it in the preview: type in the box and watch the paragraph follow along.
