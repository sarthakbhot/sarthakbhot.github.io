# Further notes questions so every week is covered without transcript anecdotes.

# W8 fill
mc("w8", "paths",
  "ls -l folder, in the notes, lists what?",
  ["Entries and their details", "Only the package index", "Only running processes", "Only the home shortcut"],
  "Entries and their details",
  "ls -l lists entries and details.",
  "pwd prints the current directory. It does not list details.",
  "Prof study notes, W8 p.3", PATHS, "", "medium")

mc("w8", "paths",
  "cat file, in the notes, does what?",
  ["Displays the text contents", "Deletes the file", "Installs a package", "Schedules a thread"],
  "Displays the text contents",
  "cat displays the text contents.",
  "Use it after a copy when you need to see the text that was written.",
  "Prof study notes, W8 p.3", PATHS, "", "medium")

mc("w8", "os-services",
  "Organizing files is a service of which layer?",
  ["The operating system", "The editor alone", "The package index", "The storyboard"],
  "The operating system",
  "The operating system organizes files among its services.",
  "The application asks for a file operation. It does not organize the disk itself.",
  "Prof study notes, W8 p.2", FILE)

od("w8", "os-services",
  "A photo app names an existing folder correctly and receives permission denied. Put the diagnosis in order.",
  ["The folder name is already the right location",
   "The operating system has interpreted that path",
   "The access check refuses this user",
   "Retyping the same path does not change the decision"],
  "A correct location does not grant access.",
  "A missing folder would be a different failure.",
  "Prof study notes, W8 p.2", FILE)

ma("w8", "processes",
  "Match the process fact to what the notes include.",
  [["Identifier", "Each running instance has its own"],
   ["Address space", "The process's own memory"],
   ["Open handles", "What the process currently has open"],
   ["At least one thread", "Required for the process to run"]],
  "Those four facts define a process in the notes.",
  "A program that is not running has none of the running-instance facts yet.",
  "Prof study notes, W8 p.2", SCHED)

# W9 fill
mc("w9", "lang-concepts",
  "A true or false test that chooses an action is which concept?",
  ["A condition", "A collection", "A driver", "A key frame"],
  "A condition",
  "A condition chooses an action using a true or false test.",
  "A loop repeats an operation. A collection stores several related values.",
  "Prof study notes, W9 p.4", SHIFT)

mc("w9", "lang-concepts",
  "Repeating the work once for every shift is which concept?",
  ["A loop", "A variable", "A device driver", "A merge"],
  "A loop",
  "A loop repeats an operation.",
  "availableSpots is a function or method, a named operation.",
  "Prof study notes, W9 p.4", SHIFT)

mc("w9", "lang-concepts",
  "A list of sensor readings is which concept?",
  ["A collection", "A condition", "A scheduler", "A normal"],
  "A collection",
  "A collection stores several related values.",
  "One reading by itself could be a variable. The list is the collection.",
  "Prof study notes, W9 p.4", CSV)

mc("w9", "domain-objects",
  "The air-quality task needs sensor id, date, and readings. Which detail do the notes drop?",
  ["The sensor casing colour", "The sensor id", "The reading", "The date"],
  "The sensor casing colour",
  "Abstraction keeps what the report uses.",
  "Favourite music is the same kind of unused detail on the sign-up.",
  "Prof study notes, W9 p.5", CSV)

od("w9", "domain-objects",
  "Put the notes' steps for building a domain object in order.",
  ["Find nouns in the requirements",
   "Choose a candidate with meaningful information and actions",
   "List the attributes and the methods",
   "State an invariant, then create a concrete instance"],
  "The kind of thing is chosen before the instance is created.",
  "S24 is the instance. Shift is the candidate.",
  "Prof study notes, W9 p.5", SHIFT)

od("w9", "paradigms",
  "A language can do more than one of these. Put the four paradigms in the order the notes name them.",
  ["Procedural: a sequence of operations and reusable functions",
   "Object-oriented: entities with state and methods",
   "Functional: functions transform values and often avoid changing the original data",
   "Declarative: state the wanted result rather than every control step"],
  "The order is the notes' list. The question in an exam is still which organization you are looking at.",
  "SQL illustrates the last of these. File functions illustrate the first.",
  "Prof study notes, W9 p.5", CSV)

ma("w9", "lang-concepts",
  "Match the sign-up or sensor piece to the concept.",
  [["capacity equals 6", "A variable"],
   ["Is the shift full?", "A condition"],
   ["Repeat for every shift", "A loop"],
   ["availableSpots", "A function or method"]],
  "Named value, true or false test, repetition, and a named operation are different.",
  "Shift itself, with state and behaviour, is the object.",
  "Prof study notes, W9 p.4", SHIFT)

ma("w9", "lang-choice",
  "Match the browser job to the language in the example.",
  [["Page structure", "HTML"],
   ["Presentation", "CSS"],
   ["Click and update", "JavaScript"],
   ["A local CSV summary instead of the page", "Python"]],
  "Structure, look, browser behaviour, and a local script are different parts.",
  "A complete application may still use more than one language.",
  "Prof study notes, W9 p.4", LANG)

mc("w9", "lang-choice",
  "A recommendation must connect the language to which facts?",
  ["Where the code runs, its inputs and outputs, the platform, the libraries, and maintenance", "Only the first letter of the language name", "Only the file extension", "Only the scheduler"],
  "Where the code runs, its inputs and outputs, the platform, the libraries, and maintenance",
  "The notes list those as the basis of a reasoned recommendation.",
  "The examples are primary fits for the stated parts, not universal rules.",
  "Prof study notes, W9 p.4", LANG)

mc("w9", "domain-objects",
  "Why is a screen or a button a weaker domain object than Shift?",
  ["Shift's state is what enforces the sign-up rule", "A button cannot be drawn", "A screen is a programming language", "Shift has no attributes"],
  "Shift's state is what enforces the sign-up rule",
  "Keep the noun whose state and behaviour do the task.",
  "Capacity and the volunteer count live on the shift.",
  "Prof study notes, W9 p.5", SHIFT)

# W10 fill
mc("w10", "sdlc",
  "Deployment, in the lifecycle list, answers which question?",
  ["How a tested version reaches users", "Who has a difficulty", "Which thread is runnable", "Which texture repeats"],
  "How a tested version reaches users",
  "Deployment is how a tested version reaches users.",
  "Testing asks whether behaviour meets the criteria. Maintenance is the care after release.",
  "Prof study notes, W10 p.6", LOAN)

mc("w10", "sdlc",
  "Implementation answers which question?",
  ["How the planned behaviour is built in code", "Who is stuck", "Whether the increment is usable", "Which protocol to use"],
  "How the planned behaviour is built in code",
  "Implementation follows design.",
  "Design asks how screens, records, and rules work together.",
  "Prof study notes, W10 p.6", LOAN)

mc("w10", "requirements",
  "A user story, in the notes, has which shape?",
  ["As a user, I want a capability so that a benefit", "Given, when, then", "Branch, commit, merge", "Class, object, method"],
  "As a user, I want a capability so that a benefit",
  "The story states the user, the capability, and the benefit.",
  "Given, when, then is the acceptance criterion.",
  "Prof study notes, W10 p.6", LOAN)

od("w10", "sdlc",
  "Put the eight lifecycle questions' first four in the notes' order.",
  ["Who is stuck, and what outcome matters",
   "What behaviour and quality does the product need",
   "What data and workflow already exist",
   "How should screens, records, and rules work together"],
  "Problem, requirements, analysis, then design.",
  "Implementation, testing, deployment, and maintenance follow design.",
  "Prof study notes, W10 p.6", LOAN)

ma("w10", "scrum",
  "Match the event to its purpose.",
  [["Sprint Planning", "Decide why this sprint matters, what to select, and how to deliver"],
   ["Daily Scrum", "Inspect progress toward the Sprint Goal and adapt the plan"],
   ["Sprint Review", "Inspect the increment with stakeholders"],
   ["Retrospective", "Inspect teamwork and choose a process improvement"]],
  "Aim, progress, product, and teamwork are four events.",
  "The Increment must be usable and meet the Definition of Done.",
  "Prof study notes, W10 p.7", SCRUM)

mc("w10", "github",
  "After the merge, the notes say to delete what, if it is appropriate?",
  ["The merged branch", "The acceptance criteria", "The Product Owner", "The study notes"],
  "The merged branch",
  "Verify Issue closure and the board, and delete the merged branch if appropriate.",
  "Deleting the branch is not the same as calling the work Done.",
  "Prof study notes, W10 p.7", GH, "", "medium")

# W11 fill
mc("w11", "testing",
  "A test case, in the notes, includes which set?",
  ["Initial state, input, expected outcome, and observed outcome", "Only the class name", "Only the source citation", "Only the branch name"],
  "Initial state, input, expected outcome, and observed outcome",
  "Write the expected outcome before you run the test.",
  "A mismatch between expected and observed is a defect.",
  "Prof study notes, W11 p.9", CHARGER)

mc("w11", "trace-rules",
  "You keep the guide available and try 59 percent, then 60 percent, then a high charge. Why hold availability still?",
  ["So the pass or fail is explained by the charge, not by a second change", "Because a high charge is illegal", "Because integration tests cannot use 60 percent", "Because the first number already proved every rule"],
  "So the pass or fail is explained by the charge, not by a second change",
  "Change one condition at a time.",
  "Then vary availability separately, such as In Use at a high charge.",
  "Prof study notes, W11 p.8", MUSEUM)

mc("w11", "oop-model",
  "A history of valid past loans exists, and no loan is active. May a new loan be considered?",
  ["Yes. Past use does not by itself justify a second simultaneous loan, and here none is active", "No. Any past loan blocks forever", "Yes, even if another loan is active", "No, because the battery is irrelevant"],
  "Yes. Past use does not by itself justify a second simultaneous loan, and here none is active",
  "The invariant is at most one active record.",
  "An active loan still blocks, even at a high charge.",
  "Prof study notes, W11 p.9", CHARGER)

od("w11", "trace-rules",
  "M8 is available at 59 percent. Put the museum trace in order.",
  ["Record the start: available, 59 percent",
   "The at-least-60-percent check fails",
   "Do not create a LendingRecord",
   "Leave the guide available"],
  "A failed museum condition changes nothing stored.",
  "60 percent with the same availability would create the record and set In Use together.",
  "Prof study notes, W11 p.8", MUSEUM)

ma("w11", "oop-model",
  "Match the museum word to its role.",
  [["AudioGuide", "The class"],
   ["M8", "The object"],
   ["chargePercent", "The attribute"],
   ["canLend", "A method"]],
  "Kind, instance, state, and behaviour are four roles.",
  "The charger version is Charger, C12, batteryPercent, and loanOut.",
  "Prof study notes, W11 p.9", MUSEUM)

mc("w11", "history-price",
  "RequestEntry stores which pair, and not the historical price?",
  ["An item reference and a positive quantity", "The unit price at completion", "The storyboard", "The normal of a face"],
  "An item reference and a positive quantity",
  "The pending line is not the historical price.",
  "PurchaseEntry stores the quantity and the unit price at completion.",
  "Prof study notes, W11 p.10", CART)

# W12 fill
mc("w12", "geometry",
  "2D graphics, in the notes, manipulates what?",
  ["Images in two dimensions", "Scenes that already have depth", "Only key frames", "Only protocols"],
  "Images in two dimensions",
  "3D graphics represents scenes with width, height, and depth.",
  "A 3D object can be turned and seen from other angles. Rendering still makes a flat image.",
  "Prof study notes, W12 p.11", CUBE)

mc("w12", "pipeline",
  "Displaying, after rendering, does what?",
  ["Shows the image for viewing or stores the generated images", "Builds the mesh", "Chooses the protocol", "Writes the user story"],
  "Shows the image for viewing or stores the generated images",
  "Rendering has already determined the pixel colours.",
  "A game viewing the image is the live case. A stored file is the other case.",
  "Prof study notes, W12 p.11", PIPE)

mc("w12", "light",
  "Ambient light and emissive light differ how?",
  ["Ambient light is constant through the scene. Emissive light is emitted by the object", "They are both smooth bounces", "They are both key frames", "Ambient light is a fragment"],
  "Ambient light is constant through the scene. Emissive light is emitted by the object",
  "Read which one the question names. They are easy to swap.",
  "On the Phong slide the same pair appears: constant scene light, and light the object emits.",
  "Prof study notes, W12 p.12", LIGHT)

mc("w12", "pipeline",
  "The GPU can be programmed for calculations that are not graphics. It is part of which hardware picture?",
  ["A graphics card attached to the computer's bus", "The storyboard", "The Product Backlog", "The file permission check"],
  "A graphics card attached to the computer's bus",
  "The GPU speeds graphics work and can do other calculations.",
  "It does not replace modeling or rendering.",
  "Computer graphics slides, slide 17", PIPE, "", "medium")

od("w12", "pipeline",
  "Put modeling, rendering, and displaying in order.",
  ["Modeling constructs the scene",
   "Rendering decides the pixel colours",
   "The result is a 2D image of the 3D scene",
   "Displaying shows that image or stores it"],
  "You cannot display a picture rendering has not made.",
  "Texture is applied during fragment processing, inside rendering.",
  "Prof study notes, W12 p.11", PIPE)

ma("w12", "light",
  "Match the Phong type on the slide to its example.",
  [["Diffuse", "A distant light, like the sun"],
   ["Specular", "A point of light, like a bulb"],
   ["Ambient", "Constant light on the whole scene"],
   ["Emissive", "Light the object itself emits"]],
  "This list is the Phong model. A smooth bounce in the notes is a different use of the word specular.",
  "Use the bounce-versus-pass-through list when the question is about reflection and refraction.",
  "Computer graphics slides, slide 19", LIGHT, "", "medium")

# W13 fill
mc("w13", "gdd-engine",
  "Development, in the notes, starts with an idea and then continues as:",
  ["Design, then implementation", "A package install, then a pull request", "Rendering, then a protocol", "A key frame, then a pixel"],
  "Design, then implementation",
  "The design document is the shared description used before implementation.",
  "The route can be a ready-made engine or a build with a language and tools.",
  "Prof study notes, W13 p.13", GDD)

mc("w13", "game-ai",
  "Walk, run, jump, and climb answer which question?",
  ["How does the character perform the motion?", "Which way around the obstacle?", "Which action should be chosen?", "How many triangles are in the scene?"],
  "How does the character perform the motion?",
  "That question is locomotion.",
  "The route is steering. The choice of action is decision making.",
  "Prof study notes, W13 p.14", AI)

mc("w13", "graphics-net",
  "OpenGL and Direct3D, in the notes, are:",
  ["Graphics libraries used to render geometry from viewpoints", "Game design documents", "Network protocols", "Scheduling algorithms"],
  "Graphics libraries used to render geometry from viewpoints",
  "They support rendering. They are not the whole engine.",
  "Triangles are what that rendering path draws.",
  "Prof study notes, W13 p.13", ENGINE)

od("w13", "gdd-engine",
  "Put a from-scratch choice next to a ready-made one, as the notes group them.",
  ["Decide whether to use a ready-made engine or write the game with a language and tools",
   "A ready-made engine can be a free download or a commercial product",
   "Either way, account for the seven components",
   "The design document still says what the game is"],
  "The first fork is ready-made or from scratch. The document is not replaced by that choice.",
  "Unity is a commercial example on the slides. Irrlicht is a free example.",
  "Prof study notes, W13 p.13", ENGINE)

ma("w13", "game-ai",
  "Match the question to the role that answers it.",
  [["How does the body climb?", "Locomotion"],
   ["Which way around the obstacle?", "Steering"],
   ["Seek cover or keep going?", "Decision making"],
   ["The scene has too many triangles", "Scene management"]],
  "Body, route, choice, and render efficiency are different.",
  "Audio is the component if the question is missing sound.",
  "Prof study notes, W13 p.14", AI)

mc("w13", "gdd-engine",
  "A library and an engine differ because the engine is also:",
  ["Where you build, run, and publish the game", "Only one function call", "A network protocol", "A key frame"],
  "Where you build, run, and publish the game",
  "OpenGL is a library the program calls.",
  "Unity is an engine example. The seven components still have to be covered.",
  "Game development slides, engine examples", ENGINE)
