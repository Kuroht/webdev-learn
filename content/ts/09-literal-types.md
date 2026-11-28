---
id: ts-literal-types
title: Only these values - literal types
track: ts
order: 9
challenge:
  instructions: TypeScript found a typo in a call - fix it. Then add a new size "extra-large" that costs 5.
  files:
    script.ts: |
      type Size = "small" | "medium" | "large";

      function price(size: Size): number {
        if (size === "small") {
          return 2;
        }
        if (size === "medium") {
          return 3;
        }
        return 4;
      }

      console.log(price("meduim"));
      console.log(price("extra-large"));
  checks:
    - type: no-type-errors
      message: Look for the typo, and add "extra-large" to the Size type.
    - type: function-returns
      name: price
      args: [medium]
      expected: 3
    - type: function-returns
      name: price
      args: [extra-large]
      expected: 5
      message: "Add an if for \"extra-large\" that returns 5."
  hints:
    - The Size type lists every allowed value, separated by |.
    - "Add it to the list - \"small\" | \"medium\" | \"large\" | \"extra-large\""
  solution:
    script.ts: |
      type Size = "small" | "medium" | "large" | "extra-large";

      function price(size: Size): number {
        if (size === "small") {
          return 2;
        }
        if (size === "medium") {
          return 3;
        }
        if (size === "extra-large") {
          return 5;
        }
        return 4;
      }

      console.log(price("medium"));
      console.log(price("extra-large"));
---

# Only these values - literal types

A type can be a list of **exact** values:

```ts
type Direction = "up" | "down" | "left" | "right";

let move: Direction = "up";    // OK
move = "upp";                  // type error: not in the list!
```

This catches typos **before** your code runs, and the editor autocompletes the
allowed values. Try typing `price("` in the editor and see the suggestions.

Literal types are great for things with a fixed set of options: sizes, colours,
status ("loading" | "done" | "error"), days of the week…
