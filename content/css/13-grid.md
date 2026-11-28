---
id: css-grid
title: CSS grid
track: css
order: 13
challenge:
  instructions: "Make the .gallery a grid with 3 equal columns and a 10px gap."
  files:
    index.html: |
      <body>
        <div class="gallery">
          <div>1</div>
          <div>2</div>
          <div>3</div>
          <div>4</div>
          <div>5</div>
          <div>6</div>
        </div>
      </body>
    style.css: |
      .gallery div {
        background-color: pink;
        padding: 20px;
      }

      .gallery {

      }
  readonly:
    - index.html
  checks:
    - type: style
      selector: .gallery
      property: display
      value: grid
      label: The gallery is a grid
      message: "Add - display: grid;"
    - type: custom
      code: "return getComputedStyle(document.querySelector('.gallery')).gridTemplateColumns.split(' ').length === 3"
      label: The grid has 3 columns
      message: "Add - grid-template-columns: repeat(3, 1fr);"
    - type: style
      selector: .gallery
      property: column-gap
      value: 10px
      label: There is 10px of space between the boxes
      message: "Add - gap: 10px;"
  hints:
    - "1fr means \"one share of the free space\". repeat(3, 1fr) is the same as 1fr 1fr 1fr."
    - "You need - display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;"
  solution:
    style.css: |
      .gallery div {
        background-color: pink;
        padding: 20px;
      }

      .gallery {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }
---

# CSS grid

**Flexbox** lines things up in one row. **Grid** makes rows **and** columns.

```css
.board {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
```

- `display: grid` goes on the parent.
- `grid-template-columns` says how many columns, and how wide.
  `repeat(4, 1fr)` = 4 columns of equal width (`1fr` = one share of the space).
- The children fill the grid row by row, by themselves.

You can also mix sizes: `grid-template-columns: 200px 1fr` makes a fixed sidebar
and a column that takes the rest.
