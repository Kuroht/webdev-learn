---
id: ts-typing-the-dom
title: TypeScript and the page
track: ts
order: 12
challenge:
  instructions: "The code works, but TypeScript has three complaints. Tell it that #name is an HTMLInputElement and that both elements exist (with !)."
  files:
    script.ts: |
      const nameInput = document.querySelector("#name");
      const output = document.querySelector("#output");

      nameInput.addEventListener("input", () => {
        output.textContent = "Hi " + nameInput.value;
      });
    index.html: |
      <body>
        <input id="name" placeholder="Your name">
        <p id="output"></p>
      </body>
  readonly:
    - index.html
  checks:
    - type: no-type-errors
      message: Read each type error in the console - each one says what to fix.
    - type: after-type
      selector: "#name"
      text: Ana
      then:
        type: element-text
        selector: "#output"
        text: Hi Ana
      label: Typing "Ana" still shows "Hi Ana"
  hints:
    - "querySelector<HTMLInputElement>(\"#name\") tells TypeScript what kind of element it is."
    - A ! at the end says "I'm sure this isn't null" - document.querySelector("#output")!
  solution:
    script.ts: |
      const nameInput = document.querySelector<HTMLInputElement>("#name")!;
      const output = document.querySelector("#output")!;

      nameInput.addEventListener("input", () => {
        output.textContent = "Hi " + nameInput.value;
      });
---

# TypeScript and the page

`document.querySelector` can find **any** kind of element, or **nothing**. So
TypeScript is careful:

1. It might be `null` (nothing found). Using it without checking is an error.
2. It's a general `Element`, which has no `.value` (only inputs do).

Tell TypeScript what you know:

```ts
const search = document.querySelector<HTMLInputElement>("#search")!;
search.value;  // OK now
```

- `<HTMLInputElement>` says what kind of element it is.
  Others: `HTMLButtonElement`, `HTMLDivElement`, `HTMLFormElement`…
- `!` at the end says "trust me, this exists". Only use it when you're sure!
