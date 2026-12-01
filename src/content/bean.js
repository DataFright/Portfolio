// BEAN! facts. Every line here is checkable against the package's own docs
// (Assets/BEANTT/START_HERE.md and Documentation/01-15) — if the product changes,
// change it here and both the home card and /bean follow.
// Named UTI through 1.0.1; renamed BEAN! Testing and Telemetry Tool (BEANTT) for 2.0.

export const bean = {
  name: "BEAN!",
  fullName: "BEAN! Testing and Telemetry Tool",
  codeName: "BEANTT",
  formerly: "Unity Testing Inspector (UTI)",
  tagline: "Records what a GameObject actually did, and checks it.",
  madeFor: "Made for people, and a natural fit for AI agents.",
  summary:
    "Attach a Bean Tracker to any GameObject, press Play, and BEAN! captures its position, rotation, the numbers you choose and, if you want, the keys, clicks and mouse movement you make while playing it in the Editor. Add a Bean Test and it checks the run against what you expected, and says Pass, Fail or Unsubstantiated.",
  version: "2.0.1",
  status: "Published · on the Unity Asset Store",
  store: "Unity Asset Store",
  storeUrl: "https://assetstore.unity.com/packages/tools/utilities/bean-testing-and-telemetry-tool-417068",

  requirements: [
    ["Requires", "Unity 6.0 LTS (6000.0) or newer"],
    ["Available on", "6000.0.85f1 · 6000.3.21f1 · 6000.5.6f1 · 6000.6.6f1"],
    ["Tested on", "6000.0 · 6000.3 · 6000.5 · 6000.6 · 6000.7 beta · Unity 7 alpha"],
    ["Compatible on", "Built-in, URP and HDRP"],
    ["Packages", "None — Unity's built-in modules only"],
    ["Input", "Either input system; PC keyboard and mouse"],
  ],

  structure: `Assets/BEANTT/
|-- START_HERE.md      # master doc: read this first
|-- Documentation/     # 15 docs, one per area
|-- Runtime/           # the six components + asmdef
|-- Editor/            # the Bean Test's Inspector + asmdef
|-- Demo/              # a bare-bones demo scene: press Play
\\-- LICENSE.md         # Asset Store EULA, by reference`,

  // The home card, in the same Concept / Utility / ... shape as the other projects.
  sections: [
    {
      title: "Concept",
      content:
        "A drop-in Unity toolkit for testing and telemetry. It records what a GameObject actually did, makes it readable, and, when you ask, checks it: arrives at the door within 5 s, speed never above 40, health never jumps. Made for people, and a natural fit for AI agents.",
    },
    {
      title: "Utility",
      content:
        "For the moment movement, physics, input or AI behaviour looks wrong. You get a file you can open in a spreadsheet or a browser, a picture you can share, a pass or a fail you can put in a test, and runs you can compare side by side, each with a sidecar saying which scene, settings and player produced it.",
    },
    {
      title: "Development",
      content:
        "C# for Unity 6, about 8,900 lines in two assemblies (BEANTT.Runtime, and BEANTT.Editor for the Bean Test's Inspector), plus a bare-bones demo scene and no package dependencies. It works only in the Unity Editor: nothing of it runs in a built game. The tracker records; the logger, visualizer, snapshot and Bean Test only read what it captured, so any combination works.",
    },
    {
      title: "Structure",
      list: [
        ["Bean Tracker", "position, rotation, your own numbers and, with Record Input, keys, clicks and mouse movement"],
        ["Bean Logger", "CSV, an HTML page, JSON Lines, Console and a run-metadata sidecar"],
        ["Bean Test", "Pass / Fail / Unsubstantiated checks, live or on a saved run, and finding the tick where a value jumped"],
        ["Visualizer · Snapshot · Mouse Tracker", "the live Scene-view trail, a PNG of the path, the cursor as a Bean"],
      ],
    },
    {
      title: "Testing",
      column: "side",
      content:
        "About 710 automated tests (596 Edit Mode, 113 Play Mode), run on 12 Unity editors from 6000.0 to the Unity 7 alpha with Built-in, URP and HDRP: 34 of 36 green, the other two the Unity 7 alpha's own Built-in cameras. A mutation sweep caught all 397 planted faults. Also checked: 7 fresh installs, four players on both netcodes, a real game, and a built game, where BEAN! records nothing.",
    },
    {
      title: "Release",
      column: "side",
      content:
        "Version 2.0.1, available on the Unity Asset Store. A single paid package, published by DataFright. Named Unity Testing Inspector (UTI) through 1.0.1.",
    },
  ],

  // The six panels on /bean, in the same shape as the home methodology cards.
  features: [
    {
      title: "Record",
      items: [
        "Bean Tracker records position, rotation and your own numbers (speed, health, a state) over time.",
        "Every physics step, every frame, or every N seconds.",
        "Record Input puts keys, mouse buttons, the wheel and mouse movement on each row, on either input system.",
      ],
    },
    {
      title: "Check it: the Bean Test",
      items: [
        "Checks read as sentences: arrives at a point within 5 s, speed never above 40, a key held for a time.",
        "Each comes out Pass, Fail or Unsubstantiated — never a pass just because nothing was checked.",
        "Live in Play Mode, inside your own Play Mode tests, or on a log you saved.",
      ],
    },
    {
      title: "Find the jump",
      items: [
        "Find the tick where a value spiked, dropped or snapped: a health crash, a teleport, a hitch.",
        "Against the sample before, a trimmed average (flat data) or a rolling average (curved data).",
        "In C#, or as a Bean Test check that fails the run.",
      ],
    },
    {
      title: "Logs you can read",
      items: [
        "CSV, an HTML page for reading by eye, JSON Lines and Console — plain text a spreadsheet, a script or an AI agent can read.",
        "Files named after what they recorded; nothing is ever overwritten.",
        "A .meta.json sidecar per run: scene, Unity version, settings, player and results.",
      ],
    },
    {
      title: "See it",
      items: [
        "Bean Visualizer draws the recorded path live in the Scene view, coloured by speed or time.",
        "Bean Snapshot Exporter saves a PNG of the whole path at Stop, from one or several angles.",
        "Bean Mouse Tracker records the cursor like any other object.",
      ],
    },
    {
      title: "Multiplayer, and built to extend",
      items: [
        "Every player in every window: tested with four players in Multiplayer Play Mode on both netcodes.",
        "BeanLogReader loads a saved run back, and lines two windows' logs up on one clock.",
        "Your own outputs, values and rules in C#. START_HERE and fifteen docs ship inside the package.",
      ],
    },
  ],

  // Real captures of 2.0.0, shown on /bean. BoxJump is an early game of the publisher's and
  // the snapshots come from DataFright's test scenes; none of them is part of the package
  // (notInTheBox says so). Files live in public/previews/. `position` picks which part of a
  // tall capture shows in the preview frame (CSS object-position).
  shots: [
    {
      src: "/previews/bean-test-check.webp",
      tag: "BEAN_TEST",
      title: "A check, set up in the Inspector",
      caption: "A Bean Test on the player: at some point, position y above 3.8. Pressing Play turns it into a Pass or a Fail.",
      alt: "The Unity Inspector showing a Bean Logger writing Csv and Html, and a Bean Test with one check: At Some Point, Position Y, Above, 3.8.",
      position: "50% 75%",
    },
    {
      src: "/previews/bean-add-a-check.webp",
      tag: "ADD_A_CHECK",
      title: "Add a check",
      caption: "Ready-made shapes: arrive in time, stay inside a box, speed never jumps, a key pressed a number of times.",
      alt: "The Bean Test's Add a check menu open in the Unity Inspector, listing checks such as Arrives at a point within a time, Speed never goes above a number and A key is pressed a number of times.",
    },
    {
      src: "/previews/bean-html-log.webp",
      tag: "HTML_LOG",
      title: "The HTML log",
      caption: "One column per value, the header in view while you scroll. It opens in any browser and stays on disk.",
      alt: "A dark HTML table titled test bean log with columns for tick, time, x, y, z and rotation, one row per sample.",
      position: "50% 0%",
    },
    {
      src: "/previews/bean-scene-trail.webp",
      tag: "SCENE_TRAIL",
      title: "The live trail",
      caption: "The Bean Visualizer draws the player's path through the jumps in the Scene view while the game runs.",
      alt: "A blue trail line rising and falling over coloured boxes in the Unity Scene view, ending at the selected player.",
    },
    {
      src: "/previews/bean-in-a-game.webp",
      tag: "IN_A_GAME",
      title: "In a real game",
      caption: "BEAN! on the player of BoxJump, an early game of mine: the recorded path in the Scene view, the game beside it.",
      alt: "The Unity Scene view with a blue path over coloured boxes beside the Game view showing a teal character.",
    },
    {
      src: "/previews/bean-inspector.webp",
      tag: "INSPECTOR",
      title: "Tracker, Visualizer, Logger",
      caption: "Three Beans on one object, set up in the Inspector. No setup step.",
      alt: "The Unity Inspector showing Bean Tracker, Bean Visualizer and Bean Logger components on one object.",
      position: "50% 15%",
    },
    {
      src: "/previews/bean-snapshot-arc.webp",
      tag: "SNAPSHOT_1",
      title: "Snapshot: the path in the scene",
      caption: "A PNG taken at Stop, framed automatically: the recorded path drawn into the scene the camera sees.",
      alt: "A magenta propeller aircraft over a grey ground plane scattered with orange cubes, with a yellow arc drawn in the air by the recorded path.",
    },
    {
      src: "/previews/bean-snapshot-loop.webp",
      tag: "SNAPSHOT_2",
      title: "Snapshot: a looping run",
      caption: "The path is the tracker's recorded samples, so a loop, a stall or a wrong turn shows at a glance.",
      alt: "A thick yellow path that loops back on itself, drawn over a dark blue floor with an orange boundary under a starfield sky.",
    },
  ],

  // Real output from a real run, trimmed — Documentation/08_READING_THE_OUTPUT.md.
  sampleCsv: `tick,timestamp,x,y,z,qx,qy,qz,qw,extras
0,0.08648469,0,0,0,0,0,0,1,speed=5;health=100
1,0.120160095,1.5,1.18208086,0.5,0,0.0174524058,0,0.9998477,speed=5.15;health=100
2,0.120686591,3,2.25857,1,0,0.0348994955,0,0.999390841,speed=5.3;health=100`,

  // A real Bean Test result, from the Console of the BoxJump run on this page (its long
  // second line wrapped to fit the panel).
  sampleResult: `[Bean] Bean Test on 'Player': PASS — 1 pass, 0 fail, 0 unsubstantiated
  PASS  test above 3.8 y: At some point · position y · above 3.8
        · until 20 s — met at tick 278, 5.56 s: position y 3.846`,

  // The three results — Documentation/13_BEAN_TEST.md.
  results: [
    ["Pass", "The check held."],
    ["Fail", "The check broke. The message names the tick, the time and the value, as a red Console error, so a running Unity test fails too."],
    ["Unsub", "Unsubstantiated: the check never got its chance — no reading in its window, or the run ended first."],
    ["Whole test", "Any Fail is a Fail; otherwise any Unsub is an Unsub; otherwise a Pass."],
  ],

  // The release notes, newest first, in the publisher's words.
  changelog: [
    {
      version: "2.0.1",
      notes: [
        "BEAN! now works only in the Unity Editor: in a built game, release or development, its components stay on your objects but do nothing, and the code that reads input, writes files and takes pictures is not compiled into the build.",
        "New: a bare-bones demo scene (Assets/BEANTT/Demo/BeanDemo.unity) — press Play and watch a Bean Test pass.",
        "Play Mode with Domain Reload off is supported. Docs updated.",
      ],
    },
    {
      version: "2.0.0",
      notes: [
        "Renamed BEAN! Testing and Telemetry Tool (was UTI).",
        "New: the Bean Test (Pass / Fail / Unsubstantiated checks, live or on saved logs); finding the tick where a value jumps; Record Input and key and button checks; the HTML log; the log reader; files named after what they recorded; multiplayer (Multiplayer Play Mode, both netcodes, logs on one clock); HDRP verified; Unity 6.0 LTS to the Unity 7 alpha tested.",
      ],
    },
    {
      version: "1.0.1",
      notes: [
        "Now supports Unity 6.0 LTS or newer: verified on Unity 6.0, 6.3, 6.5, 6.6 and the 6.7 beta, with the Built-in pipeline and URP.",
        "Documentation updated with a per-version compatibility table. No changes to behaviour.",
      ],
    },
    {
      version: "1.0.0",
      notes: [
        "First release.",
        "Bean Tracker, Bean Logger (CSV, JSON Lines and Console output with a run-metadata sidecar), Bean Visualizer, Bean Snapshot Exporter, Bean Mouse Tracker and a project-wide config file.",
      ],
    },
  ],

  outputTree: `<project root>/BEANTT/
|-- BeanLogs/        # .csv .html .jsonl, a sidecar per run
|-- BeanSnapshots/   # .png images
\\-- BeanConfig.txt   # your defaults (optional)`,

  inFive: [
    "Unity 6.0 LTS (6000.0) or newer. Import BEAN!; everything lands in Assets/BEANTT. To see it work first, open Demo/BeanDemo.unity and press Play.",
    "On a GameObject that moves, Add Component → BEANTT → Bean Tracker, then BEANTT → Bean Logger. Output Targets starts with Csv; tick Html too to read the run by eye.",
    "Press Play and let it move, then press Stop.",
    "Open <project root>/BEANTT/BeanLogs — there is your log and its sidecar. For a pass or a fail, add Bean Test → Add a check → Arrives at a point within a time.",
  ],

  notInTheBox:
    "Sample objects or tests beyond the bare-bones demo scene: BEAN! watches your objects, and you add the components. It is a development tool that works only in the Unity Editor: in a built game it does nothing. The snapshot needs a graphics device, and on the Unity 7 alpha's Built-in pipeline Unity's own cameras render black, so use URP or HDRP there. The pictures on this page are real captures of BEAN! 2.0, taken in BoxJump (an early game of mine) and in DataFright's own test scenes; none of them is part of the package.",

  // First-run troubleshooting, from Documentation/09_RECIPES_AND_TROUBLESHOOTING.md.
  firstRunFixes: [
    ["A CSV but no PNG", "Tick Stop Tracking On Disable on the Bean Tracker, and make sure a camera is tagged MainCamera (or assign Capture Camera on the exporter)."],
    ["Nothing is being logged", "Check the object has a Bean Tracker, that it is tracking, and that Output Targets is not None."],
    ["The Scene-view trail is not showing", "Pressing Play switches to the Game view — click the Scene tab, and make sure Gizmos are on."],
    ["The snapshot is a tight close-up of almost nothing", "The object barely moved (raise Min Framing Radius), or the buffer filled and overwrote old samples (raise Max Samples; the log file still has everything)."],
    ["The log file looks empty or cut off", "Output is buffered. The file is complete once tracking stops or Play Mode ends."],
    ["The Mouse Tracker does not follow the mouse", "Active Input Handling is the Input System but the package is not installed: install it, or set Active Input Handling to Both or Input Manager (Old)."],
    ["A key or button check comes out Unsubstantiated", "The run did not record that input: tick Keyboard (or Mouse Buttons) in the tracker's Record Input."],
  ],
}
