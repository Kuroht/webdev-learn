---
id: js-map-and-filter
title: map and filter
track: js
order: 10
challenge:
  instructions: Make doubleAll(numbers) return every number times 2 (use map), and onlyEven(numbers) return only the even numbers (use filter).
  files:
    script.js: |
      function doubleAll(numbers) {
        // use numbers.map(...)
      }

      function onlyEven(numbers) {
        // use numbers.filter(...)
      }

      console.log(doubleAll([1, 2, 3]));
      console.log(onlyEven([1, 2, 3, 4]));
  checks:
    - type: function-returns
      name: doubleAll
      args: [[1, 2, 3]]
      expected: [2, 4, 6]
      message: "return numbers.map((number) => number * 2);"
    - type: function-returns
      name: onlyEven
      args: [[1, 2, 3, 4]]
      expected: [2, 4]
      message: "A number is even when number % 2 === 0."
    - type: function-returns
      name: onlyEven
      args: [[5, 7]]
      expected: []
      message: If no numbers are even, return an empty array.
  hints:
    - map and filter each take a small arrow function, and give back a NEW array.
    - "The % sign gives the remainder of a division. 4 % 2 is 0, 5 % 2 is 1."
  solution:
    script.js: |
      function doubleAll(numbers) {
        return numbers.map((number) => number * 2);
      }

      function onlyEven(numbers) {
        return numbers.filter((number) => number % 2 === 0);
      }

      console.log(doubleAll([1, 2, 3]));
      console.log(onlyEven([1, 2, 3, 4]));
---

# map and filter

Two array methods you'll use all the time. Both take a small function and give
back a **new** array.

**map** changes every item:

```js
let prices = [10, 20, 30];
let withTax = prices.map((price) => price * 1.2);  // [12, 24, 36]
```

**filter** keeps only the items where the function returns `true`:

```js
let ages = [12, 25, 8, 40];
let adults = ages.filter((age) => age >= 18);  // [25, 40]
```

`(price) => price * 1.2` is an **arrow function**: a short way to write a function.
It means "take a price, give back price × 1.2".
