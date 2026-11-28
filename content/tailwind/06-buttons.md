---
id: tailwind-buttons
title: A real button
track: tailwind
order: 6
challenge:
  tailwind: true
  instructions: Style the button - bg-blue-600, text-white, px-4, py-2 and rounded-lg. Make it darker on hover with hover:bg-blue-700.
  files:
    index.html: |
      <body class="p-8">
        <button class="">Save</button>
      </body>
  checks:
    - type: has-class
      selector: button
      class: bg-blue-600
      message: Add bg-blue-600 for a blue background.
    - type: has-class
      selector: button
      class: text-white
      message: Add text-white so the text is readable on blue.
    - type: style
      selector: button
      property: padding-left
      value: 16px
      label: The button has 16px of space left and right
      message: Add px-4 (padding on the x axis - left and right).
    - type: has-class
      selector: button
      class: rounded-lg
      message: Add rounded-lg for round corners.
    - type: has-class
      selector: button
      class: hover:bg-blue-700
      message: Add hover:bg-blue-700 - it only applies while the mouse is over the button.
  hints:
    - All the classes go inside class="" on the button, separated by spaces.
    - "The finished button - <button class=\"bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700\">"
  solution:
    index.html: |
      <body class="p-8">
        <button class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Save</button>
      </body>
---

# A real button

Buttons need a few things to look clickable: a colour, readable text, some space
inside, and a change when the mouse goes over them.

```html
<button class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
  Buy now
</button>
```

- `px-4` adds space left and right, `py-2` top and bottom.
- `hover:` in front of a class means "only while the mouse is over it".
  So `hover:bg-green-700` makes the button a bit darker on hover.

Try it: move your mouse over the button in the preview!

`hover:` works with almost any class: `hover:underline`, `hover:text-red-500`…
