---
id: hooks-context
title: "useContext: sharing without passing it down"
track: hooks
order: 11
challenge:
  instructions: Greeting should say "Hi, Ana", but the user stays in App - Page and Header don't pass it down. Make a UserContext in UserContext.js, put a Provider around Page in App, and read the user with useContext in Greeting.
  files:
    App.jsx: |
      import Page from './Page';

      function App() {
        const user = 'Ana';

        // Page doesn't pass user down. Share it with a context instead.
        return <Page />;
      }

      export default App;
    UserContext.js: |
      // Make the context here, and export it
    Greeting.jsx: |
      // Greeting is deep inside - App → Page → Header → Greeting
      function Greeting({ user }) {
        return <p id="greeting">Hi, {user}</p>;
      }

      export default Greeting;
    Page.jsx: |
      import Header from './Header';

      function Page() {
        return (
          <main>
            <Header />
            <p>Welcome to the shop.</p>
          </main>
        );
      }

      export default Page;
    Header.jsx: |
      import Greeting from './Greeting';

      function Header() {
        return (
          <header>
            <h1>The shop</h1>
            <Greeting />
          </header>
        );
      }

      export default Header;
    main.jsx: |
      import { createRoot } from 'react-dom/client';
      import App from './App';

      createRoot(document.getElementById('root')).render(<App />);
    index.html: |
      <body>
        <div id="root"></div>
      </body>
  readonly:
    - Page.jsx
    - Header.jsx
    - main.jsx
    - index.html
  checks:
    - type: element-text
      selector: "#greeting"
      text: Hi, Ana
      label: The greeting says "Hi, Ana"
      message: "In App, wrap Page - <UserContext.Provider value={user}><Page /></UserContext.Provider>. In Greeting - const user = useContext(UserContext);"
    - type: code-includes
      file: UserContext.js
      text: createContext
      label: UserContext.js makes the context with createContext
      message: "import { createContext } from 'react'; export const UserContext = createContext(null);"
    - type: code-includes
      file: Greeting.jsx
      text: useContext
      label: Greeting reads the user with useContext
      message: "import { useContext } from 'react'; and inside Greeting - const user = useContext(UserContext);"
    - type: no-errors
  hints:
    - "In UserContext.js - import { createContext } from 'react'; export const UserContext = createContext(null);"
    - "In App.jsx - import { UserContext } from './UserContext'; and return <UserContext.Provider value={user}><Page /></UserContext.Provider>;"
    - "In Greeting.jsx - import useContext and UserContext, remove { user } from the brackets, and write const user = useContext(UserContext); as the first line."
  solution:
    UserContext.js: |
      import { createContext } from 'react';

      // The shared "notice board" for the user. null until a Provider gives a value.
      export const UserContext = createContext(null);
    App.jsx: |
      import Page from './Page';
      import { UserContext } from './UserContext';

      function App() {
        const user = 'Ana';

        // Every component inside the Provider can read user, however deep it is
        return (
          <UserContext.Provider value={user}>
            <Page />
          </UserContext.Provider>
        );
      }

      export default App;
    Greeting.jsx: |
      import { useContext } from 'react';
      import { UserContext } from './UserContext';

      // Greeting is deep inside - App → Page → Header → Greeting
      function Greeting() {
        // Read the user straight from the context - nobody has to pass it down
        const user = useContext(UserContext);
        return <p id="greeting">Hi, {user}</p>;
      }

      export default Greeting;
quiz:
  - question: What does Greeting show?
    code: |
      // UserContext = createContext(null)
      function App() {
        return (
          <div>
            <UserContext.Provider value="Ana"></UserContext.Provider>
            <Greeting />
          </div>
        );
      }
    options:
      - Hi, Ana
      - Hi, (and nothing after it)
      - A red error
    answer: 1
    explanation: Greeting is not between the Provider tags, so useContext finds no Provider above it and gives the default, null. React draws nothing for null.
  - question: With a context, do Page and Header (in the middle) still need a user prop?
    options:
      - Yes, they must still pass it on
      - No - only the Provider and the component that reads it know about user
    answer: 1
    explanation: That's the point of a context. The value goes straight from the Provider to whoever calls useContext, however deep.
---

# useContext: sharing without passing it down

`App` knows who is logged in: **Ana**. A small `Greeting`, deep inside the page,
needs to say "Hi, Ana". Between them are `Page` and `Header`:

```text
App  (knows the user)
 └─ Page
     └─ Header
         └─ Greeting  (needs the user)
```

With props, you pass `user` down **every step**, even through `Page` and
`Header`, which don't use it at all:

```jsx
<Page user={user} />      // Page only passes it on...
<Header user={user} />    // ...Header only passes it on...
<Greeting user={user} />  // ...finally, Greeting uses it
```

It's like passing a note to the last person in a row: **everyone** in between
has to take it and hand it on. This is called **prop drilling**. With a few
levels it's OK. With ten, it's tiring and easy to break.

## The fix: a notice board

Instead of passing the note hand to hand, pin it on a **notice board** that
everyone in the room can read. In React, that board is a **context**. It takes
three steps.

**1. Make the context** (in its own file, so any component can import it):

```jsx
// UserContext.js
import { createContext } from 'react';

export const UserContext = createContext(null); // null - what you get if no Provider is above
```

**2. Put a Provider around the components**, with the `value` to share. The
**Provider** is the board: every component drawn inside it, however deep, can
read the value.

```jsx
<UserContext.Provider value={user}>
  <Page />
</UserContext.Provider>
```

**3. Read it** with `useContext` in the component that needs it:

```jsx
function Greeting() {
  const user = useContext(UserContext); // 'Ana'
  return <p>Hi, {user}</p>;
}
```

`Page` and `Header` don't know anything about `user` any more.

## What React does, step by step

1. React draws `App`. It sees the Provider and remembers: "inside here,
   `UserContext` is `'Ana'`".
2. It draws `Page`, then `Header` - no props about the user.
3. It draws `Greeting`. `useContext(UserContext)` looks **up** the tree for the
   nearest Provider and gets `'Ana'`.
4. If `App` later changes the value (for example with `useState`), every
   component that reads it draws again, with the new value.

In the challenge, the Draws counter shows one draw each: App, Page, Header and
Greeting. `Page` and `Header` never touch `user`, yet Greeting gets it.

## The common mistake

```jsx
// ❌ Page (and Greeting inside it) is OUTSIDE the Provider: useContext gives null
<UserContext.Provider value={user}></UserContext.Provider>
<Page />

// ✅ Page (and everything inside it) is between the Provider tags
<UserContext.Provider value={user}>
  <Page />
</UserContext.Provider>
```

## Remember

- Passing a prop through components that don't use it is **prop drilling**.
- `createContext` makes the context, a **Provider** shares a `value`, and
  `useContext(TheContext)` reads it, however deep.
- Only components **inside** the Provider can read the value.
