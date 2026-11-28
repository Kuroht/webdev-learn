---
id: async-promises
title: Promises
track: async
order: 2
challenge:
  instructions: Make wait(ms) return a Promise that resolves after ms milliseconds. Then use wait(300).then(...) to log "Done waiting!".
  files:
    script.js: |
      // Make wait(ms) return a Promise that resolves after ms milliseconds
      function wait(ms) {

      }

      // After wait(300) finishes, log "Done waiting!"

  checks:
    - type: custom
      code: "return wait(10) instanceof Promise"
      label: wait(10) returns a Promise
      message: "return new Promise((resolve) => { setTimeout(resolve, ms); });"
    - type: console-includes
      text: Done waiting!
      message: "wait(300).then(() => { console.log(\"Done waiting!\"); });"
    - type: no-errors
  hints:
    - "Inside wait, return a new Promise - return new Promise((resolve) => { ... });"
    - Inside the Promise, start a timer that calls resolve after ms milliseconds - setTimeout(resolve, ms);
    - "Use it like this - wait(300).then(() => { ... });"
  solution:
    script.js: |
      function wait(ms) {
        return new Promise((resolve) => {
          setTimeout(resolve, ms);
        });
      }

      wait(300).then(() => {
        console.log("Done waiting!");
      });
---

# Promises

Callbacks work, but when one slow thing waits for another, and another, they get
messy fast. So JavaScript has **Promises**.

A Promise is like the ticket you get when you order food: you don't have the food
yet, but the ticket *promises* you'll get it (or hear that something went wrong).

## Using a Promise: `.then`

```js
getPizza().then((pizza) => {
  console.log("Yum, " + pizza);
});
```

`.then(...)` says *"when the Promise is ready, run this function"*. The function
gets the result.

## Making a Promise

```js
const ticket = new Promise((resolve) => {
  setTimeout(() => {
    resolve("pepperoni"); // "it's ready, and here is the result"
  }, 1000);
});
```

- `new Promise(...)` gets a function with a `resolve` input.
- Calling `resolve(value)` makes the Promise **ready** (we say *resolved*),
  and `value` is the result that `.then` receives.

You won't make Promises very often yourself, but many tools **give** you one.
In a few lessons, `fetch` will.
