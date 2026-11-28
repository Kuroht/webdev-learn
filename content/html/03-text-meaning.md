---
id: html-text-meaning
title: Important and emphasised text
track: html
order: 3
challenge:
  instructions: Wrap the word "never" in <strong>, and the word "really" in <em>.
  files:
    index.html: |
      <body>
        <p>You should never share your password.</p>
        <p>This cake is really good!</p>
      </body>
  checks:
    - type: element-text
      selector: strong
      text: never
      label: '"never" is marked as important'
      message: "Write <strong>never</strong>"
    - type: element-text
      selector: em
      text: really
      label: '"really" is emphasised'
      message: "Write <em>really</em>"
  hints:
    - Tags can go around a single word, in the middle of a sentence.
    - "You should <strong>never</strong> share your password."
  solution:
    index.html: |
      <body>
        <p>You should <strong>never</strong> share your password.</p>
        <p>This cake is <em>really</em> good!</p>
      </body>
---

# Important and emphasised text

Tags can go **inside** a sentence, around just a few words:

```html
<p>Please <strong>do not</strong> touch the wet paint.</p>
<p>I <em>love</em> this song.</p>
```

- `<strong>` means **important**. Browsers show it in bold.
- `<em>` means **emphasis** (said with stress). Browsers show it in italics.

There are also `<b>` and `<i>`, which only change the look.
`<strong>` and `<em>` are better: they also say what the text *means*,
so screen readers can say it differently.
