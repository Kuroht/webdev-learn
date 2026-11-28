---
id: js-variables
title: Variables and the console
track: js
order: 1
challenge:
  instructions: Create a variable called age with the value 30. Then print it with console.log.
  files:
    script.js: |
      // Create your variable below this line

  checks:
    - type: variable-equals
      name: age
      expected: 30
      message: "Write - let age = 30;"
    - type: console-includes
      text: "30"
      message: "Print it with - console.log(age);"
    - type: no-errors
  hints:
    - let creates a variable - let city = "Lisbon";
    - Numbers don't need quotes - let age = 30;
    - To print the variable, put its name inside console.log( ).
  solution:
    script.js: |
      let age = 30;
      console.log(age);
---

# Variables and the console

A **variable** is a box with a name, where you keep a value.

```js
let name = "Sam";
let score = 10;
```

- `let` creates the variable.
- `name` is the name of the box.
- `"Sam"` is the value. Text goes inside quotes; numbers don't.

To see a value, print it to the **console** (the panel under the preview):

```js
console.log(name);          // Sam
console.log("Score:", score); // Score: 10
```

`console.log` is how programmers peek inside their code. You'll use it all the time!
