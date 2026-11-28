---
id: js-searching-arrays
title: Searching arrays
track: js
order: 11
challenge:
  instructions: Make hasBanana(fruits) return true or false (use includes), and firstLongWord(words) return the first word with more than 5 letters (use find).
  files:
    script.js: |
      function hasBanana(fruits) {

      }

      function firstLongWord(words) {

      }

      console.log(hasBanana(["apple", "banana"]));
      console.log(firstLongWord(["cat", "elephant", "giraffe"]));
  checks:
    - type: function-returns
      name: hasBanana
      args: [[apple, banana]]
      expected: true
    - type: function-returns
      name: hasBanana
      args: [[kiwi]]
      expected: false
    - type: function-returns
      name: firstLongWord
      args: [[cat, elephant, giraffe]]
      expected: elephant
      message: "return words.find((word) => word.length > 5);"
  hints:
    - "fruits.includes(\"banana\") is true or false."
    - find returns the FIRST item where the function returns true.
  solution:
    script.js: |
      function hasBanana(fruits) {
        return fruits.includes("banana");
      }

      function firstLongWord(words) {
        return words.find((word) => word.length > 5);
      }

      console.log(hasBanana(["apple", "banana"]));
      console.log(firstLongWord(["cat", "elephant", "giraffe"]));
---

# Searching arrays

- `includes(value)` - is this value in the array? Gives `true` or `false`.
- `find(function)` - gives the **first** item where the function returns `true`
  (or `undefined` if there is none).
- `indexOf(value)` - the position of a value (or `-1` if it's not there).

```js
let colours = ["red", "green", "blue"];

colours.includes("green");               // true
colours.find((colour) => colour.length > 3);  // "green"
colours.indexOf("blue");                 // 2
```

Strings have `.length` too: `"green".length` is 5.
