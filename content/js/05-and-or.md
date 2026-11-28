---
id: js-and-or
title: And, or, not
track: js
order: 5
challenge:
  instructions: Make canRide(age, height) return true only if age is 8 or more AND height is 120 or more.
  files:
    script.js: |
      // A ride at the fair: you must be at least 8 years old
      // AND at least 120 cm tall.
      function canRide(age, height) {

      }

      console.log(canRide(10, 130));
  checks:
    - type: function-returns
      name: canRide
      args: [10, 130]
      expected: true
    - type: function-returns
      name: canRide
      args: [7, 130]
      expected: false
      message: Too young! Both rules must be true.
    - type: function-returns
      name: canRide
      args: [10, 110]
      expected: false
      message: Too short! Both rules must be true.
    - type: function-returns
      name: canRide
      args: [8, 120]
      expected: true
      message: Exactly 8 and exactly 120 are allowed - use >=.
  hints:
    - "&& means AND - both sides must be true."
    - "return age >= 8 && height >= 120;"
  solution:
    script.js: |
      // A ride at the fair: you must be at least 8 years old
      // AND at least 120 cm tall.
      function canRide(age, height) {
        return age >= 8 && height >= 120;
      }

      console.log(canRide(10, 130));
---

# And, or, not

Combine true/false checks with these:

- `a && b` - **and**: true only if **both** are true.
- `a || b` - **or**: true if **at least one** is true.
- `!a` - **not**: flips true to false, and false to true.

```js
let isWeekend = day === "Saturday" || day === "Sunday";
let canEnter = hasTicket && !isClosed;
```

**Always use `===`** to compare (three equal signs). It checks that the value
**and** the type are the same: `5 === "5"` is false. The older `==` tries to
convert types first, which leads to surprising bugs.
