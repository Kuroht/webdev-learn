---
id: css-margin-and-padding
title: Margin and padding
track: css
order: 7
challenge:
  instructions: Give each .card 16px of padding (space inside) and a 24px margin-bottom (space below it).
  files:
    index.html: |
      <body>
        <div class="card">First card</div>
        <div class="card">Second card</div>
      </body>
    style.css: |
      .card {
        background-color: lightyellow;
        border: 2px solid orange;
      }
  readonly:
    - index.html
  checks:
    - type: style
      selector: .card
      property: padding-top
      value: 16px
      label: 16px of space inside each card
      message: "Add - padding: 16px;"
    - type: style
      selector: .card
      property: margin-bottom
      value: 24px
      label: 24px of space below each card
      message: "Add - margin-bottom: 24px;"
  hints:
    - Padding is INSIDE the border. Margin is OUTSIDE the border.
    - "margin-bottom only adds space below - margin-bottom: 24px;"
  solution:
    style.css: |
      .card {
        background-color: lightyellow;
        border: 2px solid orange;
        padding: 16px;
        margin-bottom: 24px;
      }
---

# Margin and padding

Every box has two kinds of space:

```
 margin  (outside, between boxes)
┌──────────── border ────────────┐
│  padding  (inside, around text) │
│        Your text here           │
└─────────────────────────────────┘
```

```css
.note {
  padding: 12px;        /* space inside, on all 4 sides */
  margin-bottom: 20px;  /* space below the box only */
}
```

- `padding` pushes the **text** away from the border.
- `margin` pushes **other boxes** away.
- Add `-top`, `-right`, `-bottom` or `-left` to set only one side.

Tip: the background colour fills the padding, but not the margin.
