---
id: testing-first-test
title: Why test? Your first test
track: testing
order: 1
challenge:
  instructions: "The test report says one test fails. Read the reason in the report, then fix formatPrice in format.ts (not the tests!) so all 3 tests pass."
  files:
    features/products/utils/format.ts: |
      // Turns a price into the text the shop shows, like 49 → '49.00 €'
      export function formatPrice(price: number): string {
        // Nothing to pay: say it in words
        if (price === 0) {
          return 'Free';
        }
        return price + '.00 €';
      }
    features/products/utils/format.test.ts: |
      // Tests for formatPrice (format.ts): how prices look on the screen.
      import { describe, it, expect } from 'vitest';
      import { formatPrice } from './format';

      describe('formatPrice', () => {
        it('shows a whole price with two decimals', () => {
          // Arrange: the price we start with
          const price = 49;

          // Act: run the function
          const text = formatPrice(price);

          // Assert: check the answer
          expect(text).toBe('49.00 €');
        });

        it('shows the cents of a price', () => {
          const text = formatPrice(19.5);

          expect(text).toBe('19.50 €');
        });

        it('shows Free when the price is 0', () => {
          const text = formatPrice(0);

          expect(text).toBe('Free');
        });
      });
  readonly:
    - features/products/utils/format.test.ts
  checks:
    - type: tests-pass
      count: 3
      label: All 3 tests pass
      message: "Look at the ❌ test in the report. It says what formatPrice gave back, and what the test wanted."
    - type: no-type-errors
      message: Read the type errors in the console - each one says the line.
  hints:
    - "The report says - expected '19.5.00 €' to be '19.50 €'. So formatPrice(19.5) gave back '19.5.00 €'."
    - "Adding '.00' only works for whole numbers. You need a way to always show exactly two decimals."
    - "price.toFixed(2) turns 19.5 into '19.50' and 49 into '49.00'. So return price.toFixed(2) + ' €';"
  solution:
    features/products/utils/format.ts: |
      // Turns a price into the text the shop shows, like 49 → '49.00 €'
      export function formatPrice(price: number): string {
        // Nothing to pay: say it in words
        if (price === 0) {
          return 'Free';
        }
        // toFixed(2) always gives two decimals: 49 → '49.00', 19.5 → '19.50'
        return price.toFixed(2) + ' €';
      }
quiz:
  - question: A test fails with this reason. What did formatPrice give back?
    code: |
      ❌ formatPrice › shows the cents of a price
         expected '19.5 €' to be '19.50 €'
    options:
      - "'19.5 €'"
      - "'19.50 €'"
    answer: 0
    explanation: The first value is what your code really gave back. The value after "to be" is what the test wanted.
  - question: In which part of a test do you check the answer?
    options:
      - Arrange
      - Act
      - Assert
    answer: 2
    explanation: Arrange gets things ready, Act runs the code, Assert checks the answer with expect.
  - question: Your test fails. What should you look at first?
    options:
      - The test - it must be wrong, so change it until it passes
      - The code it tests - the test may have found a real bug
    answer: 1
    explanation: Tests can be wrong too, but usually a failing test has found a real problem in the code. That's its job. Read the reason before changing anything.
---

# Why test? Your first test

You change one line in your shop. Did you break the price on the cart page? The
search? The checkout? To be sure, you would have to click through the **whole
app**, every time. Nobody does that. So bugs slip through.

A **test** is a small piece of code that **checks your code for you**. Picture a
**robot** that tries your function and says "✅ right" or "❌ wrong". The robot
never gets tired. It checks **everything, every time** you save.

That is the real reason to test: you can **change your code without fear**. If
you break something, a test goes ❌ right away, and it tells you what broke.

## What a test looks like

Tests live in a file **next to** the code they test, with `.test` in the name:

```
features/products/utils/format.ts        ← the code
features/products/utils/format.test.ts   ← its tests
```

Inside, three new words, all from **Vitest** (the test tool real projects use):

```ts
import { describe, it, expect } from 'vitest';
import { formatPrice } from './format';

describe('formatPrice', () => {             // a group of tests, named after what they test
  it('shows two decimals', () => {          // one test: "it shows two decimals"
    expect(formatPrice(49)).toBe('49.00 €'); // "I expect this to be that"
  });
});
```

- **`describe`** - a **group** of tests. Its name is usually the function's name.
- **`it`** - **one test**. Read it as a sentence: "*it* shows two decimals".
- **`expect(value).toBe(wanted)`** - the actual **check**. If the value is not
  the wanted one, the test fails.

## Arrange, Act, Assert

Almost every test has the same three steps. Like a science experiment:

1. **Arrange** - get things ready (the price, the list, the page).
2. **Act** - do the thing you are testing (call the function, click the button).
3. **Assert** - check the result with `expect`. (*Assert* means "say firmly".)

```ts
it('shows a whole price with two decimals', () => {
  const price = 49;                  // Arrange
  const text = formatPrice(price);   // Act
  expect(text).toBe('49.00 €');      // Assert
});
```

Short tests often squeeze the steps together. That's fine. The order stays the same.

## Reading the report

When a lesson has a `.test.ts` file, the preview **runs the tests** instead of
showing a page. You get a report:

```
Tests: 2 passed, 1 failed
✅ formatPrice › shows a whole price with two decimals
❌ formatPrice › shows the cents of a price
   expected '19.5.00 €' to be '19.50 €' // Object.is equality
```

- Each test's name is "**describe name › it name**". So you know exactly what broke.
- The reason reads like a sentence: **expected** *what your code gave back* **to
  be** *what the test wanted*. (The note after `//` just says how they were
  compared - you can ignore it.)

Here the code gave back `'19.5.00 €'`, and the test wanted `'19.50 €'`. Now you
know where the bug is, without clicking anything.

❌ When a test fails, don't "fix" the test to match the wrong answer.
✅ Read the reason, then fix the **code**. The test is usually right: that's its job.

## Remember

- A test is code that checks your code, **every time**, so you can change it without fear.
- `describe` = a group, `it` = one test, `expect(value).toBe(wanted)` = the check.
- Arrange (get ready) → Act (run it) → Assert (check it).
- A failing test says: expected **what you got** to be **what was wanted**.
