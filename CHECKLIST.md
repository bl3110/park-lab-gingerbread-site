# Launch checklist

The site is built and works with placeholders: names show as `[Name]` and photos as tinted blocks. This list covers everything left before the competition, in order. Tick items off as you go (`- [x]`).

To see what's still missing at any point, run this from the project folder:

```
node tools/check-content.js
```

It lists every placeholder left, every photo not added yet, and any photo file it can't find.

---

## 1. Decisions needed

- [x] **Auto-roll after a touch.** Decided: the roll starts again after 5 seconds without a touch or scroll. To change the delay, edit `resumeAfter` in `js/content.js` (`0` means it waits for the Play button).
- [x] **Public repository.** Decided: fine, since the site is public anyway.
- [x] **Notebook entries.** Decided: four entries (The team, “Brain”storming, Assembly, The finished product), followed by the Brain section.
- [ ] **Entry title.** The working title is "Brainstorming for Christmas". If it changes:
  - in `js/content.js`, update `site.title`, `site.shareText` and `credits.recipe.title`
  - in `index.html`, update the `<title>` line and the `og:title` line near the top
  - if "Brainstorming" stays in the title, consider renaming notebook entry 02 so the joke isn't made twice
- [ ] **Credits by person or by job.** Set up by person: each name appears once, with all of that person's roles beneath it. To list by job instead, with names repeated, see the note above `groups` in `js/content.js`.
- [ ] **Credit roles.** The roles in `credits.groups` are placeholders. Choose the final wording, then match roles to people.

## 2. Preview the site on your computer

- [ ] In File Explorer, double-click `index.html` so it opens in Chrome or Edge. You need an internet connection for the fonts.
  - If the page is plain black and white and the brain is a black shape, it was opened in a preview pane that loads only that one file. Open it from File Explorer instead, and keep `index.html` in the same folder as `css`, `js` and `images`.
- [ ] To see the phone layout, press **F12**, then **Ctrl+Shift+M**, and pick a phone size at the top.
- [ ] After editing `js/content.js`, save the file and refresh the browser.

## 3. Fill in your details (all in `js/content.js`)

Read the comment box at the top of `js/content.js` first. It explains the few typing rules: quotes, commas and brackets.

- [ ] **Names and roles:** `credits.groups`. Get each person's OK to appear, and ask them to check the spelling.
- [ ] **Thanks list:** `credits.thanks.names`.
- [ ] **Recipe card:** replace `[N] weeks` and `[N] bakers`.
- [ ] **Notebook entries:** for each one, fill in `date`, `title`, `text` (2–3 sentences) and `noteToSelf` (one line).
- [ ] **Notebook intro:** replace `[N] weeks` in `notebook.intro`.
- [ ] **Brain text:** in `brain.lobes`, have someone on the team check the one-sentence descriptions (`does`) for accuracy, and check that each `scene` matches what was built.

## 4. Add the photos

Full photo guidance is in `images/README.md`. In short:

- [ ] Convert iPhone `.heic` photos to `.jpg`, and resize each to about 1600 px on the long edge, under ~400 KB.
- [ ] Name them in lowercase with no spaces, e.g. `02-sketch-1.jpg` or `frontal-desk-1.jpg`.
- [ ] Put credits photos in `images/credits/`, notebook photos in `images/notebook/` and photos of each part of the brain in `images/brain/`.
- [ ] In `js/content.js`, set each photo's `src`, e.g. `src: "images/notebook/02-sketch-1.jpg"`.
  - Give each photo a short `alt` description.
  - Replace the placeholder `caption` text.
- [ ] **Credits photos** (`credits.photos`): any number, shown in order.
  - Use `label` + `caption` for team shots.
  - Use `entry: "03"` + `caption` for build shots; this adds the "Read entry" button.
  - Add `position: "center top"` if a crop cuts off heads.
- [ ] **Notebook and brain photos:** any number per entry or part. The first photo is the large one; with more than 5, three thumbnails and a "+N" tile show. Put your best photos first.
- [ ] Get consent from anyone whose face is in a photo.
- [ ] Run `node tools/check-content.js` and fix anything under **PROBLEMS**.

## 5. Publish on GitHub Pages

- [x] Commit and push the site to `main`. Do this again after each round of edits.
- [ ] If the repository is private, make it public: on GitHub, **Settings → General → Danger Zone → Change visibility → Public**. Free Pages needs a public repository.
- [ ] On GitHub, open the repository, then **Settings → Pages**.
- [ ] Under **Build and deployment**, set **Source** to **Deploy from a branch** and **Branch** to `main` with folder `/ (root)`, then **Save**.
- [ ] After a minute or two the site is live at **https://bl3110.github.io/park-lab-gingerbread-site/**
- [ ] From then on, every push to `main` updates the live site within a minute or two.

## 6. QR code for the display

- [ ] Make the QR code from the exact live address above, including the final `/`. Chrome can do this without a third-party site: open the page, then **⋮ → Cast, save and share → Create QR code**.
- [ ] Print it at least 3 cm (1¼ in) square, dark on a light background, with a white margin around it.
- [ ] Test it from about 1 m away with an iPhone and an Android phone.
- [ ] Optional: add a short line next to it, such as "Scan to meet the bakers".

## 7. Test on real phones before the event

- [ ] **iPhone (Safari) and Android (Chrome):**
  - The names start rolling by themselves about a second after the page opens.
  - Touching or scrolling stops the roll, and you can scroll through all the names into the notebook.
  - Stop partway through the names and leave the phone alone: after 5 seconds the roll carries on from there. It should not start again in the notebook, past the last name, or after you tap ⏸.
  - ▶ on the photo starts the roll again.
  - The **Notebook** and **Brain** pills jump to those sections, and **Credits** goes back to the top.
  - Tapping each of the five parts of the brain lights it up and changes the text and photo below. The arrows step through the same five.
  - Tapping the right or left side of the photo skips forward or back; **Read entry** jumps to that entry.
  - Notebook photos open full screen; swipe sideways for the next one, swipe down to close.
  - **Share** opens the phone's share sheet.
- [ ] Turn on **Reduce Motion** (iPhone: Settings → Accessibility → Motion). Nothing should move by itself.
- [ ] Desktop: the photo is on the left, the names on the right, and the switch is in the header. Notebook and brain photos open in a centred frame, with an arrow on each side and the caption underneath.
- [ ] `node tools/check-content.js` says "All filled in".

## 8. Optional: link preview image

When the link is shared in Messages, WhatsApp or Slack, this photo shows with it.

- [ ] Save a 1200 × 630 px photo as `images/share.jpg`.
- [ ] In `index.html`, find the line containing `og:image` and remove the `<!--` and `-->` around it.

---

## Where things live

| What | File |
|---|---|
| All names, text and photo lists | `js/content.js` |
| Photo files | `images/credits/`, `images/notebook/`, `images/brain/` |
| Colours, fonts and layout | `css/styles.css` |
| Behaviour: auto-roll, slideshow, brain, photo viewer | `js/site.js` (no need to edit) |
| Page title and link-preview text | `index.html` (top of the file) |
| The brain drawing | `index.html` (the `<svg class="map">` block) |
| The pink of the brain's icing lines | `css/styles.css` (`--icing`, near the top) |
| The size of the credits photo on phones | `css/styles.css` (`--panel-h`, in the Credits part) |
| The background colour of the credits and the Brain section | `css/styles.css` (`--mid-brown`, near the top) |

You can tune three settings in `js/content.js` under `credits`:

- `secondsPerPhoto`: how long each credits photo stays up (default 4.2)
- `rollSpeed`: how fast the names roll (default 40)
- `resumeAfter`: seconds without a touch or scroll before the roll starts again (default 5; `0` means it waits for the Play button)
