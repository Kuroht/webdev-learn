---
id: tailwind-grid
title: Grids
track: tailwind
order: 8
challenge:
  tailwind: true
  instructions: Turn the outer div into a grid with 3 columns (grid grid-cols-3) and a gap-4 space between the boxes.
  files:
    index.html: |
      <body class="p-8">
        <div class="">
          <div class="bg-pink-200 p-4">1</div>
          <div class="bg-pink-200 p-4">2</div>
          <div class="bg-pink-200 p-4">3</div>
          <div class="bg-pink-200 p-4">4</div>
          <div class="bg-pink-200 p-4">5</div>
          <div class="bg-pink-200 p-4">6</div>
        </div>
      </body>
  checks:
    - type: style
      selector: body > div
      property: display
      value: grid
      label: The boxes are in a grid
      message: Add grid to the outer div's class.
    - type: has-class
      selector: body > div
      class: grid-cols-3
      label: The grid has 3 columns
      message: Add grid-cols-3.
    - type: has-class
      selector: body > div
      class: gap-4
      label: There is space between the boxes
      message: Add gap-4.
  hints:
    - The classes go on the OUTER div (the one around the 6 boxes).
    - "class=\"grid grid-cols-3 gap-4\""
  solution:
    index.html: |
      <body class="p-8">
        <div class="grid grid-cols-3 gap-4">
          <div class="bg-pink-200 p-4">1</div>
          <div class="bg-pink-200 p-4">2</div>
          <div class="bg-pink-200 p-4">3</div>
          <div class="bg-pink-200 p-4">4</div>
          <div class="bg-pink-200 p-4">5</div>
          <div class="bg-pink-200 p-4">6</div>
        </div>
      </body>
---

# Grids

A **grid** puts things in rows **and** columns, like a photo gallery or a
calendar.

```html
<div class="grid grid-cols-2 gap-2">
  <div>A</div>
  <div>B</div>
  <div>C</div>
  <div>D</div>
</div>
```

- `grid` goes on the parent.
- `grid-cols-2` makes 2 columns. The children fill them in, row by row.
- `gap-2` adds space between the cells.

Try changing `grid-cols-3` to `grid-cols-2` or `grid-cols-6` and watch the preview.
