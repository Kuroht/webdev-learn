---
id: js-forms
title: Handling a form
track: js
order: 19
challenge:
  instructions: "When the form is submitted, stop the page from reloading, add the typed text as a new <li> in #todos, and clear the box."
  files:
    script.js: |
      const form = document.querySelector("#todo-form");
      const input = document.querySelector("#todo");
      const list = document.querySelector("#todos");

      // Listen for "submit" on the form

    index.html: |
      <body>
        <form id="todo-form">
          <input id="todo" placeholder="What to do?">
          <button>Add</button>
        </form>
        <ul id="todos"></ul>
      </body>
  readonly:
    - index.html
  checks:
    - type: after-type
      selector: "#todo"
      text: Buy milk
      then:
        type: after-click
        selector: "#todo-form button"
        then:
          type: element-text
          selector: "#todos li"
          text: Buy milk
      label: Submitting adds the item to the list
      message: "form.addEventListener(\"submit\", (event) => { event.preventDefault(); … });"
    - type: custom
      code: "return document.querySelector('#todo').value === ''"
      label: The box is empty again after adding
      message: "After adding the item - input.value = \"\";"
  hints:
    - "event.preventDefault() stops the browser from reloading the page."
    - Create the li like in "Adding elements to the page", with input.value as its text.
  solution:
    script.js: |
      const form = document.querySelector("#todo-form");
      const input = document.querySelector("#todo");
      const list = document.querySelector("#todos");

      form.addEventListener("submit", (event) => {
        // Stop the browser from reloading the page
        event.preventDefault();

        const item = document.createElement("li");
        item.textContent = input.value;
        list.append(item);

        input.value = "";
      });
---

# Handling a form

When a form is sent (by clicking its button or pressing Enter), the browser
normally **reloads the page**. To handle it with JavaScript instead:

```js
const form = document.querySelector("#search-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();          // don't reload the page!
  const text = input.value;
  console.log("Searching for " + text);
  input.value = "";                // clear the box
});
```

- Listen for `"submit"` on the **form**, not "click" on the button:
  that way pressing Enter works too.
- `event` holds information about what happened. `event.preventDefault()` cancels
  the browser's normal behaviour.
