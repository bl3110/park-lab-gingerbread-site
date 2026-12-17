/*
 * ==========================================================================
 *  SITE CONTENT: names, roles, photos, notebook entries and the brain
 * ==========================================================================
 *  This is the only file you need to edit to fill in the site.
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
    // If the title changes, also change credits.recipe.title below, and the
    // <title> and og:title lines near the top of index.html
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
        { label: "Ingredients", value: "1 Park Lab, [N] bakers, gingerbread, pink Rice Krispies treats, icing, candy, pretzels, LEDs, 1 Raspberry Pi" },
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
      { src: "images/credits/team-group.jpg", alt: "Most of the team, smiling around the work table.", label: "The team", caption: "Park Lab and friends", position: "10% center" },
      { src: "images/notebook/02-sketch.jpg", alt: "The team standing around a table, planning the design.", entry: "02", caption: "Planning the design", position: "center 25%" },
      { src: "images/notebook/02-first-bake.jpg", alt: "The first gingerbread pieces, cut to the shapes of the lobes and laid out as a brain.", entry: "02", caption: "The first bake" },
      { src: "images/notebook/03-characters-in-designated-lobes.jpg", alt: "The gingerbread lobes with a character placed in each one.", entry: "03", caption: "A character for every lobe", position: "center 70%" },
      { src: "images/notebook/04-interior-wall-assembly.jpg", alt: "Hands shaping pink Rice Krispies treats into walls on the gingerbread.", entry: "04", caption: "Building the inner walls" },
      { src: "images/notebook/04-exterior-brain-walls.jpg", alt: "Pink squiggles on the outer wall, shaped like the folds of a brain.", entry: "04", caption: "Brain folds in pink", position: "center 65%" },
      { src: "images/notebook/05-front-aerial-view.jpg", alt: "The finished gingerbread brain, seen from the front and above.", entry: "05", caption: "Santa's brain, finished" },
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
    // Photos are cropped to fit; position works here as it does in the credits.
    entries: [
      {
        id: "01",
        date: "[Date]",
        title: "The team",
        text: "Park Lab and friends from the Department of Neurology. We spend our days thinking about the brain, so this year we built one out of gingerbread: Santa's.",
        noteToSelf: "More hands, more crumbs.",
        photos: [
          { src: "images/notebook/01-group.jpg", alt: "Team members seated at a long table, shaping characters and gingerbread pieces.", caption: "Hard at work on the assembly" },
        ],
      },
      {
        id: "02",
        date: "[Date]",
        title: "“Brain”storming",
        text: "We gathered around the table to plan it out: one brain, five lobes and a scene in each. The first bake gave us every lobe in gingerbread. We laid the lights and the Raspberry Pi on top to plan the wiring, then set each piece on structural foam to hold it up.",
        noteToSelf: "Plan the wiring before the icing.",
        photos: [
          { src: "images/notebook/02-sketch.jpg", alt: "The team standing around a table, planning the design.", caption: "Planning the design", position: "center 20%" },
          { src: "images/notebook/02-first-bake.jpg", alt: "The first gingerbread pieces, cut to the shapes of the lobes and laid out as a brain.", caption: "The first bake" },
          { src: "images/notebook/02-electronics.jpg", alt: "The gingerbread pieces with an LED strip, a Raspberry Pi and a breadboard laid on top.", caption: "Laying out the electronics" },
          { src: "images/notebook/02-foam.jpg", alt: "The gingerbread pieces resting on blocks of green structural foam.", caption: "Up on structural foam" },
        ],
      },
      {
        id: "03",
        date: "[Date]",
        title: "Characters and decorations",
        text: "Every lobe got its own character, busy with what that part of the brain is known for. One plans at a desk, one reads with headphones on, one lies back with a cat in front of a big TV, one holds a yoga pose, and one takes on the climbing wall in the playroom.",
        noteToSelf: "Every character needs a hobby.",
        photos: [
          { src: "images/notebook/03-characters-in-designated-lobes.jpg", alt: "The gingerbread lobes with a character placed in each one.", caption: "A character for every lobe", position: "center 70%" },
          { src: "images/notebook/03-character-planning.jpg", alt: "A green character writing at a desk, with a to-do list and a candy cane.", caption: "Planning at the desk" },
          { src: "images/notebook/03-character-reading.jpg", alt: "A character in headphones reading a book in front of a candy bookshelf.", caption: "Reading with headphones on" },
          { src: "images/notebook/03-character-television.jpg", alt: "A character lying down next to a cat, watching a big TV.", caption: "TV time with the cat" },
          { src: "images/notebook/03-character-workout.jpg", alt: "A white character in a yoga pose beside a yoga ball and two dumbbells.", caption: "Yoga, with weights nearby" },
        ],
      },
      {
        id: "04",
        date: "[Date]",
        title: "Walls",
        text: "Pink Rice Krispies treats became the walls inside the brain, marking out each lobe. A gingerbread wall went up around the outside while the lobes filled up with decorations. Last came pink squiggles on the outer wall, to look like the folds of a real brain.",
        noteToSelf: "Rice Krispies treats make excellent walls.",
        photos: [
          { src: "images/notebook/04-interior-wall-assembly.jpg", alt: "Hands shaping pink Rice Krispies treats into walls on the gingerbread.", caption: "Building the inner walls" },
          { src: "images/notebook/04-interior-wall-start.jpg", alt: "The first pink Rice Krispies walls set between the lobes.", caption: "The first inner walls in place" },
          { src: "images/notebook/04-interior-and-exterior-walls.jpg", alt: "The gingerbread outer wall around the pink Rice Krispies inner walls.", caption: "Inner and outer walls" },
          { src: "images/notebook/04-interior-and-exterior-walls-filled.jpg", alt: "The same view, with more decorations in each lobe.", caption: "The lobes fill up" },
          { src: "images/notebook/04-exterior-brain-walls.jpg", alt: "Pink squiggles on the outer wall, shaped like the folds of a brain.", caption: "Brain folds in pink" },
        ],
      },
      {
        id: "05",
        date: "[Date]",
        title: "The finished product",
        text: "Santa's brain, finished: five lobes, each with its own scene and sign, behind pink walls folded like the real thing. Tap a part of the brain below to look inside. Thanks for stopping by!",
        noteToSelf: "Next year: Santa's heart?",
        photos: [
          { src: "images/notebook/05-front-aerial-view.jpg", alt: "The finished gingerbread brain, seen from the front and above.", caption: "Santa's brain" },
          { src: "images/notebook/05-aerial-view.jpg", alt: "The finished brain from directly above, with all five lobes and their signs.", caption: "From above" },
          { src: "images/notebook/05-front-view.jpg", alt: "The finished brain from the front, with its pink folded outer walls.", caption: "At eye level" },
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
        scene: "The office: a character at a desk with a to-do list and a light bulb.",
        photos: [
          { src: "images/brain/frontal-1.jpg", alt: "The frontal lobe office: a character writing at a desk, with a to-do list, presents and a little tree.", caption: "The frontal lobe office" },
        ],
      },
      {
        id: "parietal",
        name: "Parietal lobe",
        job: "Sensory integration",
        does: "Combines what the senses pick up, such as touch and where the body is in space.",
        scene: "The playroom: a ball pit, a moss floor and a climbing wall, with a climber.",
        photos: [
          { src: "images/brain/parietal-1.jpg", alt: "The parietal lobe playroom: a candy ball pit, a moss floor and a climbing wall.", caption: "The parietal lobe playroom" },
        ],
      },
      {
        id: "occipital",
        name: "Occipital lobe",
        job: "Vision",
        does: "Makes sense of what the eyes see.",
        scene: "The movie theater: a character lies back with a cat to watch the big screen.",
        photos: [
          { src: "images/brain/occipital-1.jpg", alt: "The occipital lobe movie theater: a character and a cat lying in front of a big screen.", caption: "The occipital lobe movie theater" },
        ],
      },
      {
        id: "temporal",
        name: "Temporal lobe",
        job: "Memory and language",
        does: "Processes sound, understands language and helps form memories.",
        scene: "The library: a character in headphones reads next to a bookshelf.",
        photos: [
          { src: "images/brain/temporal-1.jpg", alt: "The temporal lobe library: a character in headphones reading on a red rug next to a bookshelf.", caption: "The temporal lobe library" },
        ],
      },
      {
        id: "cerebellum",
        name: "Cerebellum",
        job: "Motor control",
        does: "Keeps movement smooth, balanced and well timed.",
        scene: "The yoga studio: a character holds a pose beside a yoga ball and dumbbells.",
        photos: [
          { src: "images/brain/cerebellum-1.jpg", alt: "The cerebellum yoga studio: a character in a yoga pose, a yoga ball and two dumbbells.", caption: "The cerebellum yoga studio" },
        ],
      },
    ],
  },
};
