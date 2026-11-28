---
id: js-string-methods
title: Working with text
track: js
order: 9
challenge:
  instructions: Make shout(text) remove the spaces around the text, make it uppercase and add "!". Then make countWords(sentence) return how many words the sentence has.
  files:
    script.js: |
      function shout(text) {

      }

      function countWords(sentence) {

      }

      console.log(shout("  hello "));      // should be "HELLO!"
      console.log(countWords("I like pizza")); // should be 3
  checks:
    - type: function-returns
      name: shout
      args: ["  hello "]
      expected: HELLO!
      message: "return text.trim().toUpperCase() + \"!\";"
    - type: function-returns
      name: shout
      args: [hi]
      expected: HI!
    - type: function-returns
      name: countWords
      args: [I like pizza]
      expected: 3
      message: "Split the sentence at the spaces, then count the parts - sentence.split(\" \").length"
  hints:
    - Methods can be chained - text.trim().toUpperCase()
    - "\"a b c\".split(\" \") gives the array [\"a\", \"b\", \"c\"]."
  solution:
    script.js: |
      function shout(text) {
        return text.trim().toUpperCase() + "!";
      }

      function countWords(sentence) {
        return sentence.split(" ").length;
      }

      console.log(shout("  hello "));      // should be "HELLO!"
      console.log(countWords("I like pizza")); // should be 3
---

# Working with text

Strings have many built-in **methods**:

```js
let name = "  Ana Silva ";

name.trim();          // "Ana Silva"   (no spaces at the ends)
name.toUpperCase();   // "  ANA SILVA "
name.toLowerCase();   // "  ana silva "
name.includes("Ana"); // true
name.trim().split(" ");  // ["Ana", "Silva"]
```

You can **chain** methods: `name.trim().toUpperCase()` first trims, then makes
the result uppercase.

Methods never change the original string. They give back a new one.
