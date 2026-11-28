import { useState } from 'react'
import type { ConsoleLine } from '../types'
import CodeEditor from './CodeEditor'
import Preview from './Preview'
import { ConsoleList } from './ResultsPanel'

// A starting point for the playground: its files, and whether Tailwind is on.
type Template = {
  id: string // also the key its code is saved under, like a lesson id
  name: string
  files: Record<string, string>
  readonly: string[]
  tailwind: boolean
}

export const TEMPLATES: Template[] = [
  {
    id: 'playground-web',
    name: 'HTML, CSS & JS',
    files: {
      'index.html': '<body>\n  <h1>Hello!</h1>\n  <button id="hello">Click me</button>\n</body>\n',
      'style.css': 'body {\n  font-family: sans-serif;\n}\n',
      'script.js': 'const button = document.querySelector("#hello");\nbutton.addEventListener("click", () => {\n  console.log("You clicked!");\n});\n'
    },
    readonly: [],
    tailwind: false
  },
  {
    id: 'playground-ts',
    name: 'TypeScript',
    files: {
      'index.html': '<body>\n  <h1>TypeScript</h1>\n</body>\n',
      'script.ts': 'function greet(name: string): string {\n  return "Hello, " + name;\n}\n\nconsole.log(greet("world"));\n'
    },
    readonly: [],
    tailwind: false
  },
  {
    id: 'playground-tailwind',
    name: 'Tailwind',
    files: {
      'index.html': '<body class="p-8">\n  <h1 class="text-3xl font-bold text-blue-600">Hello Tailwind</h1>\n</body>\n'
    },
    readonly: [],
    tailwind: true
  },
  {
    id: 'playground-react',
    name: 'React',
    files: {
      'App.jsx': "import { useState } from 'react';\n\nfunction App() {\n  const [count, setCount] = useState(0);\n  return (\n    <div>\n      <h1>Hello React</h1>\n      <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>\n    </div>\n  );\n}\n\nexport default App;\n",
      'main.jsx': "import { createRoot } from 'react-dom/client';\nimport App from './App';\n\ncreateRoot(document.getElementById('root')).render(<App />);\n",
      'index.html': '<body>\n  <div id="root"></div>\n</body>\n'
    },
    readonly: ['main.jsx', 'index.html'],
    tailwind: false
  },
  {
    id: 'playground-react-ts',
    name: 'React + TypeScript',
    files: {
      'App.tsx': "import { useState } from 'react';\n\nfunction App() {\n  const [count, setCount] = useState<number>(0);\n  return (\n    <div>\n      <h1>Hello React + TypeScript</h1>\n      <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>\n    </div>\n  );\n}\n\nexport default App;\n",
      'main.tsx': "import { createRoot } from 'react-dom/client';\nimport App from './App';\n\n// The ! says \"I'm sure #root exists\" (getElementById could return null).\ncreateRoot(document.getElementById('root')!).render(<App />);\n",
      'index.html': '<body>\n  <div id="root"></div>\n</body>\n'
    },
    readonly: ['main.tsx', 'index.html'],
    tailwind: false
  }
]

type PlaygroundProps = {
  template: Template
  savedFiles: Record<string, string> | undefined
  onCodeChanged: (files: Record<string, string>) => void // save it
  onChangeTemplate: (templateId: string) => void
}

// A free space to try out code: no lesson, no checks.
// App draws it with key={template.id}, so another template starts it fresh.
function Playground({ template, savedFiles, onCodeChanged, onChangeTemplate }: PlaygroundProps) {
  const [files, setFiles] = useState(savedFiles ?? template.files)
  const [consoleLines, setConsoleLines] = useState<ConsoleLine[]>([])

  function handleCodeChange(fileName: string, code: string) {
    setFiles((oldFiles) => ({ ...oldFiles, [fileName]: code }))
  }

  function handleRunStart(runFiles: Record<string, string>) {
    setConsoleLines([])
    onCodeChanged(runFiles)
  }

  function handleResetCode() {
    const isSure = window.confirm('Go back to the example code? Your playground code will be lost.')
    if (isSure) {
      setFiles(template.files)
    }
  }

  function handleConsoleLine(line: ConsoleLine) {
    setConsoleLines((oldLines) => [...oldLines, line])
  }

  return (
    <>
      {/* Middle column: the template buttons, then the code editor */}
      <main className="flex min-w-0 flex-1 flex-col">
        <div className="border-b border-gray-300 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
          <h1 className="text-xl font-bold">Playground</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Try out anything you like. There are no checks here, and your code is saved.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {TEMPLATES.map((item) => (
              <TemplateButton
                key={item.id}
                name={item.name}
                isSelected={item.id === template.id}
                onClick={() => onChangeTemplate(item.id)}
              />
            ))}
          </div>
        </div>
        <section className="min-h-0 flex-1">
          <CodeEditor
            lessonId={template.id}
            files={files}
            readonlyFiles={template.readonly}
            onChange={handleCodeChange}
            onReset={handleResetCode}
          />
        </section>
      </main>

      {/* Right column: the preview on top, the console below */}
      <div className="flex w-2/5 shrink-0 flex-col border-l border-gray-300 dark:border-gray-700">
        <section className="h-3/5 bg-white dark:bg-gray-900">
          <Preview
            lessonId={template.id}
            files={files}
            checks={[]}
            useTailwind={template.tailwind}
            onRunStart={handleRunStart}
            onConsoleLine={handleConsoleLine}
            onCheckResults={() => {}}
          />
        </section>
        <section className="h-2/5 overflow-auto border-t border-gray-300 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-900">
          <ConsoleList consoleLines={consoleLines} />
        </section>
      </div>
    </>
  )
}

type TemplateButtonProps = {
  name: string
  isSelected: boolean
  onClick: () => void
}

function TemplateButton({ name, isSelected, onClick }: TemplateButtonProps) {
  let colors = 'border-gray-300 text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800'
  if (isSelected) {
    colors = 'border-blue-600 bg-blue-600 text-white'
  }
  return (
    <button type="button" onClick={onClick} className={'rounded-full border px-3 py-1 text-sm ' + colors}>
      {name}
    </button>
  )
}

export default Playground
