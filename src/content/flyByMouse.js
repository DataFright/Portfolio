// Fly By Mouse facts. Every line here is checkable against the package's own
// docs (Assets/FlightControls/START_HERE.md, CHANGELOG.md and Documentation/01–13) — if
// the product changes, change it here and both the home card and /fly-by-mouse follow.

export const flyByMouse = {
  name: "Fly By Mouse",
  tagline: "A mouse-aim flight controller for Unity.",
  summary:
    "You move an aim point, and an autopilot flies the aircraft to it — banking to turn, protecting the airframe from over-stressing itself, coordinating its own rudder. Point where you want to go, and it goes there.",
  version: "1.2.0",
  status: "Published · on the Unity Asset Store",
  store: "Unity Asset Store",
  storeUrl: "https://assetstore.unity.com/packages/tools/game-toolkits/fly-by-mouse-413014",

  requirements: [
    ["Requires", "Unity 6.0 LTS (6000.0) or newer"],
    ["Available on", "6000.0.85f1 · 6000.3.21f1 · 6000.5.6f1 · 6000.6.6f1"],
    ["Tested on", "6000.0 · 6000.3 · 6000.5 · 6000.6, each on Built-in, URP and HDRP"],
    ["Compatible on", "Built-in · URP · HDRP"],
    ["Input", "PC keyboard and mouse; the Input System package"],
    ["Step", "Fixed timestep 0.02 s (Unity default)"],
  ],

  structure: `Assets/FlightControls/
|-- START_HERE.md      # master doc: what ships, where to read next
|-- CHANGELOG.md       # each version, and the Unity versions tested
|-- Documentation/     # 13 docs, one per area
|-- Scenes/            # FirstFlight.unity: open it, press Play
|-- Runtime/           # flight core, aim rig, input, config types
|   \\-- Prefabs/       # FlightRig, NimbusRig, Aircraft skeleton
|-- Combat/            # gun, health, crash death, effects
|-- HUD/               # FlightHud
|-- AI/                # EnemyPilot, EnemySquadron
|-- Game/              # pause, respawn, play-area bounds
|-- Editor/            # the render-pipeline setup (editor only)
|-- RenderPipelines/   # the ground and FirstFlight for Built-in, URP, HDRP
|-- Configs/           # Earth + trainer handling, and Space
\\-- Models/            # the trainer and the Nimbus`,

  // Captures of 1.1.1 in URP (1.2.0 flies the same), shown on /fly-by-mouse. The trainer and the Nimbus are the two aircraft
  // that ship in the package; the scenes they fly in are DataFright's own demo scenes, which do
  // not (notInTheBox says so). Files live in public/previews/.
  shots: [
    {
      src: "/previews/fly-by-mouse-trainer-hud.webp",
      tag: "TRAINER",
      title: "The trainer, banking",
      caption: "The trainer that ships in the package, banking into a turn over the grid.",
      alt: "A white low-poly trainer plane banking hard over a grey grid ground under a pink sky, with speed, throttle, altitude and G readouts in the corners.",
    },
    {
      src: "/previews/fly-by-mouse-trainer-stall.webp",
      tag: "STALL",
      title: "Slow, nose high: a stall",
      caption: "Energy matters: pull too long and the speed bleeds away. The HUD calls the stall.",
      alt: "The trainer seen from below against a pink sky, nose high, with a red STALL warning at the top of the screen and its speed at 25 km/h.",
    },
    {
      src: "/previews/fly-by-mouse-trainer-vs-ai.webp",
      tag: "VS_AI",
      title: "Against the enemy AI",
      caption: "The basic enemy AI flies the same autopilot as the player. Two enemies ahead, and the trainer turning in on them.",
      alt: "The trainer banking over a grey grid ground toward two small enemy planes against a pink sky.",
    },
    {
      src: "/previews/fly-by-mouse-trainer-kill.webp",
      tag: "COMBAT",
      title: "Combat",
      caption: "Guns, health and crash death ship in the package, with tracers, hit flashes and explosions.",
      alt: "The trainer diving over a grey grid ground, with two dark purple clouds of smoke ahead of it.",
    },
    {
      src: "/previews/fly-by-mouse-nimbus-coast.webp",
      tag: "NIMBUS",
      title: "The Nimbus, in space",
      caption: "The Nimbus saucer ships ready-made for space: same controls, same autopilot, on thrusters.",
      alt: "A grey flying saucer with a glass dome banking in a starfield over a dark floor with an orange line of lights, the HUD reading COAST.",
    },
    {
      src: "/previews/fly-by-mouse-nimbus-boost.webp",
      tag: "BOOST",
      title: "The Nimbus, on boost",
      caption: "In space it accelerates and brakes on thrusters, coasts when you let go, and boosts.",
      alt: "The flying saucer seen from behind in a starfield, the HUD reading 780 km/h and BOOST.",
    },
  ],

  // The home card, in the same Concept / Utility / ... shape as the other projects.
  sections: [
    {
      title: "Concept",
      content:
        "A mouse-aim flight controller for Unity. The mouse never touches the control surfaces: it moves an aim point, and an autopilot — the instructor — flies the aircraft to it. The camera follows the aim, not the aircraft, so it stays calm while the aircraft works hard.",
    },
    {
      title: "Utility",
      content:
        "Gives Unity developers the flight feel plus the scaffolding to hang their own aircraft on it: data-driven airframes, a plane mode and a spaceship mode, configurable worlds, guns, a HUD, a basic enemy AI, pause and respawn. A bare-bones scene and the Nimbus saucer ready-made for space let you press Play first. You get the pieces; the game is yours.",
    },
    {
      title: "Development",
      content:
        "C# for Unity 6.0 LTS (6000.0) or newer, on the Built-in Render Pipeline, URP or HDRP, with the Input System. Five runtime assembly definitions (Runtime, HUD, Combat, AI, Game) and an editor-only one that fits the package to the project's render pipeline on import. Airframe, handling and environment are three separate ScriptableObjects, so one aircraft can fly very differently in different worlds.",
    },
    {
      title: "Structure",
      list: [
        ["Runtime/", "flight core, aim rig, input, config types, FlightRig and NimbusRig prefabs"],
        ["Combat/", "gun, health, crash death, tracers, impacts, explosions"],
        ["HUD/ · AI/ · Game/", "flight HUD, basic enemy AI, pause / respawn / play bounds"],
        ["Scenes/ · Documentation/", "FirstFlight.unity, and 13 docs plus START_HERE.md"],
        ["RenderPipelines/ · Editor/", "the ground and FirstFlight for Built-in, URP and HDRP, and the editor-only setup that installs the right ones"],
      ],
    },
    {
      title: "Testing",
      column: "side",
      content:
        "306 automated tests (59 Edit Mode, 247 Play Mode) that fly the real rig with simulated keyboard and mouse input. For 1.2.0 the package was imported into fresh projects on Unity 6000.0, 6000.3, 6000.5 and 6000.6, each on the Built-in Render Pipeline, URP and HDRP, and passed the full suite on all twelve, identical test by test. A packaging audit checks every asset reference points at a file that ships.",
    },
    {
      title: "Release",
      column: "side",
      content:
        "Version 1.2.0, approved by the Unity Asset Store team on 23 December 2026 and available on the Unity Asset Store, for Built-in, URP and HDRP. A single paid package, published by DataFright.",
    },
  ],

  // The six panels on /fly-by-mouse, in the same shape as the home methodology cards.
  features: [
    {
      title: "Mouse-aim flight",
      items: [
        "You move an aim point; an autopilot (the instructor) flies the aircraft to it.",
        "It banks to turn, protects the airframe from over-stressing itself, and coordinates its own rudder.",
        "The camera follows the aim, not the aircraft.",
      ],
    },
    {
      title: "Data-driven aircraft",
      items: [
        "Three assets per aircraft: what it is (AirframeConfig), how it is flown (HandlingConfig), where it is (EnvironmentProfile).",
        "Change one without touching the others.",
        "The G limit sets turn rate — give aircraft different handling to make them turn differently.",
      ],
    },
    {
      title: "Plane and spaceship",
      items: [
        "Aerodynamic mode flies like an aircraft; Thruster mode like a spaceship — same controls, same autopilot.",
        "The Nimbus saucer ships ready-made for space: NimbusRig.prefab on Configs/Space.asset.",
        "The Moon, Mars, thin or thick air are one small asset each, and documented.",
      ],
    },
    {
      title: "Combat and HUD",
      items: [
        "Guns, health, crash death, tracers, impact flashes and explosions.",
        "A flight HUD with every readout documented — restyle it or replace it.",
        "A tooltip on every serialized field.",
      ],
    },
    {
      title: "Game loop and AI",
      items: [
        "Pause, death, respawn and play-area bounds, each replaceable with your own rules.",
        "A deliberately basic enemy AI that flies and fights, with squadron turn-taking.",
        "Anything that can name a point can fly an aircraft.",
      ],
    },
    {
      title: "Built to extend",
      items: [
        "Built-in, URP and HDRP: the package sets itself up for your project's render pipeline when you import it.",
        "Five runtime assembly definitions (Runtime, HUD, Combat, AI, Game), and an editor-only setup that never ships in a build.",
        "Thirteen docs and a master START_HERE page ship inside the package.",
      ],
    },
  ],

  flyInFive: [
    "Unity 6.0 LTS (6000.0) or newer, on the Built-in Render Pipeline, URP or HDRP, and the Input System package, with Active Input Handling set to Input System Package (New) or Both.",
    "Open Scenes/FirstFlight.unity and press Play — or, in a scene of your own, delete its Main Camera (the rig brings its own) and drag in Runtime/Prefabs/FlightRig.prefab.",
    "Click in the Game view and move the mouse. Esc pauses.",
    "For space, drag in Runtime/Prefabs/NimbusRig.prefab in place of FlightRig.",
  ],

  // The release notes, newest first, in the publisher's words (one item per sentence or
  // heading). The full notes ship in the package as CHANGELOG.md.
  changelog: [
    {
      version: "1.2.0",
      notes: [
        "Works out of the box on the Built-in Render Pipeline, URP and HDRP.",
        "It sets itself up: on import, the package detects your project's render pipeline (Built-in, URP or HDRP) and fits the ground material and FirstFlight scene to it, with one console line saying so. Nothing to configure.",
        "Each pipeline gets its own ground material. HDRP also gets its own FirstFlight, with a volume for its sky, fog and exposure.",
        "The combat effects draw on every pipeline.",
        "Unity no longer installs URP with the package: Built-in and HDRP projects get only the Input System and uGUI.",
        "Removed: the white outline around hits on aircraft.",
        "New doc, 13_RENDER_PIPELINES: what the package changes, and why a few things look slightly different on each pipeline.",
        "Tested on Unity 6000.0, 6000.3, 6000.5 and 6000.6, each on Built-in, URP and HDRP. How it flies is unchanged.",
      ],
    },
    {
      version: "1.1.1",
      notes: [
        "Adds a bare-bones scene, Scenes/FirstFlight.unity, to open and press Play, and the Nimbus saucer ready-made for space (Runtime/Prefabs/NimbusRig.prefab on Configs/Space.asset).",
        "Docs updated to match.",
        "No code changes.",
      ],
    },
    {
      version: "1.1.0",
      notes: [
        "Works on Unity 6000.0 through 6000.6 (1.0 did not compile on 6000.5 or newer), and checked on the 6000.7 beta and the Unity 7 alpha.",
        "Fixes: in space, tracers now stay on the aiming cross while drifting; double-tap F and the held brake no longer swing the nose off the aim; velocity set by your own code (a checkpoint, a jump pad) no longer kicks the nose; the aim no longer lags the aircraft; a one-frame view pop on some respawns; a memory leak when firing; ground tagged on a parent object now kills; empty setup references now log a clear message; enemy attack turns now keep their length at low frame rates.",
        "Feel: the chase camera is reframed so the aiming cross sits just above the aircraft.",
        "The enemy safety floor is now 900 m.",
        "Docs: every doc reviewed. Full notes are in CHANGELOG.md.",
      ],
    },
    {
      version: "1.0",
      notes: [
        "Initial release.",
        "Mouse-aim flight controller with data-driven aircraft, plane and spaceship modes, guns, a HUD, a basic enemy AI, pause and respawn.",
        "Built and tested on Unity 6000.3.21f1 with URP.",
      ],
    },
  ],

  notInTheBox:
    "A level or terrain, a ground you can crash into, an enemy prefab, other planets. There is no take-off or landing — the ground is something you crash into. The included scene's grid ground is only a picture: the package cannot bring the Ground tag with it, so you create it and tag your own ground. The pictures on this page are real captures of the trainer and Nimbus (1.1.1, in URP; 1.2.0 flies the same), flown in DataFright's own demo scenes; those scenes are not part of the package.",

  // First-flight troubleshooting, from Documentation/01_FLIGHT_RIG.md §6.
  firstFlightFixes: [
    ["Mouse does nothing", "Click the Game view to give it focus, or set the Input System as the active input handler."],
    ["Console: There are 2 audio listeners in the scene", "The scene's own camera is still there — delete it; the rig brings its own."],
    ["The aircraft drops like a stone at Play", "initialSpeed is 0 on your copy of the rig; the shipped rig starts at 134 m/s."],
    ["It immediately turns round after Play", "You rotated the aircraft instead of the rig root."],
    ["Flying into the ground does nothing (Tag: Ground is not defined.)", "The Ground tag is missing, or not assigned to your ground. The included scene's ground has no collider on purpose."],
    ["No cursor and no way out in the editor", "Press Esc — it pauses and unlocks the cursor."],
    ["The ground draws bright pink", "Its material is for another render pipeline. The package fits it to your project's pipeline when the editor loads; the console says so in a Fly By Mouse: line."],
  ],
}
