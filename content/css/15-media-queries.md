---
id: css-media-queries
title: Small screens - media queries
track: css
order: 15
challenge:
  instructions: "Add a media query for screens up to 600px wide, that changes .row to flex-direction: column."
  files:
    index.html: |
      <body>
        <div class="row">
          <div class="box">A</div>
          <div class="box">B</div>
        </div>
      </body>
    style.css: |
      .row {
        display: flex;
        gap: 8px;
      }

      .box {
        background-color: lightblue;
        padding: 20px;
        flex: 1;
      }

      /* On small screens (600px wide or less), stack the boxes */

  readonly:
    - index.html
  checks:
    - type: custom
      code: "return Array.from(document.styleSheets).some(sheet => Array.from(sheet.cssRules).some(rule => rule.media && rule.conditionText.replace(/ /g, '').includes('max-width:600px')))"
      label: There is a media query for screens up to 600px
      message: "Add - @media (max-width: 600px) { … }"
    - type: custom
      code: "return Array.from(document.styleSheets).some(sheet => Array.from(sheet.cssRules).some(rule => rule.media && rule.cssText.includes('.row') && rule.cssText.includes('flex-direction: column')))"
      label: Inside it, the boxes are stacked
      message: "Inside the media query, add - .row { flex-direction: column; }"
  hints:
    - "A media query looks like this - @media (max-width: 600px) { …rules… }"
    - "Inside it, write a normal rule - .row { flex-direction: column; }"
  solution:
    style.css: |
      .row {
        display: flex;
        gap: 8px;
      }

      .box {
        background-color: lightblue;
        padding: 20px;
        flex: 1;
      }

      /* On small screens (600px wide or less), stack the boxes */
      @media (max-width: 600px) {
        .row {
          flex-direction: column;
        }
      }
---

# Small screens - media queries

Phones are narrow. A row of boxes that looks great on a laptop can be squashed on a
phone. **Media queries** let you change styles for small screens:

```css
.menu {
  display: flex;
}

@media (max-width: 600px) {
  .menu {
    flex-direction: column;  /* stack the items on small screens */
  }
}
```

The rules inside `@media (max-width: 600px) { … }` only apply when the screen is
**600px wide or less**.

Try it: use the **Full / Tablet / Phone** buttons above the preview and watch it change.
Building for phones first and then adding rules for big screens is called
**responsive design**.
