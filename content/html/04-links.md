---
id: html-links
title: Links
track: html
order: 4
challenge:
  instructions: Add a link with the text "Learn more" that goes to https://developer.mozilla.org
  files:
    index.html: |
      <body>
        <h1>My favourite websites</h1>
        <!-- add your link below -->

      </body>
  checks:
    - type: element-exists
      selector: a
      message: Your page needs a link. Links start with <a and end with </a>.
    - type: attribute
      selector: a
      name: href
      value: https://developer.mozilla.org
      message: The link's href should be exactly https://developer.mozilla.org
    - type: element-text
      selector: a
      text: Learn more
      message: The words between <a ...> and </a> should be "Learn more".
  hints:
    - A link looks like this - <a href="https://example.com">Click me</a>
    - The address goes inside the quotes after href=, and the text goes between > and </a>.
  solution:
    index.html: |
      <body>
        <h1>My favourite websites</h1>
        <a href="https://developer.mozilla.org">Learn more</a>
      </body>
---

# Links

Links are what make the web a *web*: they connect pages together.

```html
<a href="https://example.com">Visit Example</a>
```

- `<a>` is the link tag ("a" stands for *anchor*).
- `href` is an **attribute**: extra information written inside the opening tag.
  It says where the link goes.
- `Visit Example` is the text the user clicks.

In the preview, links don't open. Instead, the console tells you where they would go.
