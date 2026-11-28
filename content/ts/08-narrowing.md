---
id: ts-narrowing
title: Narrowing with typeof
track: ts
order: 8
challenge:
  instructions: Fix double so it works for both types - a string is repeated twice ("ha" gives "haha"), a number is multiplied by 2. Use typeof.
  files:
    script.ts: |
      function double(value: number | string): number | string {
        return value * 2;
      }

      console.log(double(4));
      console.log(double("ha"));
  checks:
    - type: no-type-errors
      message: You can't multiply a string. Check the type first with typeof.
    - type: function-returns
      name: double
      args: [4]
      expected: 8
    - type: function-returns
      name: double
      args: [ha]
      expected: haha
      message: "For strings, return value + value."
  hints:
    - "if (typeof value === \"string\") { … } - inside, TypeScript knows value is a string."
    - After that if returns, TypeScript knows value must be a number.
  solution:
    script.ts: |
      function double(value: number | string): number | string {
        if (typeof value === "string") {
          return value + value;
        }
        return value * 2;
      }

      console.log(double(4));
      console.log(double("ha"));
---

# Narrowing with typeof

With a union type like `number | string`, TypeScript only lets you do things that
work for **both** types. To do more, **check** which one you have:

```ts
function show(id: number | string) {
  if (typeof id === "string") {
    console.log(id.toUpperCase());  // here, id is a string
  } else {
    console.log(id.toFixed(2));     // here, id is a number
  }
}
```

`typeof id === "string"` **narrows** the type: inside that `if`, TypeScript knows
`id` is a string. In the `else`, it must be a number.
