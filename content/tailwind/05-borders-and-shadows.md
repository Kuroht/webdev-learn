---
id: tailwind-borders-and-shadows
title: Borders and shadows
track: tailwind
order: 5
challenge:
  tailwind: true
  instructions: Give the card a border, the border colour border-gray-300, rounded-xl corners and a shadow-lg shadow.
  files:
    index.html: |
      <body class="p-8">
        <div class="p-6">
          <h2 class="font-bold">Weekly report</h2>
          <p>Everything is going well.</p>
        </div>
      </body>
  checks:
    - type: style
      selector: body > div
      property: border-top-width
      value: 1px
      label: The card has a border
      message: Add the class border (a 1px border).
    - type: has-class
      selector: body > div
      class: border-gray-300
      message: Add border-gray-300 for a light grey border.
    - type: style
      selector: body > div
      property: border-top-left-radius
      value: 12px
      label: The corners are round (rounded-xl)
      message: Add rounded-xl.
    - type: has-class
      selector: body > div
      class: shadow-lg
      message: Add shadow-lg.
  hints:
    - border adds the border, border-gray-300 sets its colour. You need both.
    - "class=\"p-6 border border-gray-300 rounded-xl shadow-lg\""
  solution:
    index.html: |
      <body class="p-8">
        <div class="p-6 border border-gray-300 rounded-xl shadow-lg">
          <h2 class="font-bold">Weekly report</h2>
          <p>Everything is going well.</p>
        </div>
      </body>
---

# Borders and shadows

- `border` - a 1px border. `border-2`, `border-4` - thicker.
- `border-gray-300` - the border's colour (any colour works).
- `rounded`, `rounded-lg`, `rounded-xl`, `rounded-full` - rounder and rounder corners.
- `shadow`, `shadow-md`, `shadow-lg`, `shadow-xl` - bigger and bigger shadows.

```html
<img class="rounded-full border-4 border-white shadow-md" src="me.jpg" alt="Me">
```

Tip: subtle is usually better. A light border **or** a soft shadow is often
enough; you rarely need both strong.
