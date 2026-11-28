// The React that runs inside the preview, for the React lessons.
// React 19 no longer ships a single drop-in file, so we make one:
// `npm run build:react-runtime` bundles this file (and React itself) into
// preview-runtime/dist/react-runtime.js. The app sends that file into the preview as text.
import * as React from 'react'
import * as ReactDOM from 'react-dom'
import * as ReactDOMClient from 'react-dom/client'
import * as ReactTestUtils from 'react-dom/test-utils'
import * as JsxRuntime from 'react/jsx-runtime'
// Pages and routes, for the "Real-world React" lessons (the same version as real projects use).
import * as ReactRouter from 'react-router'

// The preview's small require() (see preview.html) looks these up by name,
// so `import { useState } from 'react'` in a lesson finds React here.
const previewModules = {
  react: React,
  'react-dom/client': ReactDOMClient,
  'react/jsx-runtime': JsxRuntime,
  'react-router': ReactRouter
}

Object.defineProperty(window, '__previewModules', { value: previewModules })

// The test runtime (test-runtime.ts, testing lessons only) must use THIS React, not a copy of
// its own: two Reacts on one page break hooks. So we share React through these names.
Object.defineProperty(window, '__previewShared', {
  value: {
    react: React,
    reactDom: ReactDOM,
    reactDomClient: ReactDOMClient,
    reactTestUtils: ReactTestUtils
  }
})
