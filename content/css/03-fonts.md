---
id: css-fonts
title: Fonts and readable text
track: css
order: 3
challenge:
  instructions: "Use the font Arial, sans-serif for the whole page (body), give paragraphs a line-height of 1.5, and make the heading uppercase."
  files:
    index.html: |
      <body>
        <h1>The Daily News</h1>
        <p>Today it is sunny in most of the country. In the afternoon some clouds
        will arrive from the west, but it will stay dry until the evening.</p>
      </body>
    style.css: |
      body {

      }

      p {

      }

      h1 {

      }
  readonly:
    - index.html
  checks:
    - type: style
      selector: body
      property: font-family
      value: Arial, sans-serif
      label: The page uses Arial
      message: "Inside body { }, add - font-family: Arial, sans-serif;"
    - type: style
      selector: p
      property: line-height
      value: "1.5"
      label: Lines have room to breathe (1.5)
      message: "Inside p { }, add - line-height: 1.5;"
    - type: style
      selector: h1
      property: text-transform
      value: uppercase
      label: The heading is in capital letters
      message: "Inside h1 { }, add - text-transform: uppercase;"
  hints:
    - font-family can list backups - if Arial is missing, the browser uses any sans-serif font.
    - line-height 1.5 means each line is 1.5 times as tall as the text.
  solution:
    style.css: |
      body {
        font-family: Arial, sans-serif;
      }

      p {
        line-height: 1.5;
      }

      h1 {
        text-transform: uppercase;
      }
---

# Fonts and readable text

```css
body {
  font-family: Georgia, serif;
}

p {
  line-height: 1.6;
}

h2 {
  text-transform: uppercase;
  letter-spacing: 2px;
}
```

- `font-family` - the typeface. List a few, separated by commas: the browser uses the
  first one it has. End with `serif` or `sans-serif` as a safe backup.
- Setting it on `body` changes the **whole page**, because text styles are passed
  down to everything inside (this is called **inheritance**).
- `line-height` - space between lines. Around 1.5 is much easier to read.
- `text-transform: uppercase` - capital letters, without retyping the text.
