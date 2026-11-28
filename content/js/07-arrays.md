---
id: js-arrays
title: Arrays
track: js
order: 7
challenge:
  instructions: Make an array called fruits with "apple", "banana" and "cherry". Then print how many fruits there are.
  files:
    script.js: |
      // Make your fruits array here


      // Print how many fruits there are

  checks:
    - type: variable-equals
      name: fruits
      expected: [apple, banana, cherry]
      message: "Write - let fruits = [\"apple\", \"banana\", \"cherry\"];"
    - type: console-includes
      text: "3"
      message: "Print the length - console.log(fruits.length);"
    - type: no-errors
  hints:
    - An array is a list in square brackets, with commas between the values.
    - .length tells you how many items an array has.
  solution:
    script.js: |
      let fruits = ["apple", "banana", "cherry"];

      console.log(fruits.length);
---

# Arrays

An **array** is a list of values, kept in one variable.

```js
let colours = ["red", "green", "blue"];

console.log(colours[0]);      // red   (counting starts at 0!)
console.log(colours.length);  // 3
```

- Square brackets `[ ]` make an array. Commas separate the items.
- `colours[0]` is the **first** item, `colours[1]` the second, and so on.
- `.length` is how many items there are.

You can add an item to the end with `colours.push("yellow")`.
