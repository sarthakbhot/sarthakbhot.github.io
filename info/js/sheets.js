(function (root) {
  root.INFO_SHEETS = [
  {
    "week": "w8",
    "title": "W8 Operating Systems and the Unix terminal",
    "blocks": [
      {
        "h": "Say these in one line",
        "rows": [
          [
            "Program",
            "Stored instructions, even when it is not running"
          ],
          [
            "Process",
            "Running instance: id, address space, open handles, at least one thread"
          ],
          [
            "Scheduler",
            "Chooses which runnable thread gets CPU time"
          ],
          [
            "Driver",
            "Talks to a device for the OS"
          ],
          [
            "Waiting",
            "Need not occupy the CPU"
          ],
          [
            "Runnable",
            "Can receive a turn from the scheduler"
          ]
        ]
      },
      {
        "h": "File read, in order",
        "ol": [
          "The application asks the OS to open the file",
          "The OS interprets the path and checks read permission",
          "The filesystem and device driver retrieve the stored data",
          "The OS returns the contents to the application"
        ]
      },
      {
        "h": "Permission denied",
        "p": "A correct path is not permission. Retyping the same path does not change the access decision. A missing file, denied access, and a disconnected device are different failures."
      },
      {
        "h": "Commands to memorize",
        "rows": [
          [
            "pwd",
            "Print the current directory"
          ],
          [
            "ls -l",
            "List entries and details"
          ],
          [
            "mkdir -p",
            "Create the folder and needed parents"
          ],
          [
            "cp source dest",
            "Copy; source stays; silence is not proof"
          ],
          [
            "cat file",
            "Show the text"
          ],
          [
            "rm -i file",
            "Ask, then delete; no desktop recycle bin"
          ],
          [
            "~",
            "Home directory"
          ],
          [
            "id -u is 0",
            "Already root; omit sudo"
          ]
        ]
      },
      {
        "h": "apt, in order",
        "ol": [
          "sudo apt update — refresh metadata, does not install",
          "apt show tree — display package information",
          "sudo apt install tree — install the named package",
          "tree --version — verify the command launches"
        ]
      },
      {
        "h": "Windows beside Ubuntu",
        "rows": [
          [
            "List",
            "Get-ChildItem / ls"
          ],
          [
            "Copy",
            "Copy-Item / cp"
          ],
          [
            "Delete",
            "Remove-Item / rm -i"
          ],
          [
            "Separator",
            "Backslash / forward slash"
          ],
          [
            "Case",
            "Often insensitive / often sensitive"
          ],
          [
            "Packages",
            "WinGet / apt"
          ]
        ]
      },
      {
        "h": "Before you delete",
        "ol": [
          "pwd",
          "ls -l on the exact target",
          "rm -i and answer y only if it is the right file",
          "ls -l again"
        ]
      }
    ]
  },
  {
    "week": "w9",
    "title": "W9 Programming languages",
    "blocks": [
      {
        "h": "Concepts",
        "rows": [
          [
            "Variable",
            "A named value, such as capacity = 6"
          ],
          [
            "Condition",
            "A true/false test that chooses an action"
          ],
          [
            "Loop",
            "Repeat for every shift or reading"
          ],
          [
            "Function / method",
            "A named operation, such as availableSpots()"
          ],
          [
            "Collection",
            "Several related values, such as readings"
          ],
          [
            "Object",
            "Related state and behaviour for one entity"
          ]
        ]
      },
      {
        "h": "Paradigms",
        "rows": [
          [
            "Procedural",
            "A sequence of operations and reusable functions"
          ],
          [
            "Object-oriented",
            "Entities with state and methods"
          ],
          [
            "Functional",
            "Functions transform values, often without changing the original data"
          ],
          [
            "Declarative",
            "State the wanted result, such as a SQL query"
          ]
        ]
      },
      {
        "h": "Primary fits",
        "rows": [
          [
            "JavaScript",
            "Browser events and page updates"
          ],
          [
            "Python",
            "Read CSV and repeat the local workflow"
          ],
          [
            "C#",
            ".NET desktop ecosystem for a Windows kiosk"
          ],
          [
            "Swift",
            "Apple application frameworks for a native iPhone app"
          ],
          [
            "HTML / CSS",
            "Structure / presentation, beside JavaScript"
          ]
        ]
      },
      {
        "h": "Choice chain",
        "ol": [
          "Requirement",
          "Platform or workflow",
          "Language feature or tool",
          "Choice"
        ]
      },
      {
        "h": "Domain object, in order",
        "ol": [
          "Find nouns",
          "Choose a candidate with meaningful information and actions",
          "List attributes",
          "List methods that use or change that information",
          "State an invariant, then create a concrete instance"
        ]
      },
      {
        "h": "Numbers",
        "rows": [
          [
            "S24",
            "Capacity 6, volunteers 4, availableSpots() = 2"
          ],
          [
            "Full S24",
            "Reject the next sign-up; count stays 6"
          ],
          [
            "CSV",
            "6, blank, -3, 18 → accept 6 and 18 → average 12"
          ],
          [
            "Invariant",
            "Volunteer count <= capacity"
          ]
        ]
      },
      {
        "h": "Leave out",
        "p": "Favourite music does not matter to sign-up. Sensor casing colour does not matter to the air-quality average. A screen or button is a weaker candidate than Shift."
      }
    ]
  },
  {
    "week": "w10",
    "title": "W10 Software engineering",
    "blocks": [
      {
        "h": "Lifecycle, in order",
        "ol": [
          "Problem identification — who has a difficulty, and what outcome matters?",
          "Requirements — what behaviour and quality are needed?",
          "Analysis — what data, workflow, and constraints already exist?",
          "Design — how should screens, records, and rules work?",
          "Implementation — how is the behaviour built?",
          "Testing — does it meet acceptance and quality criteria?",
          "Deployment — how does a tested version reach users?",
          "Maintenance — what fixes and improvements come after release?"
        ]
      },
      {
        "h": "Tell these apart",
        "rows": [
          [
            "Functional",
            "Observable behaviour, such as cancelling a reservation"
          ],
          [
            "Quality",
            "Accessibility, privacy, responsiveness, or reliability"
          ],
          [
            "User story",
            "As a user, I want a capability so that a benefit"
          ],
          [
            "Acceptance criterion",
            "Given / When / Then, checkable"
          ],
          [
            "Analysis",
            "What already exists"
          ],
          [
            "Design",
            "The chosen way to meet the need"
          ],
          [
            "Waterfall",
            "Ordered phases when needs are stable"
          ],
          [
            "Agile",
            "Small usable increments and feedback"
          ]
        ]
      },
      {
        "h": "Scrum",
        "rows": [
          [
            "Product Owner",
            "Value and the order of the Product Backlog"
          ],
          [
            "Scrum Master",
            "Help Scrum and address impediments"
          ],
          [
            "Developers",
            "Plan the sprint and create a usable increment"
          ],
          [
            "Product Backlog",
            "Ordered possible product work"
          ],
          [
            "Sprint Backlog",
            "Goal + selected items + delivery plan"
          ],
          [
            "Planning",
            "Why, what, and how"
          ],
          [
            "Daily Scrum",
            "Progress toward the Sprint Goal"
          ],
          [
            "Review",
            "Inspect the increment with stakeholders"
          ],
          [
            "Retrospective",
            "Inspect teamwork and pick an improvement"
          ],
          [
            "Done",
            "Acceptance criteria and the Definition of Done"
          ]
        ]
      },
      {
        "h": "GitHub, in order",
        "ol": [
          "Issue with acceptance criteria",
          "Feature branch from main",
          "Edit and commit",
          "Pull request linked to the Issue; request review; check tests",
          "Address feedback, then merge",
          "Verify Issue closure and the board; delete the merged branch if appropriate"
        ]
      },
      {
        "h": "Memorize this gate",
        "p": "A branch, a commit, or an open pull request is not Done. The author cannot approve their own pull request. Merging does not automatically move every Project card to Done."
      }
    ]
  },
  {
    "week": "w11",
    "title": "W11 Object-oriented programming",
    "blocks": [
      {
        "h": "Two lending rules — do not mix the numbers",
        "rows": [
          [
            "Charger",
            "Available AND battery at least 50%. Loan is 2 hours. Status becomes On Loan."
          ],
          [
            "Museum guide",
            "Available AND charge at least 60%. Creates a LendingRecord and sets In Use."
          ],
          [
            "Both failures",
            "Change no stored state"
          ],
          [
            "Both invariants",
            "At most one active loan or lending record"
          ]
        ]
      },
      {
        "h": "Charger traces",
        "rows": [
          [
            "C12, Available, 80%",
            "Approve"
          ],
          [
            "C13, Available, 20%",
            "Reject"
          ],
          [
            "C14, Available, 50%",
            "Approve, because at least includes 50"
          ],
          [
            "C12, On Loan, 80%",
            "Reject"
          ]
        ]
      },
      {
        "h": "Museum traces",
        "rows": [
          [
            "M8 Available, 68%",
            "Approve"
          ],
          [
            "M8 Available, 60%",
            "Approve if every other condition holds"
          ],
          [
            "M8 Available, 59%",
            "Reject"
          ],
          [
            "M8 already In Use, 68%",
            "Reject"
          ]
        ]
      },
      {
        "h": "Words",
        "rows": [
          [
            "Class",
            "AudioGuide or Charger, the description"
          ],
          [
            "Object",
            "M8 or C12, one instance"
          ],
          [
            "Attribute",
            "chargePercent or batteryPercent"
          ],
          [
            "Method",
            "canLend() or loanOut()"
          ],
          [
            "Encapsulation",
            "The operation checks the rule before it changes state"
          ],
          [
            "Abstraction",
            "Keep what the rule needs; omit the sticker unless a requirement uses it"
          ],
          [
            "Algorithm",
            "A finite ordered procedure"
          ],
          [
            "Pseudocode",
            "The logic without one language’s syntax; it does not run by itself"
          ]
        ]
      },
      {
        "h": "Tests",
        "rows": [
          [
            "Unit",
            "One method, such as canLend() or isReady()"
          ],
          [
            "Integration",
            "Lending record and status change together"
          ],
          [
            "Boundary",
            "59 / 60 / high, or 49 / 50 / 80"
          ],
          [
            "Regression",
            "Repeat the case that failed, after the repair"
          ],
          [
            "A test case",
            "Initial state, input, expected, observed"
          ],
          [
            "Expected result",
            "Write it before you run the test"
          ],
          [
            "What testing proves",
            "Evidence for the cases you ran, not every possible behaviour"
          ]
        ]
      },
      {
        "h": "Price and stock",
        "rows": [
          [
            "SupplyItem",
            "Current price and stock"
          ],
          [
            "PurchaseEntry",
            "Quantity and unit price at completion"
          ],
          [
            "CAD 4",
            "Stays CAD 4 after the catalogue becomes CAD 5; 3 × 4 = 12"
          ],
          [
            "Add to cart or request",
            "Check quantity; do not reserve"
          ],
          [
            "Completion",
            "All or nothing. One failure: no purchase, no stock change"
          ],
          [
            "Out of scope",
            "Payment and delivery in the Campus Cart case"
          ]
        ]
      }
    ]
  },
  {
    "week": "w12",
    "title": "W12 Computer graphics",
    "blocks": [
      {
        "h": "Geometry",
        "rows": [
          [
            "2D",
            "Manipulate two-dimensional images"
          ],
          [
            "3D",
            "Width, height, and depth"
          ],
          [
            "Vertex",
            "A point: position, colour, normal, texture"
          ],
          [
            "RGBA",
            "Red, green, blue, and alpha for transparency, from 0.0 to 1.0"
          ],
          [
            "Normal",
            "Direction the surface or vertex faces"
          ],
          [
            "Cube",
            "8 vertices, 6 faces"
          ],
          [
            "Mesh",
            "Vertices connected into faces"
          ],
          [
            "WebGL",
            "x right, y up, z out of the screen"
          ]
        ]
      },
      {
        "h": "Three image steps",
        "ol": [
          "Modeling constructs the scene",
          "Rendering projects it and sets pixel colours — a 3D scene becomes a 2D image",
          "Displaying shows it in real time or stores it"
        ]
      },
      {
        "h": "Pipeline, in order",
        "ol": [
          "Vertex processing",
          "Rasterization produces fragments",
          "Fragment processing, including texture",
          "Output merging produces pixels"
        ]
      },
      {
        "h": "Also memorize",
        "p": "Vertices → primitives → fragments → processed fragments → pixels. A primitive is an input. A fragment is a 3D projection of a pixel. A pixel is a point on the 2D grid."
      },
      {
        "h": "Light words",
        "rows": [
          [
            "Reflection",
            "Light bounces off"
          ],
          [
            "Specular reflection",
            "Smooth surface"
          ],
          [
            "Diffuse reflection",
            "Scattered"
          ],
          [
            "Refraction",
            "Light passes into or through"
          ],
          [
            "Ambient",
            "Constant light in the scene"
          ],
          [
            "Emissive",
            "Light the object emits"
          ],
          [
            "Phong diffuse",
            "Distant light, like the sun"
          ],
          [
            "Phong specular",
            "A point of light, like a bulb"
          ]
        ]
      },
      {
        "h": "Texture and motion",
        "rows": [
          [
            "Wrapping",
            "Repeat the 2D image"
          ],
          [
            "Filtering",
            "Minify or magnify"
          ],
          [
            "Storyboard",
            "Sketches of the whole animation"
          ],
          [
            "Key frame",
            "A specified moment"
          ],
          [
            "In-betweening",
            "Frames that fill the gaps"
          ],
          [
            "Dynamics",
            "Physics, such as a falling ball"
          ],
          [
            "Kinematics",
            "Joints and appendages; avars and motion capture"
          ]
        ]
      }
    ]
  },
  {
    "week": "w13",
    "title": "W13 Game development",
    "blocks": [
      {
        "h": "Document and preparation",
        "rows": [
          [
            "Game development",
            "Making a game: idea, then design, then implementation"
          ],
          [
            "Game Design Document",
            "Story, gameplay, levels, interface, animation, effects, sound, cut scenes"
          ],
          [
            "Also on the slide",
            "Weapons, GUI animation, special effects, dramatic cut scenes"
          ],
          [
            "Preparation",
            "Mathematics and physics; 2D editing such as Photoshop; at least one language, preferably C++ or C"
          ]
        ]
      },
      {
        "h": "Seven engine components",
        "ol": [
          "User controls — player input",
          "Mathematics and physics — motion and falling",
          "Rendering — the visual scene",
          "Audio — sounds and effects",
          "Networking — a shared online session",
          "Artificial intelligence — movement and action selection",
          "Memory management — the memory the game uses"
        ]
      },
      {
        "h": "Engines",
        "rows": [
          [
            "Commercial",
            "Unreal, Unity; a license fee may apply"
          ],
          [
            "Free",
            "Irrlicht, Ogre3D"
          ],
          [
            "From scratch",
            "C++ and an IDE such as Visual Studio"
          ],
          [
            "Console tutorial",
            "Standard C++ libraries, no graphics"
          ],
          [
            "Unreal tutorial",
            "Use the engine and add an object"
          ]
        ]
      },
      {
        "h": "On screen",
        "rows": [
          [
            "Graphics APIs",
            "OpenGL and Direct3D"
          ],
          [
            "Triangles",
            "Polygons are converted into triangles before hardware rendering"
          ],
          [
            "2D",
            "Sequential pictures"
          ],
          [
            "3D",
            "Triangles, a transformation, then pixels"
          ],
          [
            "Many triangles",
            "Scene-management structures keep the work efficient"
          ]
        ]
      },
      {
        "h": "TCP vs UDP",
        "rows": [
          [
            "TCP",
            "Connection-oriented, reliable, ordered; chess and Ludo; large buffer; not as fast as UDP in most cases"
          ],
          [
            "UDP",
            "Connectionless; no guarantee of arrival or order; fast-changing games; slide says max buffer 4096 bytes"
          ],
          [
            "Careful claim",
            "A game need not use only one protocol. UDP does not guarantee delivery"
          ]
        ]
      },
      {
        "h": "Three AI roles",
        "rows": [
          [
            "Decision making",
            "Which action? Neural networks, genetic algorithms, or rules. Seek cover."
          ],
          [
            "Steering",
            "Which route? Path planning or a movement pattern."
          ],
          [
            "Locomotion",
            "How does the body move? Walk, run, jump, climb."
          ]
        ]
      }
    ]
  }
];
  if (typeof module !== 'undefined' && module.exports) module.exports = root.INFO_SHEETS;
})(typeof globalThis !== 'undefined' ? globalThis : this);
