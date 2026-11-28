---
id: css-classes
title: Styling with classes
track: css
order: 4
challenge:
  instructions: In style.css, make the .success message green and the .warning message orange. The normal message must stay black.
  files:
    index.html: |
      <body>
        <p class="success">Your file was saved.</p>
        <p class="warning">Your battery is low.</p>
        <p>This is a normal message.</p>
      </body>
    style.css: |
      /* Style .success and .warning here */

  readonly:
    - index.html
  checks:
    - type: style
      selector: .success
      property: color
      value: green
      label: The success message is green
      message: "Add a rule - .success { color: green; }"
    - type: style
      selector: .warning
      property: color
      value: orange
      label: The warning message is orange
      message: "Add a rule - .warning { color: orange; }"
    - type: style
      selector: "p:not([class])"
      property: color
      value: black
      label: The normal message stays black
      message: Only style the two classes, not every p.
  hints:
    - A class selector starts with a dot - .success
    - "Each class gets its own rule - .warning { color: orange; }"
  solution:
    style.css: |
      .success {
        color: green;
      }

      .warning {
        color: orange;
      }
---

# Styling with classes

`p { … }` styles **every** paragraph. Often you only want to style **some** of them.
That's what **classes** are for.

In HTML, give elements a class:

```html
<p class="error">Something went wrong.</p>
<p>Everything else is fine.</p>
```

In CSS, select the class with a **dot** in front of its name:

```css
.error {
  color: red;
}
```

Only the paragraph with `class="error"` turns red. You can reuse the same class
on as many elements as you like.
