---
id: async-react-loading-errors
title: Loading and errors in React
track: async
order: 10
challenge:
  instructions: App shows two ProductLists, and the second one uses a broken server. In ProductList, add isLoading and error states. Show <p>Loading...</p> while loading, and <p className="error">Could not load the products</p> if it fails.
  files:
    ProductList.jsx: |
      import { useState, useEffect } from 'react';

      function ProductList(props) {
        const [products, setProducts] = useState([]);
        // Add an isLoading state (starts true) and an error state (starts '')

        useEffect(() => {
          async function load() {
            const response = await fetch(props.url);
            const data = await response.json();
            setProducts(data);
          }
          load();
        }, [props.url]);

        // While loading, show a loading message
        // If it failed, show the error in a <p className="error">

        return (
          <ul>
            {products.map((product) => <li key={product.id}>{product.name}</li>)}
          </ul>
        );
      }

      export default ProductList;
    App.jsx: |
      import ProductList from './ProductList';

      function App() {
        return (
          <div>
            <h2>Products</h2>
            <ProductList url="https://api.example.com/products" />
            <h2>From a broken server</h2>
            <ProductList url="https://api.example.com/broken" />
          </div>
        );
      }

      export default App;
    main.jsx: |
      import { createRoot } from 'react-dom/client';
      import App from './App';

      createRoot(document.getElementById('root')).render(<App />);
    index.html: |
      <body>
        <div id="root"></div>
      </body>
  readonly:
    - App.jsx
    - main.jsx
    - index.html
  checks:
    - type: element-exists
      selector: li
      count: 3
      label: The first list shows the 3 products
      message: Only call setProducts(data) when response.ok is true.
    - type: element-text
      selector: ".error"
      text: Could not load the products
      label: The broken one says "Could not load the products"
      message: "When response.ok is false, call setError(\"Could not load the products\"), and show it - {error && <p className=\"error\">{error}</p>}"
    - type: code-includes
      file: ProductList.jsx
      text: Loading...
      label: There is a "Loading..." message for while it waits
      message: "if (isLoading) { return <p>Loading...</p>; }"
    - type: custom
      code: "return !document.querySelector('#root').textContent.includes('Loading')"
      label: The "Loading..." messages go away when it's done
      message: Call setIsLoading(false) when loading has finished - also when it failed.
    - type: no-errors
  hints:
    - "const [isLoading, setIsLoading] = useState(true); and const [error, setError] = useState('');"
    - "In load - if (!response.ok) { setError(\"Could not load the products\"); } else { setProducts(await response.json()); } and then setIsLoading(false);"
    - "Before the return - if (isLoading) { return <p>Loading...</p>; } and if (error) { return <p className=\"error\">{error}</p>; }"
  solution:
    ProductList.jsx: |
      import { useState, useEffect } from 'react';

      function ProductList(props) {
        const [products, setProducts] = useState([]);
        const [isLoading, setIsLoading] = useState(true);
        const [error, setError] = useState('');

        useEffect(() => {
          async function load() {
            const response = await fetch(props.url);
            if (response.ok) {
              const data = await response.json();
              setProducts(data);
            } else {
              setError('Could not load the products');
            }
            setIsLoading(false);
          }
          load();
        }, [props.url]);

        if (isLoading) {
          return <p>Loading...</p>;
        }
        if (error) {
          return <p className="error">{error}</p>;
        }

        return (
          <ul>
            {products.map((product) => <li key={product.id}>{product.name}</li>)}
          </ul>
        );
      }

      export default ProductList;
---

# Loading and errors in React

Data from a server can be in **three** situations, and a good component shows
each one:

1. **Loading** - the request was sent, but no answer yet.
2. **Failed** - the server answered with an error (or didn't answer).
3. **Done** - here's the data.

In React, you keep track of them with **state**:

```jsx
const [isLoading, setIsLoading] = useState(true);
const [error, setError] = useState('');
const [products, setProducts] = useState([]);
```

When the answer arrives, set the right state, and always say loading is over:

```jsx
if (response.ok) {
  setProducts(await response.json());
} else {
  setError('Could not load the products');
}
setIsLoading(false);
```

Then choose what to draw. A component can return **early**, like a function:

```jsx
if (isLoading) {
  return <p>Loading...</p>;
}
if (error) {
  return <p className="error">{error}</p>;
}
return <ul>…</ul>;
```

In this lesson, `App` shows the same `ProductList` twice: once with the real
products address, and once with `/broken`, which always fails. Your component
has to handle both.

(The "Loading..." text only shows for a quarter of a second in the preview.
On a slow real network it can show for much longer.)
