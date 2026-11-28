---
id: tailwind-typography
title: Text that looks good
track: tailwind
order: 2
challenge:
  tailwind: true
  instructions: Make the title text-3xl, font-bold and tracking-tight. Make the paragraph text-gray-600 with leading-relaxed.
  files:
    index.html: |
      <body class="p-8">
        <article class="max-w-md">
          <h1 class="">Learning to code</h1>
          <p class="">Every expert was once a beginner. Write a little code every day,
          and don't be afraid of errors - they are how you learn.</p>
        </article>
      </body>
  checks:
    - type: style
      selector: h1
      property: font-size
      value: 30px
      label: The title is big (text-3xl)
      message: Add text-3xl to the h1.
    - type: style
      selector: h1
      property: font-weight
      value: "700"
      label: The title is bold
      message: Add font-bold.
    - type: has-class
      selector: h1
      class: tracking-tight
      message: Add tracking-tight (letters a little closer together).
    - type: has-class
      selector: p
      class: text-gray-600
      message: Add text-gray-600 to the paragraph.
    - type: has-class
      selector: p
      class: leading-relaxed
      message: Add leading-relaxed (more space between lines).
  hints:
    - text- sets the size (text-sm … text-9xl) or the colour (text-gray-600).
    - font- sets the weight, tracking- the letter spacing, leading- the line height.
  solution:
    index.html: |
      <body class="p-8">
        <article class="max-w-md">
          <h1 class="text-3xl font-bold tracking-tight">Learning to code</h1>
          <p class="text-gray-600 leading-relaxed">Every expert was once a beginner. Write a little code every day,
          and don't be afraid of errors - they are how you learn.</p>
        </article>
      </body>
---

# Text that looks good

- **Size:** `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl` … `text-9xl`
- **Weight:** `font-light`, `font-normal`, `font-semibold`, `font-bold`
- **Colour:** `text-gray-600` (softer than black, nice for body text)
- **Letter spacing:** `tracking-tight`, `tracking-wide`
- **Line height:** `leading-tight`, `leading-normal`, `leading-relaxed`
- **Alignment:** `text-left`, `text-center`, `text-right`

A common pattern: a big, bold, slightly tight heading, with softer grey body text
and relaxed lines underneath.
