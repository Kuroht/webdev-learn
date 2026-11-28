---
id: js-objects
title: Objects
track: js
order: 12
challenge:
  instructions: Create an object called book with title "Matilda" and pages 240. Then make describeBook(book) return for example "Matilda has 240 pages".
  files:
    script.js: |
      // Create the book object here


      function describeBook(book) {
        // return "<title> has <pages> pages"
      }

      console.log(describeBook(book));
  checks:
    - type: variable-equals
      name: book
      expected: { title: Matilda, pages: 240 }
      message: "let book = { title: \"Matilda\", pages: 240 };"
    - type: function-returns
      name: describeBook
      args: [{ title: Matilda, pages: 240 }]
      expected: Matilda has 240 pages
      message: "Use book.title and book.pages - return `${book.title} has ${book.pages} pages`;"
    - type: function-returns
      name: describeBook
      args: [{ title: Holes, pages: 272 }]
      expected: Holes has 272 pages
      message: It should work for any book, not only Matilda.
  hints:
    - "An object uses curly braces, with name: value pairs separated by commas."
    - "Read a value with a dot - book.title"
  solution:
    script.js: |
      let book = { title: "Matilda", pages: 240 };

      function describeBook(book) {
        return `${book.title} has ${book.pages} pages`;
      }

      console.log(describeBook(book));
---

# Objects

An **object** keeps several values together, each with a name:

```js
let pet = {
  name: "Rex",
  age: 3,
  isHungry: true
};

console.log(pet.name);  // Rex
pet.age = 4;            // change a value
```

- Curly braces `{ }` make an object.
- Inside: `name: value` pairs, separated by commas. These are called **properties**.
- Use a **dot** to read or change one: `pet.age`.

Arrays are lists of things; objects describe **one** thing in detail.
