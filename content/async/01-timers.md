---
id: async-timers
title: Doing things later
track: async
order: 1
challenge:
  instructions: Use setTimeout to change the message to "Go!" after 500 milliseconds.
  files:
    script.js: |
      const message = document.querySelector("#message");

      // After 500 milliseconds, change the message to "Go!"

    index.html: |
      <body>
        <h1>Race</h1>
        <p id="message">Get ready...</p>
      </body>
  readonly:
    - index.html
  checks:
    - type: code-includes
      file: script.js
      text: setTimeout
      label: Your code uses setTimeout
      message: "setTimeout(() => { ... }, 500);"
    - type: element-text
      selector: "#message"
      text: Go!
      label: After a moment, the message says "Go!"
      message: "Inside the arrow function, set message.textContent = \"Go!\";"
    - type: no-errors
  hints:
    - setTimeout takes two things - a function to run, and how many milliseconds to wait.
    - "setTimeout(() => { message.textContent = \"Go!\"; }, 500);"
  solution:
    script.js: |
      const message = document.querySelector("#message");

      setTimeout(() => {
        message.textContent = "Go!";
      }, 500);
---

# Doing things later

So far your code ran from top to bottom, all at once. But some things take
**time**: waiting for a timer, or loading data from a server. JavaScript doesn't
stop and wait for them. It says *"call me back when it's ready"*.

The simplest example is a timer:

```js
setTimeout(() => {
  console.log("One second later!");
}, 1000);
```

- The first thing you give `setTimeout` is a **function** to run later
  (a *callback*).
- The second is how long to wait, in **milliseconds**: 1000 ms is 1 second.

## The rest of the code doesn't wait

```js
console.log("A");
setTimeout(() => console.log("B"), 1000);
console.log("C");
```

This prints **A, C, B**. `setTimeout` only *schedules* the function; the code
below it runs straight away. Code that finishes later like this is called
**asynchronous** (or *async* for short). This whole track is about it.
