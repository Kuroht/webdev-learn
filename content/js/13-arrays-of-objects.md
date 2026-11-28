---
id: js-arrays-of-objects
title: Lists of objects
track: js
order: 13
challenge:
  instructions: Make adultNames(people) return the names of the people who are 18 or older (use filter, then map).
  files:
    script.js: |
      const people = [
        { name: "Ana", age: 20 },
        { name: "Ben", age: 12 },
        { name: "Cy", age: 18 }
      ];

      function adultNames(people) {

      }

      console.log(adultNames(people)); // should be ["Ana", "Cy"]
  checks:
    - type: function-returns
      name: adultNames
      args: [[{ name: Ana, age: 20 }, { name: Ben, age: 12 }, { name: Cy, age: 18 }]]
      expected: [Ana, Cy]
      message: "First filter on person.age >= 18, then map to person.name."
    - type: function-returns
      name: adultNames
      args: [[{ name: Dee, age: 5 }]]
      expected: []
      message: With no adults, return an empty array.
  hints:
    - "people.filter((person) => person.age >= 18) keeps the adults."
    - "Then add .map((person) => person.name) to keep only their names."
  solution:
    script.js: |
      const people = [
        { name: "Ana", age: 20 },
        { name: "Ben", age: 12 },
        { name: "Cy", age: 18 }
      ];

      function adultNames(people) {
        return people
          .filter((person) => person.age >= 18)
          .map((person) => person.name);
      }

      console.log(adultNames(people)); // should be ["Ana", "Cy"]
---

# Lists of objects

Real data is usually an **array of objects**: users, products, messages…

```js
const products = [
  { name: "Pen", price: 2 },
  { name: "Bag", price: 30 },
  { name: "Cup", price: 8 }
];

const cheapNames = products
  .filter((product) => product.price < 10)
  .map((product) => product.name);

console.log(cheapNames);  // ["Pen", "Cup"]
```

Chaining `filter` and `map` reads like a sentence: "keep the cheap products,
then take their names". This pattern is everywhere, including in React.
