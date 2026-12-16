/*
 * ==========================================================================
 *  SITE CONTENT: names, roles, photos, notebook entries and the brain
 * ==========================================================================
 *  This is the only file you need to edit to fill in the site.
 *  Step-by-step help: CHECKLIST.md in the main folder.
 *
 *  A few rules, because this file is JavaScript:
 *   - Text goes between double quotes: "like this". Apostrophes are fine
 *     inside them: "Santa's brain". For a double quote inside text, type \"
 *   - Keep the comma after each item in a list.
 *   - Anything in [square brackets] is a placeholder to replace.
 *   - If the page shows a red error box after an edit, a comma or a quote is
 *     probably missing near the line you changed.
 *
 *  Photos: put the file in images/credits/, images/notebook/ or images/brain/,
 *  then write its path in src, e.g. src: "images/notebook/02-sketch-1.jpg".
 *  Leave src: "" to show a tinted placeholder until you have the photo.
 * ==========================================================================
 */
window.SITE_CONTENT = {

  // ---- The basics ---------------------------------------------------------
  site: {
    // Working title. If it changes, also change it in index.html (see CHECKLIST.md, step 1)
    title: "Brainstorming for Christmas",
    team: "Park Lab",
    description: "Santa's brain in gingerbread, by Park Lab and friends from the Department of Neurology, Columbia University Irving Medical Center.",
    competition: "CUIMC Gingerbread Competition 2026",
    // The text that goes with the link when someone taps Share
    shareText: "Brainstorming for Christmas: Santa's brain in gingerbread, by Park Lab and friends.",
  },

  // ---- The credits (the first screen) -------------------------------------
  credits: {
    presents: "Park Lab presents",
    blurb: "Santa's brain in gingerbread, made with friends from the Department of Neurology for the CUIMC Gingerbread Competition 2026.",

    // Add, remove or reorder people freely: the roll adjusts its length.
    //
    // One line per person, with everything they did under their name:
    //   { name: "[Name]", roles: ["Character Design", "Icing"] },
    //
    // To list by job instead, make one group per job and leave out the roles.
    // The same name can then appear in several groups:
    //   { heading: "Character Design", people: [{ name: "[Name]" }, { name: "[Name]" }] },
    groups: [
      {
        heading: "Baked by",
        people: [
          { name: "[Name]", roles: ["Character Design", "Set Design"] },
          { name: "[Name]", roles: ["Raspberry Pi Programming", "AI Chat"] },
          { name: "[Name]", roles: ["Structural Engineering", "Cutting and Sanding"] },
          { name: "[Name]", roles: ["Icing", "Set Decoration"] },
          { name: "[Name]", roles: ["Rice Krispies", "Baking"] },
          { name: "[Name]", roles: ["LED Engineering", "Photography"] },
        ],
      },
    ],

    thanks: {
      heading: "With thanks to",
      names: ["[Name]", "[Name]", "[Name]"],
    },

    affiliation: [
      "Park Lab · Department of Neurology",
      "Columbia University Irving Medical Center",
    ],

    recipe: {
      label: "Recipe card",
      title: "Brainstorming for Christmas",
      rows: [
        { label: "Serves", value: "The whole department" },
        { label: "Prep time", value: "[N] weeks" },
        { label: "Ingredients", value: "1 Park Lab, [N] bakers, gingerbread, icing, Rice Krispies, LEDs, 1 Raspberry Pi" },
      ],
    },

    ending: "Thanks for watching.",

    // Photos shown one at a time above the names, in this order. Any number works.
    //   label:    the small gold line above the caption (use it for team photos)
    //   caption:  the larger line under the photo
    //   entry:    for a build photo, the notebook entry it belongs to ("01", "02"...).
    //             This adds a "Read entry" button, and the gold line becomes
    //             "Entry 02 · <that entry's date>".
    //   alt:      a short description of the photo, read aloud by screen readers
    //   position: optional. Which part of the photo to keep when it is cropped,
    //             e.g. "center top" when faces are near the top.
    photos: [
      { src: "", alt: "", label: "The team", caption: "Park Lab and friends" },
      { src: "", alt: "", entry: "02", caption: "First sketches" },
      { src: "", alt: "", label: "Character Design", caption: "[Name]" },
      { src: "", alt: "", entry: "02", caption: "First bake" },
      { src: "", alt: "", label: "Raspberry Pi and AI", caption: "[Name] and [Name]" },
      { src: "", alt: "", entry: "03", caption: "Icing the walls" },
      { src: "", alt: "", entry: "03", caption: "Wiring the LEDs" },
      { src: "", alt: "", entry: "04", caption: "The finished brain" },
    ],

    secondsPerPhoto: 4.2, // how long each photo stays up
    rollSpeed: 40,        // how fast the names roll by themselves, in pixels per second
    resumeAfter: 5,       // after a visitor scrolls or touches, seconds of no activity before
                          // the names start rolling again (0 = wait for the Play button)
  },

  // ---- The notebook -------------------------------------------------------
  notebook: {
    heading: "How we built Santa's brain.",
    // {entries} becomes "Four entries": it counts the entries below for you.
    intro: "{entries} from [N] weeks of baking. Tap any photo to see it full screen.",

    // Each entry has an id (shown as "Entry 01"), a date, a title, a few
    // sentences, a "note to self" and any number of photos.
    // The first photo is the large one; the rest appear as thumbnails.
    entries: [
      {
        id: "01",
        date: "[Date]",
        title: "The team",
        text: "[Who we are, and how a neurology lab ended up baking Santa's brain.]",
        noteToSelf: "[one line]",
        photos: [
          { src: "", alt: "", caption: "[Group photo with the finished brain]" },
        ],
      },
      {
        id: "02",
        date: "[Date]",
        title: "“Brain”storming",
        text: "[Where the idea came from, how the sketches became templates, and what came out of the oven first.]",
        noteToSelf: "[one line]",
        photos: [
          { src: "", alt: "", caption: "[Sketch]" },
          { src: "", alt: "", caption: "[Sketch of the characters]" },
          { src: "", alt: "", caption: "[Template]" },
          { src: "", alt: "", caption: "[First bake]" },
        ],
      },
      {
        id: "03",
        date: "[Date]",
        title: "Assembly",
        text: "[How it went together: the structural foam, the icing on the walls, the LEDs, and the Raspberry Pi that runs the AI chat.]",
        noteToSelf: "[one line]",
        photos: [
          { src: "", alt: "", caption: "[Putting the gingerbread together]" },
          { src: "", alt: "", caption: "[Structural foam]" },
          { src: "", alt: "", caption: "[Icing the walls]" },
          { src: "", alt: "", caption: "[Building the characters]" },
          { src: "", alt: "", caption: "[Wiring the LEDs]" },
          { src: "", alt: "", caption: "[Raspberry Pi and the AI chat]" },
        ],
      },
      {
        id: "04",
        date: "[Date]",
        title: "The finished product",
        text: "[The final submission, and a line for the judges.]",
        noteToSelf: "[one line]",
        photos: [
          { src: "", alt: "", caption: "[The whole brain]" },
          { src: "", alt: "", caption: "[With the lights on]" },
          { src: "", alt: "", caption: "[On display]" },
        ],
      },
    ],
  },

  // ---- The brain ----------------------------------------------------------
  brain: {
    heading: "Inside Santa's brain.",
    intro: "Tap a part of the brain to see what it does and what we built there.",

    // One item per part of the brain, in the order the arrows step through them.
    // Keep each id as it is: it links the text to its place on the drawing.
    //   job:    the short gold line
    //   does:   one plain sentence on what this part does
    //   scene:  what visitors can see there in the gingerbread
    //   photos: any number, like the notebook
    lobes: [
      {
        id: "frontal",
        name: "Frontal lobe",
        job: "Planning and decision making",
        does: "Plans ahead, weighs up options and decides what to do next.",
        scene: "A character at a desk with a to-do list, and a light bulb above their head.",
        photos: [
          { src: "", alt: "", caption: "The desk and the to-do list" },
        ],
      },
      {
        id: "parietal",
        name: "Parietal lobe",
        job: "Sensory integration",
        does: "Combines what the senses pick up, such as touch and where the body is in space.",
        scene: "A play room with a ball pit and a slide.",
        photos: [
          { src: "", alt: "", caption: "The play room" },
        ],
      },
      {
        id: "occipital",
        name: "Occipital lobe",
        job: "Vision",
        does: "Makes sense of what the eyes see.",
        scene: "A character lying down with a cat, watching television.",
        photos: [
          { src: "", alt: "", caption: "Watching television with the cat" },
        ],
      },
      {
        id: "temporal",
        name: "Temporal lobe",
        job: "Memory and language",
        does: "Helps form memories and understand words.",
        scene: "A character sitting with a book, next to a bookshelf.",
        photos: [
          { src: "", alt: "", caption: "The reading corner" },
        ],
      },
      {
        id: "cerebellum",
        name: "Cerebellum",
        job: "Motor control",
        does: "Keeps movement smooth, balanced and well timed.",
        scene: "A character in a yoga pose, surrounded by dumbbells and a yoga ball.",
        photos: [
          { src: "", alt: "", caption: "Yoga in the gym" },
        ],
      },
    ],
  },
};
