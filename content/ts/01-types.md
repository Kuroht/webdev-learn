---
id: ts-types
title: Your first types
track: ts
order: 1
challenge:
  instructions: Fix the two type errors - userName should be the text "Sam", and age should be the number 30.
  files:
    script.ts: |
      let userName: string = 42;
      let age: number = "thirty";

      console.log(userName, age);
  checks:
    - type: no-type-errors
      message: Look at the red wavy lines in the editor, and at the console.
    - type: variable-equals
      name: userName
      expected: Sam
      message: userName should be "Sam" (with quotes, because it's text).
    - type: variable-equals
      name: age
      expected: 30
      message: age should be 30 (no quotes, because it's a number).
  hints:
    - A string is text in quotes - "Sam". A number has no quotes - 30.
    - Hover over a red wavy line in the editor to see what TypeScript says.
  solution:
    script.ts: |
      let userName: string = "Sam";
      let age: number = 30;

      console.log(userName, age);
---

# Your first types

**TypeScript** is JavaScript with **types**. A type says what kind of value
a variable can hold.

```ts
let city: string = "Lisbon";
let year: number = 2025;
let isSunny: boolean = true;
```

- `: string` means "this is text".
- `: number` means "this is a number".
- `: boolean` means "this is `true` or `false`".

If you put the wrong kind of value in, TypeScript shows a **type error**
*before* your code runs. That's like a spell-checker for your code!

Type errors show as red wavy lines in the editor and as messages in the console.
