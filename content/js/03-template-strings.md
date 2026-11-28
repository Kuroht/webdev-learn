---
id: js-template-strings
title: Building text with template strings
track: js
order: 3
challenge:
  instructions: Make greet(name) return "Hello, " + the name + "!" using a template string. For example greet("Ana") gives "Hello, Ana!".
  files:
    script.js: |
      function greet(name) {
        return "Hello";
      }

      console.log(greet("Ana"));
  checks:
    - type: function-returns
      name: greet
      args: [Ana]
      expected: Hello, Ana!
    - type: function-returns
      name: greet
      args: [Ben]
      expected: Hello, Ben!
      message: It should work for any name.
  hints:
    - Template strings use backticks (`), not quotes. The key is usually top-left on the keyboard.
    - "return `Hello, ${name}!`;"
  solution:
    script.js: |
      function greet(name) {
        return `Hello, ${name}!`;
      }

      console.log(greet("Ana"));
---

# Building text with template strings

You can glue text together with `+`:

```js
let message = "Hi " + name + ", you have " + count + " messages";
```

That gets messy. **Template strings** are easier to read:

```js
let message = `Hi ${name}, you have ${count} messages`;
```

- They use **backticks** `` ` `` instead of quotes.
- `${ … }` puts a value (or any JavaScript) inside the text.
- `${count + 1}` works too: the maths happens first.
