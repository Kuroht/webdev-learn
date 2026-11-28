---
id: ts-interfaces
title: Interfaces
track: ts
order: 5
challenge:
  instructions: Ana is missing her email - add "ana@example.com". Then make greetUser return for example "Hi Ana (ana@example.com)".
  files:
    script.ts: |
      interface User {
        name: string;
        email: string;
      }

      function greetUser(user: User): string {
        return "Hi " + user.name;
      }

      const ana: User = { name: "Ana" };
      console.log(greetUser(ana));
  checks:
    - type: no-type-errors
    - type: variable-equals
      name: ana
      expected: { name: Ana, email: ana@example.com }
      message: "Add the email to the object - email: \"ana@example.com\""
    - type: function-returns
      name: greetUser
      args: [{ name: Ben, email: ben@example.com }]
      expected: Hi Ben (ben@example.com)
      message: "return `Hi ${user.name} (${user.email})`;"
  hints:
    - The User interface says every user MUST have a name and an email.
    - "A template string makes the text easy - `Hi ${user.name} (${user.email})`"
  solution:
    script.ts: |
      interface User {
        name: string;
        email: string;
      }

      function greetUser(user: User): string {
        return `Hi ${user.name} (${user.email})`;
      }

      const ana: User = { name: "Ana", email: "ana@example.com" };
      console.log(greetUser(ana));
---

# Interfaces

An **interface** describes the shape of an object, a lot like `type`:

```ts
interface Product {
  name: string;
  price: number;
}

const pen: Product = { name: "Pen", price: 2 };
const bag: Product = { name: "Bag" };  // type error: price is missing
```

`interface` and `type` are almost the same for objects. Many teams use
`interface` for objects and `type` for everything else (like unions).
Pick one style and stay consistent.

The big win: once `Product` exists, TypeScript checks **every** product you create,
and autocompletes `pen.` with `name` and `price` in the editor. Try it!
