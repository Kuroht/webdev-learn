---
id: css-hover-and-transitions
title: Hover and transitions
track: css
order: 10
challenge:
  instructions: Make the button darker when the mouse is over it (a button:hover rule with a background-color), and make the change smooth with a 0.3s transition.
  files:
    index.html: |
      <body>
        <button>Buy now</button>
      </body>
    style.css: |
      button {
        background-color: royalblue;
        color: white;
        padding: 10px 20px;
        border: none;
      }

      /* Add the hover rule here */

  readonly:
    - index.html
  checks:
    - type: custom
      code: "return Array.from(document.styleSheets).some(sheet => Array.from(sheet.cssRules).some(rule => rule.selectorText === 'button:hover' && rule.style.backgroundColor !== ''))"
      label: The button changes colour on hover
      message: "Add - button:hover { background-color: navy; }"
    - type: style
      selector: button
      property: transition-duration
      value: 0.3s
      label: The change takes 0.3 seconds
      message: "Inside button { }, add - transition: background-color 0.3s;"
  hints:
    - ":hover after a selector means \"while the mouse is over it\"."
    - The transition goes on the normal button rule, not the hover rule.
  solution:
    style.css: |
      button {
        background-color: royalblue;
        color: white;
        padding: 10px 20px;
        border: none;
        transition: background-color 0.3s;
      }

      button:hover {
        background-color: navy;
      }
---

# Hover and transitions

`:hover` styles an element **while the mouse is over it**:

```css
a:hover {
  text-decoration: underline;
}
```

Changes happen instantly. A **transition** makes them smooth:

```css
.card {
  background-color: white;
  transition: background-color 0.5s;
}

.card:hover {
  background-color: lightyellow;
}
```

`transition: background-color 0.5s` means: "when the background colour changes,
take half a second to do it". Put it on the **normal** rule, so it's smooth both
ways (in and out).

Move your mouse over the button in the preview to try it!
