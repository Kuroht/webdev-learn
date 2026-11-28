---
id: async-sending-data
title: Sending data
track: async
order: 8
challenge:
  instructions: When Save is clicked, send the title to https://api.example.com/todos with POST. Then show the answer like - Saved "Buy milk" with id 4.
  files:
    script.js: |
      const titleInput = document.querySelector("#title");
      const saveButton = document.querySelector("#save");
      const resultText = document.querySelector("#result");

      saveButton.addEventListener("click", async () => {
        // Send { title: titleInput.value } to https://api.example.com/todos with POST,
        // then show the answer, like: Saved "Buy milk" with id 4
      });
    index.html: |
      <body>
        <h1>New to-do</h1>
        <input id="title" placeholder="What to do?">
        <button id="save">Save</button>
        <p id="result"></p>
      </body>
  readonly:
    - index.html
  checks:
    - type: after-type
      selector: "#title"
      text: Buy milk
      then:
        type: after-click
        selector: "#save"
        then:
          type: element-text
          selector: "#result"
          text: Saved "Buy milk" with id 4
      label: Typing "Buy milk" and clicking Save shows - Saved "Buy milk" with id 4
      message: "resultText.textContent = 'Saved \"' + todo.title + '\" with id ' + todo.id;"
    - type: no-errors
  hints:
    - "fetch takes a second input with the details - fetch(url, { method: \"POST\", headers: {...}, body: ... })"
    - "The body is text - body: JSON.stringify({ title: titleInput.value })"
    - "The server answers with the saved to-do - const todo = await response.json();"
  solution:
    script.js: |
      const titleInput = document.querySelector("#title");
      const saveButton = document.querySelector("#save");
      const resultText = document.querySelector("#result");

      saveButton.addEventListener("click", async () => {
        const response = await fetch("https://api.example.com/todos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: titleInput.value })
        });
        const todo = await response.json();
        resultText.textContent = 'Saved "' + todo.title + '" with id ' + todo.id;
      });
---

# Sending data

`fetch` can also **send** data to a server, for example a new to-do, a comment or
a sign-up form. Give it a second input with the details:

```js
const response = await fetch("https://api.example.com/todos", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title: "Walk the dog" })
});
const savedTodo = await response.json();
```

- **`method`**: what kind of request. `GET` (the default) *asks for* data;
  `POST` *sends* new data.
- **`headers`**: extra notes for the server. `Content-Type` says "the body is
  JSON".
- **`body`**: the data itself. It has to be **text**, so turn the object into
  JSON text with `JSON.stringify(...)`.

The server usually answers with what it saved, including the **id** it gave
it. The practice API answers with status `201` (*created*) and the new to-do:
`{ id: 4, title: "Walk the dog", done: false }`.

(The practice API doesn't really remember it: ask for `/todos` again and there
are still three.)
