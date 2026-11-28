---
id: async-errors
title: When things go wrong
track: async
order: 6
challenge:
  instructions: "Paris isn't in the practice API, so the request fails (404). Make showWeather check response.ok, and show \"Sorry, no weather for Paris\" in #error instead of filling #weather."
  files:
    script.js: |
      const weatherText = document.querySelector("#weather");
      const errorText = document.querySelector("#error");

      // Paris isn't in the practice API, so this request fails with 404.
      // Check response.ok, and show "Sorry, no weather for <city>" in #error instead.
      async function showWeather(city) {
        const response = await fetch("https://api.example.com/weather?city=" + city);
        const data = await response.json();
        weatherText.textContent = data.city + " - " + data.temperature + "°C";
      }

      showWeather("Paris");
    index.html: |
      <body>
        <h1>Weather</h1>
        <p id="weather"></p>
        <p id="error"></p>
      </body>
  readonly:
    - index.html
  checks:
    - type: element-text
      selector: "#weather"
      text: ""
      label: "#weather stays empty (no \"undefined\")"
      message: When response.ok is false, don't use the data. The server sent an error, not weather.
    - type: element-text
      selector: "#error"
      text: Sorry, no weather for Paris
      label: "#error says \"Sorry, no weather for Paris\""
      message: "errorText.textContent = \"Sorry, no weather for \" + city;"
    - type: no-errors
      message: Catch the error with try / catch, so it doesn't reach the console.
  hints:
    - "After the fetch, check it - if (!response.ok) { throw new Error(\"Not found\"); }"
    - "Wrap the code in try { ... } catch (error) { ... }"
    - "In the catch block - errorText.textContent = \"Sorry, no weather for \" + city;"
  solution:
    script.js: |
      const weatherText = document.querySelector("#weather");
      const errorText = document.querySelector("#error");

      async function showWeather(city) {
        try {
          const response = await fetch("https://api.example.com/weather?city=" + city);
          // A 404 or 500 answer doesn't throw by itself, so we check it
          if (!response.ok) {
            throw new Error("No weather for " + city);
          }
          const data = await response.json();
          weatherText.textContent = data.city + " - " + data.temperature + "°C";
        } catch (error) {
          errorText.textContent = "Sorry, no weather for " + city;
        }
      }

      showWeather("Paris");
---

# When things go wrong

Loading data doesn't always work: the address can be wrong, the server can have a
problem, or the internet can be down. A good page says so, instead of showing
`undefined` or nothing at all.

## Check `response.ok`

Every response has a **status** number:

- `200` - OK, here's your data.
- `404` - not found (a wrong address, or something that doesn't exist).
- `500` - the server had a problem.

**Careful:** `fetch` doesn't treat 404 or 500 as an error! The server *did*
answer, so the Promise resolves as normal. You check it yourself with
`response.ok`, which is `true` for good answers (200-299):

```js
if (!response.ok) {
  throw new Error("Request failed with status " + response.status);
}
```

## Catch errors with try / catch

You met `try` / `catch` in the JavaScript track. With `await`, it catches
problems from `fetch` too:

```js
async function loadUser() {
  try {
    const response = await fetch("https://api.example.com/users/99");
    if (!response.ok) {
      throw new Error("Not found");
    }
    const user = await response.json();
    console.log(user.name);
  } catch (error) {
    console.log("Could not load the user");
  }
}
```

If anything in `try` throws, JavaScript jumps straight to `catch`, so the
lines that would use the missing data never run.
