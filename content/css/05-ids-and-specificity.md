---
id: css-ids-and-specificity
title: Ids and which rule wins
track: css
order: 5
challenge:
  instructions: "All headings are blue. Add a rule for #special that makes only that heading purple."
  files:
    index.html: |
      <body>
        <h1>Normal title</h1>
        <h1 id="special">Special title</h1>
      </body>
    style.css: |
      h1 {
        color: blue;
      }

      /* Make #special purple here */

  readonly:
    - index.html
  checks:
    - type: style
      selector: "#special"
      property: color
      value: purple
      label: The special title is purple
      message: "Add - #special { color: purple; }"
    - type: style
      selector: "h1:not(#special)"
      property: color
      value: blue
      label: The normal title stays blue
      message: Keep the h1 rule as it is.
  hints:
    - "An id selector starts with # - #special"
    - Both rules set color, but the id rule is more specific, so it wins.
  solution:
    style.css: |
      h1 {
        color: blue;
      }

      #special {
        color: purple;
      }
---

# Ids and which rule wins

You can select **one** element by its `id` with a `#`:

```css
#logo {
  width: 120px;
}
```

What if two rules set the same thing on the same element?

```css
p        { color: black; }   /* every paragraph   */
.warning { color: orange; }  /* paragraphs with class="warning" */
#alert   { color: red; }     /* the one with id="alert" */
```

The **more specific** rule wins:

1. `#id` beats `.class`
2. `.class` beats a tag like `p`
3. If they're equally specific, the rule written **last** wins.

Tip: most developers use classes for styling, and save ids for links (`#contact`)
and JavaScript.
