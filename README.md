# Learn Web Dev

A desktop app for complete beginners: short lessons and coding challenges for
HTML, CSS, JavaScript, TypeScript, Tailwind and React. Works fully offline.
See `PLAN.md` for how it's built.

## Commands

```bash
npm install
npm run dev        # run the app while developing (live reload)
npm run typecheck  # check the TypeScript
npm run build      # build the app into out/
npm run dist       # build + make the Windows installer in dist/
```

`dev` and `build` first run `npm run build:react-runtime`, which bundles React for the
preview into `preview-runtime/dist/react-runtime.js`.

## Adding a lesson

Add a Markdown file to a track folder in `content/`, for example
`content/css/17-animations.md`. No code changes needed. Copy an existing lesson to start:
the header (between the `---` lines) holds the challenge, the starter files, the checks,
the hints and the solution. The check types are listed in `PLAN.md` (section 5).

- **`order`** decides the position in the track. The number in the file name is only there
  to keep the folder tidy; keep it the same as `order`.
- **`id`** is the lesson's permanent name, used for saved progress: `<track>-<slug>`, with
  **no number** (e.g. `css-animations`). Never change it once people use the lesson, or
  their progress for it is lost. Reordering lessons only changes `order` and file names.
- **`solution`**: the starter files, solved (only the files the learner changes). Learners
  see it after the last hint. Make sure it passes the lesson's own checks.
- **`quiz`** (optional, top level, next to `challenge`): "Quick check" questions shown after the
  lesson text. Each has `question`, optional `code`, `options` (2+), `answer` (0 = the first
  option) and `explanation` (shown after the right answer). See `content/hooks/01-what-is-a-hook.md`.
- **Folders**: in React lessons, files can live in folders (`hooks/useToggle.js`) and import
  each other with relative paths (`'../api/products'`). Every file must exist in the starter.
- **TypeScript and tests**: React lessons can use `.tsx`/`.ts`; files named `*.test.ts(x)` make the
  lesson run its tests (Vitest + Testing Library) instead of the app. Checks: `no-type-errors`,
  `tests-pass` {count?, name?}. Never let a check read `document.body.textContent` or
  `document.scripts`: the page's text includes its own scripts. Use `#root` or a selector.
- **Data**: `fetch` in the preview talks to a pretend API at `https://api.example.com`
  (addresses listed in `content/async/04-fetch.md`; the code is in `preview.html`).
- **Pictures**: lessons can use `cat.jpg`, `dog.jpg`, `beach.jpg`, `mountains.jpg`,
  `pizza.jpg`, `team.jpg` and `me.jpg` (in `src/renderer/public/`). Add more there.
- **YAML tips** - put a text in "double quotes" when it contains:
  - ` #` (a space, then #): YAML treats the rest of the line as a comment and **silently cuts
    the text off**. Example: `instructions: "Style the #title element"`.
  - `: ` (a colon, then a space), or starts with `%`, `&`, `*`, `@`, `[` or `{`.
  - Inside double quotes, write a `"` as `\"`.

## Adding a track

Add a folder in `content/` with a `_track.md` (`id`, `title`, `order`, `description`)
and its lesson files.

## Look and feel

- Light or dark follows the Windows setting (Settings → Personalization → Colors).
- The app icon is `build/icon.png` (512×512). Replace it to change the icon;
  `npm run dist` turns it into the Windows icon.

## Where progress is saved

`%APPDATA%\webdev-learn\progress.json`. At the bottom of the sidebar, "Back up" saves a copy
to a file you choose, "Restore" loads one back, and "Reset progress" empties it.
