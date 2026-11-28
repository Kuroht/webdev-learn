---
id: js-project-todo
title: "Project: a to-do list"
track: js
order: 20
challenge:
  instructions: "Build the to-do list - Add puts the typed text in the list (but not empty text), then clears the box. #count shows \"Items - <number>\". Clicking an item toggles the class \"done\"."
  files:
    script.js: |
      const input = document.querySelector("#new-todo");
      const addButton = document.querySelector("#add");
      const list = document.querySelector("#todos");
      const count = document.querySelector("#count");

      // Your code here!

    index.html: |
      <body>
        <h1>To do</h1>
        <input id="new-todo" placeholder="What needs doing?">
        <button id="add">Add</button>
        <ul id="todos"></ul>
        <p id="count">Items - 0</p>
      </body>
    style.css: |
      .done {
        text-decoration: line-through;
        color: gray;
      }
      li {
        cursor: pointer;
      }
  readonly:
    - index.html
    - style.css
  checks:
    - type: after-type
      selector: "#new-todo"
      text: Buy milk
      then:
        type: after-click
        selector: "#add"
        then:
          type: element-text
          selector: "#todos li"
          text: Buy milk
      label: Add puts the typed text in the list
    - type: element-text
      selector: "#count"
      text: Items - 1
      label: The count shows "Items - 1"
    - type: custom
      code: "return document.querySelector('#new-todo').value === ''"
      label: The box is cleared after adding
    - type: after-click
      selector: "#add"
      then:
        type: element-exists
        selector: "#todos li"
        count: 1
      label: Empty items are not added
    - type: after-click
      selector: "#todos li"
      then:
        type: has-class
        selector: "#todos li"
        class: done
      label: Clicking an item marks it done
  hints:
    - Start with the Add button. Look back at "Adding elements to the page".
    - "Skip empty text - if (input.value === \"\") { return; }"
    - Add the click listener to each new li when you create it.
  solution:
    script.js: |
      const input = document.querySelector("#new-todo");
      const addButton = document.querySelector("#add");
      const list = document.querySelector("#todos");
      const count = document.querySelector("#count");

      let itemCount = 0;

      addButton.addEventListener("click", () => {
        // Skip empty text
        if (input.value === "") {
          return;
        }

        const item = document.createElement("li");
        item.textContent = input.value;

        // Clicking the item crosses it out (or back)
        item.addEventListener("click", () => {
          item.classList.toggle("done");
        });

        list.append(item);
        input.value = "";

        itemCount = itemCount + 1;
        count.textContent = "Items - " + itemCount;
      });
---

# Project: a to-do list

Time to combine everything: events, creating elements, classes and text.

Your to-do list must:

1. **Add** - clicking Add puts the typed text in the list as a new `<li>`.
2. **Skip empty text** - if the box is empty, add nothing.
3. **Clear the box** after adding.
4. **Count** - `#count` shows `Items - 1`, `Items - 2`…
5. **Done** - clicking an item toggles the class `done` (the CSS crosses it out).

Take it step by step: get one check green, then the next.

Ideas for later: a delete button on each item, or pressing Enter to add
(tip: use a form and the "submit" event).
