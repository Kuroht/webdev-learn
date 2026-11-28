---
id: css-text
title: Text size and alignment
track: css
order: 2
challenge:
  instructions: Center the heading, and make the paragraph text 20px big.
  files:
    index.html: |
      <body>
        <h1>My recipe</h1>
        <p>Mix the flour and the eggs.</p>
      </body>
    style.css: |
      h1 {

      }

      p {

      }
  readonly:
    - index.html
  checks:
    - type: style
      selector: h1
      property: text-align
      value: center
      message: "Inside h1 { }, add - text-align: center;"
    - type: style
      selector: p
      property: font-size
      value: 20px
      message: "Inside p { }, add - font-size: 20px;"
  hints:
    - text-align moves text left, right or to the center.
    - font-size sets how big text is. px means pixels (tiny dots on the screen).
  solution:
    style.css: |
      h1 {
        text-align: center;
      }

      p {
        font-size: 20px;
      }
---

# Text size and alignment

Two very useful text properties:

```css
h1 {
  text-align: center;
}

p {
  font-size: 18px;
}
```

- `text-align` can be `left`, `center` or `right`.
- `font-size` is how big the letters are. `16px` is the normal size on most websites.

One rule can have many lines. Each line is one property and ends with `;`.
