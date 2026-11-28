---
id: tailwind-spacing
title: Backgrounds, padding and corners
track: tailwind
order: 3
challenge:
  tailwind: true
  instructions: Turn the div into a card - a bg-yellow-100 background, p-4 padding and rounded-lg corners.
  files:
    index.html: |
      <body class="p-8">
        <div class="">
          <h2 class="font-bold">Tip of the day</h2>
          <p>Take a short break every hour.</p>
        </div>
      </body>
  checks:
    - type: has-class
      selector: div
      class: bg-yellow-100
      message: Add bg-yellow-100 to the div's class.
    - type: has-class
      selector: div
      class: p-4
      message: Add p-4 for padding (space inside the card).
    - type: style
      selector: div
      label: "The card has 16px of padding"
      property: padding-top
      value: 16px
      message: p-4 should give 16px of padding. Check the spelling.
    - type: has-class
      selector: div
      class: rounded-lg
      message: Add rounded-lg for round corners.
  hints:
    - "bg- is for backgrounds - bg-yellow-100"
    - "p- is for padding - p-4 means 16px on every side (each step is 4px)"
  solution:
    index.html: |
      <body class="p-8">
        <div class="bg-yellow-100 p-4 rounded-lg">
          <h2 class="font-bold">Tip of the day</h2>
          <p>Take a short break every hour.</p>
        </div>
      </body>
---

# Backgrounds, padding and corners

Some of the most used Tailwind classes:

- `bg-green-200` - a light green **background**
- `p-4` - **padding** on every side. The number is a step: `p-1` is 4px, `p-2` is 8px, `p-4` is 16px.
- `px-4` / `py-2` - padding only left and right (x) / top and bottom (y)
- `m-4` - **margin**: space *outside* the element
- `rounded-lg` - **round corners** (`rounded`, `rounded-lg`, `rounded-full` …)

```html
<div class="bg-green-200 p-4 rounded-lg">I'm a card!</div>
```
