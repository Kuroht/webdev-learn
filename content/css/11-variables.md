---
id: css-variables
title: CSS variables
track: css
order: 11
challenge:
  instructions: Create a variable --brand with the value purple in :root. Then use var(--brand) for the heading's color and the button's background-color.
  files:
    index.html: |
      <body>
        <h1>My shop</h1>
        <button>Buy</button>
      </body>
    style.css: |
      :root {
        /* create --brand here */
      }

      h1 {
        color: black;
      }

      button {
        background-color: gray;
        color: white;
        padding: 8px 16px;
        border: none;
      }
  readonly:
    - index.html
  checks:
    - type: custom
      code: "return getComputedStyle(document.documentElement).getPropertyValue('--brand').trim() === 'purple'"
      label: The variable --brand is purple
      message: "Inside :root { }, add - --brand: purple;"
    - type: style
      selector: h1
      property: color
      value: purple
      label: The heading uses the brand colour
      message: "Change the h1 colour to - color: var(--brand);"
    - type: style
      selector: button
      property: background-color
      value: purple
      label: The button uses the brand colour
      message: "Change the button to - background-color: var(--brand);"
    - type: custom
      code: "return Array.from(document.styleSheets).some(sheet => Array.from(sheet.cssRules).some(rule => rule.cssText.includes('var(--brand)')))"
      label: The colours come from var(--brand)
      message: Use var(--brand), not the word purple, in the h1 and button rules.
  hints:
    - Variable names start with two dashes - --brand
    - "Use a variable with var() - color: var(--brand);"
  solution:
    style.css: |
      :root {
        --brand: purple;
      }

      h1 {
        color: var(--brand);
      }

      button {
        background-color: var(--brand);
        color: white;
        padding: 8px 16px;
        border: none;
      }
---

# CSS variables

When the same colour is used in ten places, changing it means ten edits.
A **CSS variable** stores it once:

```css
:root {
  --main-color: teal;
  --space: 16px;
}

h1     { color: var(--main-color); }
button { background-color: var(--main-color); padding: var(--space); }
```

- Create variables in `:root` (that means "the whole page"). Names start with `--`.
- Use them with `var(--name)`.

Now change `--main-color` once, and every place that uses it changes.
Try it in the preview: change purple to green!
