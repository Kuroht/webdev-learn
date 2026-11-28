---
id: html-page-structure
title: Page structure
track: html
order: 8
challenge:
  instructions: Replace the three plain <div>s with <header>, <main> and <footer>.
  files:
    index.html: |
      <body>
        <div>
          <h1>My blog</h1>
        </div>
        <div>
          <p>Welcome to my blog about cooking.</p>
        </div>
        <div>
          <p>Made by me, 2025</p>
        </div>
      </body>
  checks:
    - type: element-exists
      selector: header h1
      label: The title is in a <header>
      message: Change the first <div> (and its </div>) into <header> … </header>.
    - type: element-exists
      selector: main p
      label: The content is in <main>
      message: Change the second <div> into <main> … </main>.
    - type: element-exists
      selector: footer p
      label: The bottom part is in a <footer>
      message: Change the third <div> into <footer> … </footer>.
    - type: element-exists
      selector: div
      count: 0
      label: No plain <div>s are left
      message: Don't forget the closing tags - </div> becomes </header>, </main> or </footer>.
  hints:
    - Change both the opening and the closing tag - <div> … </div> becomes <header> … </header>.
    - The order is header (top), main (middle), footer (bottom).
  solution:
    index.html: |
      <body>
        <header>
          <h1>My blog</h1>
        </header>
        <main>
          <p>Welcome to my blog about cooking.</p>
        </main>
        <footer>
          <p>Made by me, 2025</p>
        </footer>
      </body>
---

# Page structure

Most pages have the same three parts. HTML has a tag for each:

```html
<header>  <!-- the top: logo, title, menu -->
<main>    <!-- the main content -->
<footer>  <!-- the bottom: copyright, contact links -->
```

They look exactly like `<div>`s. So why use them?

- They tell **browsers, search engines and screen readers** what each part *is*.
- They make your HTML easier to read for **you**.

Tags that say what something *means* are called **semantic** tags.
Others: `<nav>` (a menu), `<section>`, `<article>`, `<aside>`.
