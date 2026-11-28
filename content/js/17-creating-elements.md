---
id: js-creating-elements
title: Adding elements to the page
track: js
order: 17
challenge:
  instructions: Every time the button is clicked, add a new <li> with the text "New item" to the list.
  files:
    script.js: |
      const button = document.querySelector("#add");
      const list = document.querySelector("#list");

      // On click: create an li, set its text, and add it to the list

    index.html: |
      <body>
        <button id="add">Add item</button>
        <ul id="list"></ul>
      </body>
  readonly:
    - index.html
  checks:
    - type: element-exists
      selector: "#list li"
      count: 0
      label: The list starts empty
    - type: after-click
      selector: "#add"
      times: 2
      then:
        type: element-exists
        selector: "#list li"
        count: 2
      label: Two clicks add two items
      message: "Inside the click listener - const item = document.createElement(\"li\"); … list.append(item);"
    - type: element-text
      selector: "#list li"
      text: New item
      label: Each item says "New item"
      message: "Set the text - item.textContent = \"New item\";"
  hints:
    - document.createElement("li") makes a new li, but it isn't on the page yet.
    - list.append(item) puts it at the end of the list.
  solution:
    script.js: |
      const button = document.querySelector("#add");
      const list = document.querySelector("#list");

      button.addEventListener("click", () => {
        const item = document.createElement("li");
        item.textContent = "New item";
        list.append(item);
      });
---

# Adding elements to the page

JavaScript can **create** new elements, not only change existing ones. Three steps:

```js
const message = document.createElement("p");  // 1. create
message.textContent = "Saved!";                // 2. fill it in
document.body.append(message);                 // 3. put it on the page
```

1. `document.createElement("p")` makes a new `<p>`. It exists, but isn't shown yet.
2. Set its text, classes, and so on.
3. `parent.append(element)` adds it **inside** the parent, at the end.

This is how chat messages, comments and to-do items appear without reloading the page.
