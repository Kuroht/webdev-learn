---
id: css-colors
title: Colours
track: css
order: 1
challenge:
  instructions: In style.css, make the heading red.
  files:
    index.html: |
      <body>
        <h1>Hello CSS</h1>
        <p>CSS changes how things look.</p>
      </body>
    style.css: |
      h1 {

      }
  readonly:
    - index.html
  checks:
    - type: style
      selector: h1
      property: color
      value: red
      message: "Inside h1 { }, add the line - color: red;"
  hints:
    - The property for text colour is called color.
    - "Write it like this inside the curly brackets - color: red;"
  solution:
    style.css: |
      h1 {
        color: red;
      }
---

# Colours

**CSS** decides how a page looks. HTML says *what* is there; CSS says *how it looks*.

A CSS **rule** looks like this:

```css
p {
  color: blue;
}
```

- `p` is the **selector**: which elements to style (here, all paragraphs).
- `color` is the **property**: what to change.
- `blue` is the **value**.
- Every line ends with a `;`.

You can use colour names like `red`, `green`, `orange` or `hotpink`.

In this lesson, `index.html` is locked 🔒: you only change `style.css`.
