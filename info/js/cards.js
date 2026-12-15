(function (root) {
  root.INFO_CARDS = [
  {
    "week": "w8",
    "front": "Program",
    "back": "Stored instructions. It remains a program when it is not running.",
    "source": "Prof study notes, W8 p.2",
    "id": "w8-card-program"
  },
  {
    "week": "w8",
    "front": "Process",
    "back": "A running instance with its own identifier, address space, open handles, and at least one thread.",
    "source": "Prof study notes, W8 p.2",
    "id": "w8-card-process"
  },
  {
    "week": "w8",
    "front": "Scheduler",
    "back": "Chooses which runnable thread receives CPU time.",
    "source": "Prof study notes, W8 p.2",
    "id": "w8-card-scheduler"
  },
  {
    "week": "w8",
    "front": "Waiting vs runnable",
    "back": "A process waiting for input need not occupy the CPU. The scheduler serves runnable work.",
    "source": "Prof study notes, W8 p.2",
    "id": "w8-card-waiting-vs-runnable"
  },
  {
    "week": "w8",
    "front": "Driver",
    "back": "Communicates with a device on behalf of the operating system.",
    "source": "Prof study notes, W8 p.2",
    "id": "w8-card-driver"
  },
  {
    "week": "w8",
    "front": "Successful file read",
    "back": "1 App asks the OS. 2 OS checks path and read permission. 3 Filesystem and driver retrieve data. 4 OS returns the contents.",
    "source": "Prof study notes, W8 p.2",
    "id": "w8-card-successful-file-read"
  },
  {
    "week": "w8",
    "front": "Permission denied",
    "back": "A correct path does not grant access. Retyping that path does not change the permission decision.",
    "source": "Prof study notes, W8 pp.15 and 17",
    "id": "w8-card-permission-denied"
  },
  {
    "week": "w8",
    "front": "Absolute path",
    "back": "Starts from the system root or a Windows drive.",
    "source": "Prof study notes, W8 p.3",
    "id": "w8-card-absolute-path"
  },
  {
    "week": "w8",
    "front": "Relative path",
    "back": "Starts from the current working directory.",
    "source": "Prof study notes, W8 p.3",
    "id": "w8-card-relative-path"
  },
  {
    "week": "w8",
    "front": "~",
    "back": "Your home directory on Ubuntu.",
    "source": "Prof study notes, W8 p.3",
    "id": "w8-card-"
  },
  {
    "week": "w8",
    "front": "Case",
    "back": "Ubuntu commonly case-sensitive. Windows commonly case-insensitive. Exceptions depend on filesystem and configuration.",
    "source": "Prof study notes, W8 p.3",
    "id": "w8-card-case"
  },
  {
    "week": "w8",
    "front": "cp",
    "back": "Copy source to destination. The source stays. No message is not proof; check with ls and cat.",
    "source": "Prof study notes, W8 p.3",
    "id": "w8-card-cp"
  },
  {
    "week": "w8",
    "front": "rm -i",
    "back": "Asks before deleting. Regular rm does not use a desktop recycle bin.",
    "source": "Prof study notes, W8 p.3",
    "id": "w8-card-rm-i"
  },
  {
    "week": "w8",
    "front": "apt sequence",
    "back": "sudo apt update, apt show tree, sudo apt install tree, tree --version. Omit sudo if id -u is 0.",
    "source": "Prof study notes, W8 p.3",
    "id": "w8-card-apt-sequence"
  },
  {
    "week": "w8",
    "front": "apt update vs install",
    "back": "update refreshes metadata and does not install. install installs the named package.",
    "source": "OS study notes, section 5",
    "id": "w8-card-apt-update-vs-install"
  },
  {
    "week": "w8",
    "front": "WinGet",
    "back": "Windows commands for search, source update, and install.",
    "source": "Prof study notes, W8 p.3",
    "id": "w8-card-winget"
  },
  {
    "week": "w8",
    "front": "Other package managers",
    "back": "apk or dnf may be used on other Linux distributions. apt commands are not interchangeable with them.",
    "source": "OS study notes, section 5",
    "id": "w8-card-other-package-managers"
  },
  {
    "week": "w9",
    "front": "Four paradigms",
    "back": "Procedural: sequence and functions. Object-oriented: state and methods. Functional: transform values, often without changing the original. Declarative: state the result.",
    "source": "Prof study notes, W9 p.5",
    "id": "w9-card-four-paradigms"
  },
  {
    "week": "w9",
    "front": "Language fits",
    "back": "JavaScript: browser events and page updates. Python: local CSV. C#: .NET Windows desktop. Swift: Apple frameworks. Primary fits, not universal rules.",
    "source": "Prof study notes, W9 p.4",
    "id": "w9-card-language-fits"
  },
  {
    "week": "w9",
    "front": "HTML, CSS, JavaScript",
    "back": "Structure, presentation, browser behaviour.",
    "source": "Prof study notes, W9 p.4",
    "id": "w9-card-html-css-javascript"
  },
  {
    "week": "w9",
    "front": "Choice chain",
    "back": "Requirement → platform or workflow → language feature or tool → choice.",
    "source": "Programming languages study notes, section 7",
    "id": "w9-card-choice-chain"
  },
  {
    "week": "w9",
    "front": "Five object steps",
    "back": "Find nouns. Choose a candidate with information and actions. List attributes. List methods. State an invariant and create an instance.",
    "source": "Prof study notes, W9 p.5",
    "id": "w9-card-five-object-steps"
  },
  {
    "week": "w9",
    "front": "Shift S24",
    "back": "Capacity 6, volunteers 4, availableSpots() = 2. Two sign-ups fill it. The next is rejected and the count stays 6.",
    "source": "Prof study notes, W9 p.5",
    "id": "w9-card-shift-s24"
  },
  {
    "week": "w9",
    "front": "Invariant",
    "back": "Volunteer count <= capacity.",
    "source": "Prof study notes, W9 p.5",
    "id": "w9-card-invariant"
  },
  {
    "week": "w9",
    "front": "CSV average",
    "back": "Readings 6, blank, -3, 18. Keep 6 and 18. Average 12. Keep sensor-month groups separate.",
    "source": "Prof study notes, W9 p.5",
    "id": "w9-card-csv-average"
  },
  {
    "week": "w9",
    "front": "Abstraction",
    "back": "Keep capacity for sign-up. Leave out favourite music. Leave out sensor casing colour for the air-quality task.",
    "source": "Prof study notes, W9 p.5",
    "id": "w9-card-abstraction"
  },
  {
    "week": "w9",
    "front": "Weaker object",
    "back": "A screen or button is usually a weaker domain object than the Shift whose state enforces the rule.",
    "source": "Prof study notes, W9 p.5",
    "id": "w9-card-weaker-object"
  },
  {
    "week": "w9",
    "front": "Class vs instance",
    "back": "A class describes attributes and methods. An instance is one concrete object, such as S24 or S12.",
    "source": "Programming languages study notes, section 5",
    "id": "w9-card-class-vs-instance"
  },
  {
    "week": "w9",
    "front": "Meaningful method",
    "back": "It uses or changes the object’s own state.",
    "source": "Programming languages study notes, section 6",
    "id": "w9-card-meaningful-method"
  },
  {
    "week": "w10",
    "front": "Eight lifecycle steps",
    "back": "Problem identification, requirements, analysis, design, implementation, testing, deployment, maintenance. They can overlap and repeat.",
    "source": "Prof study notes, W10 p.6",
    "id": "w10-card-eight-lifecycle-steps"
  },
  {
    "week": "w10",
    "front": "Functional vs quality",
    "back": "Functional: observable behaviour, such as cancelling a reservation. Quality: accessibility, privacy, responsiveness, or reliability. Both should be verifiable.",
    "source": "Prof study notes, W10 p.6",
    "id": "w10-card-functional-vs-quality"
  },
  {
    "week": "w10",
    "front": "User story",
    "back": "As a [user], I want [capability] so that [benefit].",
    "source": "Prof study notes, W10 p.6",
    "id": "w10-card-user-story"
  },
  {
    "week": "w10",
    "front": "Given / When / Then",
    "back": "Given a fully booked workshop, when another student tries to register, then the app rejects the request and keeps the count unchanged.",
    "source": "Prof study notes, W10 p.6",
    "id": "w10-card-given-when-then"
  },
  {
    "week": "w10",
    "front": "Analysis vs design",
    "back": "Analysis discovers what exists and the constraints. Design selects a way to meet the need. If records disagree, find the authoritative source first.",
    "source": "Prof study notes, W10 p.6",
    "id": "w10-card-analysis-vs-design"
  },
  {
    "week": "w10",
    "front": "Waterfall vs Agile",
    "back": "Waterfall: ordered phase deliverables when needs are stable. Agile: small usable increments and feedback. Both still need design, testing, documentation, and release.",
    "source": "Prof study notes, W10 p.6",
    "id": "w10-card-waterfall-vs-agile"
  },
  {
    "week": "w10",
    "front": "Three accountabilities",
    "back": "Product Owner: value and Product Backlog order. Scrum Master: Scrum and impediments. Developers: sprint plan and a usable increment.",
    "source": "Prof study notes, W10 p.7",
    "id": "w10-card-three-accountabilities"
  },
  {
    "week": "w10",
    "front": "Four events",
    "back": "Sprint Planning, Daily Scrum, Sprint Review, Retrospective. Review is the product. Retrospective is teamwork.",
    "source": "Prof study notes, W10 p.7",
    "id": "w10-card-four-events"
  },
  {
    "week": "w10",
    "front": "Two backlogs",
    "back": "Product Backlog: ordered possible work. Sprint Backlog: Sprint Goal, selected items, and delivery plan.",
    "source": "Prof study notes, W10 p.7",
    "id": "w10-card-two-backlogs"
  },
  {
    "week": "w10",
    "front": "Done",
    "back": "Only when acceptance criteria and the Definition of Done are satisfied.",
    "source": "Prof study notes, W10 p.7",
    "id": "w10-card-done"
  },
  {
    "week": "w10",
    "front": "GitHub flow",
    "back": "Issue, feature branch from main, edit and commit, pull request, review and checks, address feedback, merge, verify the board. A pull request is not approval or Done.",
    "source": "Prof study notes, W10 p.7",
    "id": "w10-card-github-flow"
  },
  {
    "week": "w10",
    "front": "Author cannot approve",
    "back": "The pull request author cannot approve their own pull request.",
    "source": "Software engineering study notes, section 7",
    "id": "w10-card-author-cannot-approve"
  },
  {
    "week": "w11",
    "front": "Charger rule",
    "back": "Approve only if Available and battery is at least 50%. Success creates a 2-hour loan and marks the charger On Loan. Rejection changes nothing.",
    "source": "OOP study notes, section 1",
    "id": "w11-card-charger-rule"
  },
  {
    "week": "w11",
    "front": "Charger traces",
    "back": "C12 Available 80%: approve. C13 Available 20%: reject. C14 Available 50%: approve. C12 already On Loan: reject.",
    "source": "OOP study notes, section 3",
    "id": "w11-card-charger-traces"
  },
  {
    "week": "w11",
    "front": "Museum rule",
    "back": "Available and at least 60% charge. Success creates a LendingRecord and sets In Use together. Failure changes neither.",
    "source": "Prof study notes, W11 p.8",
    "id": "w11-card-museum-rule"
  },
  {
    "week": "w11",
    "front": "Museum numbers",
    "back": "Test 59, 60, and a clearly sufficient value. Keep other conditions valid, then vary availability separately.",
    "source": "Prof study notes, W11 p.8",
    "id": "w11-card-museum-numbers"
  },
  {
    "week": "w11",
    "front": "M8",
    "back": "Available at 68%: approve. Already In Use at 68%: reject. Past loans do not allow a second active loan.",
    "source": "Prof study notes, W11 pp.8–9",
    "id": "w11-card-m8"
  },
  {
    "week": "w11",
    "front": "Class vs object",
    "back": "AudioGuide is a class. M8 is an object. chargePercent is an attribute. canLend() is a method.",
    "source": "Prof study notes, W11 p.9",
    "id": "w11-card-class-vs-object"
  },
  {
    "week": "w11",
    "front": "Encapsulation vs abstraction",
    "back": "Encapsulation: the operation enforces the rules before it changes state. Abstraction: keep id, charge, and status; omit a sticker unless a requirement uses it.",
    "source": "Prof study notes, W11 p.9",
    "id": "w11-card-encapsulation-vs-abstraction"
  },
  {
    "week": "w11",
    "front": "Four tests",
    "back": "Unit: one method. Integration: parts together. Boundary: at and near the limit. Regression: the old failure after the repair.",
    "source": "Prof study notes, W11 p.9",
    "id": "w11-card-four-tests"
  },
  {
    "week": "w11",
    "front": "Test case",
    "back": "Initial state, input, expected outcome, observed outcome. Write the expected result before the run.",
    "source": "Prof study notes, W11 p.9",
    "id": "w11-card-test-case"
  },
  {
    "week": "w11",
    "front": "Evidence",
    "back": "Passing selected tests is evidence for those cases, not proof of every behaviour. A defect is a mismatch with the requirement.",
    "source": "Prof study notes, W11 p.9",
    "id": "w11-card-evidence"
  },
  {
    "week": "w11",
    "front": "CAD 4",
    "back": "Three folders bought at CAD 4 stay CAD 4 each (CAD 12) after the catalogue becomes CAD 5.",
    "source": "Prof study notes, W11 p.10",
    "id": "w11-card-cad-4"
  },
  {
    "week": "w11",
    "front": "No reserve",
    "back": "Adding to a request or cart checks quantity and does not reserve stock. Recheck at completion. One failure means no purchase and no stock change.",
    "source": "Prof study notes, W11 p.10",
    "id": "w11-card-no-reserve"
  },
  {
    "week": "w11",
    "front": "Pseudocode",
    "back": "A plan that is not tied to one language. It does not run by itself. Source code implements it.",
    "source": "OOP study notes, section 2",
    "id": "w11-card-pseudocode"
  },
  {
    "week": "w11",
    "front": "Underscore",
    "back": "A leading underscore in Python is not, by itself, enforced privacy.",
    "source": "OOP study notes, section 5",
    "id": "w11-card-underscore"
  },
  {
    "week": "w12",
    "front": "2D vs 3D",
    "back": "2D manipulates two-dimensional images. 3D represents scenes with width, height, and depth.",
    "source": "Prof study notes, W12 p.11",
    "id": "w12-card-2d-vs-3d"
  },
  {
    "week": "w12",
    "front": "Cube",
    "back": "8 vertices and 6 faces. A vertex is a point. A face is a plane between vertices.",
    "source": "Computer graphics lecture, slide 6",
    "id": "w12-card-cube"
  },
  {
    "week": "w12",
    "front": "Vertex attributes",
    "back": "Position (x, y, z). Colour (RGBA, alpha is transparency, 0.0 to 1.0). Normal (direction). Texture (a 2D image).",
    "source": "Computer graphics lecture, slide 5",
    "id": "w12-card-vertex-attributes"
  },
  {
    "week": "w12",
    "front": "WebGL axes",
    "back": "x right, y up, z out of the screen.",
    "source": "Prof study notes, W12 p.11",
    "id": "w12-card-webgl-axes"
  },
  {
    "week": "w12",
    "front": "Model, render, display",
    "back": "Modeling builds the scene. Rendering makes the 2D image and pixel colours. Displaying shows it or stores it.",
    "source": "Prof study notes, W12 p.11",
    "id": "w12-card-model-render-display"
  },
  {
    "week": "w12",
    "front": "Pipeline",
    "back": "1 Vertex processing. 2 Rasterization. 3 Fragment processing. 4 Output merging.",
    "source": "Prof study notes, W12 p.11",
    "id": "w12-card-pipeline"
  },
  {
    "week": "w12",
    "front": "Data progression",
    "back": "Vertices, primitives, fragments, processed fragments, pixels.",
    "source": "Prof study notes, W12 p.11",
    "id": "w12-card-data-progression"
  },
  {
    "week": "w12",
    "front": "Textures",
    "back": "Applied in fragment processing. Wrapping repeats the image. Filtering minifies or magnifies.",
    "source": "Computer graphics lecture, slide 18",
    "id": "w12-card-textures"
  },
  {
    "week": "w12",
    "front": "Reflection vs refraction",
    "back": "Reflection bounces. Specular is smooth. Diffuse scatters. Refraction passes into or through the surface.",
    "source": "Prof study notes, W12 p.12",
    "id": "w12-card-reflection-vs-refraction"
  },
  {
    "week": "w12",
    "front": "Ambient vs emissive",
    "back": "Ambient: constant light in the scene. Emissive: light the object emits.",
    "source": "Prof study notes, W12 p.12",
    "id": "w12-card-ambient-vs-emissive"
  },
  {
    "week": "w12",
    "front": "Phong four",
    "back": "Diffuse: distant light like the sun. Specular: a point like a bulb. Ambient: constant. Emissive: from the object.",
    "source": "Computer graphics lecture, slide 19",
    "id": "w12-card-phong-four"
  },
  {
    "week": "w12",
    "front": "Animation steps",
    "back": "Storyboard, key frames, in-between frames, view the sequence.",
    "source": "Prof study notes, W12 p.12",
    "id": "w12-card-animation-steps"
  },
  {
    "week": "w12",
    "front": "Dynamics vs kinematics",
    "back": "Dynamics: physics, such as a falling ball. Kinematics: joints and appendages, such as an arm. Avars and motion capture go with kinematics.",
    "source": "Prof study notes, W12 p.12",
    "id": "w12-card-dynamics-vs-kinematics"
  },
  {
    "week": "w12",
    "front": "GPU",
    "back": "Speeds graphics calculations and can do non-graphics work. The graphics card attaches to the bus.",
    "source": "Computer graphics lecture, slide 17",
    "id": "w12-card-gpu"
  },
  {
    "week": "w13",
    "front": "Game Design Document",
    "back": "A shared description of the game: story, gameplay, levels, interface, animation, effects, sound, and cut scenes.",
    "source": "Prof study notes, W13 p.13",
    "id": "w13-card-game-design-document"
  },
  {
    "week": "w13",
    "front": "Preparation",
    "back": "Mathematics and physics, 2D image editing such as Photoshop, and programming in at least one language, preferably C++ or C.",
    "source": "Game development lecture, slide 5",
    "id": "w13-card-preparation"
  },
  {
    "week": "w13",
    "front": "Seven components",
    "back": "User controls, mathematics and physics, rendering, audio, networking, artificial intelligence, memory management.",
    "source": "Prof study notes, W13 p.13",
    "id": "w13-card-seven-components"
  },
  {
    "week": "w13",
    "front": "How you get an engine",
    "back": "Ready-made free (Irrlicht, Ogre3D), ready-made commercial (Unreal, Unity), or from scratch with C++ and an IDE such as Visual Studio.",
    "source": "Game development lecture, slides 7 and 8",
    "id": "w13-card-how-you-get-an-engine"
  },
  {
    "week": "w13",
    "front": "Triangles",
    "back": "Polygons are converted into triangles for hardware rendering. OpenGL and Direct3D render them from viewpoints. The image appears as pixels.",
    "source": "Prof study notes, W13 p.13",
    "id": "w13-card-triangles"
  },
  {
    "week": "w13",
    "front": "2D vs 3D games",
    "back": "2D: sequential pictures. 3D: triangles, a transformation, then pixels.",
    "source": "Game development lecture, slide 12",
    "id": "w13-card-2d-vs-3d-games"
  },
  {
    "week": "w13",
    "front": "TCP",
    "back": "Connection-oriented, reliable, ordered. Slower-paced play such as chess or Ludo. Not as fast as UDP in most cases.",
    "source": "Game development lecture, slide 13",
    "id": "w13-card-tcp"
  },
  {
    "week": "w13",
    "front": "UDP",
    "back": "Connectionless. No guarantee of arrival or order. Favours speed when state changes rapidly. The slide lists a 4096-byte maximum buffer.",
    "source": "Prof study notes, W13 p.14",
    "id": "w13-card-udp"
  },
  {
    "week": "w13",
    "front": "Not only one protocol",
    "back": "The examples do not mean every game must use only one protocol, and UDP does not guarantee delivery.",
    "source": "Prof study notes, W13 p.14",
    "id": "w13-card-not-only-one-protocol"
  },
  {
    "week": "w13",
    "front": "Three AI roles",
    "back": "Locomotion: walk, run, jump, climb. Steering: the route. Decision making: the action, using neural networks, genetic algorithms, or rules.",
    "source": "Prof study notes, W13 p.14",
    "id": "w13-card-three-ai-roles"
  },
  {
    "week": "w13",
    "front": "Seek cover",
    "back": "Choosing cover is decision making. The route is steering. The run is locomotion.",
    "source": "Prof study notes, W13 p.14",
    "id": "w13-card-seek-cover"
  },
  {
    "week": "w13",
    "front": "Three symptoms",
    "back": "Bad destination: decision making. Poor route: steering. Missing sound: audio. An unrealistic fall: mathematics and physics.",
    "source": "Prof study notes, W13 pp.16–17",
    "id": "w13-card-three-symptoms"
  },
  {
    "week": "w13",
    "front": "Scene management",
    "back": "Organizes rendering when a scene has many triangles and the frame rate would otherwise fall.",
    "source": "Game development lecture, slide 10",
    "id": "w13-card-scene-management"
  },
  {
    "week": "w13",
    "front": "Console C++ example",
    "back": "Standard C++ libraries, a console screen, no graphics. The Unreal slide is the separate tutorial for adding an object.",
    "source": "Game development lecture, slides 9 and 15",
    "id": "w13-card-console-c-example"
  }
];
  if (typeof module !== 'undefined' && module.exports) module.exports = root.INFO_CARDS;
})(typeof globalThis !== 'undefined' ? globalThis : this);
