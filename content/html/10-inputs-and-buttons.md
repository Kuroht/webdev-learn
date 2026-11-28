---
id: html-inputs-and-buttons
title: Inputs and buttons
track: html
order: 10
challenge:
  instructions: Add a text box with the placeholder "Your name", and a button that says "Say hi".
  files:
    index.html: |
      <body>
        <h1>Welcome!</h1>
        <!-- add the text box and the button below -->

      </body>
  checks:
    - type: element-exists
      selector: input
      message: A text box is an <input> tag. It has no closing tag.
    - type: attribute
      selector: input
      name: placeholder
      value: Your name
      message: Give the input the attribute placeholder="Your name".
    - type: element-text
      selector: button
      text: Say hi
      message: Add <button>Say hi</button>.
  hints:
    - "A text box looks like this - <input placeholder=\"Type here\">"
    - "A button has text between its tags - <button>Click me</button>"
  solution:
    index.html: |
      <body>
        <h1>Welcome!</h1>
        <input placeholder="Your name">
        <button>Say hi</button>
      </body>
---

# Inputs and buttons

Pages don't only show things: they also let people **type** and **click**.

```html
<input placeholder="Search…">
<button>Go</button>
```

- `<input>` is a box people can type in. Like `<img>`, it has **no closing tag**.
- `placeholder` is the grey hint text shown while the box is empty.
- `<button>` is a button. The text between its tags is what it says.

On their own they don't *do* anything yet. In the JavaScript track you'll learn
how to make a button react when it's clicked.
