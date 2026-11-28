---
id: css-project-card
title: "Project: a profile card"
track: css
order: 16
challenge:
  instructions: Style the profile card - at most 300px wide, 24px padding, 12px round corners, a shadow, the two buttons side by side with an 8px gap, and a hover colour for the buttons.
  files:
    index.html: |
      <body>
        <div class="card">
          <h2 class="name">Ana Silva</h2>
          <p class="job">Web developer</p>
          <div class="actions">
            <button>Follow</button>
            <button>Message</button>
          </div>
        </div>
      </body>
    style.css: |
      /* Style the card! Use everything from the CSS track. */

  readonly:
    - index.html
  checks:
    - type: style
      selector: .card
      property: max-width
      value: 300px
      label: The card is at most 300px wide
    - type: style
      selector: .card
      property: padding-top
      value: 24px
      label: The card has 24px of padding
    - type: style
      selector: .card
      property: border-top-left-radius
      value: 12px
      label: The card has 12px round corners
    - type: custom
      code: "return getComputedStyle(document.querySelector('.card')).boxShadow !== 'none'"
      label: The card has a shadow
    - type: style
      selector: .actions
      property: display
      value: flex
      label: The buttons are side by side
    - type: style
      selector: .actions
      property: column-gap
      value: 8px
      label: There is 8px between the buttons
    - type: custom
      code: "return Array.from(document.styleSheets).some(sheet => Array.from(sheet.cssRules).some(rule => (rule.selectorText || '').includes('button:hover')))"
      label: The buttons change on hover
  hints:
    - Do one check at a time, and watch them turn green.
    - "max-width: 300px keeps the card from getting too wide, but lets it shrink on small screens."
  solution:
    style.css: |
      .card {
        max-width: 300px;
        padding: 24px;
        border-radius: 12px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
      }

      .actions {
        display: flex;
        gap: 8px;
      }

      button:hover {
        background-color: lightblue;
      }
---

# Project: a profile card

Cards are everywhere: profiles, products, blog posts. Build one with everything
from this track.

The HTML is ready (and locked). In `style.css`, give the card:

- `max-width: 300px` - never wider than 300px
- `24px` of padding and `12px` round corners
- a shadow (any shadow you like!)
- the two buttons side by side (flexbox) with an `8px` gap
- a hover colour for the buttons

After the checks pass, make it **yours**: colours, fonts, a CSS variable for
your brand colour…
