---
id: js-loops
title: Loops
track: js
order: 8
challenge:
  instructions: Finish sumTo(n) with a for loop, so it returns 1 + 2 + … + n. For example, sumTo(3) is 1 + 2 + 3 = 6.
  files:
    script.js: |
      function sumTo(n) {
        let total = 0;
        // your loop here

        return total;
      }

      console.log(sumTo(3));
  checks:
    - type: function-returns
      name: sumTo
      args: [3]
      expected: 6
      message: sumTo(3) should be 1 + 2 + 3 = 6.
    - type: function-returns
      name: sumTo
      args: [10]
      expected: 55
      message: It should work for any number, not only 3.
    - type: function-returns
      name: sumTo
      args: [1]
      expected: 1
      message: "sumTo(1) is just 1. Check your loop starts at 1 and uses <= n."
    - type: no-errors
  hints:
    - "The loop starts like this - for (let i = 1; i <= n; i++) {"
    - "Inside the loop, add i to the total - total = total + i;"
  solution:
    script.js: |
      function sumTo(n) {
        let total = 0;
        for (let i = 1; i <= n; i++) {
          total = total + i;
        }
        return total;
      }

      console.log(sumTo(3));
---

# Loops

A **loop** runs the same code many times. The most common one is the `for` loop:

```js
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
// prints 1, 2, 3, 4, 5
```

The three parts inside `( )`, separated by `;`:

1. `let i = 1` - **start**: make a counter called `i`.
2. `i <= 5` - **keep going while** this is true.
3. `i++` - **after each round**, add 1 to `i`.

Careful: if the middle part never becomes false, the loop never ends!
(The preview stops it after 3 seconds.)
