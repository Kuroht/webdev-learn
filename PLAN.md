# PLAN — Desktop web-dev learning platform

A desktop app where complete beginners learn HTML → CSS → JavaScript → TypeScript → Tailwind → React
through short lessons and small coding challenges. Works fully offline.
(React comes right after the MVP, in steps 15–17. Expo is for later.)

---

## 1. Big picture (in plain words)

An Electron app has **three parts**:

| Part | What it is | What it does here |
|---|---|---|
| **Main process** | Node.js, no window of its own | Opens the window, saves progress to disk |
| **Preload script** | A tiny bridge | Gives the window only 3 functions: load progress, save progress, reset progress |
| **Renderer** | The window (our React app) | Sidebar, lesson text, editor, preview, check results |

User code **never** runs in any of these. It runs only inside a **sandboxed iframe**
(a little isolated web page inside the window), which can't touch Node, the app, the
disk or the network.

```
┌──────────── Window (React app, renderer) ─────────────────────────┐
│ Sidebar        │ Lesson text (Markdown)   │ Live preview (iframe) │
│  HTML  ✔ ✔ ○   │ Instructions + hints     │  ┌─────────────────┐  │
│  CSS   ○ 🔒 🔒  │──────────────────────────│  │ user's page     │  │
│  JS    ○ 🔒     │ Monaco editor            │  │ (sandboxed)     │  │
│  TS    ○ 🔒     │  [index.html][style.css] │  └─────────────────┘  │
│  TW    ○ 🔒     │                          │ Console / Checks      │
└────────────────────────────────────────────────────────────────────┘
```

---

## 2. Stack choices

| Need | Choice | Why |
|---|---|---|
| App shell + build | **electron-vite** (React + TS template) | One command to dev and build all three parts |
| App styling | **Tailwind v4** | Same as the course content |
| Editor | **Monaco** via `@monaco-editor/react` | Set up to load Monaco **from the local npm package**, not from a CDN, so it works offline |
| Lesson Markdown | `front-matter` (reads the header) + `react-markdown` (shows the text) | Small, run in the browser, no Node needed |
| TypeScript | **Monaco's built-in TypeScript worker** | Monaco already includes TypeScript: it gives us type errors *and* the compiled JS, so no second compiler is needed |
| Tailwind in preview | **`@tailwindcss/browser`** bundled locally | It turns Tailwind classes into CSS inside the page with no internet connection |
| Progress storage | **electron-store** | See below |
| Packaging | electron-builder (comes with electron-vite) | Makes the installer |

### Why electron-store and not SQLite
- Our data is tiny: a list of finished lessons and the last code for each challenge.
- electron-store saves a plain JSON file in the user's app-data folder. You can open the file and read it.
- SQLite (`better-sqlite3`) is a native module. It must be rebuilt for each Electron version, which often breaks.
  We would only need it for thousands of records or complex queries. We don't have those.

---

## 3. Folder structure

```
webdev-learn/
├── PLAN.md
├── package.json
├── electron.vite.config.ts
├── electron-builder.yml
├── content/                         ← ALL course content (no code)
│   ├── html/
│   │   ├── _track.md                ← track info (id, title, order, description)
│   │   ├── 01-first-page.md
│   │   ├── 02-headings.md
│   │   └── 03-links-and-images.md
│   ├── css/  …
│   ├── js/   …
│   ├── ts/   …
│   ├── tailwind/ …
│   └── react/ …                     ← steps 15–17
├── src/
│   ├── main/
│   │   ├── index.ts                 ← creates the window, security settings
│   │   └── progress.ts              ← electron-store + IPC handlers
│   ├── preload/
│   │   └── index.ts                 ← exposes window.api (3 functions)
│   └── renderer/
│       ├── index.html
│       ├── public/
│       │   └── preview.html         ← runs inside the iframe: builds the page, captures console, runs checks
│       │                              (in public/ so Vite copies it as-is and injects nothing)
│       └── src/
│           ├── main.tsx
│           ├── App.tsx              ← layout + which lesson is selected
│           ├── index.css            ← Tailwind for the app UI
│           ├── types.ts             ← Track, Lesson, Challenge, Check, Progress
│           ├── content.ts           ← loads all .md files, builds the track list
│           ├── progress.ts          ← React hook around window.api
│           ├── components/
│           │   ├── Sidebar.tsx
│           │   ├── LessonView.tsx   ← Markdown text + instructions + hints
│           │   ├── CodeEditor.tsx   ← Monaco + file tabs
│           │   ├── Preview.tsx      ← iframe + talks to preview.html
│           │   └── ResultsPanel.tsx ← console output + check results
│           └── runners/             ← turns the user's files into a page
│               ├── buildPage.ts     ← html + css + js → one page
│               ├── typescript.ts    ← TS → JS + friendly error messages
│               ├── react.ts         ← JSX → JS + small `require` for imports (step 15)
│               └── friendlyErrors.ts
├── preview-runtime/
│   └── react-runtime.ts             ← built once into one file that puts React on the page (step 15)
```

**Adding a lesson** = adding a `.md` file in a track folder. **Adding a track** = adding a folder with
a `_track.md`. Neither needs a code change. The app finds the files with Vite's
`import.meta.glob('/content/**/*.md')`, which bundles them into the app at build time. Everything
is then offline and the preload stays small.

**New tracks:** the content format stays the same. A track that needs a new language gets a new runner
in `runners/`. Nothing else changes. React works like this (section 6b).
Expo comes later and is a bigger job: the preview would need `react-native-web`, and many Expo
packages don't work in a browser.

---

## 4. Main React components (simple explanation)

A **component** is a function that returns a piece of the screen. **Props** are the inputs you
pass to it. **State** (`useState`) is data that, when it changes, makes React redraw the screen.

| Component | Props in | What it does |
|---|---|---|
| `App` | — | Holds state: selected lesson, current code, check results. Puts the panels side by side |
| `Sidebar` | tracks, progress, selected id, `onSelect` | Lists tracks and lessons with ✔ / ○ / 🔒 icons |
| `LessonView` | lesson | Shows the lesson text, the challenge instructions and a "Show a hint" button |
| `CodeEditor` | files, `onChange` | Monaco with one tab per file (`index.html`, `style.css`, `script.js`…) |
| `Preview` | files, language, checks, `onResults` | Waits 400 ms after typing stops, then rebuilds the iframe and receives the results |
| `ResultsPanel` | results, console lines, errors | Friendly ✅ / ❌ list + console output + a "Next lesson" button when all checks pass |

---

## 5. Lesson & challenge format

One Markdown file per lesson. The **header** (frontmatter, between the `---` lines) holds the data.
The **body** is the lesson text.

````markdown
---
id: html-headings
title: Headings
track: html
order: 2
challenge:
  instructions: Add a big heading that says "Hello world".
  files:
    index.html: |
      <body>
        <!-- write your heading here -->
      </body>
  checks:
    - type: element-exists
      selector: h1
      message: Your page needs an <h1> heading.
    - type: element-text
      selector: h1
      text: Hello world
      message: The heading should say "Hello world".
  hints:
    - Headings are written like this - <h1>My title</h1>
    - Put the heading between <body> and </body>.
  solution:          # shown after the last hint ("Still stuck? Show the solution")
    index.html: |
      <body>
        <h1>Hello world</h1>
      </body>
---

# Headings

Headings are the titles on a page. `<h1>` is the biggest one…
````

Track file (`content/html/_track.md`):

```markdown
---
id: html
title: HTML
order: 1
description: The building blocks of every web page.
---
```

Rules:
- `files` decides which editor tabs appear. The file extension decides the language
  (`.html`, `.css`, `.js`, `.ts`). A lesson with no `challenge` is just reading. "Mark as done" completes it.
- Optional `readonly: [index.html]` locks files the learner shouldn't change (for example, in CSS lessons).
- The `track` in the lesson must match the folder name. The content loader warns in the console if it doesn't.

### Check types (small, fixed list, easy to read)

| type | fields | example use |
|---|---|---|
| `element-exists` | selector, count? | "page has an `<h1>`" |
| `element-text` | selector, text (or `contains`) | "h1 says Hello world" |
| `attribute` | selector, name, value? | "img has an alt" |
| `style` | selector, property, value | "h1 is red" (compared using real computed styles) |
| `has-class` | selector, class | Tailwind: "button has `bg-blue-500`" |
| `function-returns` | name, args, expected | "`add(2, 3)` returns 5" |
| `variable-equals` | name, expected | "`age` is 30" |
| `console-includes` | text | "logged Hello" |
| `no-errors` | — | code runs without crashing |
| `no-type-errors` | — | TS has no type errors |
| `code-includes` | text, file? | "your code uses setTimeout" (decided in the app, on the learner's own files) |
| `after-click` | selector, times?, then (another check) | React: "after clicking + the counter shows 1" |
| `after-type` | selector, text, then (another check) | "after typing Ana, the page says Hello, Ana!" (works with React `onChange`) |
| `custom` | code (`return …` true/false), label | escape hatch: a media query exists, the page title changed… |

Every check has an optional `message` (help shown when it fails) and an optional `label`
(shown instead of the automatic description, e.g. `label: ".card has padding: 16px"` for a
`padding-top` style check).

---

## 6. How running and checking works

```
 Renderer (App)                                  Sandboxed iframe (preview.html)
 ─────────────                                   ──────────────────────────────
 user types → wait 400 ms
 TS? → Monaco worker → JS + type errors
 build message {html, css, js, tailwind?, checks}
 recreate iframe (fresh page every run)  ───────▶ receives message (postMessage)
                                                  writes the user's page into itself
                                                  captures console.log + errors
                                                  runs user JS
                                                  runs each check
 ◀──────── {console, errors, checkResults} ─────  posts results back
 show results, save code,
 all passed? → mark lesson completed
```

Details:
- The iframe uses `sandbox="allow-scripts"` with **no** `allow-same-origin`, so it can't reach the app,
  local storage, Node or the disk.
- `preview.html` has its own strict Content-Security-Policy: `default-src 'none'` plus inline
  scripts and styles. User code therefore **can't load anything from the network**. That matches offline use and is safer.
- The renderer only accepts messages where `event.source` is our iframe.
- **Tailwind:** for Tailwind lessons, the renderer imports the local `@tailwindcss/browser` file as text
  and sends it along. It runs inside the iframe. No CDN.
- **`style` checks:** the browser reports colours as `rgb(…)`. Before comparing, the checker turns
  `red` into `rgb(255, 0, 0)` by applying it to a hidden element. Lesson authors can write normal CSS values.
- **Function checks:** the checker runs after the user's script in the same page. It can see top-level
  `function add` and `let age`.
- **Too slow / endless loop:** if no results arrive within 8 s (first 3 s; raised for the async track), we show "Your code took too long. Is there a
  loop that never ends?" and replace the iframe. Because an endless `while (true)` can still freeze the window,
  step 14 adds loop protection: a small code change that stops any loop after ~1 s.
- **TypeScript errors:** Monaco shows red squiggles in the editor. `friendlyErrors.ts` also turns
  common error codes into plain English. Example: TS2322 "Type 'string' is not assignable to type 'number'"
  → "Line 3: you said this would be a number, but you gave it text."
- **Runtime errors** are shown like this: "Line 5: `prnt` is not defined. Check the spelling."

### 6b. React in the preview (steps 15–17)

- **JSX → JS**: the same Monaco TypeScript worker used for TS also compiles `.jsx` / `.tsx`.
  No new compiler is needed.
- **React offline**: React 19 no longer ships a single drop-in file. `preview-runtime/react-runtime.ts`
  imports React and ReactDOM and puts them on `window`. Vite builds it once into one file. The renderer
  imports that file as text and sends it into the iframe, the same way as Tailwind.
- **`import` statements**: learner code like `import { useState } from 'react'` is compiled to
  `require('react')`. A tiny `require` function (~10 lines) inside the iframe returns `window.React`.
  Lessons with several files (`App.jsx`, `Button.jsx`) use the same `require`.
- **Starting the app**: the starter files include `main.jsx`, which calls `createRoot(...).render(<App />)`,
  just like a real React project. The learner mostly edits `App.jsx`.
- **Waiting for React**: React draws slightly after the code runs. The checker waits until the page
  stops changing (or ~200 ms) before running the checks.
- **`after-click` check**: clicks the element (optionally several times), waits for React to redraw,
  then runs its `then` check. This is what makes `useState` lessons testable.
- Example:

```yaml
checks:
  - type: element-text
    selector: p
    text: "Count: 0"
  - type: after-click
    selector: button
    times: 2
    then:
      type: element-text
      selector: p
      text: "Count: 2"
      message: Clicking the button twice should show "Count: 2".
```

### Lesson states
- **Completed**: all checks passed once (or "Mark as done" for reading lessons).
- **Unlocked**: it's the first lesson of a track, or the previous lesson in that track is completed.
- **Locked**: everything else. You can't open it, and it has a 🔒 with a tooltip "Finish the lesson before first".
- All tracks are open from the start, so someone who knows HTML can jump to CSS. This is easy to change later.

### Progress data (`progress.json` via electron-store)

```json
{
  "completed": ["html-first-page", "html-headings"],
  "code": {
    "html-links": { "index.html": "<body>…</body>" }
  },
  "lastLessonId": "html-links"
}
```

Code is saved after each run (debounced). A "Reset code" button goes back to the starter files.

---

## 7. Security checklist

- `contextIsolation: true`, `nodeIntegration: false`, `sandbox: true` on the window.
- Preload exposes only `window.api.getProgress()`, `saveProgress(data)` and `resetProgress()`. Main checks the data shape before saving.
- Renderer CSP: `default-src 'self'`, no remote sources (Monaco workers are local).
- Block new windows (`setWindowOpenHandler` → deny) and navigation away from the app (`will-navigate` → prevent).
- User code runs only in the sandboxed iframe (section 6).

---

## 8. Implementation steps

Each step is small and ends with something you can see and test.

1. **Scaffold**: create the electron-vite React + TS project and apply the security settings from section 7. *Test:* `npm run dev` opens a window that says "Hello".
2. **Tailwind for the app UI**: add Tailwind v4 and build the empty 3-column layout. *Test:* the coloured columns show.
3. **Content loading**: add `types.ts`, `content.ts` and two HTML lesson files. *Test:* the track list prints in the dev-tools console.
4. **Sidebar**: show tracks and lessons, and click to select one (no locking yet). *Test:* clicking changes the highlighted lesson.
5. **LessonView**: render the Markdown, instructions and hints. *Test:* the lesson text looks right and hints appear one by one.
6. **Monaco editor (offline)**: show file tabs with the starter code. *Test:* the editor works with Wi-Fi turned off.
7. **Preview**: add `preview.html` and the sandboxed iframe, debounced updates for HTML/CSS/JS, and the console panel. *Test:* typing updates the preview, and `console.log` shows up.
8. **Checks**: implement the HTML/CSS check types and the `ResultsPanel`. Finish 3 HTML + 3 CSS lessons. *Test:* do a challenge wrong and then right.
9. **JS checks**: add `function-returns`, `variable-equals`, `console-includes`, `no-errors`, friendly runtime errors, and the 3 s timeout. Add 3 JS lessons. *Test:* the JS challenges pass and fail correctly.
10. **Progress storage**: add electron-store, the IPC handlers and the preload API, then save code and completed lessons. *Test:* restart the app and the code and ticks are still there.
11. **Locked / unlocked / completed** in the sidebar, plus "Next lesson" and "Reset code". *Test:* lesson 2 is locked until lesson 1 passes.
12. **TypeScript**: compile with the Monaco worker, add `no-type-errors` and friendly type errors, and add 3 TS lessons. *Test:* a type mistake shows a plain-English message.
13. **Tailwind in the preview**: bundle `@tailwindcss/browser`, add the `has-class` check and 2–3 Tailwind lessons. *Test:* classes work with Wi-Fi turned off.
14. **Endless-loop protection** and polish (empty states, keyboard focus, small UI fixes). *Test:* `while(true){}` shows a friendly message and doesn't freeze the app.
15. **React in the preview**: build the React runtime file, compile JSX with the Monaco worker, add the small `require` and the "wait for React" step. Add 1 React lesson (a component that shows a greeting). *Test:* editing `App.jsx` updates the preview, with Wi-Fi turned off.
16. **`after-click` check**: add the new check type and friendly React errors (for example, "Components must start with a capital letter"). *Test:* a counter challenge passes only when clicking really works.
17. **React lessons**: finish 3 React lessons (components, props, `useState`), including one with two files. *Test:* do each lesson wrong and then right.
18. **Packaging**: build a Windows installer. *Test:* install it, turn off the network and do a lesson from each track.

---

## 9. Decisions

1. **Location**: `C:\Users\Claude\Documents\Repos\webdev-learn`, its own git repo.
2. **Track locking**: all tracks are open from the start. Lessons unlock one by one inside each track.
3. **Lesson language**: English.

## 10. Status: all 18 steps done, and what changed from the plan

Everything was tested in the **built** app (and step 18 in the packaged app), driven through
Chrome DevTools. What turned out different from the plan above:

- **`preview.html` lives in `src/renderer/public/`**, so Vite copies it as-is (in dev it would
  otherwise inject its own script, which the preview's strict CSP blocks).
- **Error line numbers** come from a `//# sourceURL=script.js` comment on the *first* line of the
  learner's script (at the end it's missed after a syntax error). For TS/JSX files, whose compiled
  lines don't match, the compiler also makes a **source map**: the preview reports the compiled
  line (found in the error's stack), and `runners/sourceMap.ts` turns it into the learner's line.
  Type/syntax errors from the compiler already have the right line.
- **Step 14**: no loop-rewriting was needed. The preview iframe runs in its own process, so
  `while (true) {}` never freezes the app; the 3 s timeout removes the stuck iframe.
  Added instead: `alert()` → console, frames can only load `preview.html` (via
  `session.webRequest`; the `will-frame-navigate` event doesn't fire for navigations started
  inside the sandboxed preview), all permission requests denied, minimum window size.
- **TypeScript and JSX** compile with Monaco's own TS/JS workers. `moduleDetection: force` keeps
  lessons from seeing each other's variables. The workers start lazily, so compiling waits for them.
- **React**: `preview-runtime/react-runtime.ts` is bundled by `npm run build:react-runtime`
  (run automatically by `dev` and `build`) into one script, React's *development* build for clearer
  warnings. Each `.jsx` file becomes a small module; a tiny `require` in `preview.html` resolves
  `'react'` and `'./App'`, then starts `main.jsx`. React lessons use `.jsx` (not `.tsx`).
- **Checks** wait until the page stops changing (Tailwind CSS, React drawing) and run one by one,
  so `after-click` can wait for React between clicks. Object comparisons ignore key order.
- **Lesson ids have no number** (`js-objects`, not `js-08-objects`), so lessons can be
  reordered by changing only `order` and file names, without losing saved progress.
  Each track is ordered so a lesson only uses things taught before it.
- **More lessons (135 in total)**: HTML 14, CSS 16, JavaScript 20, TypeScript 12, Tailwind 11,
  React 16, Async & data 11, React hooks 18, Real-world React 8, Testing 9. Each track ends with a small project lesson. Every lesson was tested: the starter
  fails its checks and a correct solution passes.
- **New check types** `after-type` (types into an input, firing `input`/`change` so React's
  `onChange` sees it) and `custom` (a one-line `return …` condition).
- **The preview iframe has `allow-forms`**: without it the browser blocks a form before its
  `submit` event fires, so form lessons can't work. Unhandled submits are still cancelled in
  `preview.html`, and the main process still stops the preview from loading other pages.
- **Sample pictures**: `cat.jpg`, `dog.jpg`, `beach.jpg`, `mountains.jpg`, `pizza.jpg`,
  `team.jpg` and `me.jpg` sit next to `preview.html` (in `src/renderer/public/`), so
  `<img src="cat.jpg">` just works. A missing picture gives a console warning listing them.
- **The built app is served from `app://bundle/`** (a custom protocol in `src/main/index.ts`)
  instead of `file://`, because a sandboxed frame may not load `file://` pictures. The handler
  only serves files inside `out/renderer`. Dev still uses the Vite server.
- **Preview sizes**: "View as: Full / Tablet (768px) / Phone (375px)" above the preview. Only the
  iframe's width changes; the page doesn't run again. The checks still run at the width shown,
  so responsive lessons check the code (media query, `md:` class), not the layout at each size.
- **Error lines for TS/JSX** come from source maps (see "Error line numbers" above).
- **Solutions**: every lesson has `challenge.solution` (the starter, solved; only the files the
  learner changes). After the last hint a "Show the solution" button opens it in a window over
  the app. The learner's code is never replaced. All solutions pass their checks.
- **Playground** (top of the sidebar): free coding with no checks, in 4 templates (HTML/CSS/JS,
  TypeScript, Tailwind, React). Its code is saved in `progress.code` under `playground-…` ids.
- **Search** box in the sidebar filters lessons by title (or track name).
- **Back up / Restore** (sidebar footer): saves `progress.json` to a file, or loads one back.
  The main process opens the file dialogs and checks a restored file like any saved progress.
- **`backgroundThrottling: false`**: when the window was behind another one, Chromium slowed
  timers to ~1/s and lessons with clicks wrongly hit the 3-second "took too long" limit.
- **Async & data track**: timers, Promises, async/await, fetch, errors, loading states, POST,
  then fetching in React and a user-search project.
- **The practice API** (in `preview.html`): the preview replaces `fetch` with a pretend server
  at `https://api.example.com` (`/users`, `/users/1`, `/users?search=`, `/products`, `/todos`
  GET and POST, `/weather?city=`, `/broken`). It answers after 250 ms with a real `Response`
  and logs each request in the console. Other addresses fail with a "no internet" message.
- **Checks wait for async work**: the preview counts pending fetches and timers of 2 s or less.
  The checker starts (and continues after each click or typing) only when that count is 0 and
  the page stopped changing. Its own waiting uses the real `setTimeout`. Because of this
  waiting, the "took too long" limit is now 8 s.
- **React hooks track**: rules of hooks, useState (snapshot, updater, starting function),
  useEffect (when it runs, cleanup), useRef (element, value box), useMemo, useCallback (with memo,
  and the reload + useEffect pattern), useContext, useReducer, custom hooks. Then 5 lessons build
  a feature the GhafWeb way: `features/<name>/` with `api/`, `hooks/` (read hook
  `useFetchX` → `{ data, isLoading, error, reload }`, action hook `useSaveX` → `{ save, isSaving }`,
  page hook `useXPage`), `components/`, `pages/` and `index.js`. In JavaScript, not TypeScript.
- **Modules in folders** (React lessons): file names can have folders (`features/products/api/products.js`),
  imports are resolved from the importing file's folder (`../api/products`), and importing a folder
  loads its `index.js`. In a lesson with `.jsx` files, `.js` files are modules too. The JS
  compiler writes to an `outDir` (else it can't compile `x.js` to `x.js` and silently emits
  nothing). Each module is wrapped on its sourceURL line, so error lines map through source maps.
- **Checks**: `custom` may return a Promise (to wait); `window.__previewRequests` lists every
  practice-API request (e.g. to spot an endless reload loop). The practice API also has
  `POST /products`.
- **Draws counter** (React lessons): "🖌 Draws: App ×3 · LikeButton ×1" above the preview. The
  preview swaps React's `jsx`/`jsxs` for versions that hand React a counting copy of each
  component (always the same copy per component, so React keeps its state; `memo` components
  get their inner function counted). Reported to the app at most every 50 ms; resets each run.
- **Quick check** (`quiz:` in a lesson header): multiple-choice questions after the lesson text,
  with an explanation after the right answer. Optional; they don't count for finishing a lesson.
- **React in TypeScript**: `.tsx` (and `.ts` in React lessons) compile as modules with full strict
  type checking. React's real `.d.ts` files (from @types/react, @types/react-dom, csstype) are given
  to Monaco as a pretend `node_modules`. Before compiling, every code file gets a Monaco model
  (`prepareModels`) so imports between files type-check. Type errors don't stop the page; only
  syntax errors do (`isSyntaxError`). The Playground has a "React + TypeScript" template.
- **react-router 8.4** (the version real projects use) is in the React runtime. The editor gets a
  small hand-written description of the parts the lessons use (`preview-runtime/types/react-router.d.ts`).
  Lessons use `createMemoryRouter` (the preview has no address bar). Link clicks the page's code
  already handled aren't reported as "This link would open".
- **Real-world React track** (TypeScript): typed props/state/events, `types.ts` + typed api, typed read
  and action hooks, a `styles/` file with dark mode, shared `components/ui`, `routes.tsx` per feature.
- **Testing engine**: `preview-runtime/test-runtime.ts` bundles the real Vitest `expect` (@vitest/expect
  + chai, built the way Vitest builds it), `vi.fn`/`spyOn` (@vitest/spy), Testing Library, user-event
  and jest-dom, plus our own describe/it/beforeEach/afterEach runner (2 s per test, cleanup after each).
  React is NOT inside it: it borrows the page's React (`window.__previewShared`) - two Reacts break
  hooks. A lesson with `*.test.ts(x)` files runs the tests instead of main: each test file on its own
  (fresh modules and fakes, like Vitest), a ✅/❌ report on the page and in the console.
  `vi.mock(path, factory)` is moved to the end of line 1 of the compiled code (`runners/testFiles.ts`,
  other lines keep their numbers), and the module loader returns the factory's result for that path.
  Editor types: simplified `vitest.d.ts`, `testing-library-react.d.ts`, `user-event.d.ts`.
  New check `tests-pass` {count?, name?}. The preview always writes a `<body>` (lessons without HTML).
- **Testing track**: first test, matchers, render/screen, userEvent, vi.fn, vi.mock, renderHook +
  waitFor, act for action hooks, and a project testing a whole feature.
- **Packaging**: libraries the window uses are bundled by Vite, so they're `devDependencies`;
  only `electron-store` ships in `node_modules`. Dev and the installed app share
  `%APPDATA%\webdev-learn\progress.json`.
