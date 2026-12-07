# my-website – example static web project

```
my-website/                 ← the ROOT of the project
├── index.html              ← home page (always at the root)
├── README.md
├── pages/                  ← other HTML pages
│   ├── about.html
│   └── broken.html         ← broken on purpose: fix it!
├── css/
│   └── style.css
├── js/
│   └── main.js
└── assets/                 ← everything that isn't code
    ├── images/  banner.jpg, logo.svg
    ├── audio/   bell.mp3
    ├── videos/  demo.mp4
    └── docs/    course-notes.pdf
```

## Rules for names
- lowercase only: `banner.jpg`, not `Banner.JPG`
- no spaces, no accents: `course-notes.pdf`, not `Course Notes été.pdf`
- use `-` between words
- always use `/` in paths, never `\`

## Relative paths cheat sheet
| You write          | It means                                   |
|--------------------|--------------------------------------------|
| `style.css`        | in the SAME folder as me                   |
| `css/style.css`    | go INTO the `css` folder                   |
| `../style.css`     | go UP one folder                           |
| `../../style.css`  | go UP two folders                          |
| `/css/style.css`   | from the site root (only works on a server)|
| `C:\Users\...`     | ❌ only on your own computer, never use     |
| `https://...`      | ✅ absolute URL, fine for external sites    |

Paths in a CSS file are relative to the **CSS file**, not to the HTML page.

## Exercise
1. Open `index.html` in a browser. Everything should work.
2. Open `pages/broken.html`. Press F12 → Console and read the errors.
3. Fix the 6 mistakes until the page looks like `about.html`.

**Bonus:** create `pages/gallery/photos.html` (two levels deep) that shows the banner, plays the audio and loads the CSS and JS.
