---
id: tailwind-flex
title: Side by side with flex
track: tailwind
order: 7
challenge:
  tailwind: true
  instructions: Put the three links side by side with flex, with a gap-4 space between them.
  files:
    index.html: |
      <body class="p-8">
        <nav class="">
          <a href="#home" class="text-blue-600">Home</a>
          <a href="#blog" class="text-blue-600">Blog</a>
          <a href="#about" class="text-blue-600">About</a>
        </nav>
      </body>
  checks:
    - type: has-class
      selector: nav
      class: flex
      message: Add flex to the nav's class.
    - type: style
      selector: nav
      label: "The links are side by side"
      property: display
      value: flex
    - type: has-class
      selector: nav
      class: gap-4
      message: Add gap-4 for space between the links.
    - type: style
      selector: nav
      label: "There is 16px of space between the links"
      property: column-gap
      value: 16px
      message: gap-4 should give 16px of space. Check the spelling.
  hints:
    - flex goes on the parent (the nav), not on the links.
    - "The nav needs both classes - class=\"flex gap-4\""
  solution:
    index.html: |
      <body class="p-8">
        <nav class="flex gap-4">
          <a href="#home" class="text-blue-600">Home</a>
          <a href="#blog" class="text-blue-600">Blog</a>
          <a href="#about" class="text-blue-600">About</a>
        </nav>
      </body>
---

# Side by side with flex

By default, many elements stack on top of each other. **Flex** puts the
children of an element **in a row**:

```html
<div class="flex gap-2">
  <button>One</button>
  <button>Two</button>
</div>
```

- `flex` goes on the **parent**. Its children line up side by side.
- `gap-2` adds space **between** the children (8px). `gap-4` is 16px.
- `flex-col` stacks them in a column instead.
- `justify-center` centres them; `justify-between` spreads them out.

Flex is how most menus, toolbars and card rows are built.
