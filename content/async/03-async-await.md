---
id: async-await
title: async and await
track: async
order: 3
challenge:
  instructions: Make countdown an async function that logs 3, 2, 1 and "Go!", with await wait(200) between each one.
  files:
    script.js: |
      function wait(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
      }

      // Make this an async function that logs 3, 2, 1 and "Go!",
      // with await wait(200) between them
      function countdown() {
        console.log(3);
      }

      countdown();
  checks:
    - type: custom
      code: "return countdown.constructor.name === 'AsyncFunction'"
      label: countdown is an async function
      message: Put the word async in front - async function countdown() { … }
    - type: custom
      code: "return window.__previewConsole.join(',') === '3,2,1,Go!'"
      label: The console shows 3, 2, 1, Go! in that order
      message: "Log each one, with await wait(200); between them."
    - type: no-errors
  hints:
    - "async goes in front of function - async function countdown() { ... }"
    - "Inside it, await wait(200); pauses until the Promise is ready."
    - "console.log(3); await wait(200); console.log(2); ... and so on."
  solution:
    script.js: |
      function wait(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
      }

      async function countdown() {
        console.log(3);
        await wait(200);
        console.log(2);
        await wait(200);
        console.log(1);
        await wait(200);
        console.log("Go!");
      }

      countdown();
---

# async and await

`.then` works, but there's an easier way to write it, that reads from top to
bottom like normal code: **`async` and `await`**.

```js
async function makeDinner() {
  console.log("Ordering pizza...");
  const pizza = await getPizza();
  console.log("Yum, " + pizza);
}
```

- `async` in front of a function means *"this function waits for things"*.
- `await` in front of a Promise means *"pause here until it's ready, then give me
  the result"*.

These two do exactly the same:

```js
getPizza().then((pizza) => console.log(pizza));
```

```js
const pizza = await getPizza();
console.log(pizza);
```

**Two rules:**

1. `await` only works **inside an `async` function**.
2. Only the `async` function pauses. Code *outside* it keeps running.
