---
id: js-if-else
title: Making decisions with if
track: js
order: 4
challenge:
  instructions: Write a function canVote(age) that returns true if age is 18 or more, and false otherwise.
  files:
    script.js: |
      function canVote(age) {
        // your code here
      }

      console.log(canVote(20));
      console.log(canVote(12));
  checks:
    - type: function-returns
      name: canVote
      args: [20]
      expected: true
      message: A 20-year-old can vote, so canVote(20) should return true.
    - type: function-returns
      name: canVote
      args: [12]
      expected: false
      message: A 12-year-old can't vote, so canVote(12) should return false.
    - type: function-returns
      name: canVote
      args: [18]
      expected: true
      message: Exactly 18 counts too! Use >= ("greater than or equal").
    - type: no-errors
  hints:
    - "Start with - if (age >= 18) {"
    - Inside the if, return true. After it, return false.
  solution:
    script.js: |
      function canVote(age) {
        if (age >= 18) {
          return true;
        }
        return false;
      }

      console.log(canVote(20));
      console.log(canVote(12));
---

# Making decisions with if

`if` runs some code **only when** something is true.

```js
let temperature = 30;

if (temperature > 25) {
  console.log("It's hot!");
} else {
  console.log("It's not so hot.");
}
```

- The part inside `( )` is the **condition**. It is either `true` or `false`.
- If it's true, the first `{ }` block runs. Otherwise, the `else` block runs.

Comparisons you can use:

- `a > b`: a is bigger than b
- `a < b`: a is smaller than b
- `a >= b`: a is bigger than **or equal to** b
- `a === b`: a is exactly equal to b
