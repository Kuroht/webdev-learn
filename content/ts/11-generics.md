---
id: ts-generics
title: Generics
track: ts
order: 11
challenge:
  instructions: firstItem returns unknown, so TypeScript can't use the result. Make it generic - firstItem<T>(items T[]) returns T | undefined.
  files:
    script.ts: |
      function firstItem(items: unknown[]): unknown {
        return items[0];
      }

      const firstName: string | undefined = firstItem(["Ana", "Ben"]);
      const firstNumber: number | undefined = firstItem([10, 20]);
      console.log(firstName, firstNumber);
  checks:
    - type: no-type-errors
      message: "Make it generic - function firstItem<T>(items: T[]): T | undefined"
    - type: variable-equals
      name: firstName
      expected: Ana
    - type: variable-equals
      name: firstNumber
      expected: 10
  hints:
    - <T> after the function name creates a type placeholder called T.
    - "Use T for the input and the output - (items: T[]): T | undefined"
  solution:
    script.ts: |
      function firstItem<T>(items: T[]): T | undefined {
        return items[0];
      }

      const firstName: string | undefined = firstItem(["Ana", "Ben"]);
      const firstNumber: number | undefined = firstItem([10, 20]);
      console.log(firstName, firstNumber);
---

# Generics

Some functions work with **any** type, but the output type depends on the input.
**Generics** keep track of that:

```ts
function lastItem<T>(items: T[]): T | undefined {
  return items[items.length - 1];
}

const word = lastItem(["a", "b"]);  // TypeScript knows: string
const num = lastItem([1, 2, 3]);    // TypeScript knows: number
```

- `<T>` is a **type placeholder**: "some type, we'll find out which when it's called".
- Called with strings, `T` becomes `string`. Called with numbers, `T` becomes `number`.
- `T | undefined`, because an empty array has no last item.

You've already used generics without knowing: `number[]` can also be written `Array<number>`.
