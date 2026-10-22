// UTI facts. Every line here is checkable against the package's own docs
// (Assets/UTI/START_HERE.md and Documentation/01-12) — if the product changes,
// change it here and both the home card and /uti follow.

export const uti = {
  name: "UTI",
  fullName: "UTI — Unit'ing Testing Inspector",
  tagline: "Records what a GameObject actually did, and makes it readable.",
  madeFor: "Made for people, and a natural fit for AI agents.",
  summary:
    "Attach a Bean Tracker to any GameObject, press Play, and UTI captures its position, rotation and any numbers you choose over time. Small, independent components write that out as CSV and JSON Lines, draw it live in the Scene view, and render it to a PNG of the path.",
  version: "1.0.1",
  status: "In Unity review",
  store: "Unity Asset Store — coming soon",

  requirements: [
    ["Unity", "6000.0 through 6000.6"],
    ["Built on", "6000.0.85f1"],
    ["Checked on", "6000.7 beta · Unity 7 alpha"],
    ["Render", "Built-in and URP verified; HDRP not verified"],
    ["Packages", "None — Unity's built-in modules only"],
    ["Input", "Only the Mouse Tracker reads input: Input Manager (Old) or Both"],
  ],

  structure: `Assets/UTI/
|-- START_HERE.md      # master doc: read this first
|-- Documentation/     # 12 docs, one per area
|-- Runtime/           # the five components + asmdef
|-- LICENSE.md         # Asset Store EULA, by reference
\\-- Third-Party Notices.txt  # states: none`,

  // The home card, in the same Concept / Utility / ... shape as the other projects.
  sections: [
    {
      title: "Concept",
      content:
        "A drop-in Unity toolkit that records what a GameObject actually did, and makes it readable. It asserts nothing and judges nothing: it makes behaviour visible, so you can see what really happened instead of guessing. Made for people, and a natural fit for AI agents.",
    },
    {
      title: "Utility",
      content:
        "For the moment movement, physics or AI behaviour looks wrong. You get a file you can open in a spreadsheet, a picture you can share, and runs you can compare side by side, each with a small sidecar saying which scene, settings and Unity version produced it.",
    },
    {
      title: "Development",
      content:
        "C# for Unity 6000.0 through 6000.6, about 2,550 lines in one assembly (UTI.Runtime), with no scenes and no package dependencies. The tracker records; the logger, visualizer and snapshot exporter only read what it captured, so any combination works.",
    },
    {
      title: "Structure",
      list: [
        ["Bean Tracker", "captures position, rotation and your own numbers"],
        ["Bean Logger", "Console, CSV, JSON Lines and a run-metadata sidecar"],
        ["Bean Visualizer · Bean Snapshot Exporter", "the live Scene-view trail, and a PNG of the path"],
        ["Bean Mouse Tracker · BeanConfig", "the cursor as a tracked object, and project-wide defaults"],
      ],
    },
    {
      title: "Testing",
      column: "side",
      content:
        "A fresh suite of 224 automated cases per run (159 EditMode, 65 PlayMode) on two Unity versions, plus a mutation sweep that re-introduces 108 known faults one at a time and checks that a test fails each time. The exported package was imported cold into five new projects: Built-in and URP, all three input settings.",
    },
    {
      title: "Release",
      column: "side",
      content:
        "In Unity review. Submitted to the Unity Asset Store as a single paid package, published by DataFright. The store link will be added here when it is live.",
    },
  ],

  // The six panels on /uti, in the same shape as the home methodology cards.
  features: [
    {
      title: "Capture",
      items: [
        "Bean Tracker records position, rotation and your own numbers (speed, health, a state) over time.",
        "Capture every frame, every physics step, or every N seconds; the default is 50 samples a second.",
        "Bean Mouse Tracker records the cursor like any other object (legacy Input Manager only).",
      ],
    },
    {
      title: "Logs you can read",
      items: [
        "Console, CSV and JSON Lines output — plain text a spreadsheet, a script or an AI agent can read.",
        "One timestamped file per run, so nothing is overwritten.",
        "A .meta.json sidecar per run: scene, Unity version, platform, settings and a run label.",
      ],
    },
    {
      title: "A live trail",
      items: [
        "Bean Visualizer draws the recorded path in the Scene view while the game runs.",
        "Colour it by speed or by time.",
        "It thins itself to a point budget, so long runs stay cheap to draw.",
      ],
    },
    {
      title: "A picture of the path",
      items: [
        "Bean Snapshot Exporter saves a PNG of the whole path when you press Stop.",
        "Framed automatically; Auto, Above, Side and Behind angles, several per run if one is not enough.",
        "A real camera render, so the scenery the camera sees is in the picture too.",
      ],
    },
    {
      title: "It never takes your game down",
      items: [
        "Your own callbacks, file output and config reading are guarded: a failure becomes a [Bean] warning and the rest keeps running.",
        "Nothing runs in Edit Mode, and nothing happens until you press Play.",
        "No analytics; it writes no personal data and sends nothing anywhere.",
      ],
    },
    {
      title: "Built to extend",
      items: [
        "Record your own numbers with CustomCapture, react to samples with events, send them elsewhere with IBeanOutput.",
        "Project-wide defaults in one text file, created from Tools → UTI → Create Bean Config.",
        "Twelve docs and a master START_HERE page ship inside the package.",
      ],
    },
  ],

  // Real captures, shown on /uti. The scenes are the publisher's own test scenes and are
  // not part of the package (notInTheBox says so). Files live in public/previews/.
  shots: [
    {
      src: "/previews/uti-snapshot-arc.webp",
      tag: "SNAPSHOT_1",
      title: "Snapshot: the path in the scene",
      caption: "A PNG taken at Stop, framed automatically: the recorded path drawn into the scene the camera sees.",
      alt: "A magenta propeller aircraft over a grey ground plane scattered with orange cubes, with a yellow arc drawn in the air by the recorded path.",
    },
    {
      src: "/previews/uti-snapshot-loop-floor.webp",
      tag: "SNAPSHOT_2",
      title: "Snapshot: a looping run",
      caption: "The path is the tracker's recorded samples, so a loop, a stall or a wrong turn shows at a glance.",
      alt: "A thick yellow path that loops back on itself, drawn over a dark blue floor with an orange boundary under a starfield sky.",
    },
    {
      src: "/previews/uti-snapshot-loop-space.webp",
      tag: "SNAPSHOT_3",
      title: "Snapshot: in space",
      caption: "A looping run in a space scene. The exporter can take several angles per run.",
      alt: "A thick yellow path that loops back on itself against a dark starfield.",
    },
    {
      src: "/previews/uti-snapshot-above.webp",
      tag: "SNAPSHOT_4",
      title: "Snapshot: from above",
      caption: "The Above angle: a straight run seen from overhead, over scattered scenery.",
      alt: "A single thick yellow line seen from directly above, over a grey plane scattered with orange cubes.",
    },
    {
      src: "/previews/uti-inspector.png",
      tag: "INSPECTOR",
      title: "Inspector: the components",
      caption: "Bean Tracker, Bean Visualizer, Bean Logger and Bean Snapshot Exporter added to a GameObject. No scene or setup step.",
      alt: "The Unity Inspector for a cube showing Box Collider, Bean Tracker, Bean Visualizer, Bean Logger and Bean Snapshot Exporter components, with the Add Component button below.",
    },
    {
      src: "/previews/uti-scene-trail.png",
      tag: "SCENE_TRAIL",
      title: "Scene view: the live trail",
      caption: "The Bean Visualizer draws the path in the Scene view while the game runs.",
      alt: "A cube selected in the Unity Scene view, with a thin yellow trail line running down from it to the ground plane.",
    },
  ],

  // Real output from a real run, trimmed — Documentation/08_READING_THE_OUTPUT.md.
  sampleCsv: `tick,timestamp,x,y,z,qx,qy,qz,qw,extras
0,0.07896539,0,0,0,0,0,0,1,airspeed=120;throttle=0.8
1,0.08832629,1.5,1.182081,0.5,0,0.01745241,0,0.9998477,airspeed=121.5;throttle=0.8
2,0.08874989,3,2.25857,1,0,0.0348995,0,0.9993908,airspeed=123;throttle=0.8`,

  outputTree: `<project root>/UTI/
|-- BeanLogs/        # logs, a sidecar per run
|-- BeanSnapshots/   # .png images
\\-- BeanConfig.txt   # your defaults (optional)`,

  inFive: [
    "Unity 6000.0 through 6000.6. Import UTI; everything lands in Assets/UTI.",
    "On a GameObject that moves, Add Component → UTI → Bean Tracker, then UTI → Bean Logger with Output Targets set to Csv.",
    "Press Play and let it move, then press Stop.",
    "Open <project root>/UTI/BeanLogs — there is your CSV and its sidecar. Add Bean Snapshot Exporter for a picture, and Bean Visualizer for the live trail.",
  ],

  notInTheBox:
    "A scene, sample objects or tests: UTI watches your objects, and you add the components. It is an Editor-time development tool, so built players are not a supported target and the Scene-view trail draws nothing outside the Editor. The snapshot needs a graphics device, and HDRP has not been verified. The pictures on this page are real captures from UTI, taken in DataFright's own test scenes; those scenes are not part of the package.",

  // First-run troubleshooting, from Documentation/09_RECIPES_AND_TROUBLESHOOTING.md.
  firstRunFixes: [
    ["A CSV but no PNG", "Tick Stop Tracking On Disable on the Bean Tracker, and make sure a camera is tagged MainCamera (or assign Capture Camera on the exporter)."],
    ["Nothing is being logged", "Check the object has a Bean Tracker, that it is tracking, and that Output Targets is not None."],
    ["The Scene-view trail is not showing", "Pressing Play switches to the Game view — click the Scene tab, and make sure Gizmos are on."],
    ["The snapshot is a tight close-up of almost nothing", "The object barely moved (raise Min Framing Radius), or the buffer filled and overwrote old samples (raise Max Samples; the log file still has everything)."],
    ["The log file looks empty or cut off", "Output is buffered. The file is complete once tracking stops or Play Mode ends."],
    ["The Mouse Tracker does not follow the mouse", "Set the project's Active Input Handling to Input Manager (Old) or Both."],
  ],
}
