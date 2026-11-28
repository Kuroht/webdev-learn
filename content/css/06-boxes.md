---
id: css-boxes
title: Boxes - background, padding and border
track: css
order: 6
challenge:
  instructions: "Style the .card box - background-color lightyellow, padding 16px and a solid border."
  files:
    index.html: |
      <body>
        <div class="card">
          <h2>Tip of the day</h2>
          <p>Drink some water!</p>
        </div>
      </body>
    style.css: |
      .card {

      }
  readonly:
    - index.html
  checks:
    - type: style
      selector: .card
      property: background-color
      value: lightyellow
      message: "Add - background-color: lightyellow;"
    - type: style
      selector: .card
      label: ".card has padding: 16px"
      property: padding-top
      value: 16px
      message: "Add - padding: 16px; (space inside the box, around the text)"
    - type: style
      selector: .card
      label: ".card has a solid border"
      property: border-top-style
      value: solid
      message: "Add a border, for example - border: 2px solid orange;"
  hints:
    - .card (with a dot) selects every element with class="card".
    - "A border needs a size, a style and a colour - border: 2px solid orange;"
  solution:
    style.css: |
      .card {
        background-color: lightyellow;
        padding: 16px;
        border: 2px solid orange;
      }
---

# Boxes

Every element on a page is a **box**. You can give boxes a background, space inside them,
and a border around them.

```css
.note {
  background-color: lightblue;
  padding: 12px;
  border: 3px solid navy;
}
```

- `.note` with a **dot** selects elements with `class="note"`. Classes let you style
  one specific thing instead of every `div`.
- `background-color` fills the box.
- `padding` is the space between the border and the text inside.
- `border` takes three values: thickness, style (`solid`, `dashed`, `dotted`) and colour.
