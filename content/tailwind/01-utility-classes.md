---
id: tailwind-utility-classes
title: Utility classes
track: tailwind
order: 1
challenge:
  tailwind: true
  instructions: Make the heading red with text-red-500, and big with text-4xl.
  files:
    index.html: |
      <body>
        <h1 class="">Hello Tailwind</h1>
        <p>Tailwind styles things with classes.</p>
      </body>
  checks:
    - type: has-class
      selector: h1
      class: text-red-500
      message: Add text-red-500 inside the quotes of class="".
    - type: has-class
      selector: h1
      class: text-4xl
      message: Add text-4xl too. Separate classes with a space.
    - type: style
      selector: h1
      property: font-size
      value: 36px
      message: text-4xl should make the heading 36px big. Check the spelling.
  hints:
    - Classes go inside class="", separated by spaces.
    - "The finished tag looks like this - <h1 class=\"text-red-500 text-4xl\">"
  solution:
    index.html: |
      <body>
        <h1 class="text-red-500 text-4xl">Hello Tailwind</h1>
        <p>Tailwind styles things with classes.</p>
      </body>
---

# Utility classes

With plain CSS, you write rules in a separate file. With **Tailwind**, you style
things by adding small **classes** right in the HTML:

```html
<p class="text-blue-600 text-xl font-bold">Hi!</p>
```

Each class does one small thing:

- `text-blue-600` - blue text (`600` is how dark: from `50` light to `950` dark)
- `text-xl` - bigger text (sizes go `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl` … `text-9xl`)
- `font-bold` - bold text

You mix and match classes until it looks right.
