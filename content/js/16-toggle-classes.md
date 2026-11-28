---
id: js-toggle-classes
title: Switching styles with classList
track: js
order: 16
challenge:
  instructions: When the button is clicked, switch the class "dark" on the body on and off (use classList.toggle).
  files:
    script.js: |
      const button = document.querySelector("#toggle");

      // On click, toggle the class "dark" on document.body

    index.html: |
      <body>
        <h1>Night mode</h1>
        <button id="toggle">Switch theme</button>
      </body>
    style.css: |
      body.dark {
        background-color: #222;
        color: white;
      }
  readonly:
    - index.html
    - style.css
  checks:
    - type: element-exists
      selector: body.dark
      count: 0
      label: The page starts light
      message: Only add the class when the button is clicked.
    - type: after-click
      selector: "#toggle"
      then:
        type: element-exists
        selector: body.dark
      label: One click makes it dark
      message: "In the click listener - document.body.classList.toggle(\"dark\");"
    - type: after-click
      selector: "#toggle"
      then:
        type: element-exists
        selector: body.dark
        count: 0
      label: Another click makes it light again
      message: Use toggle (not add), so it switches back.
  hints:
    - "button.addEventListener(\"click\", () => { ... });"
    - "document.body.classList.toggle(\"dark\");"
  solution:
    script.js: |
      const button = document.querySelector("#toggle");

      button.addEventListener("click", () => {
        document.body.classList.toggle("dark");
      });
---

# Switching styles with classList

The best way to change how something looks with JavaScript: keep the styles in
CSS, and just **add or remove a class**.

```js
const box = document.querySelector(".box");

box.classList.add("highlight");     // add the class
box.classList.remove("highlight");  // remove it
box.classList.toggle("highlight");  // add it if missing, remove it if there
box.classList.contains("highlight"); // true or false
```

`toggle` is perfect for on/off switches: menus, dark mode, "show more"…

Here the CSS (locked) already says what `body.dark` looks like. Your job is only
to switch the class.
