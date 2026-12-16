# Photos

- `credits/`: photos for the credits slideshow (team shots and build moments)
- `notebook/`: photos for the notebook entries
- `brain/`: photos of each part of the brain

Before adding a photo:

1. **JPG, not HEIC.** iPhone photos are often `.heic`, which some browsers can't show. Export or convert them to `.jpg`.
2. **About 1600 px on the long edge, under ~400 KB.** Most visitors are on mobile data at the display. [Squoosh](https://squoosh.app) (runs in your browser; nothing is uploaded) or the Windows Photos app's "Resize image" both work.
3. **Lowercase names with no spaces**, starting with the entry number or the part of the brain so they sort in order:
   `02-sketch-1.jpg`, `03-icing-walls.jpg`, `frontal-desk-1.jpg`, `team-group.jpg`
4. **Get consent** from anyone whose face is in a photo.

Then write the path in `js/content.js`, e.g. `src: "images/notebook/02-sketch-1.jpg"`, and add a short `alt` description.

How they're cropped:

- **Credits:** close to square on phones, wider on desktop. Keep the subject near the middle. If faces are near the top, add `position: "center top"` to that photo.
- **Notebook and brain:** the large photo and the thumbnails are cropped to 4:3 and squares. The full photo, uncropped, shows when someone taps it.
