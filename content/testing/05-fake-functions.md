---
id: testing-fake-functions
title: "Fake functions: vi.fn"
track: testing
order: 5
challenge:
  instructions: "AddProductForm gives the typed name to onSave. In AddProductForm.test.tsx, add 2 tests with a fake onSave - 1) type 'Lamp' and click Save, then check onSave was called with 'Lamp' (toHaveBeenCalledWith) exactly once (toHaveBeenCalledTimes). 2) click Save with an empty box, then check onSave was NOT called (.not.toHaveBeenCalled())."
  files:
    features/products/components/AddProductForm.tsx: |
      import { useState } from 'react';
      import type { ChangeEvent, SubmitEvent } from 'react';

      type AddProductFormProps = {
        onSave: (name: string) => void;
      };

      // A small form to add a product. It doesn't save anything itself:
      // it gives the name to onSave, and the page decides what saving means.
      function AddProductForm({ onSave }: AddProductFormProps) {
        const [name, setName] = useState('');

        function handleChange(event: ChangeEvent<HTMLInputElement>) {
          setName(event.target.value);
        }

        function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
          // Stop the browser from reloading the page
          event.preventDefault();
          // An empty name is not a product, so there is nothing to save
          if (name.trim() === '') {
            return;
          }
          onSave(name);
          setName('');
        }

        return (
          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name</label>
            <input id="name" value={name} onChange={handleChange} />
            <button type="submit">Save</button>
          </form>
        );
      }

      export default AddProductForm;
    features/products/components/AddProductForm.test.tsx: |
      // Tests for AddProductForm (AddProductForm.tsx): it gives the typed name to onSave.
      // onSave is a fake function (vi.fn), so the test can see how the form called it.
      import { describe, it, expect, vi } from 'vitest';
      import { render, screen } from '@testing-library/react';
      import userEvent from '@testing-library/user-event';
      import AddProductForm from './AddProductForm';

      describe('AddProductForm', () => {
        it('empties the name box after saving', async () => {
          const user = userEvent.setup();
          const onSave = vi.fn();
          render(<AddProductForm onSave={onSave} />);
          const nameBox = screen.getByRole('textbox', { name: 'Name' });

          await user.type(nameBox, 'Lamp');
          await user.click(screen.getByRole('button', { name: 'Save' }));

          expect(nameBox).toHaveValue('');
        });

        // Write your 2 tests here

      });
  readonly:
    - features/products/components/AddProductForm.tsx
  checks:
    - type: tests-pass
      count: 3
      label: 3 tests pass (the given one + your 2)
      message: "Write 2 more it(...) tests. Copy the given test's first lines - they make the user, the fake onSave, and draw the form."
    - type: code-includes
      file: features/products/components/AddProductForm.test.tsx
      text: toHaveBeenCalledWith('Lamp')
      label: "A test checks onSave was called with 'Lamp'"
    - type: code-includes
      file: features/products/components/AddProductForm.test.tsx
      text: toHaveBeenCalledTimes(1)
      label: A test checks onSave was called exactly once
    - type: code-includes
      file: features/products/components/AddProductForm.test.tsx
      text: .not.toHaveBeenCalled()
      label: A test checks onSave was NOT called for an empty name
    - type: no-type-errors
      message: Read the type errors in the console - each one says the line.
  hints:
    - "Each test starts like the given one - const user = userEvent.setup(); const onSave = vi.fn(); render(<AddProductForm onSave={onSave} />);"
    - "Test 1 - type 'Lamp', click Save, then expect(onSave).toHaveBeenCalledWith('Lamp'); and expect(onSave).toHaveBeenCalledTimes(1);"
    - "Test 2 - don't type anything, just await user.click(...) on Save, then expect(onSave).not.toHaveBeenCalled();"
  solution:
    features/products/components/AddProductForm.test.tsx: |
      // Tests for AddProductForm (AddProductForm.tsx): it gives the typed name to onSave.
      // onSave is a fake function (vi.fn), so the test can see how the form called it.
      import { describe, it, expect, vi } from 'vitest';
      import { render, screen } from '@testing-library/react';
      import userEvent from '@testing-library/user-event';
      import AddProductForm from './AddProductForm';

      describe('AddProductForm', () => {
        it('empties the name box after saving', async () => {
          const user = userEvent.setup();
          const onSave = vi.fn();
          render(<AddProductForm onSave={onSave} />);
          const nameBox = screen.getByRole('textbox', { name: 'Name' });

          await user.type(nameBox, 'Lamp');
          await user.click(screen.getByRole('button', { name: 'Save' }));

          expect(nameBox).toHaveValue('');
        });

        it('calls onSave with the typed name', async () => {
          const user = userEvent.setup();
          const onSave = vi.fn();
          render(<AddProductForm onSave={onSave} />);

          await user.type(screen.getByRole('textbox', { name: 'Name' }), 'Lamp');
          await user.click(screen.getByRole('button', { name: 'Save' }));

          expect(onSave).toHaveBeenCalledWith('Lamp');
          expect(onSave).toHaveBeenCalledTimes(1);
        });

        it('does not call onSave when the name is empty', async () => {
          const user = userEvent.setup();
          const onSave = vi.fn();
          render(<AddProductForm onSave={onSave} />);

          await user.click(screen.getByRole('button', { name: 'Save' }));

          expect(onSave).not.toHaveBeenCalled();
        });
      });
quiz:
  - question: The user types "Lamp" and clicks Save twice. What does this check say?
    code: |
      expect(onSave).toHaveBeenCalledTimes(1);
    options:
      - It passes - Lamp was saved
      - It fails - the second click saves an empty name
      - It passes - the box is empty after the first save, so the second click saves nothing
    answer: 2
    explanation: After the first save, the form empties the box. On the second click the name is '', so the form returns early and onSave is not called again. Called once - the check passes.
  - question: A component calls checkStock() and shows "In stock" only when it gives back true. How do you make the fake give back true?
    options:
      - "const checkStock = vi.fn(true);"
      - "const checkStock = vi.fn().mockReturnValue(true);"
      - "const checkStock = vi.fn().mockResolvedValue(true);"
    answer: 1
    explanation: mockReturnValue(value) - "when called, give back this". mockResolvedValue is for async functions - it gives back a Promise that resolves to the value.
---

# Fake functions: vi.fn

`AddProductForm` doesn't save anything itself. It gets a function from its
parent, **`onSave`**, and calls it with the name:

```tsx
<AddProductForm onSave={saveToServer} />   // the page decides what "save" means
```

In a test there is no page and no server. But we still want to know: **did the
form call `onSave`? With which name? How many times?**

## A fake function that takes notes

**`vi.fn()`** (from Vitest) makes a **fake function** (also called a **mock**).
It does nothing, but it **remembers every call**: how many, and with what.
Think of a spy with a notebook.

```tsx
const onSave = vi.fn();                    // Arrange: the fake
render(<AddProductForm onSave={onSave} />);   // give it to the form, like a real one

// ...the user types "Lamp" and clicks Save (Act)...

expect(onSave).toHaveBeenCalledWith('Lamp');  // Assert: called with 'Lamp'
expect(onSave).toHaveBeenCalledTimes(1);      // ...exactly once
```

## The matchers for fakes

- **`toHaveBeenCalled()`** - it was called (at least once).
- **`toHaveBeenCalledTimes(n)`** - it was called exactly `n` times.
- **`toHaveBeenCalledWith(...)`** - one of the calls got exactly these values.
- **`.not.toHaveBeenCalled()`** - it was **never** called.

The last one matters as much as the others. "Don't save an empty name" is a
rule too, and only a test that clicks Save with an empty box checks it.

When one fails, the report shows what really happened. The `-` line is what
the test wanted, the `+` line is what the fake really got:

```
expected "vi.fn()" to be called with arguments: [ 'Lamp' ]
  1st vi.fn() call:
-   "Lamp",
+   "Lam",
```

## Fakes that give something back

Sometimes the component **uses** what the function gives back. Then you tell
the fake what to give:

```tsx
// "When called, give back true"
const canDelete = vi.fn().mockReturnValue(true);

// For async functions: "give back a Promise that resolves to true"
const save = vi.fn().mockResolvedValue(true);
```

`mockResolvedValue` is for functions you `await`, like a save that returns
`Promise<boolean>`. (`mockRejectedValue(new Error('...'))` makes it fail, to
test the error path.)

## One fake per test

Make the fake **inside** each test, like above. Then every test starts with a
clean notebook. If many tests share one fake, wipe its notes before each test
with `beforeEach(() => { vi.clearAllMocks(); });`, otherwise calls from the
last test are still counted.

## Remember

- `vi.fn()` is a fake function that remembers its calls. Pass it as a prop.
- Check it: `toHaveBeenCalledWith(...)`, `toHaveBeenCalledTimes(n)`, `.not.toHaveBeenCalled()`.
- Test the "must NOT happen" cases too.
- `mockReturnValue(x)` / `mockResolvedValue(x)` choose what the fake gives back.
