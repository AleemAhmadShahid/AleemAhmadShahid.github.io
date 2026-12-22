# Portfolio

Plain HTML, CSS and JavaScript. There is nothing to install or build.

## Run it

Double-click `index.html`. For automatic refresh while you edit, open this folder in VS Code, install the **Live Server** extension, then right-click `index.html` and choose **Open with Live Server**.

## Where things are

| File | What it holds |
| --- | --- |
| `js/content.js` | Your name, links, stats, skills, jobs, education, projects and contact details. Start here. |
| `index.html` | Page structure, section headings and the icons |
| `css/style.css` | All styling. The colours are at the top, dark first and then light. |
| `js/main.js` | Builds the page from `content.js` and runs the menus and contact form |
| `js/theme.js` | Light, dark and system theme |
| `images/` | Placeholder photo and project pictures |

## Common changes

- **Your photo:** put it in `images/`, then set `photo: "images/me.jpg"` in `js/content.js`. A square picture works best.
- **Resume:** put `resume.pdf` beside `index.html`, then set `resume: "resume.pdf"`.
- **Links:** use full addresses that start with `https://`.
- **Page title:** edit `<title>` in `index.html`.
- **Contact form:** it opens the visitor's email app. To receive messages directly, connect the form to a form service or your own backend in `js/main.js`.
