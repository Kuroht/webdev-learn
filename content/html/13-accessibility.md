---
id: html-accessibility
title: Pages for everyone
track: html
order: 13
challenge:
  instructions: Fix the three accessibility problems - give the image alt text, connect a label "Message" to the textarea (id "message"), and turn the clickable <div> into a real <button>.
  files:
    index.html: |
      <body>
        <h1>Contact us</h1>
        <img src="team.jpg">
        <textarea id="message"></textarea>
        <div class="send-button">Send</div>
      </body>
  checks:
    - type: attribute
      selector: img
      name: alt
      label: The image has alt text
      message: "Add an alt that describes the photo, e.g. alt=\"Our team\""
    - type: element-text
      selector: label[for=message]
      text: Message
      label: The textarea has a label
      message: "Add <label for=\"message\">Message</label> before the textarea."
    - type: element-text
      selector: button
      text: Send
      label: Send is a real <button>
      message: Change <div class="send-button">Send</div> into <button>Send</button>.
    - type: element-exists
      selector: div
      count: 0
      label: No fake buttons are left
      message: Remove the <div> once you have the <button>.
  hints:
    - Every image needs alt text. Every input or textarea needs a label.
    - Buttons should be <button>, so they work with the keyboard and screen readers.
  solution:
    index.html: |
      <body>
        <h1>Contact us</h1>
        <img src="team.jpg" alt="Our team">
        <label for="message">Message</label>
        <textarea id="message"></textarea>
        <button>Send</button>
      </body>
---

# Pages for everyone

**Accessibility** means everyone can use your page: people who can't see well,
who use only a keyboard, or who use a screen reader.

Three rules that fix most problems:

1. **Every image has `alt` text** that describes it.
2. **Every input has a `<label>`** connected with `for` and `id`.
3. **Use the right tag.** A clickable `<div>` *looks* like a button, but you can't
   reach it with the Tab key and screen readers don't know it's a button.
   A real `<button>` gets all of that for free.

The good news: writing accessible HTML is usually *less* work, not more.
