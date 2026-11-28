---
id: html-sections-and-ids
title: Jumping to a section
track: html
order: 9
challenge:
  instructions: Give the contact section the id "contact", and make the menu link jump to it with href="#contact".
  files:
    index.html: |
      <body>
        <nav>
          <a href="">Contact us</a>
        </nav>
        <section>
          <h2>About</h2>
          <p>We bake bread every morning.</p>
        </section>
        <section>
          <h2>Contact</h2>
          <p>Call us on 123 456 789.</p>
        </section>
      </body>
  checks:
    - type: element-text
      selector: section#contact h2
      text: Contact
      label: The contact section has id="contact"
      message: "Add id=\"contact\" to the second <section> (the one with the Contact heading)."
    - type: attribute
      selector: nav a
      name: href
      value: "#contact"
      label: "The menu link points to #contact"
      message: "Change the link to href=\"#contact\" (with the # sign)."
  hints:
    - An id is a unique name for one element - <section id="contact">
    - "A link to an id starts with # - <a href=\"#contact\">"
  solution:
    index.html: |
      <body>
        <nav>
          <a href="#contact">Contact us</a>
        </nav>
        <section>
          <h2>About</h2>
          <p>We bake bread every morning.</p>
        </section>
        <section id="contact">
          <h2>Contact</h2>
          <p>Call us on 123 456 789.</p>
        </section>
      </body>
---

# Jumping to a section

Every element can have an **`id`**: a name that is unique on the page.

```html
<section id="prices">…</section>
```

A link whose `href` starts with `#` jumps to the element with that id,
on the same page:

```html
<a href="#prices">See our prices</a>
```

That's how "Back to top" links and long-page menus work.
You'll use ids again in CSS (`#prices { … }`) and JavaScript
(`document.querySelector("#prices")`).
