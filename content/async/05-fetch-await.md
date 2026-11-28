---
id: async-fetch-await
title: fetch with await
track: async
order: 5
challenge:
  instructions: In loadProducts, use await to fetch https://api.example.com/products, then add one <li> per product to the list, like "Keyboard costs 49".
  files:
    script.js: |
      const list = document.querySelector("#products");

      // Fetch https://api.example.com/products with await,
      // then add one <li> per product, like "Keyboard costs 49"
      async function loadProducts() {

      }

      loadProducts();
    index.html: |
      <body>
        <h1>Shop</h1>
        <ul id="products"></ul>
      </body>
  readonly:
    - index.html
  checks:
    - type: element-exists
      selector: "#products li"
      count: 3
      label: The list has 3 products
      message: Make one <li> for each product, with a for...of loop.
    - type: element-text
      selector: "#products li"
      text: Keyboard costs 49
      label: A product says "Keyboard costs 49"
      message: "Set each item's text to product.name + \" costs \" + product.price"
    - type: no-errors
  hints:
    - "const response = await fetch(\"https://api.example.com/products\");"
    - "const products = await response.json();"
    - "for (const product of products) { const item = document.createElement(\"li\"); ... list.append(item); }"
  solution:
    script.js: |
      const list = document.querySelector("#products");

      async function loadProducts() {
        const response = await fetch("https://api.example.com/products");
        const products = await response.json();
        for (const product of products) {
          const item = document.createElement("li");
          item.textContent = product.name + " costs " + product.price;
          list.append(item);
        }
      }

      loadProducts();
---

# fetch with await

`fetch` gives Promises, so it works with `await` too. Most people write it this
way, because it reads like normal code:

```js
async function loadUser() {
  const response = await fetch("https://api.example.com/users/1");
  const user = await response.json();
  console.log(user.name);
}

loadUser();
```

There are two `await`s: one for the **response** to arrive, and one to **read**
it as JSON.

## Showing a list

`/products` answers with an **array** of objects:

```js
[
  { id: 1, name: "Keyboard", price: 49 },
  { id: 2, name: "Mouse", price: 19 },
  ...
]
```

To show them, loop over the array and create an element for each one, like in
the *Creating elements* lesson:

```js
for (const product of products) {
  const item = document.createElement("li");
  item.textContent = product.name;
  list.append(item);
}
```
