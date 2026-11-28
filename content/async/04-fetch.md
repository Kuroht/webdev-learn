---
id: async-fetch
title: Loading data with fetch
track: async
order: 4
challenge:
  instructions: "Load the user at https://api.example.com/users/1, and show their name in #name and their city in #city."
  files:
    script.js: |
      const nameText = document.querySelector("#name");
      const cityText = document.querySelector("#city");

      // Fetch https://api.example.com/users/1,
      // then show the user's name and city

    index.html: |
      <body>
        <h1>Profile</h1>
        <p>Name: <span id="name">...</span></p>
        <p>City: <span id="city">...</span></p>
      </body>
  readonly:
    - index.html
  checks:
    - type: element-text
      selector: "#name"
      text: Ana Silva
      label: The name says "Ana Silva"
      message: "Set nameText.textContent = user.name; in the last .then"
    - type: element-text
      selector: "#city"
      text: Lisbon
      label: The city says "Lisbon"
      message: "Set cityText.textContent = user.city;"
    - type: no-errors
  hints:
    - "Start with fetch(\"https://api.example.com/users/1\")"
    - "Then turn the answer into an object - .then((response) => response.json())"
    - "Then use it - .then((user) => { nameText.textContent = user.name; ... });"
  solution:
    script.js: |
      const nameText = document.querySelector("#name");
      const cityText = document.querySelector("#city");

      fetch("https://api.example.com/users/1")
        .then((response) => response.json())
        .then((user) => {
          nameText.textContent = user.name;
          cityText.textContent = user.city;
        });
---

# Loading data with fetch

Most apps show data that lives on a **server**: posts, products, the weather…
The page asks for it with **`fetch`**, giving it the data's web address
(its *URL*).

```js
fetch("https://api.example.com/users/1")
  .then((response) => response.json())
  .then((user) => {
    console.log(user.name);
  });
```

1. `fetch(url)` sends the request and gives back a **Promise** of the
   server's **response**.
2. `response.json()` reads the response's text as **JSON** (data written like a
   JavaScript object). That takes a moment too, so it's another Promise.
3. The last `.then` finally gets the data: here an object like
   `{ id: 1, name: "Ana Silva", city: "Lisbon" }`.

A server address that gives data (instead of web pages) is called an **API**.

## The practice API

The preview has no internet, so it comes with a pretend API at
`https://api.example.com`. It answers like a real one, after a short wait:

- `/users` - five users. `/users/1` to `/users/5` - one user.
  `/users?search=an` - users whose name contains "an".
- `/products` - three products, with a `name` and a `price`.
- `/todos` - three to-dos. Send it a new one with `POST` (a later lesson).
- `/weather?city=Lisbon` - the weather in Lisbon, London or Tokyo.
- `/broken` - always fails, so you can practise handling errors.

Each request also appears in the console, like `🌐 GET /users/1 → 200`.
(200 means "OK".)
