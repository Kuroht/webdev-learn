---
id: tailwind-project-pricing-card
title: "Project: a pricing card"
track: tailwind
order: 11
challenge:
  tailwind: true
  instructions: Style the pricing card - see the list in the lesson. Every element has an id, so you know which one is which.
  files:
    index.html: |
      <body class="bg-gray-100 p-8">
        <div id="card" class="">
          <h2 id="plan" class="">Pro plan</h2>
          <p id="price" class="">9 €</p>
          <ul id="features" class="">
            <li>Unlimited projects</li>
            <li>Dark mode</li>
            <li>Friendly support</li>
          </ul>
          <button id="buy" class="">Buy now</button>
        </div>
      </body>
  checks:
    - type: has-class
      selector: "#card"
      class: max-w-sm
      label: The card is not too wide (max-w-sm)
    - type: has-class
      selector: "#card"
      class: mx-auto
      label: The card is centred (mx-auto)
    - type: style
      selector: "#card"
      property: background-color
      value: white
      label: The card is white (bg-white)
    - type: has-class
      selector: "#card"
      class: shadow-lg
      label: The card has a shadow (shadow-lg)
    - type: style
      selector: "#price"
      property: font-size
      value: 36px
      label: The price is big (text-4xl)
    - type: has-class
      selector: "#buy"
      class: w-full
      label: The button is full width (w-full)
    - type: has-class
      selector: "#buy"
      class: hover:bg-indigo-700
      label: The button gets darker on hover
  hints:
    - Start with the card, then the price, then the button.
    - "The button could be - class=\"w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg\""
  solution:
    index.html: |
      <body class="bg-gray-100 p-8">
        <div id="card" class="max-w-sm mx-auto bg-white p-6 rounded-2xl shadow-lg">
          <h2 id="plan" class="text-xl font-bold">Pro plan</h2>
          <p id="price" class="text-4xl font-bold my-4">9 €</p>
          <ul id="features" class="mb-6 text-gray-600">
            <li>Unlimited projects</li>
            <li>Dark mode</li>
            <li>Friendly support</li>
          </ul>
          <button id="buy" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg">Buy now</button>
        </div>
      </body>
---

# Project: a pricing card

Pricing cards are on almost every website that sells something.
Style this one with what you learned in the Tailwind track.

The checks need at least:

- **#card** - `max-w-sm`, `mx-auto`, `bg-white`, `shadow-lg` (and some padding and round corners!)
- **#price** - `text-4xl`
- **#buy** - `w-full` and a `hover:` background, like `bg-indigo-600 hover:bg-indigo-700`

Then make it yours: colours, spacing, a `dark:` version, a small badge…
Look at the preview after every change.
