---
id: ts-union-types
title: "This OR that: union types"
track: ts
order: 7
challenge:
  instructions: An id can be a number (like 42) or text (like "A7"). Change the type of id so both calls work.
  files:
    script.ts: |
      // An order id can be a number (like 42) or text (like "A7").
      function formatId(id: number): string {
        return "ID-" + id;
      }

      console.log(formatId(42));
      console.log(formatId("A7"));
  checks:
    - type: no-type-errors
      message: "formatId(\"A7\") gives a type error. Let id be a number OR a string."
    - type: function-returns
      name: formatId
      args: [42]
      expected: ID-42
    - type: function-returns
      name: formatId
      args: [A7]
      expected: ID-A7
  hints:
    - The | sign means "or".
    - "Change the input to - id: number | string"
  solution:
    script.ts: |
      // An order id can be a number (like 42) or text (like "A7").
      function formatId(id: number | string): string {
        return "ID-" + id;
      }

      console.log(formatId(42));
      console.log(formatId("A7"));
---

# This OR that: union types

Sometimes a value can be one of **several** types. Write them with `|` ("or")
between them. This is called a **union type**.

```ts
function showSize(size: number | string) {
  console.log("Size: " + size);
}

showSize(42);      // OK
showSize("large"); // OK
showSize(true);    // type error: not a number or a string
```

You can also list exact values:

```ts
let direction: "left" | "right" = "left";
direction = "up"; // type error: only "left" or "right" are allowed
```
