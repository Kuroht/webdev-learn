---
id: js-try-catch
title: Handling errors with try/catch
track: js
order: 14
challenge:
  instructions: Make safeParse(text) return JSON.parse(text), or null if the text isn't valid JSON (use try/catch).
  files:
    script.js: |
      function safeParse(text) {
        return JSON.parse(text);
      }

      console.log(safeParse('{"name": "Ana"}'));
      console.log(safeParse("oops"));
  checks:
    - type: function-returns
      name: safeParse
      args: ['{"name": "Ana"}']
      expected: { name: Ana }
    - type: function-returns
      name: safeParse
      args: [oops]
      expected: null
      message: "Wrap JSON.parse in try { … }, and return null in catch."
    - type: no-errors
      message: The error from "oops" must be caught, so the page doesn't crash.
  hints:
    - "try { return JSON.parse(text); } catch (error) { return null; }"
  solution:
    script.js: |
      function safeParse(text) {
        try {
          return JSON.parse(text);
        } catch (error) {
          return null;
        }
      }

      console.log(safeParse('{"name": "Ana"}'));
      console.log(safeParse("oops"));
---

# Handling errors with try/catch

Some code can fail: bad input, a missing file, a broken network. Without care,
one error stops your whole script.

```js
try {
  const data = JSON.parse(text);   // this might fail
  console.log(data);
} catch (error) {
  console.log("That wasn't valid JSON: " + error.message);
}
```

- Code inside `try { }` runs normally.
- If anything in it throws an error, JavaScript jumps to `catch (error) { }`
  instead of crashing.

**JSON** is a text format for data, used everywhere on the web:
`'{"name": "Ana", "age": 12}'`. `JSON.parse` turns that text into an object.
