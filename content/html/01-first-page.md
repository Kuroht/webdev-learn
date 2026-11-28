---
id: html-first-page
title: Your first web page
track: html
order: 1
challenge:
  instructions: Add a paragraph that says "I am learning HTML".
  files:
    index.html: |
      <body>
        <!-- write your paragraph below this line -->

      </body>
  checks:
    - type: element-exists
      selector: p
      message: Your page needs a paragraph. Paragraphs start with <p> and end with </p>.
    - type: element-text
      selector: p
      text: I am learning HTML
      message: The paragraph should say "I am learning HTML".
  hints:
    - A paragraph looks like this - <p>Some text</p>
    - Write the paragraph between <body> and </body>.
  solution:
    index.html: |
      <body>
        <p>I am learning HTML</p>
      </body>
---

# Your first web page

Every web page is written in **HTML**. HTML tells the browser *what* is on the page:
a title, some text, a picture, a button…

You write HTML with **tags**. A tag is a word between `<` and `>`.
Most tags come in pairs: an **opening** tag and a **closing** tag with a `/`.

```html
<p>Hello!</p>
```

- `<p>` opens a paragraph.
- `Hello!` is the text inside it.
- `</p>` closes the paragraph.

Everything you see on the page goes inside `<body>` … `</body>`.
