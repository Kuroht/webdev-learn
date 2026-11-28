---
id: css-units
title: Sizes - px, rem and %
track: css
order: 8
challenge:
  instructions: Make the heading 2rem big, and make the .box 50% wide.
  files:
    index.html: |
      <body>
        <h1>Big title</h1>
        <div class="box">I'm half as wide as the page</div>
      </body>
    style.css: |
      h1 {

      }

      .box {
        background-color: lightgreen;
        padding: 10px;
      }
  readonly:
    - index.html
  checks:
    - type: style
      selector: h1
      property: font-size
      value: 2rem
      label: The heading is 2rem (32px)
      message: "Inside h1 { }, add - font-size: 2rem;"
    - type: style
      selector: .box
      property: width
      value: 50%
      label: The box is half the page wide
      message: "Inside .box { }, add - width: 50%;"
  hints:
    - 1rem is the normal text size (16px), so 2rem is twice as big.
    - "% is a part of the parent's width - width: 50%;"
  solution:
    style.css: |
      h1 {
        font-size: 2rem;
      }

      .box {
        background-color: lightgreen;
        padding: 10px;
        width: 50%;
      }
---

# Sizes - px, rem and %

CSS has several **units** for sizes:

- `px` - pixels, a fixed size. `16px` is normal text.
- `rem` - "times the normal text size". `1rem` = 16px, `2rem` = 32px, `0.5rem` = 8px.
- `%` - a part of the **parent**: `width: 50%` is half as wide as the box it's in.

```css
h1   { font-size: 2.5rem; }  /* 2.5 × normal text */
.img { width: 100%; }        /* as wide as its parent */
```

Why `rem`? If someone sets a bigger text size in their browser (to read more easily),
everything in `rem` grows with it. Sizes in `px` don't.

Try making the window narrower: the box stays half as wide.
