# park-lab-gingerbread-site

Site for our Park Lab/Neurology team's gingerbread competition entry: Santa's brain, built in gingerbread (CUIMC Gingerbread Competition 2026). The title is **Brainstorming for Christmas**. Visitors reach the site by scanning a QR code at the display, so it is designed phone first.

Live at https://bl3110.github.io/park-lab-gingerbread-site/

The site has three parts on one page:

- **Credits:** the team. A pinned photo slideshow with names rolling beneath it. The names roll by themselves, and visitors can also scroll through them.
- **Notebook:** the build, as dated entries with photos and a "note to self".
- **Brain:** a drawing of Santa's brain. Tap a part to see what it does and what we built there.

## How it's built

A plain static site: HTML, CSS and JavaScript, with no build step and nothing to install. GitHub Pages serves the files as they are, from the `main` branch.

```
index.html             the page
css/styles.css         look and layout
js/content.js          ALL names, text and photo lists: edit this one
js/site.js             behaviour (auto-roll, slideshow, brain, photo viewer, share)
images/credits/        credits photos
images/notebook/       notebook photos
images/brain/          photos of each part of the brain
tools/check-content.js lists what's still left to fill in
```

To check what's left to fill in:

```
node tools/check-content.js
```
