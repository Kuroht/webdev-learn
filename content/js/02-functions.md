---
id: js-functions
title: Functions
track: js
order: 2
challenge:
  instructions: Write a function called add that takes two numbers and returns their sum.
  files:
    script.js: |
      // Write your add function here


      console.log(add(2, 3));
  checks:
    - type: function-returns
      name: add
      args: [2, 3]
      expected: 5
      message: add(2, 3) should give back 5. Did you use return?
    - type: function-returns
      name: add
      args: [10, -4]
      expected: 6
      message: It should work for any two numbers, not only 2 and 3.
    - type: no-errors
  hints:
    - "A function with two inputs starts like this - function add(a, b) {"
    - return gives a value back to whoever called the function - return a + b;
  solution:
    script.js: |
      function add(a, b) {
        return a + b;
      }

      console.log(add(2, 3));
---

# Functions

A **function** is a small machine: you give it inputs, it does some work,
and it can give back a result.

```js
function double(number) {
  return number * 2;
}

console.log(double(4)); // 8
```

- `function double` creates a function called `double`.
- `number` is the **parameter**: the input's name inside the function.
- `return` sends the result back.
- `double(4)` **calls** (runs) the function with the input `4`.

A function can have several inputs, separated by commas: `function greet(first, last)`.
