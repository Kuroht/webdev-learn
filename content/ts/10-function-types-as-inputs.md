---
id: ts-function-types-as-inputs
title: Functions as inputs
track: ts
order: 10
challenge:
  instructions: "Add types to applyTwice - action is a function that takes a number and returns a number, value is a number, and it returns a number."
  files:
    script.ts: |
      // Runs an action two times, e.g. applyTwice(addThree, 1) is 1 + 3 + 3 = 7
      function applyTwice(action, value) {
        return action(action(value));
      }

      const addThree = (n: number) => n + 3;
      const result = applyTwice(addThree, 1);
      console.log(result);
  checks:
    - type: no-type-errors
    - type: variable-equals
      name: result
      expected: 7
  hints:
    - "A function type looks like an arrow function - (n: number) => number"
    - "function applyTwice(action: (n: number) => number, value: number): number"
  solution:
    script.ts: |
      // Runs an action two times, e.g. applyTwice(addThree, 1) is 1 + 3 + 3 = 7
      function applyTwice(action: (n: number) => number, value: number): number {
        return action(action(value));
      }

      const addThree = (n: number) => n + 3;
      const result = applyTwice(addThree, 1);
      console.log(result);
---

# Functions as inputs

In JavaScript, functions are values: you can pass one into another function.
TypeScript describes them with an **arrow-shaped type**:

```ts
function onClick(handler: () => void) { … }

function transform(text: string, change: (word: string) => string): string {
  return change(text);
}

transform("hi", (word) => word.toUpperCase());  // "HI"
```

- `(word: string) => string` means "a function that takes a string and returns a string".
- `() => void` means "a function with no inputs that returns nothing".

You'll see these types a lot in React (`onClick`, `onChange`…).
