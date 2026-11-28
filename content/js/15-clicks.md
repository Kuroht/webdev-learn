---
id: js-clicks
title: Reacting to clicks
track: js
order: 15
challenge:
  instructions: When the button is clicked, show "Hello!" in the output paragraph.
  files:
    script.js: |
      const button = document.querySelector("#greet");
      const output = document.querySelector("#output");

      // When the button is clicked, put "Hello!" in the output paragraph

    index.html: |
      <body>
        <button id="greet">Say hello</button>
        <p id="output"></p>
      </body>
  readonly:
    - index.html
  checks:
    - type: element-text
      selector: "#output"
      text: ""
      label: The paragraph starts empty
      message: Only show "Hello!" after a click, not straight away.
    - type: after-click
      selector: "#greet"
      then:
        type: element-text
        selector: "#output"
        text: Hello!
      label: Clicking the button shows "Hello!"
      message: "Use button.addEventListener(\"click\", ...) and set output.textContent."
    - type: no-errors
  hints:
    - "Listen for clicks like this - button.addEventListener(\"click\", () => { ... });"
    - "Inside the { }, change the text - output.textContent = \"Hello!\";"
  solution:
    script.js: |
      const button = document.querySelector("#greet");
      const output = document.querySelector("#output");

      button.addEventListener("click", () => {
        output.textContent = "Hello!";
      });
---

# Reacting to clicks

JavaScript can **find** elements on the page and **change** them.

```js
const title = document.querySelector("#title");
title.textContent = "New title!";
```

- `document.querySelector("#title")` finds the element with `id="title"`
  (the `#` means "id", like in CSS).
- `.textContent` is the text inside it. Change it, and the page changes.

To run code **when something is clicked**, add an **event listener**:

```js
const button = document.querySelector("#like");

button.addEventListener("click", () => {
  console.log("Thanks for the like!");
});
```

The code inside `{ }` doesn't run straight away: it runs every time the button is clicked.
