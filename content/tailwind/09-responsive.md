---
id: tailwind-responsive
title: Phones and big screens
track: tailwind
order: 9
challenge:
  tailwind: true
  instructions: Stack the boxes on small screens (flex-col), and put them side by side on medium screens and up (md:flex-row).
  files:
    index.html: |
      <body class="p-8">
        <div class="flex gap-4">
          <div class="bg-amber-200 p-4">One</div>
          <div class="bg-amber-200 p-4">Two</div>
          <div class="bg-amber-200 p-4">Three</div>
        </div>
      </body>
  checks:
    - type: has-class
      selector: body > div
      class: flex-col
      label: Stacked on small screens (flex-col)
      message: Add flex-col to the outer div.
    - type: has-class
      selector: body > div
      class: md:flex-row
      label: Side by side on medium screens and up (md:flex-row)
      message: Add md:flex-row.
  hints:
    - Classes without a prefix apply to all screens. md: classes only apply from 768px wide.
    - "class=\"flex flex-col md:flex-row gap-4\""
  solution:
    index.html: |
      <body class="p-8">
        <div class="flex flex-col md:flex-row gap-4">
          <div class="bg-amber-200 p-4">One</div>
          <div class="bg-amber-200 p-4">Two</div>
          <div class="bg-amber-200 p-4">Three</div>
        </div>
      </body>
---

# Phones and big screens

Tailwind is **mobile first**: normal classes are for every screen, including phones.
Add a **prefix** to change things on bigger screens:

```html
<div class="text-sm md:text-base lg:text-lg">…</div>
```

- `sm:` - from 640px wide
- `md:` - from 768px wide (tablets)
- `lg:` - from 1024px wide (laptops)

So `flex-col md:flex-row` means: "a column on phones, a row from tablets up".

Try it: click **Phone** and **Tablet** above the preview and watch the boxes switch
between stacked and side by side.
