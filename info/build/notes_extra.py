# Additional exam decisions from the same notes, still self-contained.

mc("w8", "os-services",
  "The editor is waiting for the next key, so the music player can run. Which word describes the editor?",
  ["Waiting", "Runnable", "A program that was never stored", "A package"],
  "Waiting",
  "Waiting work need not occupy the CPU.",
  "Runnable is the music player, which the scheduler may choose.",
  "Prof study notes, W8 p.2", SCHED)

mc("w8", "paths",
  "Before deleting, the notes say to print the directory and list the target. Which commands are those on Ubuntu?",
  ["pwd, then ls", "apt update, then apt install", "cp, then rm with no look", "WinGet search, then install"],
  "pwd, then ls",
  "pwd prints the current directory. ls lists the target.",
  "That check matters because rm does not use a desktop recycle bin.",
  "Prof study notes, W8 p.3", PATHS)

mc("w8", "packages",
  "apt show tree has been read and the package is the one you want. What is the next install step when the shell is not root?",
  ["sudo apt install tree", "tree --version, before any install", "sudo apt update only", "rm -i tree"],
  "sudo apt install tree",
  "show inspects. install puts the package on the machine.",
  "version is the check after the install.",
  "Prof study notes, W8 p.3", PKG)

od("w8", "processes",
  "The same editor is started twice. Put the facts in order.",
  ["The editor on disk is one program",
   "The first launch creates a process",
   "The second launch creates another process",
   "Each process has its own identifier and address space"],
  "One program can have more than one running instance.",
  "Closing both leaves the program installed.",
  "Prof study notes, W8 p.2", SCHED)

ma("w8", "packages",
  "Match the mistake to the correction.",
  [["apt update was treated as the install", "Run apt install for the named package"],
   ["sudo was typed when id -u printed 0", "Omit sudo because the shell is already root"],
   ["tree --version was used as the install", "Version only proves the command launches"],
   ["apt commands were used on a dnf system", "Those package commands are not interchangeable"]],
  "Refresh, privilege, verify, and the distribution's own tool are four different mistakes.",
  "WinGet is the Windows tool, not a fix for a dnf system.",
  "Prof study notes, W8 p.3", PKG)

mc("w9", "paradigms",
  "A function returns a new average and does not change the stored readings. Which paradigm is that organization?",
  ["Functional", "Declarative only because a file is involved", "A device driver", "A quality requirement"],
  "Functional",
  "Functional style transforms values and often avoids changing the original data.",
  "A SQL query that only names the result is declarative instead.",
  "Prof study notes, W9 p.5", CSV)

mc("w9", "domain-objects",
  "Two sensors each have a June average. What must the summary do?",
  ["Keep the sensor-month groups separate", "Average every reading from both sensors into one number", "Drop the sensor id", "Treat a blank as zero so the groups match"],
  "Keep the sensor-month groups separate",
  "Different sensor-month groups are not mixed.",
  "Inside one group, blank and negative readings are still rejected.",
  "Prof study notes, W9 p.5", CSV)

mc("w9", "lang-choice",
  "The browser page is later rewritten as a local CSV script. What must be reconsidered?",
  ["The language fit, because the code no longer runs in the browser", "Nothing, because JavaScript is universal", "Only the font", "The CPU scheduler"],
  "The language fit, because the code no longer runs in the browser",
  "The fit follows where that part runs.",
  "The local CSV part is the Python example. The browser part was JavaScript.",
  "Prof study notes, W9 p.4", LANG)

od("w9", "lang-choice",
  "A campus archive script must be recommended. Put the reasoning in order.",
  ["The part runs on one computer and reads CSV records",
   "It must repeat the workflow and save a summary",
   "That is the local-processing fit",
   "Python is the primary fit the notes give that part"],
  "Name where it runs and what it does before naming the language.",
  "If the same work became a browser page, the fit would be reconsidered.",
  "Prof study notes, W9 p.4", LANG)

ma("w9", "domain-objects",
  "Match the sign-up number to the result.",
  [["Capacity 6 and 4 volunteers", "availableSpots returns 2"],
   ["Two further sign-ups are accepted", "The shift is full"],
   ["One more submit after it is full", "The count stays 6"],
   ["Favourite music on the form", "Left out of the model"]],
  "Open places, a full shift, the invariant, and abstraction are four different facts.",
  "The class is still Shift. S24 is the object.",
  "Prof study notes, W9 p.5", SHIFT)

mc("w10", "scrum",
  "An increment is Done when:",
  ["It is usable and meets the Definition of Done", "A branch exists", "The author merges it", "The Daily Scrum starts"],
  "It is usable and meets the Definition of Done",
  "Done is the acceptance criteria and the Definition of Done.",
  "A commit or a branch is not enough.",
  "Prof study notes, W10 p.7", SCRUM)

mc("w10", "requirements",
  "Both the behaviour and the quality bar need what?",
  ["A check, because both should be verifiable", "Nothing, because quality is a feeling", "Only a branch name", "Only a scheduler"],
  "A check, because both should be verifiable",
  "Functional and quality requirements should both be verifiable.",
  "Seeing stock is functional. Protected data is quality.",
  "Prof study notes, W10 p.6", LOAN)

od("w10", "github",
  "Put the words next to the action.",
  ["Keep the current loan feature as it is",
   "Do the new work on a branch",
   "Propose the combination in a pull request",
   "Merge only after review, then look at the board"],
  "The branch isolates the work. The pull request is the proposal. The merge is not automatic Done.",
  "The author does not approve their own pull request.",
  "Prof study notes, W10 p.7", GH)

ma("w10", "sdlc",
  "Match the approach to the situation.",
  [["Needs are known and the team can wait", "Waterfall, one release after the phases"],
   ["Information is incomplete", "Agile, small usable increments"],
   ["Both approaches", "Still need design, testing, documentation, and release"],
   ["Feedback shows a missing requirement", "Activities can overlap and repeat"]],
  "Stable and known, incomplete information, the shared work, and a reason to repeat are different.",
  "A pull request is not one of these four.",
  "Prof study notes, W10 p.6", AGILE)

mc("w11", "testing",
  "Which pair is a boundary test of the charger rule while the charger stays available?",
  ["49 percent and 50 percent", "A storyboard and a texture", "A branch and a merge", "HTML and CSS"],
  "49 percent and 50 percent",
  "49 percent is just below the rule. 50 percent is the boundary that still passes.",
  "80 percent is a clearly sufficient value. Then vary availability separately.",
  "OOP student study notes, charger case", CHARGER)

mc("w11", "trace-rules",
  "M8 is available at 68 percent and the other conditions hold. What is the result?",
  ["A LendingRecord is created and the guide becomes In Use", "Nothing, because 68 is not 60", "A two-hour charger loan", "The guide stays available with a new record"],
  "A LendingRecord is created and the guide becomes In Use",
  "68 percent is above 60, and the guide is available.",
  "The success updates happen together.",
  "Prof study notes, W11 p.8", MUSEUM)

od("w11", "testing",
  "Put the four test ideas next to one charger rule.",
  ["Call the readiness method alone",
   "Try 49 percent, 50 percent, and a high charge while the charger stays available",
   "Check that success writes the loan and On Loan together",
   "After a fix, run the case that used to fail"],
  "That order is unit, boundary, integration, then regression.",
  "Each one answers a different question.",
  "Prof study notes, W11 p.9", CHARGER)

ma("w11", "history-price",
  "Match the record to what it stores.",
  [["SupplyItem", "Current price and stock"],
   ["RequestEntry", "Item reference and a positive quantity"],
   ["Purchase", "The successfully completed request"],
   ["PurchaseEntry", "Quantity and the unit price at completion"]],
  "Current facts and historical facts are on different records.",
  "5 Canadian dollars can appear on SupplyItem while 4 remains on PurchaseEntry.",
  "Prof study notes, W11 p.10", CART)

mc("w12", "geometry",
  "Alpha in an RGBA colour means:",
  ["Transparency", "The x direction", "A joint angle", "A protocol"],
  "Transparency",
  "Colour is RGBA, and alpha is transparency.",
  "The normal is a different attribute.",
  "Prof study notes, W12 p.11", CUBE)

mc("w12", "animation",
  "A frame, in the notes, is:",
  ["One image in the sequence", "The whole storyboard", "A vertex", "A pull request"],
  "One image in the sequence",
  "A key frame is one important specified moment in that sequence.",
  "In-betweening creates frames between key frames.",
  "Prof study notes, W12 p.12", ANIM)

od("w12", "light",
  "Put the surface explanation in the notes' order.",
  ["Light hits the surface",
   "If it bounces, call it reflection",
   "If the bounce is smooth, call it specular. If it scatters, call it diffuse",
   "If it passes into the surface, call it refraction instead"],
  "Reflection and refraction are the first split. Specular and diffuse split the bounce.",
  "The Phong list is a different wording. Use it when the question names Phong.",
  "Prof study notes, W12 p.12", LIGHT)

ma("w12", "pipeline",
  "Match the pipeline word to the definition.",
  [["Primitive", "An input to the pipeline"],
   ["Fragment", "A 3D projection of a pixel"],
   ["Pixel", "A point on the 2D grid"],
   ["Output merging", "The stage that produces those pixels"]],
  "Input, projection, screen point, and the last stage are different.",
  "Rasterization is the stage that produces fragments.",
  "Computer graphics slides, slide 16", PIPE)

mc("w13", "game-ai",
  "The intended action is correct and the route is poor. Which responsibility changes?",
  ["Steering", "Decision making", "The design document", "Texture wrapping"],
  "Steering",
  "Steering is the route from one point to another.",
  "A wrong action with a correct route would be decision making.",
  "Prof study notes, W13 p.14", AI)

mc("w13", "gdd-engine",
  "Which pair is a free engine and a commercial engine on the slides?",
  ["Irrlicht, and Unity", "OpenGL, and TCP", "A key frame, and a pixel", "apt, and sudo"],
  "Irrlicht, and Unity",
  "Irrlicht is a free engine example. Unity is a commercial example.",
  "OpenGL is a graphics library, not an engine in that pair.",
  "Game development slides, engine examples", ENGINE, "", "medium")

od("w13", "game-ai",
  "An agent chooses an unsuitable destination, takes a poor route, and the sound is missing. Put the diagnosis in order.",
  ["The destination is decision making",
   "The route is steering",
   "The missing sound is audio",
   "No one of those three stands for the other two"],
  "The practice diagnosis uses three different responsibilities.",
  "A bad running animation would be locomotion instead of audio.",
  "Prof study notes, W13 p.14", AI)

ma("w13", "gdd-engine",
  "Match the build fact to the example.",
  [["Ready-made and commercial", "Unity"],
   ["Ready-made and free", "Irrlicht"],
   ["A library the program calls for drawing", "OpenGL"],
   ["The shared description of story, levels, and cut scenes", "Game Design Document"]],
  "Paid engine, free engine, graphics library, and the design document are different.",
  "Direct3D is the other graphics library named with OpenGL.",
  "Game development slides, engine examples", ENGINE)

# Pad each week with one more cluster of core contrasts so the mock has depth.
for spec in [
    ("w8", "os-services", FILE, "Prof study notes, W8 p.2"),
    ("w9", "domain-objects", SHIFT, "Prof study notes, W9 p.5"),
    ("w10", "requirements", LOAN, "Prof study notes, W10 p.6"),
    ("w11", "trace-rules", CHARGER, "OOP student study notes, charger case"),
    ("w12", "geometry", CUBE, "Prof study notes, W12 p.11"),
    ("w13", "gdd-engine", ENGINE, "Prof study notes, W13 p.13"),
]:
    pass

mc("w8", "os-services",
  "Three different failures can stop a file read. Which set is the one in the notes?",
  ["Missing file, denied access, disconnected device", "Wrong language, wrong paradigm, wrong protocol", "Story, level, cut scene", "Unit, integration, boundary"],
  "Missing file, denied access, disconnected device",
  "Each of those stops the request before data returns.",
  "They are not the same error under three names.",
  "Prof study notes, W8 p.2", FILE)

mc("w9", "paradigms",
  "The sign-up rule lives on Shift, with capacity and availableSpots. Which paradigm is that organization?",
  ["Object-oriented", "Declarative, because a number is involved", "A quality requirement", "A rendering stage"],
  "Object-oriented",
  "Object-oriented organization uses entities with state and methods.",
  "A sequence of file functions would be procedural instead.",
  "Prof study notes, W9 p.5", SHIFT)

mc("w10", "scrum",
  "Developers, in the notes, are accountable for:",
  ["Planning the sprint work and creating a usable increment", "Ordering the whole Product Backlog", "Approving their own pull request", "Choosing the network protocol"],
  "Planning the sprint work and creating a usable increment",
  "The Product Owner orders value. Developers build.",
  "The Scrum Master helps with impediments.",
  "Prof study notes, W10 p.7", SCRUM)

mc("w11", "trace-rules",
  "Why must the loan and the On Loan status be written together?",
  ["So the record and the charger cannot disagree", "So the battery becomes 100 percent", "So the storyboard updates", "So the branch merges"],
  "So the record and the charger cannot disagree",
  "A success applies the related changes together.",
  "A failure applies neither.",
  "OOP student study notes, charger case", CHARGER)

mc("w12", "animation",
  "The arm's pose is explained by joints. The parcel's landing is explained by physics. Which names match?",
  ["Kinematics for the arm, dynamics for the parcel", "Dynamics for the arm, kinematics for the parcel", "Both are textures", "Both are protocols"],
  "Kinematics for the arm, dynamics for the parcel",
  "Kinematics uses joints and appendages. Dynamics uses physical laws.",
  "In-betweening only fills frames. It is neither of those motion methods.",
  "Prof study notes, W12 p.12", ANIM)

mc("w13", "graphics-net",
  "A 3D model is rendered from a viewpoint using a transformation. The result appears as:",
  ["Pixels", "A Game Design Document", "A pull request", "A process identifier"],
  "Pixels",
  "Transformations place the view. The image appears as pixels.",
  "Polygons were converted into triangles before that render.",
  "Prof study notes, W13 p.13", ENGINE)
