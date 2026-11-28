---
id: html-images
title: Images
track: html
order: 5
challenge:
  instructions: Add an image with src "cat.jpg" and the alt text "A sleeping cat".
  files:
    index.html: |
      <body>
        <h1>My pet</h1>
        <!-- add the image below this line -->

      </body>
  checks:
    - type: element-exists
      selector: img
      message: An image is an <img> tag. It has no closing tag.
    - type: attribute
      selector: img
      name: src
      value: cat.jpg
      message: Give the image the attribute src="cat.jpg".
    - type: attribute
      selector: img
      name: alt
      value: A sleeping cat
      label: The image describes itself with alt text
      message: Add alt="A sleeping cat".
  hints:
    - "An image looks like this - <img src=\"dog.jpg\" alt=\"A happy dog\">"
    - src says which picture to show. alt describes it in words.
  solution:
    index.html: |
      <body>
        <h1>My pet</h1>
        <img src="cat.jpg" alt="A sleeping cat">
      </body>
---

# Images

```html
<img src="beach.jpg" alt="A sunny beach with palm trees">
```

- `<img>` shows a picture. It has **no closing tag**: everything it needs goes inside `<img …>`.
- `src` (*source*) is the picture's file name or web address.
- `alt` (*alternative text*) describes the picture in words.

**Why alt matters:** people who can't see the screen use a *screen reader* that reads
the alt text out loud. And when a picture can't load, the browser shows the alt
text instead.

**Pictures you can use here:** the preview has no internet, but it comes with a few
pictures: `cat.jpg`, `dog.jpg`, `beach.jpg`, `mountains.jpg`, `pizza.jpg`, `team.jpg`
and `me.jpg`. Try a name that doesn't exist, like `cat.png`: the browser shows your
alt text instead, and the console tells you the picture wasn't found.
