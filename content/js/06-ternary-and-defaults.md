---
id: js-ternary-and-defaults
title: Short choices and default values
track: js
order: 6
challenge:
  instructions: "Make grade(score) return \"pass\" if score is 50 or more, else \"fail\" (use the ? : operator). Then give greet's name a default value of \"friend\"."
  files:
    script.js: |
      function grade(score) {

      }

      function greet(name) {
        return "Hi, " + name;
      }

      console.log(grade(70));
      console.log(greet());
  checks:
    - type: function-returns
      name: grade
      args: [70]
      expected: pass
    - type: function-returns
      name: grade
      args: [30]
      expected: fail
    - type: function-returns
      name: grade
      args: [50]
      expected: pass
      message: Exactly 50 is a pass - use >=.
    - type: function-returns
      name: greet
      args: []
      expected: Hi, friend
      message: "Give name a default - function greet(name = \"friend\")"
    - type: function-returns
      name: greet
      args: [Ana]
      expected: Hi, Ana
  hints:
    - "condition ? valueIfTrue : valueIfFalse"
    - "return score >= 50 ? \"pass\" : \"fail\";"
  solution:
    script.js: |
      function grade(score) {
        return score >= 50 ? "pass" : "fail";
      }

      function greet(name = "friend") {
        return "Hi, " + name;
      }

      console.log(grade(70));
      console.log(greet());
---

# Short choices and default values

The **ternary operator** `? :` is a one-line if/else that gives back a value:

```js
let label = age >= 18 ? "adult" : "child";
```

Read it as: "is `age >= 18`? If yes, `"adult"`, otherwise `"child"`."

**Default values** are used when an input is missing:

```js
function welcome(name = "stranger") {
  return "Welcome, " + name;
}

welcome("Ana");  // "Welcome, Ana"
welcome();       // "Welcome, stranger"
```
