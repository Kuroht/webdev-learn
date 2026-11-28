---
id: css-borders-and-shadows
title: Round corners and shadows
track: css
order: 9
challenge:
  instructions: "Give the .card a 1px solid lightgray border, 12px round corners, and the shadow 0 4px 8px rgba(0, 0, 0, 0.2)."
  files:
    index.html: |
      <body>
        <div class="card">Hello! I'm a card.</div>
      </body>
    style.css: |
      .card {
        padding: 16px;
        margin: 20px;
      }
  readonly:
    - index.html
  checks:
    - type: style
      selector: .card
      property: border-top-style
      value: solid
      label: The card has a solid border
      message: "Add - border: 1px solid lightgray;"
    - type: style
      selector: .card
      property: border-top-left-radius
      value: 12px
      label: The corners are round (12px)
      message: "Add - border-radius: 12px;"
    - type: style
      selector: .card
      property: box-shadow
      value: 0 4px 8px rgba(0, 0, 0, 0.2)
      label: The card has a soft shadow
      message: "Add - box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);"
  hints:
    - border-radius makes the corners round. Bigger number = rounder.
    - "box-shadow takes: sideways, down, blur, colour - box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);"
  solution:
    style.css: |
      .card {
        padding: 16px;
        margin: 20px;
        border: 1px solid lightgray;
        border-radius: 12px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
      }
---

# Round corners and shadows

Two properties that make boxes look modern:

```css
.photo {
  border-radius: 8px;   /* round corners */
}

.button {
  border-radius: 999px; /* fully round ends, like a pill */
}

.popup {
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
}
```

`box-shadow` has four parts: **sideways** (0), **down** (2px), **blur** (6px), and a
**colour**. `rgba(0, 0, 0, 0.3)` means black at 30% strength: a soft shadow.

Play with the numbers in the preview: a bigger blur makes a softer shadow.
