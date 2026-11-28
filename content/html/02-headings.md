---
id: html-headings
title: Headings
track: html
order: 2
challenge:
  instructions: Add a big heading that says "Hello world".
  files:
    index.html: |
      <body>
        <!-- write your heading here -->

        <p>This page has a heading above me.</p>
      </body>
  checks:
    - type: element-exists
      selector: h1
      message: Your page needs an <h1> heading.
    - type: element-text
      selector: h1
      text: Hello world
      message: The heading should say "Hello world".
  hints:
    - Headings are written like this - <h1>My title</h1>
    - Put the heading above the paragraph, between <body> and </body>.
  solution:
    index.html: |
      <body>
        <h1>Hello world</h1>
        <p>This page has a heading above me.</p>
      </body>
---

# Headings

Headings are the titles on a page. HTML has six sizes, from `<h1>` (the biggest)
to `<h6>` (the smallest).

```html
<h1>My blog</h1>
<h2>Today's post</h2>
```

Use `<h1>` for the main title of the page. Most pages have only **one** `<h1>`.
