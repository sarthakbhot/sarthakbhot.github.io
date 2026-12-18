# Definitions: what the term is, and what it does. From the study notes and the slides.

DEFS = (
    "These questions ask for the meaning of a term, or for the job that term does. "
    "Read the term, then match it to the definition in the study notes. "
    "Do not treat two nearby terms as the same job."
)

def dmc(week, topic, prompt, options, answer, rule, why, source, priority="high"):
    mc(week, topic, prompt, options, answer, rule, why, source, "", "", priority)

def dod(week, topic, prompt, items, rule, why, source, priority="high"):
    od(week, topic, prompt, items, rule, why, source, "", "", priority)

def dma(week, topic, prompt, pairs, rule, why, source, priority="high"):
    ma(week, topic, prompt, pairs, rule, why, source, "", "", priority)

# W8
dmc("w8", "os-services",
  "What is an operating system, in the notes?",
  ["Software that coordinates hardware and gives applications shared services", "A single application such as a text editor", "A scheduling algorithm name", "A package index"],
  "Software that coordinates hardware and gives applications shared services",
  "The operating system coordinates hardware and provides services to applications.",
  "Applications request those services. They do not drive the hardware themselves.",
  "Prof study notes, W8 p.2")

dmc("w8", "os-services",
  "What does a device driver do?",
  ["Communicates with a device on behalf of the operating system", "Chooses which thread gets the CPU", "Installs packages", "Writes user stories"],
  "Communicates with a device on behalf of the operating system",
  "A driver is the software the operating system uses to reach a device.",
  "The file read uses the filesystem and the driver only after permission passes.",
  "Prof study notes, W8 p.2")

dmc("w8", "processes",
  "What is a program?",
  ["Stored instructions, even when they are not running", "A running instance with its own address space", "The scheduler's next choice", "A relative path"],
  "Stored instructions, even when they are not running",
  "A program is stored instructions.",
  "An installed editor that is closed is still a program.",
  "Prof study notes, W8 p.2")

dmc("w8", "processes",
  "What is a process?",
  ["A running instance with its own identifier, address space, open handles, and at least one thread", "The stored file of an editor", "A package", "A directory"],
  "A running instance with its own identifier, address space, open handles, and at least one thread",
  "A process is one running instance of a program.",
  "Starting the same editor twice can create two processes.",
  "Prof study notes, W8 p.2")

dmc("w8", "processes",
  "What does the scheduler do?",
  ["Chooses which runnable thread receives CPU time", "Checks whether a user may read a file", "Installs tree", "Expands the home shortcut"],
  "Chooses which runnable thread receives CPU time",
  "The scheduler selects runnable work.",
  "A waiting process need not occupy the CPU while it waits.",
  "Prof study notes, W8 p.2")

dmc("w8", "processes",
  "What is a thread, in the process definition?",
  ["The part of a process that can be given CPU time. A process has at least one", "A stored program that is not running", "A file path", "A package manager"],
  "The part of a process that can be given CPU time. A process has at least one",
  "The notes require at least one thread on a process.",
  "The scheduler chooses among runnable threads.",
  "Prof study notes, W8 p.2")

dmc("w8", "paths",
  "What is an absolute path?",
  ["A path that starts from the system root or a Windows drive", "A path interpreted from the current directory", "The home shortcut", "A package name"],
  "A path that starts from the system root or a Windows drive",
  "Absolute means the location does not depend on the current directory.",
  "A relative path starts from the current working directory.",
  "Prof study notes, W8 p.3")

dmc("w8", "paths",
  "What does the Ubuntu home shortcut, the tilde, stand for?",
  ["The user's home directory", "The system root only", "The recycle bin", "The package cache"],
  "The user's home directory",
  "The tilde expands to the home directory.",
  "It is not a command that deletes or installs.",
  "Prof study notes, W8 p.3")

dmc("w8", "packages",
  "What does sudo do?",
  ["Runs an authorized command with elevated privilege", "Lists files", "Schedules threads", "Writes a user story"],
  "Runs an authorized command with elevated privilege",
  "Use sudo only when the command needs that privilege.",
  "If id -u prints 0, the shell is already root and sudo can be omitted.",
  "Prof study notes, W8 p.3")

dmc("w8", "paths",
  "What is the shell, in the Ubuntu practice?",
  ["The command-line environment where you type pwd, ls, cp, and apt", "The desktop recycle bin", "The scheduler", "A graphics library"],
  "The command-line environment where you type pwd, ls, cp, and apt",
  "The notes contrast graphical tools with the command-line shell.",
  "Both Windows and Ubuntu have a shell and a graphical file manager.",
  "OS student study notes, section 3")

dma("w8", "os-services",
  "Match each operating-system term to what it is.",
  [["Operating system", "Coordinates hardware and serves applications"],
   ["Driver", "Talks to a device for the operating system"],
   ["Scheduler", "Chooses which runnable thread gets CPU time"],
   ["Process", "One running instance of a program"]],
  "Service layer, device software, CPU choice, and a running instance are different.",
  "A program is the stored instructions, not the running instance.",
  "Prof study notes, W8 p.2")

dma("w8", "paths",
  "Match each command to what it does.",
  [["pwd", "Prints the current directory"],
   ["ls -l", "Lists entries and details"],
   ["cp", "Copies a file and leaves the source"],
   ["cat", "Displays the text contents"]],
  "Location, listing, copying, and reading text are four commands.",
  "rm -i asks before a delete. apt installs packages.",
  "Prof study notes, W8 p.3")

dod("w8", "packages",
  "Put the meanings of the four apt steps in the order they are used.",
  ["apt update refreshes package metadata",
   "apt show displays information about tree",
   "apt install puts tree on the machine",
   "tree --version proves the command launches"],
  "Refresh, inspect, install, then verify.",
  "None of the first three is the version check.",
  "Prof study notes, W8 p.3")

# W9
dmc("w9", "lang-concepts",
  "What do a compiler, an interpreter, a runtime, and a library do?",
  ["Help source code become a running application", "Replace design decisions", "Schedule the CPU", "Check file permission"],
  "Help source code become a running application",
  "Those tools sit on the route from source to a running application.",
  "The exact route depends on the language and the platform.",
  "Prof study notes, W9 p.4")

dmc("w9", "lang-concepts",
  "What is syntax, as the language notes use the word?",
  ["The form the language uses to express the same underlying ideas", "The business rule the program must enforce", "A file path", "A Scrum event"],
  "The form the language uses to express the same underlying ideas",
  "A language changes the syntax. The concepts stay transferable.",
  "A natural-language request still needs design before it is syntax.",
  "Programming languages student study notes, section 1")

dmc("w9", "paradigms",
  "What is a paradigm?",
  ["A way of organizing a solution", "A brand of operating system", "A test score", "A pixel"],
  "A way of organizing a solution",
  "Identify the paradigm from the organization, not from the language name alone.",
  "One language can support more than one paradigm.",
  "Prof study notes, W9 p.5")

dmc("w9", "paradigms",
  "What is procedural organization?",
  ["A sequence of operations and reusable functions", "Entities with state and methods", "Stating the result without the control steps", "A texture on a face"],
  "A sequence of operations and reusable functions",
  "File-processing functions in a sequence are the procedural example.",
  "Object-oriented organization uses state and methods.",
  "Prof study notes, W9 p.5")

dmc("w9", "paradigms",
  "What is functional organization?",
  ["Functions transform values and often avoid changing the original data", "A sequence of file commands only", "A SQL query by another name only", "A device driver"],
  "Functions transform values and often avoid changing the original data",
  "The functional idea is transformation, often without changing the original.",
  "Declarative code states the wanted result instead.",
  "Prof study notes, W9 p.5")

dmc("w9", "paradigms",
  "What is declarative organization?",
  ["State the wanted result rather than every control step", "Store an object's fields", "Schedule threads", "Copy a file"],
  "State the wanted result rather than every control step",
  "A SQL query that names the result is the example.",
  "It is not the same as writing every loop yourself.",
  "Prof study notes, W9 p.5")

dmc("w9", "lang-concepts",
  "What is a variable?",
  ["A named value", "A repeated block", "A true or false choice", "A class"],
  "A named value",
  "capacity equals 6 is a variable.",
  "A condition is a true or false test. A loop repeats work.",
  "Prof study notes, W9 p.4")

dmc("w9", "domain-objects",
  "What is an object, in the sign-up notes?",
  ["One entity that keeps related state and behaviour", "The name of a language", "A SQL keyword", "A file permission"],
  "One entity that keeps related state and behaviour",
  "Shift is the class. S24 is one object.",
  "An object keeps the state the task needs and the methods that use it.",
  "Prof study notes, W9 p.5")

dma("w9", "lang-concepts",
  "Match each language concept to what it is.",
  [["Variable", "A named value"],
   ["Condition", "A true or false test that chooses an action"],
   ["Loop", "Repeating an operation"],
   ["Function or method", "A named operation you can call"]],
  "Value, test, repetition, and a named operation are different.",
  "A collection stores several related values. An object keeps state and behaviour together.",
  "Prof study notes, W9 p.4")

dma("w9", "paradigms",
  "Match each paradigm to what it does.",
  [["Procedural", "Sequences operations and reusable functions"],
   ["Object-oriented", "Organizes entities that have state and methods"],
   ["Functional", "Transforms values and often leaves the original data unchanged"],
   ["Declarative", "States the wanted result rather than every control step"]],
  "Four organizations. One language can use more than one of them.",
  "SQL is the declarative example. A sequence of file functions is procedural.",
  "Prof study notes, W9 p.5")

dod("w9", "lang-concepts",
  "Put the route from a request to a running program in the order the notes imply.",
  ["A natural-language request still needs design decisions",
   "Source code expresses the rules in a language",
   "Compilers, interpreters, runtimes, and libraries help that source run",
   "The result is a running application, by a route that depends on the language and platform"],
  "Design comes before source. Tools help the source run.",
  "The tools do not remove the need to choose a language for where the part runs.",
  "Prof study notes, W9 p.4")

# W10 definitions Sarthak asked for
dmc("w10", "scrum",
  "What is a Product Owner?",
  ["The person who maximizes product value and orders the Product Backlog", "The person who removes impediments", "The person who writes the code", "The person who approves their own pull request"],
  "The person who maximizes product value and orders the Product Backlog",
  "The Product Owner owns value and order.",
  "Developers plan the sprint and build the increment. The Scrum Master helps with impediments.",
  "Prof study notes, W10 p.7")

dmc("w10", "scrum",
  "What does a Scrum Master do?",
  ["Helps Scrum work and addresses impediments", "Orders the Product Backlog", "Creates the usable increment alone as a job title", "Merges every pull request"],
  "Helps Scrum work and addresses impediments",
  "The Scrum Master is accountable for Scrum working and for impediments.",
  "A down service during the sprint is an impediment, not a new product priority.",
  "Prof study notes, W10 p.7")

dmc("w10", "scrum",
  "What do Developers do?",
  ["Plan the sprint work and create a usable increment", "Order the whole Product Backlog by value", "Only remove impediments", "Only write the Game Design Document"],
  "Plan the sprint work and create a usable increment",
  "Developers are accountable for the plan and the increment.",
  "A job title such as tester does not replace that accountability.",
  "Prof study notes, W10 p.7")

dmc("w10", "scrum",
  "What is the Product Backlog?",
  ["The ordered list of possible product work", "The goal, selected items, and plan for this sprint only", "A single commit", "A device driver"],
  "The ordered list of possible product work",
  "The Product Owner orders it.",
  "The Sprint Backlog is the slice chosen for this sprint.",
  "Prof study notes, W10 p.7")

dmc("w10", "scrum",
  "What is the Sprint Backlog?",
  ["The Sprint Goal, the selected items, and the delivery plan for this sprint", "Every idea the product might ever include", "The merged branch", "The acceptance criterion of one story"],
  "The Sprint Goal, the selected items, and the delivery plan for this sprint",
  "It is the work selected for this sprint, plus how it will be delivered.",
  "It is not the whole Product Backlog.",
  "Prof study notes, W10 p.7")

dmc("w10", "scrum",
  "What is a Sprint?",
  ["The cycle in which the team plans, builds, and reviews one increment", "A permanent list of every future idea", "A Git commit", "A file path"],
  "The cycle in which the team plans, builds, and reviews one increment",
  "Planning, the Daily Scrum, the Review, and the Retrospective belong to the sprint rhythm.",
  "The result of the sprint is an increment.",
  "Prof study notes, W10 p.7")

dmc("w10", "scrum",
  "What is an Increment?",
  ["A usable result that meets the Definition of Done", "Any branch", "Any meeting", "A package update"],
  "A usable result that meets the Definition of Done",
  "Usable and Done are both required.",
  "Done means the acceptance criteria and the Definition of Done are satisfied.",
  "Prof study notes, W10 p.7")

dmc("w10", "scrum",
  "What is the Definition of Done?",
  ["The shared quality bar an increment must meet", "The Product Owner's job title", "The first line of a user story", "A relative path"],
  "The shared quality bar an increment must meet",
  "An item is Done only when its acceptance criteria and the Definition of Done are satisfied.",
  "Opening a pull request does not meet that bar by itself.",
  "Prof study notes, W10 p.7")

dmc("w10", "requirements",
  "What is a user story?",
  ["As a user, I want a capability so that a benefit", "Given, when, then", "A branch name", "A class diagram"],
  "As a user, I want a capability so that a benefit",
  "The story names the user, the capability, and the benefit.",
  "Given, when, then is an acceptance criterion.",
  "Prof study notes, W10 p.6")

dmc("w10", "requirements",
  "What is an acceptance criterion?",
  ["A checkable condition for the behaviour", "The person who orders the backlog", "A commit", "A texture"],
  "A checkable condition for the behaviour",
  "The criterion says what must be true, in a form you can test.",
  "Given a full workshop, when another student registers, then the count stays unchanged.",
  "Prof study notes, W10 p.6")

dmc("w10", "sdlc",
  "What is Agile, in the notes?",
  ["Delivering small usable increments and adapting to feedback", "One release only after every phase, when needs are stable", "Skipping design and tests", "A graphics pipeline"],
  "Delivering small usable increments and adapting to feedback",
  "Agile is the incremental approach.",
  "Waterfall is the ordered-phase approach when needs are relatively stable. Both still need design, testing, documentation, and release.",
  "Prof study notes, W10 p.6")

dmc("w10", "github",
  "What is a pull request?",
  ["A proposal to combine changes, which is not itself approval or Done", "The merge", "The Product Backlog", "A running process"],
  "A proposal to combine changes, which is not itself approval or Done",
  "A pull request proposes combining changes.",
  "A merge is what combines them into the target branch.",
  "Prof study notes, W10 p.7")

dma("w10", "scrum",
  "Match each Scrum term to what it does.",
  [["Product Owner", "Orders the Product Backlog to maximize value"],
   ["Scrum Master", "Helps Scrum work and addresses impediments"],
   ["Developers", "Plan the sprint and create a usable increment"],
   ["Definition of Done", "The shared bar the increment must meet"]],
  "Value, impediments, the build, and the quality bar are four different jobs.",
  "The Sprint Backlog is the goal, the selected items, and the plan. It is not a person.",
  "Prof study notes, W10 p.7")

dma("w10", "github",
  "Match each GitHub term to what it is.",
  [["Issue", "The work record, including acceptance criteria"],
   ["Branch", "A separate line of changes"],
   ["Commit", "A recorded change"],
   ["Merge", "Combining changes into the target branch"]],
  "Record, isolation, a saved change, and the combine are different.",
  "A pull request proposes the combine. It is not the merge.",
  "Prof study notes, W10 p.7")

dod("w10", "scrum",
  "Put the four Scrum events in the order a sprint uses them.",
  ["Sprint Planning decides why the sprint matters, what to select, and how",
   "The Daily Scrum inspects progress toward the Sprint Goal",
   "The Sprint Review inspects the increment with stakeholders",
   "The Retrospective inspects teamwork and picks an improvement"],
  "Aim, then progress during the sprint, then the product, then the teamwork.",
  "The Increment is an artifact, not a fifth event.",
  "Prof study notes, W10 p.7")

# W11
dmc("w11", "oop-model",
  "What is a class?",
  ["A description of a kind of entity", "One concrete instance", "A single test result", "A file path"],
  "A description of a kind of entity",
  "Charger is a class. C12 is an object of that class.",
  "AudioGuide is a class. M8 is an object.",
  "Prof study notes, W11 p.9")

dmc("w11", "oop-model",
  "What is an object?",
  ["A concrete instance with its own values", "The description of a kind", "A paradigm name", "A sprint goal"],
  "A concrete instance with its own values",
  "C12 at 80 percent and Available is one object.",
  "The class describes what every charger has. The object has the actual values.",
  "Prof study notes, W11 p.9")

dmc("w11", "oop-model",
  "What is an attribute?",
  ["Stored state, such as batteryPercent or chargePercent", "A kind of entity", "A test level", "A protocol"],
  "Stored state, such as batteryPercent or chargePercent",
  "Attributes store state. Methods operate on that state.",
  "Status and charge are attributes. loanOut and canLend are methods.",
  "Prof study notes, W11 p.9")

dmc("w11", "oop-model",
  "What is a method?",
  ["Behaviour that operates on an object's state", "A stored number only", "A user story", "A pixel"],
  "Behaviour that operates on an object's state",
  "A method is the operation.",
  "Encapsulation means that operation checks the rule before it changes the state.",
  "Prof study notes, W11 p.9")

dmc("w11", "oop-model",
  "What is encapsulation?",
  ["Keeping state with the operations that control valid changes", "Dropping a detail the task does not use", "Naming a class", "Writing a SQL query"],
  "Keeping state with the operations that control valid changes",
  "The lending operation must enforce availability and charge before it changes status.",
  "Abstraction is the separate choice to omit a sticker the rule never uses.",
  "Prof study notes, W11 p.9")

dmc("w11", "oop-model",
  "What is abstraction?",
  ["Selecting the information the task needs, and leaving the rest out", "Forcing every method to check a rule", "A test that has already passed", "A merge"],
  "Selecting the information the task needs, and leaving the rest out",
  "Guide id, charge, and status matter. A decorative sticker does not, unless a requirement uses it.",
  "Encapsulation is what protects the state. Abstraction is what you choose to model.",
  "Prof study notes, W11 p.9")

dmc("w11", "oop-model",
  "What is an invariant?",
  ["A rule that must stay true, such as at most one active loan", "A single test run", "A branch", "A texture coordinate"],
  "A rule that must stay true, such as at most one active loan",
  "One resource cannot have two active lending records.",
  "A history of past loans does not by itself create a second active loan.",
  "Prof study notes, W11 p.9")

dmc("w11", "oop-model",
  "What is an algorithm?",
  ["A finite ordered procedure", "One language's syntax", "A passing grade", "A pull request"],
  "A finite ordered procedure",
  "The algorithm is the ordered decisions.",
  "Pseudocode writes that procedure without committing to one language's syntax.",
  "Prof study notes, W11 p.8")

dmc("w11", "oop-model",
  "What is pseudocode?",
  ["The logic of the procedure without one language's syntax. It does not run", "Source code that a test executes", "The requirement the user observes", "A class diagram only"],
  "The logic of the procedure without one language's syntax. It does not run",
  "Pseudocode is a plan.",
  "Source code implements the plan. A test compares observed behaviour with the requirement.",
  "Prof study notes, W11 p.8")

dmc("w11", "testing",
  "What is a defect?",
  ["A mismatch between the observed result and the requirement", "Any code that looks long", "A failed package install", "A missing texture"],
  "A mismatch between the observed result and the requirement",
  "The test asks whether the outcome matches the requirement.",
  "Changing the expected result so it matches the bug hides the defect.",
  "Prof study notes, W11 p.9")

dmc("w11", "testing",
  "What is a unit test?",
  ["A test of one method in isolation", "A test of several cooperating parts", "A repeated test after a repair", "A test of the whole sprint"],
  "A test of one method in isolation",
  "Unit means one method.",
  "Integration means the cooperating parts and their combined result.",
  "Prof study notes, W11 p.9")

dmc("w11", "testing",
  "What is a regression test?",
  ["A previously failing case run again after the repair", "The first time a method is called", "A boundary value only", "A code review"],
  "A previously failing case run again after the repair",
  "Regression evidence is the old case, repeated.",
  "It is evidence for that case, not for every other input.",
  "Prof study notes, W11 p.9")

dma("w11", "oop-model",
  "Match each OOP term to what it is.",
  [["Class", "The kind, such as Charger"],
   ["Object", "One instance, such as C12"],
   ["Attribute", "Stored state, such as the battery percentage"],
   ["Method", "Behaviour, such as loanOut"]],
  "Kind, instance, state, and behaviour are the four terms.",
  "Encapsulation keeps the method with the state it must protect.",
  "Prof study notes, W11 p.9")

dma("w11", "testing",
  "Match each test term to what it does.",
  [["Unit", "Tests one method"],
   ["Integration", "Tests cooperating parts and their combined result"],
   ["Boundary", "Tests values at and near a decision limit"],
   ["Regression", "Repeats a case that used to fail, after the repair"]],
  "Scope, the limit, and the rerun are different questions.",
  "A defect is a mismatch with the requirement, not one of these four names.",
  "Prof study notes, W11 p.9")

dod("w11", "oop-model",
  "Put the notes' chain from the user to the test in order.",
  ["A requirement says what the user should observe",
   "An algorithm gives the ordered decisions",
   "Pseudocode writes that logic without one language's syntax",
   "A test compares the observed result with the requirement"],
  "The observable result comes first. The test uses that same result.",
  "Source code is the implementation between pseudocode and the test.",
  "Prof study notes, W11 p.8")

# W12
dmc("w12", "geometry",
  "What is a vertex?",
  ["A point in the model. On a cube, vertices are where edges meet", "A finished pixel", "A key frame", "A protocol"],
  "A point in the model. On a cube, vertices are where edges meet",
  "The cube has 8 vertices.",
  "Four vertices define one face.",
  "Prof study notes, W12 p.11")

dmc("w12", "geometry",
  "What is a normal?",
  ["The direction a surface faces", "The x, y, z location", "Transparency", "A storyboard panel"],
  "The direction a surface faces",
  "Position is the location. The normal is the direction.",
  "Colour is RGBA. Texture is the image on the surface.",
  "Prof study notes, W12 p.11")

dmc("w12", "pipeline",
  "What is rasterization?",
  ["The stage that produces fragments from the primitives", "The stage that writes the final pixels", "The stage that only builds the storyboard", "A lighting model"],
  "The stage that produces fragments from the primitives",
  "Rasterization comes after vertex processing and before fragment processing.",
  "A fragment is not yet a pixel.",
  "Prof study notes, W12 p.11")

dmc("w12", "pipeline",
  "What is a fragment?",
  ["A 3D projection of a pixel, not yet the screen point", "A point on the 2D grid", "An input primitive", "A key frame"],
  "A 3D projection of a pixel, not yet the screen point",
  "Fragments are produced by rasterization.",
  "Output merging produces pixels.",
  "Computer graphics slides, slide 16")

dmc("w12", "pipeline",
  "What is rendering?",
  ["Determining pixel colours and turning a 3D scene into a 2D image", "Constructing the scene", "Storing or showing an image that is already rendered", "Choosing a protocol"],
  "Determining pixel colours and turning a 3D scene into a 2D image",
  "Modeling constructs the scene. Displaying presents or stores the result.",
  "Rendering is the step between those two.",
  "Prof study notes, W12 p.11")

dmc("w12", "light",
  "What is texture wrapping?",
  ["Repeating a 2D image around an object", "Changing the image size when the resolutions differ", "Writing pixels", "A joint angle"],
  "Repeating a 2D image around an object",
  "Wrapping repeats. Filtering minifies or magnifies.",
  "Both happen in fragment processing.",
  "Prof study notes, W12 p.11")

dmc("w12", "animation",
  "What is a key frame?",
  ["One chosen moment in the animation", "The sketch of the whole piece", "Every frame between two poses", "A vertex normal"],
  "One chosen moment in the animation",
  "The starting pose and the ending pose are key frames.",
  "In-betweening fills the frames between them. The storyboard is the overall plan.",
  "Prof study notes, W12 p.12")

dmc("w12", "animation",
  "What is dynamics?",
  ["Motion from physical laws, such as where a released parcel falls", "Motion from joints and appendages", "Filling frames between poses", "A texture filter"],
  "Motion from physical laws, such as where a released parcel falls",
  "Dynamics uses physical laws.",
  "Kinematics uses joints and appendages, such as an arm's pose.",
  "Prof study notes, W12 p.12")

dma("w12", "pipeline",
  "Match each pipeline stage to what it does.",
  [["Vertex processing", "Works on the model's vertices"],
   ["Rasterization", "Produces fragments"],
   ["Fragment processing", "Prepares appearance, including texture"],
   ["Output merging", "Produces the pixels"]],
  "The four stages stay in that order.",
  "A fragment is not a pixel.",
  "Prof study notes, W12 p.11")

dma("w12", "geometry",
  "Match each graphics term to what it is.",
  [["Position", "The x, y, and z location"],
   ["Normal", "The direction a surface faces"],
   ["Alpha", "Transparency in an RGBA colour"],
   ["Texture", "A 2D image used to decorate a surface"]],
  "Location, direction, transparency, and the image are different.",
  "A mesh connects vertices into faces. It is not a colour channel.",
  "Prof study notes, W12 p.11")

dod("w12", "animation",
  "Put the four animation terms in the order the notes plan a piece.",
  ["A storyboard summarizes the whole animation",
   "Key frames fix selected moments",
   "In-betweening creates the frames between those moments",
   "The result is viewed as a sequence of frames"],
  "Plan, then chosen moments, then the fill, then the viewing.",
  "Dynamics is a separate question about physical motion, not the fifth planning step.",
  "Prof study notes, W12 p.12")

# W13
dmc("w13", "gdd-engine",
  "What is a game engine?",
  ["An environment where the game is built, run, and published, covering several cooperating components", "Only one graphics function you call", "The design document", "A network protocol"],
  "An environment where the game is built, run, and published, covering several cooperating components",
  "The engine contains the components. A library is something the program calls.",
  "OpenGL is a graphics library. Unity is an engine example.",
  "Prof study notes, W13 p.13")

dmc("w13", "gdd-engine",
  "What is a Game Design Document?",
  ["A shared description of the game: story, play, levels, interface, animation, effects, sound, and cut scenes", "The source code", "A TCP packet", "A sprint backlog"],
  "A shared description of the game: story, play, levels, interface, animation, effects, sound, and cut scenes",
  "The document says what to build.",
  "Implementation comes after that description.",
  "Prof study notes, W13 p.13")

dmc("w13", "graphics-net",
  "What is TCP, in the game notes?",
  ["Connection-oriented delivery that is reliable and ordered, and slower", "Connectionless delivery with no guarantee of arrival or order", "A graphics library", "A steering method"],
  "Connection-oriented delivery that is reliable and ordered, and slower",
  "TCP fits play where ordered, reliable messages matter, such as chess.",
  "UDP favours speed and does not guarantee arrival or order.",
  "Prof study notes, W13 p.14")

dmc("w13", "graphics-net",
  "What is UDP, in the game notes?",
  ["Connectionless delivery with no guarantee of arrival or order, favouring speed", "Reliable ordered delivery", "A rendering stage", "A class"],
  "Connectionless delivery with no guarantee of arrival or order, favouring speed",
  "UDP fits fast play with constantly changing state, such as a race.",
  "It does not guarantee that the data arrives.",
  "Prof study notes, W13 p.14")

dmc("w13", "game-ai",
  "What is locomotion?",
  ["How the character performs the motion, such as walk, run, jump, or climb", "How the agent gets from one point to another", "Which action the agent chooses", "How many triangles the scene has"],
  "How the character performs the motion, such as walk, run, jump, or climb",
  "Locomotion is the body movement.",
  "Steering is the route. Decision making is the choice.",
  "Prof study notes, W13 p.14")

dmc("w13", "game-ai",
  "What is steering?",
  ["How the agent moves from one point to another, including planning a route", "Which action to choose", "How the body climbs", "How sound is played"],
  "How the agent moves from one point to another, including planning a route",
  "Path planning belongs with steering.",
  "A poor route with a correct action is a steering failure.",
  "Prof study notes, W13 p.14")

dmc("w13", "game-ai",
  "What is decision making?",
  ["Choosing which game action the agent should take", "Planning the route", "Playing the run animation", "Managing triangles"],
  "Choosing which game action the agent should take",
  "Neural networks, genetic algorithms, and rule-based AI are techniques for this choice.",
  "The notes do not ask you to implement those techniques.",
  "Prof study notes, W13 p.14")

dmc("w13", "gdd-engine",
  "What does the mathematics and physics component do?",
  ["Implements motion and falling objects", "Handles player input only", "Chooses TCP or UDP", "Writes the design document"],
  "Implements motion and falling objects",
  "Falling and collisions belong with mathematics and physics.",
  "User controls handle input. Rendering generates the pictures.",
  "Prof study notes, W13 p.13")

dmc("w13", "graphics-net",
  "What is scene management?",
  ["Organizing a heavy render so many triangles stay efficient", "Choosing cover", "Sending a chess move", "A key frame"],
  "Organizing a heavy render so many triangles stay efficient",
  "Scene management is not an AI role.",
  "It exists because complex scenes contain many triangles.",
  "Prof study notes, W13 p.13")

dma("w13", "gdd-engine",
  "Match each engine component to what it does.",
  [["User controls", "Handle player input"],
   ["Rendering", "Generate the visual scene"],
   ["Audio", "Handle sounds and sound effects"],
   ["Memory management", "Manage the memory the game uses"]],
  "Input, pictures, sound, and memory are four components.",
  "Networking is the online session. Artificial intelligence is action and movement support.",
  "Prof study notes, W13 p.13")

dma("w13", "game-ai",
  "Match each AI term to the question it answers.",
  [["Locomotion", "How does the body move?"],
   ["Steering", "How does the agent get from one point to another?"],
   ["Decision making", "Which action should the agent choose?"],
   ["Path planning", "A steering technique for the route"]],
  "Body, route, choice, and the route technique are different.",
  "Scene management answers a triangle-count problem, not an AI question.",
  "Prof study notes, W13 p.14")

dod("w13", "graphics-net",
  "Put the meanings of the draw path in order.",
  ["A polygon is a shape with many sides",
   "The hardware path converts polygons into triangles",
   "A graphics library such as OpenGL renders them from a viewpoint",
   "The image appears as pixels"],
  "Shape, triangles, the library, then pixels.",
  "TCP and UDP are not steps in that draw path.",
  "Prof study notes, W13 p.13")
