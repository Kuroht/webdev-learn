---
id: ts-typed-arrays
title: Typed arrays
track: ts
order: 3
challenge:
  instructions: Give values the type number[] and average a return type of number. Then fix the mistake in the scores array.
  files:
    script.ts: |
      // The average of a list of numbers: add them up, then divide by how many there are.
      function average(values) {
        let total = 0;
        for (const value of values) {
          total = total + value;
        }
        return total / values.length;
      }

      const scores: number[] = [2, 4, "6"];
      console.log(average(scores));
  checks:
    - type: no-type-errors
      message: Look at the red wavy lines in the editor, and at the console.
    - type: function-returns
      name: average
      args: [[2, 4, 6]]
      expected: 4
    - type: variable-equals
      name: scores
      expected: [2, 4, 6]
      message: All the scores must be numbers - 6, not "6".
  hints:
    - "An array of numbers has the type number[] - function average(values: number[])"
    - "The return type goes after the ( ) - function average(values: number[]): number {"
  solution:
    script.ts: |
      // The average of a list of numbers: add them up, then divide by how many there are.
      function average(values: number[]): number {
        let total = 0;
        for (const value of values) {
          total = total + value;
        }
        return total / values.length;
      }

      const scores: number[] = [2, 4, 6];
      console.log(average(scores));
---

# Typed arrays

An array where every item is a number has the type `number[]`
("an array of numbers"). The same works for other types:

```ts
const ages: number[] = [12, 15, 9];
const names: string[] = ["Ana", "Ben"];

ages.push(10);     // OK
ages.push("ten");  // type error: "ten" is not a number
```

TypeScript checks **every** item, so a number written as text (`"6"`) is caught
before your code runs. That's a mistake that is easy to miss in plain JavaScript!
