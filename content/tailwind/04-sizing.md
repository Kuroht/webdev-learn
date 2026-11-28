---
id: tailwind-sizing
title: Width, height and centring
track: tailwind
order: 4
challenge:
  tailwind: true
  instructions: Make the box 256px wide (w-64) and 128px tall (h-32), and centre it with mx-auto.
  files:
    index.html: |
      <body class="p-8">
        <div class="bg-teal-200">I'm a box</div>
      </body>
  checks:
    - type: style
      selector: body > div
      property: width
      value: 256px
      label: The box is 256px wide (w-64)
      message: Add w-64 to the div's class.
    - type: style
      selector: body > div
      property: height
      value: 128px
      label: The box is 128px tall (h-32)
      message: Add h-32.
    - type: has-class
      selector: body > div
      class: mx-auto
      label: The box is centred (mx-auto)
      message: Add mx-auto - automatic margin left and right centres it.
  hints:
    - The size numbers are steps of 4px - w-64 is 64 × 4 = 256px.
    - "class=\"bg-teal-200 w-64 h-32 mx-auto\""
  solution:
    index.html: |
      <body class="p-8">
        <div class="bg-teal-200 w-64 h-32 mx-auto">I'm a box</div>
      </body>
---

# Width, height and centring

- `w-64` - width. The number is a step of 4px: `w-16` is 64px, `w-64` is 256px.
- `h-32` - height, same steps.
- `w-full` - 100% wide. `w-1/2` - half as wide as the parent.
- `max-w-md` - "never wider than medium" (28rem). Great for readable text.
- `mx-auto` - automatic margin left and right: **centres** a box that has a width.

```html
<div class="max-w-md mx-auto">
  A centred column, not too wide to read.
</div>
```
