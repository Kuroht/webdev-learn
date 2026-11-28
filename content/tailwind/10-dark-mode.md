---
id: tailwind-dark-mode
title: Dark mode
track: tailwind
order: 10
challenge:
  tailwind: true
  instructions: Give the card a dark version - dark:bg-gray-800 for the background and dark:text-white for the text.
  files:
    index.html: |
      <body class="p-8">
        <div class="bg-white text-gray-900 p-6 rounded-lg shadow">
          <h2 class="font-bold">Good evening!</h2>
          <p>This card should be dark in dark mode.</p>
        </div>
      </body>
  checks:
    - type: has-class
      selector: body > div
      class: dark:bg-gray-800
      label: A dark background in dark mode
      message: Add dark:bg-gray-800 to the card.
    - type: has-class
      selector: body > div
      class: dark:text-white
      label: Light text in dark mode
      message: Add dark:text-white.
  hints:
    - "dark: in front of a class means \"only in dark mode\"."
    - "class=\"bg-white text-gray-900 dark:bg-gray-800 dark:text-white p-6 rounded-lg shadow\""
  solution:
    index.html: |
      <body class="p-8">
        <div class="bg-white text-gray-900 dark:bg-gray-800 dark:text-white p-6 rounded-lg shadow">
          <h2 class="font-bold">Good evening!</h2>
          <p>This card should be dark in dark mode.</p>
        </div>
      </body>
---

# Dark mode

`dark:` in front of a class means "only when the computer is in dark mode":

```html
<div class="bg-white text-black dark:bg-black dark:text-white">
  Readable in both modes!
</div>
```

Give every colour a `dark:` partner: backgrounds, text, borders.

Try it: switch Windows to dark mode (Settings → Personalization → Colors).
This app turns dark, **and** your card in the preview follows.
