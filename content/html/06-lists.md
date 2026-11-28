---
id: html-lists
title: Lists
track: html
order: 6
challenge:
  instructions: Make a bulleted list with three items - Milk, Bread and Eggs.
  files:
    index.html: |
      <body>
        <h1>My shopping list</h1>
        <!-- make your list below this line -->

      </body>
  checks:
    - type: element-exists
      selector: ul
      message: A bulleted list starts with <ul> and ends with </ul>.
    - type: element-exists
      selector: ul li
      count: 3
      label: The list has 3 items
      message: Put three <li> items inside the <ul>.
    - type: element-text
      selector: li
      text: Bread
      label: One item says "Bread"
      message: The items should be Milk, Bread and Eggs.
  hints:
    - "<ul> is the list. Each item inside it is an <li>."
    - "The first item looks like this - <li>Milk</li>"
  solution:
    index.html: |
      <body>
        <h1>My shopping list</h1>
        <ul>
          <li>Milk</li>
          <li>Bread</li>
          <li>Eggs</li>
        </ul>
      </body>
---

# Lists

Lists are everywhere on the web: menus, steps in a recipe, search results…

```html
<ul>
  <li>Red</li>
  <li>Green</li>
  <li>Blue</li>
</ul>
```

- `<ul>` means **unordered list**: each item gets a bullet point.
- `<li>` means **list item**. Every item needs its own `<li>`.
- Want numbers instead of bullets? Use `<ol>` (**ordered list**) instead of `<ul>`.

Items go **inside** the list: the `<li>` tags sit between `<ul>` and `</ul>`.
