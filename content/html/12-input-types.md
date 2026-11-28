---
id: html-input-types
title: Checkboxes and number inputs
track: html
order: 12
challenge:
  instructions: Add a checkbox with id "news" and a label "Send me news". Then add a number input with id "age" that can't go below 0 (min="0").
  files:
    index.html: |
      <body>
        <form>
          <!-- add the checkbox and its label here -->

          <!-- add the number input here -->

        </form>
      </body>
  checks:
    - type: attribute
      selector: "#news"
      name: type
      value: checkbox
      label: There is a checkbox with id="news"
      message: "Add <input type=\"checkbox\" id=\"news\">"
    - type: element-text
      selector: label[for=news]
      text: Send me news
      label: The checkbox has the label "Send me news"
      message: "Add <label for=\"news\">Send me news</label>"
    - type: attribute
      selector: "#age"
      name: type
      value: number
      label: There is a number input with id="age"
      message: "Add <input type=\"number\" id=\"age\">"
    - type: attribute
      selector: "#age"
      name: min
      value: "0"
      label: The age can't go below 0
      message: Add min="0" to the number input.
  hints:
    - The type attribute changes what kind of input it is - text, email, checkbox, number…
    - "<input type=\"number\" id=\"age\" min=\"0\">"
  solution:
    index.html: |
      <body>
        <form>
          <input type="checkbox" id="news">
          <label for="news">Send me news</label>

          <input type="number" id="age" min="0">
        </form>
      </body>
---

# Checkboxes and number inputs

The same `<input>` tag makes very different boxes, depending on its `type`:

```html
<input type="checkbox" id="agree">
<label for="agree">I agree</label>

<input type="number" id="amount" min="1" max="10">
<input type="date">
<input type="password">
```

- `checkbox` - a box you can tick on and off.
- `number` - only numbers, with little up/down arrows. `min` and `max` set the limits.
- `date` - a date picker. `password` - hides what you type.

Try clicking the label "Send me news" in the preview: it ticks the box,
because the label is connected to it.
