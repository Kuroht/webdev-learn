---
id: ts-function-types
title: Typing functions
track: ts
order: 2
challenge:
  instructions: Add types to the add function - both inputs are numbers, and it returns a number.
  files:
    script.ts: |
      function add(a, b) {
        return a + b;
      }

      console.log(add(2, 3));
  checks:
    - type: no-type-errors
      message: "Give a and b a type, like this - a: number"
    - type: function-returns
      name: add
      args: [2, 3]
      expected: 5
  hints:
    - "Inputs get their type after a colon - function add(a: number, b: number)"
    - "The return type goes after the ( ) - function add(a: number, b: number): number {"
  solution:
    script.ts: |
      function add(a: number, b: number): number {
        return a + b;
      }

      console.log(add(2, 3));
---

# Typing functions

In TypeScript you say what type each **input** of a function has,
and what type the function **returns**.

```ts
function greet(name: string): string {
  return "Hello " + name;
}

greet("Ana");  // OK
greet(42);     // type error: 42 is not a string
```

- `name: string` - the input must be text.
- `): string` after the brackets - the function gives back text.

Now TypeScript can warn you when someone calls the function the wrong way.
