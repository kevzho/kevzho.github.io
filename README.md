# kevinzhou.dev

Plain HTML and CSS, terminal-themed. No framework, no build step.

- `index.html`: home page (blurb and links)
- `publications.html`, `work.html`, `writing.html`, `cv.html`: the other pages
- `resume.pdf`: the cv, and `cv.png`: the picture of its first page
- `photos/`: the picture hanging on each page
- `style.css`: all the styling
- `theme.js`: the light/dark switch
- `intro.js`: the ascii intro on the home page, and `scene.js`: the picture it draws, as text
- `scene.webp`: the same picture, faint behind every page
- `vercel.json`: sends old URLs to the new pages

The sidebar is copied into every page, so change it in all five `.html` files.

## Work on it

Open this folder in VS Code and click **Go Live** in the bottom-right corner (Live Server extension).
The site opens at http://127.0.0.1:5500 and refreshes every time you save.

## Deploy

Push to `main`. Vercel serves the files as they are.

## Update the cv

Replace `resume.pdf`, then make a new preview picture (on a Mac):

    qlmanage -t -s 2200 -o . resume.pdf && mv resume.pdf.png cv.png
