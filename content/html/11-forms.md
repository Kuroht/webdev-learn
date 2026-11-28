---
id: html-forms
title: Forms and labels
track: html
order: 11
challenge:
  instructions: Inside the form, add a label "Email" for an email input with id "email", and a button that says "Sign up".
  files:
    index.html: |
      <body>
        <h1>Join our newsletter</h1>
        <form>
          <!-- add the label, the input and the button here -->

        </form>
      </body>
  checks:
    - type: element-exists
      selector: form input#email
      label: The form has an input with id="email"
      message: "Add <input id=\"email\"> inside the form."
    - type: attribute
      selector: "#email"
      name: type
      value: email
      label: It's an email input
      message: Give the input type="email".
    - type: attribute
      selector: label
      name: for
      value: email
      label: The label is connected to the input
      message: "Add <label for=\"email\">Email</label>. The for must match the input's id."
    - type: element-text
      selector: form button
      text: Sign up
      message: Add <button>Sign up</button> inside the form.
  hints:
    - "A label is connected to an input when its for matches the input's id - <label for=\"email\">"
    - "<input type=\"email\" id=\"email\">"
  solution:
    index.html: |
      <body>
        <h1>Join our newsletter</h1>
        <form>
          <label for="email">Email</label>
          <input type="email" id="email">
          <button>Sign up</button>
        </form>
      </body>
---

# Forms and labels

A **form** groups inputs that are sent together, like a sign-up or a search.

```html
<form>
  <label for="city">City</label>
  <input type="text" id="city">
  <button>Search</button>
</form>
```

- `<label>` is the text that says what an input is for.
- `for="city"` on the label and `id="city"` on the input **connect** them.
  Click the label, and the cursor jumps into the box. Screen readers read the label too.
- `type="email"` tells the browser to expect an email address
  (phones even show an @ key!).
- A `<button>` inside a form **sends** the form when clicked.
