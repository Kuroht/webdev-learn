---
id: html-tables
title: Tables
track: html
order: 7
challenge:
  instructions: Make a table with a header row (Name, Age) and two rows - Ana is 12, Ben is 10.
  files:
    index.html: |
      <body>
        <h1>Our team</h1>
        <!-- make the table below -->

      </body>
  checks:
    - type: element-exists
      selector: table th
      count: 2
      label: The header row has 2 cells (Name, Age)
      message: "The first row uses <th> cells - <tr><th>Name</th><th>Age</th></tr>"
    - type: element-exists
      selector: table tr
      count: 3
      label: The table has 3 rows
      message: One header row and two rows of people.
    - type: element-text
      selector: td
      text: Ben
      label: Ben is in the table
      message: Each person's row has two <td> cells - the name and the age.
  hints:
    - <table> holds rows (<tr>). Rows hold cells - <th> for header cells, <td> for normal ones.
    - "A row looks like this - <tr><td>Ana</td><td>12</td></tr>"
  solution:
    index.html: |
      <body>
        <h1>Our team</h1>
        <table>
          <tr>
            <th>Name</th>
            <th>Age</th>
          </tr>
          <tr>
            <td>Ana</td>
            <td>12</td>
          </tr>
          <tr>
            <td>Ben</td>
            <td>10</td>
          </tr>
        </table>
      </body>
---

# Tables

Tables show data in rows and columns, like a timetable or a price list.

```html
<table>
  <tr>
    <th>Fruit</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Apple</td>
    <td>1 €</td>
  </tr>
</table>
```

- `<table>` is the whole table.
- `<tr>` is a **table row**.
- `<th>` is a **header cell** (bold and centred by default).
- `<td>` is a normal **data cell**.

Only use tables for data in rows and columns, not to lay out a page
(that's what CSS flexbox and grid are for).
