---
id: css-flexbox
title: Side by side with flexbox
track: css
order: 12
challenge:
  instructions: "Make the .row put its boxes side by side - display: flex, a 12px gap, and centred with justify-content: center."
  files:
    index.html: |
      <body>
        <div class="row">
          <div class="box">1</div>
          <div class="box">2</div>
          <div class="box">3</div>
        </div>
      </body>
    style.css: |
      .box {
        background-color: lightblue;
        padding: 20px;
      }

      .row {

      }
  readonly:
    - index.html
  checks:
    - type: style
      selector: .row
      property: display
      value: flex
      label: The boxes are side by side
      message: "Inside .row { }, add - display: flex;"
    - type: style
      selector: .row
      property: column-gap
      value: 12px
      label: There is 12px of space between the boxes
      message: "Add - gap: 12px;"
    - type: style
      selector: .row
      property: justify-content
      value: center
      label: The boxes are in the centre
      message: "Add - justify-content: center;"
  hints:
    - The flex rules go on the parent (.row), not on the boxes.
    - "You need three lines - display: flex; gap: 12px; justify-content: center;"
  solution:
    style.css: |
      .box {
        background-color: lightblue;
        padding: 20px;
      }

      .row {
        display: flex;
        gap: 12px;
        justify-content: center;
      }
---

# Side by side with flexbox

**Flexbox** is how most layouts are made: menus, toolbars, rows of cards…

```css
.menu {
  display: flex;
  gap: 8px;
  justify-content: space-between;
}
```

- `display: flex` goes on the **parent**. Its children line up in a row.
- `gap` is the space **between** the children.
- `justify-content` moves them along the row: `flex-start` (left), `center`,
  `flex-end` (right) or `space-between` (spread out).

(If you did the Tailwind track: the `flex`, `gap-4` and `justify-center` classes
write exactly these CSS lines for you.)
