---
id: html-project-profile
title: "Project: your profile page"
track: html
order: 14
challenge:
  instructions: Build a profile page - a <header> with an <h1> name, an image with alt text, a paragraph about you, a list of 3 hobbies, and a link to https://example.com.
  files:
    index.html: |
      <body>
        <!-- Build your profile page here. -->
        <!-- Use everything you learned in the HTML track! -->

      </body>
  checks:
    - type: element-exists
      selector: header h1
      label: A <header> with your name in an <h1>
    - type: attribute
      selector: img
      name: alt
      label: A picture with alt text
    - type: element-exists
      selector: p
      label: A paragraph about you
    - type: element-exists
      selector: ul li
      count: 3
      label: A list of 3 hobbies
    - type: attribute
      selector: a
      name: href
      value: https://example.com
      label: A link to https://example.com
  hints:
    - Do one part at a time, and watch the checks turn green.
    - Look back at the earlier lessons - Headings, Lists, Links, Images and Page structure.
    - "For your picture you can use me.jpg - <img src=\"me.jpg\" alt=\"A photo of me\">"
  solution:
    index.html: |
      <body>
        <header>
          <h1>Ana Silva</h1>
        </header>
        <img src="me.jpg" alt="A photo of me">
        <p>Hi! I am Ana and I am learning to make web pages.</p>
        <ul>
          <li>Drawing</li>
          <li>Football</li>
          <li>Coding</li>
        </ul>
        <a href="https://example.com">My website</a>
      </body>
---

# Project: your profile page

Time to put it all together! Build a small page about yourself
(or a made-up person, or your pet).

It needs:

- a `<header>` with your name in an `<h1>`
- an `<img>` with good `alt` text
- a `<p>` about you
- a `<ul>` with 3 hobbies
- a link (`<a>`) to `https://example.com`

There's no single right answer: write it your own way.
When it's done, keep it! In the CSS track you'll learn how to make pages like this look great.
