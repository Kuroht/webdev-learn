---
id: css-position
title: Positioning a badge
track: css
order: 14
challenge:
  instructions: Pin the "New" badge to the card's top-right corner - .card gets position relative, .badge gets position absolute with top 0 and right 0.
  files:
    index.html: |
      <body>
        <div class="card">
          <span class="badge">New</span>
          <p>A great product.</p>
        </div>
      </body>
    style.css: |
      .card {
        border: 1px solid gray;
        padding: 24px;
        margin: 20px;
      }

      .badge {
        background-color: red;
        color: white;
        padding: 4px 8px;
      }
  readonly:
    - index.html
  checks:
    - type: style
      selector: .card
      property: position
      value: relative
      label: The card is the badge's anchor (relative)
      message: "Inside .card { }, add - position: relative;"
    - type: style
      selector: .badge
      property: position
      value: absolute
      label: The badge is taken out of the normal flow (absolute)
      message: "Inside .badge { }, add - position: absolute;"
    - type: style
      selector: .badge
      property: top
      value: 0px
      label: The badge is at the top
      message: "Add - top: 0;"
    - type: style
      selector: .badge
      property: right
      value: 0px
      label: The badge is on the right
      message: "Add - right: 0;"
  hints:
    - position absolute places an element relative to the nearest parent that has position relative.
    - "The badge needs three more lines - position: absolute; top: 0; right: 0;"
  solution:
    style.css: |
      .card {
        border: 1px solid gray;
        padding: 24px;
        margin: 20px;
        position: relative;
      }

      .badge {
        background-color: red;
        color: white;
        padding: 4px 8px;
        position: absolute;
        top: 0;
        right: 0;
      }
---

# Positioning a badge

Normally, elements sit one after another. **Positioning** lets you place one
exactly where you want, on top of others.

```css
.photo {
  position: relative;  /* "measure from me" */
}

.close-button {
  position: absolute;  /* take me out of the normal flow */
  top: 8px;            /* 8px from the parent's top */
  right: 8px;          /* 8px from the parent's right */
}
```

The pattern to remember: **parent `relative`, child `absolute`**.
Then `top`, `right`, `bottom` and `left` say how far from each edge of the parent.

Used for: badges, close buttons, labels on photos, little notification dots.
