---
id: async-loading
title: Showing that it's loading
track: async
order: 7
challenge:
  instructions: "When the button is clicked, show \"Loading...\" in #status straight away. Then load the weather for Lisbon, show it in #weather (like \"Lisbon - 21°C, sunny\"), and empty #status again."
  files:
    script.js: |
      const loadButton = document.querySelector("#load");
      const statusText = document.querySelector("#status");
      const weatherText = document.querySelector("#weather");

      loadButton.addEventListener("click", async () => {
        // 1. Show "Loading..." in #status
        // 2. Fetch https://api.example.com/weather?city=Lisbon
        // 3. Show it in #weather, like "Lisbon - 21°C, sunny"
        // 4. Empty #status again
      });
    index.html: |
      <body>
        <h1>Weather</h1>
        <button id="load">Load the weather</button>
        <p id="status"></p>
        <p id="weather"></p>
      </body>
  readonly:
    - index.html
  checks:
    - type: element-text
      selector: "#weather"
      text: ""
      label: Nothing loads before the click
      message: Only fetch inside the click listener.
    - type: custom
      code: "document.querySelector('#load').click(); return document.querySelector('#status').textContent.includes('Loading')"
      label: Clicking shows "Loading..." straight away
      message: "Set statusText.textContent = \"Loading...\"; as the FIRST line in the listener, before the fetch."
    - type: after-click
      selector: "#load"
      then:
        type: element-text
        selector: "#weather"
        text: Lisbon - 21°C, sunny
      label: Then the weather says "Lisbon - 21°C, sunny"
      message: "weatherText.textContent = data.city + \" - \" + data.temperature + \"°C, \" + data.sky;"
    - type: element-text
      selector: "#status"
      text: ""
      label: The "Loading..." text goes away afterwards
      message: "After showing the weather, empty it - statusText.textContent = \"\";"
    - type: no-errors
  hints:
    - "The first line in the listener - statusText.textContent = \"Loading...\";"
    - "Then - const response = await fetch(\"https://api.example.com/weather?city=Lisbon\"); and const data = await response.json();"
    - The data looks like { city - "Lisbon", temperature - 21, sky - "sunny" }.
  solution:
    script.js: |
      const loadButton = document.querySelector("#load");
      const statusText = document.querySelector("#status");
      const weatherText = document.querySelector("#weather");

      loadButton.addEventListener("click", async () => {
        statusText.textContent = "Loading...";
        const response = await fetch("https://api.example.com/weather?city=Lisbon");
        const data = await response.json();
        weatherText.textContent = data.city + " - " + data.temperature + "°C, " + data.sky;
        statusText.textContent = "";
      });
---

# Showing that it's loading

Real servers can take a second or more to answer. If nothing happens after a
click, people think the page is broken, and click again (and again).

So good pages show that something is happening:

1. **Before** the request: show a message (or a spinner), like "Loading...".
2. **After** it: show the data, and hide the message.

```js
button.addEventListener("click", async () => {
  statusText.textContent = "Loading...";
  const response = await fetch("https://api.example.com/users/2");
  const user = await response.json();
  nameText.textContent = user.name;
  statusText.textContent = "";
});
```

Because of `await`, the lines after the `fetch` wait for the answer, but the
first line runs straight away. That's exactly what we want.

A listener function can be `async` too: put `async` before its `()`.
