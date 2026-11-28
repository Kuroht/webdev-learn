import { useState } from 'react'
import Editor from '@monaco-editor/react'
import { getModelPath } from '../monacoSetup'

type CodeEditorProps = {
  lessonId: string
  files: Record<string, string> // file name → code
  readonlyFiles: string[]
  onChange: (fileName: string, code: string) => void
  onReset: () => void
}

// Monaco with one tab per file. Only the open tab's file is shown.
function CodeEditor({ lessonId, files, readonlyFiles, onChange, onReset }: CodeEditorProps) {
  const fileNames = Object.keys(files)
  const [activeFile, setActiveFile] = useState(getFirstEditableFile(fileNames, readonlyFiles))
  const isReadonly = readonlyFiles.includes(activeFile)

  return (
    <div className="flex h-full flex-col bg-[#1e1e1e]">
      {/* overflow-x-auto: with many files (a whole feature folder), the tabs scroll sideways */}
      <div className="flex shrink-0 overflow-x-auto bg-gray-900">
        {fileNames.map((fileName) => (
          <FileTab
            key={fileName}
            fileName={fileName}
            isActive={fileName === activeFile}
            isReadonly={readonlyFiles.includes(fileName)}
            onClick={() => setActiveFile(fileName)}
          />
        ))}
        <button
          type="button"
          onClick={onReset}
          className="ml-auto shrink-0 px-4 py-2 text-xs text-gray-400 hover:text-white"
        >
          ↺ Reset code
        </button>
      </div>

      {/* min-h-0 lets the editor shrink to fit the box instead of overflowing it */}
      <div className="min-h-0 flex-1">
        <Editor
          // A unique path per lesson and file, so each one keeps its own undo history.
          path={getModelPath(lessonId, activeFile)}
          language={getLanguage(activeFile)}
          value={files[activeFile]}
          onChange={(code) => onChange(activeFile, code ?? '')}
          theme="vs-dark"
          loading="Loading editor…"
          options={{
            readOnly: isReadonly,
            minimap: { enabled: false },
            fontSize: 14,
            tabSize: 2,
            wordWrap: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true // resize the editor when the window resizes
          }}
        />
      </div>
    </div>
  )
}

type FileTabProps = {
  fileName: string
  isActive: boolean
  isReadonly: boolean
  onClick: () => void
}

function FileTab({ fileName, isActive, isReadonly, onClick }: FileTabProps) {
  let colors = 'text-gray-400 hover:text-gray-200'
  if (isActive) {
    colors = 'bg-[#1e1e1e] text-white'
  }

  // "features/products/hooks/useProducts.js" shows as "hooks/" (small and grey) + "useProducts.js".
  // Only the last folder: the full path would make every tab very wide. Hover shows it all.
  const parts = fileName.split('/')
  const name = parts[parts.length - 1]
  let folder = ''
  if (parts.length > 1) {
    folder = parts[parts.length - 2] + '/'
  }

  return (
    <button
      type="button"
      onClick={onClick}
      title={fileName}
      className={`shrink-0 whitespace-nowrap px-4 py-2 text-sm ${colors}`}
    >
      {folder && <span className="text-xs text-gray-500">{folder}</span>}
      {name}
      {isReadonly && <span title="You can't change this file"> 🔒</span>}
    </button>
  )
}

// Open the first file the learner can change (in CSS lessons, index.html is often locked).
function getFirstEditableFile(fileNames: string[], readonlyFiles: string[]): string {
  for (const fileName of fileNames) {
    if (!readonlyFiles.includes(fileName)) {
      return fileName
    }
  }
  return fileNames[0]
}

// "style.css" → "css". Monaco uses this for colours and autocomplete.
function getLanguage(fileName: string): string {
  if (fileName.endsWith('.html')) return 'html'
  if (fileName.endsWith('.css')) return 'css'
  if (fileName.endsWith('.ts') || fileName.endsWith('.tsx')) return 'typescript'
  if (fileName.endsWith('.js') || fileName.endsWith('.jsx')) return 'javascript'
  return 'plaintext'
}

export default CodeEditor
