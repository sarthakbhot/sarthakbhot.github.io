# W9 Programming languages. Student study notes, lecture slides, prof Test 2 notes.

M("w9", "lang-concepts",
  "Why do programming languages exist, in these notes?",
  ["They give people a precise, readable way to express instructions a computer can execute", "They replace the need for requirements", "Computers understand plain English requirements directly", "They are only used to draw diagrams"],
  "They give people a precise, readable way to express instructions a computer can execute",
  "A language expresses rules, data operations, and reusable work. Natural language still needs design decisions.",
  "Readable instructions, reusable functions and libraries, consistent rules, and tools for finding mistakes are the reasons on the lecture slide.",
  "Programming languages lecture, slide 3",
  "“Reserve a place if a shift has room” still has to say what happens when the shift is full.")

M("w9", "lang-concepts",
  "In the source-to-app workflow, which step is 'Choose data, rules and an interface'?",
  ["Design", "Requirements", "Run and test", "Deliver"],
  "Design",
  "Requirements ask what users must be able to do. Design chooses data, rules, and an interface.",
  "Run and test is where a compiler or runtime executes code. Deliver is where users run it.",
  "Programming languages lecture, slide 4",
  "The developer begins with requirements, chooses a design, writes and tests code, then delivers it.")

M("w9", "lang-concepts",
  "A list of shifts or a list of sensor readings is an example of a:",
  ["Collection", "Condition", "Paradigm", "Compiler"],
  "Collection",
  "A collection stores several related values.",
  "A condition is a true/false test. A paradigm is a way to organize a solution. A compiler is a tool.",
  "Prof study notes, W9 p.4",
  "capacity = 6 is a variable. availableSpots() is a function or method.")

M("w9", "paradigms",
  "What is a programming paradigm?",
  ["A way to organize a solution", "A specific programming language", "A testing tool", "A type of computer hardware"],
  "A way to organize a solution",
  "Identify the paradigm from how the solution is organized, not from the language name alone.",
  "One language can support several paradigms.",
  "Programming languages lecture, slide 6",
  "Do not choose a language only because of a paradigm label.",
  "paradigms")

M("w9", "paradigms",
  "Filtering invalid readings and then calculating a summary, by combining functions that transform values, best describes:",
  ["Functional", "Object-oriented", "Procedural", "Declarative"],
  "Functional",
  "Functional programming combines functions that transform values, often avoiding changes to the original data.",
  "Procedural is a sequence of operations. Declarative states the result, such as a SQL query. Object-oriented uses entities with state and methods.",
  "Programming languages study notes, section 3",
  "The CSV example can be described in more than one paradigm depending on how the code is organized.",
  "", "procedural-functional")

M("w9", "paradigms",
  "Which statement about paradigms and languages is correct?",
  ["One language may support several paradigms", "Each language supports exactly one paradigm", "Paradigms are only used in Python", "A paradigm is a kind of hardware"],
  "One language may support several paradigms",
  "Look at the organization of the solution, not the language name alone.",
  "The notes say not to assign a language to an application only because of a paradigm label.",
  "Programming languages lecture, slide 6",
  "A SQL query in a larger Python script does not make the whole solution one paradigm by the language name.",
  "paradigms")

M("w9", "lang-choice",
  "When choosing a language, what should you start with?",
  ["The application's job and where it must run", "Whatever paradigm sounds best", "The newest language", "The language with the shortest name"],
  "The application's job and where it must run",
  "Start with the requirement that constrains the environment.",
  "Also ask about inputs and outputs, platform features, libraries, and maintenance.",
  "Prof study notes, W9 p.4",
  "The chain in the notes is requirement, then platform or workflow, then language feature or tool, then choice.")

M("w9", "lang-choice",
  "Why do the notes recommend JavaScript for browser interaction?",
  ["It can respond to events and update the page", "It is required for every CSV file", "It only runs on Windows", "It is the only language that can store data"],
  "It can respond to events and update the page",
  "JavaScript is the primary fit when the code must respond to events in the browser and update the page.",
  "HTML provides structure. CSS provides presentation. These are primary fits for the specified apps, not universal rules.",
  "Prof study notes, W9 p.4",
  "A click on Sign Up that immediately changes the count is the browser example.",
  "")

M("w9", "lang-choice",
  "In the browser example, what do HTML and CSS provide?",
  ["HTML gives structure; CSS gives presentation", "HTML gives styling; CSS gives logic", "Both replace JavaScript", "Both store the database"],
  "HTML gives structure; CSS gives presentation",
  "JavaScript provides the browser behaviour in that example.",
  "A complete application may use several languages.",
  "Prof study notes, W9 p.4",
  "The page structure, the look, and the click behaviour are three different jobs.")

M("w9", "lang-choice",
  "Why do the notes recommend Python for local CSV processing?",
  ["It can read CSV files and a script can repeat the workflow", "It is the only language for iPhones", "It must run inside a web browser", "It does not need testing"],
  "It can read CSV files and a script can repeat the workflow",
  "Python is the primary fit for reading CSV files and repeating that local workflow.",
  "The standard library can read CSV data. That is a requirement-based reason, not a universal rule.",
  "Prof study notes, W9 p.4",
  "If the same task became an interactive browser page, the environment would point toward JavaScript instead.")

M("w9", "lang-choice",
  "How should you treat the language picks JavaScript, Python, C#, and Swift?",
  ["As primary fits for the specified apps, not universal rules", "As the only legal choices", "As random examples with no reason", "As choices that ignore the platform"],
  "As primary fits for the specified apps, not universal rules",
  "A recommendation must connect the language to where the code runs and what it must do.",
  "The lecture calls them defensible choices, not exclusive answers. A justified alternative can be acceptable.",
  "Prof study notes, W9 p.4",
  "Windows desktop kiosk: C# and the .NET desktop ecosystem. Native iPhone app: Swift and Apple frameworks.")

M("w9", "domain-objects",
  "What is the invariant for a Shift in the notes?",
  ["Volunteer count must not exceed capacity", "A shift can have unlimited volunteers", "Capacity must always be zero", "Every shift must start at 2 PM"],
  "Volunteer count must not exceed capacity",
  "The invariant is volunteer count <= capacity.",
  "Shift S24 has capacity 6 and 4 volunteers, so availableSpots() is 2. A further sign-up after it is full must leave the count at 6.",
  "Prof study notes, W9 p.5",
  "In the smaller lecture example, capacity 4 and 3 volunteers means availableSpots() returns 1.")

M("w9", "domain-objects",
  "For an air-quality analyzer, which detail is unnecessary in the notes?",
  ["The sensor casing colour", "Sensor ID", "Readings", "Location"],
  "The sensor casing colour",
  "Abstraction keeps the details the task needs and leaves out the rest.",
  "The lecture lists sensor ID, location, and readings as useful, and casing colour as unnecessary here.",
  "Programming languages lecture, slide 9",
  "A volunteer’s favourite music does not matter to shift sign-up. Capacity does.")

M("w9", "domain-objects",
  "Which is the stronger domain-object candidate for a shift sign-up app?",
  ["Shift", "Screen", "Program", "Keyboard"],
  "Shift",
  "Prefer a domain object whose state enforces the rule. A screen or button is usually weaker.",
  "Shift has capacity and sign-ups. A screen does not own that invariant.",
  "Prof study notes, W9 p.5",
  "The prof notes call a screen or button a weaker candidate than the Shift.")

M("w9", "domain-objects",
  "In the CSV demo, which pair are behaviours of the Sensor object?",
  ["addReading() and monthlyAverage()", "sensorId and location", "capacity and volunteers", "role and startTime"],
  "addReading() and monthlyAverage()",
  "A method uses or changes the object’s state. sensorId and location are attributes.",
  "The check in that demo is to exclude invalid measurements.",
  "Programming languages lecture, slide 14",
  "availableSpots() and addVolunteer() belong to Shift, not to Sensor.")

M("w9", "domain-objects",
  "What makes a method meaningful in these notes?",
  ["It uses or changes the object's own data", "It has a long name", "It never touches the object's data", "It describes a screen"],
  "It uses or changes the object's own data",
  "A meaningful method should use or change the object’s state.",
  "availableSpots() uses capacity and the volunteer count. A label that only names a screen does not.",
  "Programming languages study notes, section 6",
  "The activity checklist asks you to confirm each method uses or changes the object's data.")

M("w9", "lang-choice",
  "Which object did the slides pair with the Windows inventory kiosk?",
  ["InventoryItem", "Shift", "CampusLocation", "Sensor"],
  "InventoryItem",
  "The Windows kiosk example uses C#, with InventoryItem as the object.",
  "The iPhone campus guide uses Swift, with CampusLocation. The CSV demo uses Sensor. The browser sign-up uses Shift.",
  "Programming languages lecture, slide 15",
  "Platform first, then the language, then the object.")

M("w9", "lang-choice",
  "In the language-choice chain from the notes, what comes right after the requirement?",
  ["Platform or workflow", "The language choice", "Deployment to a store", "A retrospective"],
  "Platform or workflow",
  "The chain is requirement, then platform or workflow, then language feature or tool, then choice.",
  "Write that chain in plain English for each recommendation.",
  "Programming languages study notes, section 7",
  "Browser events lead to JavaScript. Local CSV files lead to Python.")

M("w9", "paradigms",
  "How do you identify which paradigm a solution uses?",
  ["From the organization of the solution", "From the language's name alone", "From the operating system it runs on", "From the number of lines of code"],
  "From the organization of the solution",
  "One language can support several paradigms, so the name of the language is not the deciding rule.",
  "A SQL query that asks for a result illustrates declarative programming. A sequence of file-processing functions illustrates procedural programming.",
  "Prof study notes, W9 p.5",
  "A Shift with capacity and availableSpots() illustrates object-oriented organization.",
  "paradigms")

M("w9", "paradigms",
  "Which describes the functional paradigm in the professor's notes?",
  ["Functions transform values, often avoiding changes to the original data", "A sequence of operations and reusable functions", "State the wanted result rather than every control step", "Entities with related state and methods"],
  "Functions transform values, often avoiding changes to the original data",
  "Functional means transforming values, often without changing the original data.",
  "The sequence of operations is procedural. Stating the result is declarative. Entities with state and methods are object-oriented.",
  "Prof study notes, W9 p.5",
  "Filter invalid readings, then calculate a summary, is the functional example in the study notes.",
  "", "procedural-functional")

M("w9", "domain-objects",
  "In the CSV workflow, how are averages kept?",
  ["Each sensor-month group is kept separate", "All sensors are averaged together for the year", "Rejected readings are counted as zero", "Only the first reading of each month is used"],
  "Each sensor-month group is kept separate",
  "Calculate each sensor’s monthly average from accepted values, and do not mix groups.",
  "Missing or negative readings are rejected. They are not treated as zero.",
  "Prof study notes, W9 p.5",
  "For one sensor, 6, blank, -3, and 18 leave 6 and 18.")

M("w9", "domain-objects",
  "A sensor's readings are 6, blank, -3, and 18. What monthly average does the CSV workflow save?",
  ["12", "21", "7", "5.25"],
  "12",
  "Reject missing and negative readings. Average only the accepted values.",
  "6 and 18 remain. Their average is 12. Blank and -3 are not included, and they are not counted as zero.",
  "Prof study notes, W9 p.5",
  "Keep this sensor-month group separate from other sensors.")

M("w9", "domain-objects",
  "Shift S24 has capacity 6 and 4 volunteers. What does availableSpots() return?",
  ["2", "4", "6", "10"],
  "2",
  "availableSpots() is capacity minus the volunteer count.",
  "6 - 4 = 2. Two accepted sign-ups would fill it. A further sign-up must leave the count at 6.",
  "Prof study notes, W9 p.5",
  "The lecture’s Friday desk with capacity 3 and 2 volunteers returns 1. Use the numbers in the question.")

M("w9", "domain-objects",
  "S24 is full at 6 of 6. Another volunteer tries to sign up. What must happen?",
  ["The sign-up is rejected and the count stays 6", "The count becomes 7", "Capacity increases to 7", "One existing volunteer is removed"],
  "The sign-up is rejected and the count stays 6",
  "The invariant is volunteer count <= capacity. A full shift rejects another sign-up.",
  "Two accepted sign-ups fill S24 from 4 volunteers to 6. The next one does not change the count.",
  "Prof study notes, W9 p.5",
  "In the charger-style wording: rejection leaves the stored count unchanged.")

M("w9", "lang-concepts",
  "A client writes a request in plain English. What is still needed before code?",
  ["Design decisions", "Nothing; plain English runs directly", "Only a new operating system", "Only a faster computer"],
  "Design decisions",
  "A natural-language request still needs design decisions.",
  "“Let a volunteer reserve a shift” must still specify capacity, available places, and what happens when it is full.",
  "Prof study notes, W9 p.4",
  "The language then expresses those decisions precisely.")

M("w9", "lang-choice",
  "Which statement about real applications is correct?",
  ["A complete application may use several languages", "Every application uses exactly one language", "HTML provides browser behaviour", "CSS stores the data"],
  "A complete application may use several languages",
  "A first-year recommendation names the primary language for the specified part.",
  "HTML is structure, CSS is presentation, and JavaScript is browser behaviour in the stated example.",
  "Prof study notes, W9 p.4",
  "Browser, server, and database parts may use different languages.")

M("w9", "paradigms",
  "A SQL query that asks for average readings by station is which paradigm?",
  ["Declarative", "Procedural", "Functional", "Object-oriented"],
  "Declarative",
  "Declarative programming states the wanted result rather than every control step.",
  "A sequence of file-processing functions is the procedural example. A Shift with methods is object-oriented.",
  "Prof study notes, W9 p.5",
  "The query says what result is wanted. It does not list every loop.",
  "", "declarative-procedural")

M("w9", "lang-concepts",
  "For a Shift with capacity 3 and 2 volunteers, what does availableSpots() return?",
  ["1", "2", "3", "5"],
  "1",
  "availableSpots() returns capacity minus volunteers.",
  "The lecture object “Friday registration desk, 2 PM” has capacity 3 and volunteers 2, so the result is 1.",
  "Programming languages lecture, slide 8",
  "Do not reuse the S24 numbers (6 and 4) unless the question gives them.")

M("w9", "domain-objects",
  "For a shift sign-up app, which detail should be left out because of abstraction?",
  ["The volunteer's favourite music", "Capacity", "The volunteer count", "The role of the shift"],
  "The volunteer's favourite music",
  "Abstraction keeps details the task needs. Capacity matters to sign-up. Favourite music does not.",
  "The excluded detail might matter in a different application.",
  "Prof study notes, W9 p.5",
  "A screen is also a weaker object candidate than the Shift.")

M("w9", "lang-concepts",
  "Which example is a condition?",
  ["If booked is less than capacity, permit the sign-up", "capacity = 6", "A list of readings", "availableSpots()"],
  "If booked is less than capacity, permit the sign-up",
  "A condition chooses an action using a true/false test.",
  "A named value is a variable. Several related values are a collection. A named operation is a function or method.",
  "Prof study notes, W9 p.4",
  "A loop repeats an operation for every shift or reading.")

M("w9", "domain-objects",
  "Which candidate should you prefer when finding objects?",
  ["A domain object such as a shift or a sensor", "The word screen", "The word program", "The keyboard"],
  "A domain object such as a shift or a sensor",
  "Prefer nouns with meaningful information and actions over implementation words.",
  "The five steps are: find nouns, choose a candidate, list attributes, list methods, state an invariant and create an instance.",
  "Programming languages study notes, section 6",
  "Shift, Volunteer, and Event are nouns. Shift is the candidate that has capacity and sign-ups.")

M("w9", "lang-choice",
  "Which language is the primary fit for a native iPhone app in the notes?",
  ["Swift", "C#", "Python", "JavaScript"],
  "Swift",
  "Swift is the primary fit because it uses Apple application frameworks.",
  "C# is the Windows desktop kiosk fit, using the .NET desktop ecosystem. Python is the local CSV fit. JavaScript is the browser fit.",
  "Prof study notes, W9 p.4",
  "These are primary fits for the specified versions of the apps, not universal rules.")

M("w9", "lang-choice",
  "Which language is the primary fit for a Windows desktop kiosk in the notes?",
  ["C#", "Swift", "JavaScript", "SQL"],
  "C#",
  "C# is the primary fit because the .NET ecosystem supports Windows desktop interfaces.",
  "Swift is for the native iPhone app. JavaScript is for browser interaction.",
  "Prof study notes, W9 p.4",
  "The lecture object for the Windows kiosk is InventoryItem.")

M("w9", "paradigms",
  "A sequence of file-processing functions illustrates which paradigm?",
  ["Procedural", "Declarative", "Functional only when the data is mutated", "A hardware driver"],
  "Procedural",
  "Procedural programming is a sequence of operations and reusable functions.",
  "The professor’s notes use a sequence of file-processing functions as the procedural example, and a SQL query as the declarative example.",
  "Prof study notes, W9 p.5",
  "If the same job is organized as functions that transform values without changing the original data, that organization is functional.",
  "", "declarative-procedural")

M("w9", "domain-objects",
  "What is an instance?",
  ["One concrete object created from a class", "The class description itself", "A paradigm", "A compiler"],
  "One concrete object created from a class",
  "A class describes a kind of thing. An object is one concrete instance.",
  "Shift S24, with capacity 6 and 4 volunteers, is one object. The Shift class is the description.",
  "Programming languages study notes, section 5",
  "Friday 2 PM guide shift S12 is the instance in the study-note table, with availableSpots() returning 1 when capacity is 4 and volunteers are 3.",
  "", "class-object")

M("w9", "lang-concepts",
  "What do compilers, interpreters, runtimes, and libraries do in the notes?",
  ["They help source code become a running application", "They replace requirements", "They are the four paradigms", "They check file permissions"],
  "They help source code become a running application",
  "The exact route from source code to a running application depends on the language and platform.",
  "The developer still begins with requirements and a design. The tools do not remove that work.",
  "Prof study notes, W9 p.4",
  "HTML, CSS, and JavaScript are not those tools. They are the browser example’s structure, presentation, and behaviour.")

O("w9", "domain-objects",
  "Put the CSV workflow in order.",
  ["Read rows with sensor ID, date, and reading",
   "Reject missing or negative readings",
   "Calculate each sensor's monthly average from accepted values",
   "Save the summary"],
  "You cannot average accepted values until invalid rows are rejected, and you save the summary after that average.",
  "Keep different sensor-month groups separate. Blank and negative readings are not accepted.",
  "Prof study notes, W9 p.5",
  "6, blank, -3, and 18 become 6 and 18, average 12.",
  "")

O("w9", "domain-objects",
  "Shift S24 has capacity 6 and 4 volunteers. Put the events in order.",
  ["availableSpots() returns 2",
   "The first new sign-up is accepted and one spot remains",
   "The second new sign-up is accepted and the shift is full",
   "A further sign-up is rejected and the count stays 6"],
  "Each sign-up depends on spots remaining. After capacity is reached, the invariant blocks another increase.",
  "Two accepted sign-ups fill S24. volunteer count <= capacity means the next sign-up is rejected.",
  "Prof study notes, W9 p.5",
  "6 - 4 = 2 at the start. After two acceptances the count is 6.")

O("w9", "domain-objects",
  "Put these domain-object steps in order.",
  ["Find nouns in the requirements",
   "Choose a candidate with meaningful information and actions",
   "List the attributes an instance must remember",
   "List methods that use or change that information"],
  "You choose from the nouns before you list fields, and methods come from those fields.",
  "The fifth step, after these four, is to state an invariant and create a concrete instance.",
  "Prof study notes, W9 p.5",
  "Shift is chosen over screen. Capacity is an attribute. availableSpots() is a method.",
  "domain")

O("w9", "domain-objects",
  "Put the later domain-object steps in order.",
  ["Choose a candidate with meaningful information and actions",
   "List the attributes an instance must remember",
   "List methods that use or change that information",
   "State an invariant, then create a concrete instance"],
  "The invariant is stated after you know the attributes and methods, and the instance shows that rule with real values.",
  "The full method starts one step earlier: find nouns.",
  "Prof study notes, W9 p.5",
  "S24 with capacity 6 and 4 volunteers is a concrete instance. The invariant is volunteer count <= capacity.")

O("w9", "lang-choice",
  "Put the language-choice chain in order.",
  ["Name the requirement",
   "Name the platform or workflow",
   "Name the language feature or tool that meets it",
   "State the language choice"],
  "The choice is the end of the chain, after the platform and the feature that serves the requirement.",
  "The study notes write it as requirement, then platform or workflow, then language feature or tool, then choice.",
  "Programming languages study notes, section 7",
  "Browser clicks, then JavaScript’s event and page update, then JavaScript.")

O("w9", "lang-concepts",
  "Put the lecture’s source-to-application workflow in order.",
  ["Requirements: what users must be able to do",
   "Design: choose data, rules, and an interface",
   "Run and test expected and unexpected inputs",
   "Deliver it where users run it"],
  "Design chooses the data and rules that testing then checks, and delivery comes after that.",
  "A compiler or runtime executes code in the run-and-test stage. Users run the result in a browser, on a device, or as a local program.",
  "Programming languages lecture, slide 4",
  "Plain English still needs the design stage.")

O("w9", "paradigms",
  "Put these recognition steps in the order a careful answer uses.",
  ["Read how the solution is organized",
   "Match that organization to one paradigm",
   "Ignore the language name as the only evidence",
   "State the paradigm and the organizing idea"],
  "The deciding rule is the organization of the solution, because one language can support several paradigms.",
  "Procedural: sequence and functions. Object-oriented: state and methods. Functional: transform values. Declarative: state the result.",
  "Prof study notes, W9 p.5",
  "A SQL query is declarative even if another language runs around it.")

O("w9", "domain-objects",
  "Put the work for one accepted CSV row group in order.",
  ["Separate the rows for one sensor-month",
   "Drop blank and negative readings",
   "Average the accepted readings",
   "Keep that average out of other sensor-month groups"],
  "The average is only meaningful after the group is isolated and the rejected readings are gone.",
  "The notes say to keep different sensor-month groups separate.",
  "Prof study notes, W9 p.5",
  "6 and 18 average to 12 for that one group.")

P("w9", "paradigms",
  "Match each paradigm to its organizing idea.",
  [["Procedural", "A sequence of steps and reusable functions"],
   ["Object-oriented", "Entities with related state and methods"],
   ["Functional", "Functions transform values, often without changing the original data"],
   ["Declarative", "State the wanted result rather than every control step"]],
  "Match the organizing idea, not a language logo.",
  "SQL asking for a result is declarative. File-processing functions in sequence are procedural. A Shift with methods is object-oriented.",
  "Prof study notes, W9 p.5",
  "One language may still support more than one of these.",
  "paradigms", "procedural-functional")

P("w9", "lang-choice",
  "Match each application to the primary language in the notes.",
  [["Browser interaction", "JavaScript"],
   ["Local CSV processing", "Python"],
   ["Windows desktop kiosk", "C#"],
   ["Native iPhone app", "Swift"]],
  "The language follows where that part of the app runs and which platform features it needs.",
  "JavaScript responds to events and updates the page. Python reads CSV and repeats the workflow. C# uses the .NET desktop ecosystem. Swift uses Apple frameworks.",
  "Prof study notes, W9 p.4",
  "These are primary fits, not universal rules.")

P("w9", "domain-objects",
  "Match each term to its meaning.",
  [["Attribute", "A piece of stored state, such as capacity"],
   ["Method", "An action associated with the object, such as addVolunteer()"],
   ["Invariant", "A rule that should always be true for a valid object"],
   ["Instance", "One concrete object created from a class"]],
  "State, behaviour, the rule, and one example are four different ideas.",
  "volunteer count <= capacity is an invariant. S24 is an instance. capacity is an attribute.",
  "Programming languages study notes, section 5",
  "A meaningful method uses or changes the object’s state.")

P("w9", "lang-concepts",
  "Match each item to its role in the web example.",
  [["HTML", "Webpage structure"],
   ["CSS", "Presentation"],
   ["JavaScript", "Browser behaviour"],
   ["Compilers, interpreters, and runtimes", "Tools that help source code become a running application"]],
  "Structure, presentation, behaviour, and the tools that run code are different.",
  "A complete application may use several languages. The tools’ exact route depends on the language and platform.",
  "Prof study notes, W9 p.4",
  "A click handler that updates the page is the JavaScript part.")

P("w9", "lang-concepts",
  "Match each concept to its example.",
  [["Variable or data", "capacity = 6"],
   ["Condition", "Choose an action with a true/false test"],
   ["Loop", "Repeat an operation for every shift or reading"],
   ["Function or method", "Call availableSpots()"]],
  "A named value, a test, a repetition, and a named operation are the four ideas.",
  "A collection, such as a list of readings, is the other concept in the same table.",
  "Prof study notes, W9 p.4",
  "An object keeps related state and behaviour for one entity.")

P("w9", "paradigms",
  "Match each example to the paradigm it illustrates.",
  [["A SQL query asking for a result", "Declarative"],
   ["A sequence of file-processing functions", "Procedural"],
   ["A Shift entity with capacity and availableSpots()", "Object-oriented"],
   ["Functions that transform values without changing the original data", "Functional"]],
  "Match the example’s organization to the paradigm definition.",
  "The professor’s notes give these four illustrations together.",
  "Prof study notes, W9 p.5",
  "Do not decide from the programming language’s name alone.",
  "", "declarative-procedural")

P("w9", "lang-choice",
  "Match each language to the reason given in the notes.",
  [["JavaScript", "Respond to events and update the page"],
   ["Python", "Read CSV files and repeat the workflow"],
   ["C#", "Use the .NET desktop ecosystem"],
   ["Swift", "Use Apple application frameworks"]],
  "The reason is the platform requirement, not a slogan.",
  "If the task changes from a local script to a browser page, reconsider the language.",
  "Prof study notes, W9 p.4",
  "HTML and CSS complement JavaScript. They are not the behaviour.")

P("w9", "domain-objects",
  "Match each Shift fact to its role.",
  [["capacity", "An attribute the sign-up rule needs"],
   ["availableSpots()", "A method that uses capacity and the volunteer count"],
   ["S24 with 4 volunteers", "One instance"],
   ["volunteer count <= capacity", "The invariant"]],
  "The class describes the fields and operations. S24 is one object.",
  "Favourite music is not an attribute this task needs.",
  "Prof study notes, W9 p.5",
  "availableSpots() on S24 returns 2 when capacity is 6.")

card("w9", "Four paradigms", "Procedural: sequence and functions. Object-oriented: state and methods. Functional: transform values, often without changing the original. Declarative: state the result.", "Prof study notes, W9 p.5")
card("w9", "Language fits", "JavaScript: browser events and page updates. Python: local CSV. C#: .NET Windows desktop. Swift: Apple frameworks. Primary fits, not universal rules.", "Prof study notes, W9 p.4")
card("w9", "HTML, CSS, JavaScript", "Structure, presentation, browser behaviour.", "Prof study notes, W9 p.4")
card("w9", "Choice chain", "Requirement → platform or workflow → language feature or tool → choice.", "Programming languages study notes, section 7")
card("w9", "Five object steps", "Find nouns. Choose a candidate with information and actions. List attributes. List methods. State an invariant and create an instance.", "Prof study notes, W9 p.5")
card("w9", "Shift S24", "Capacity 6, volunteers 4, availableSpots() = 2. Two sign-ups fill it. The next is rejected and the count stays 6.", "Prof study notes, W9 p.5")
card("w9", "Invariant", "Volunteer count <= capacity.", "Prof study notes, W9 p.5")
card("w9", "CSV average", "Readings 6, blank, -3, 18. Keep 6 and 18. Average 12. Keep sensor-month groups separate.", "Prof study notes, W9 p.5")
card("w9", "Abstraction", "Keep capacity for sign-up. Leave out favourite music. Leave out sensor casing colour for the air-quality task.", "Prof study notes, W9 p.5")
card("w9", "Weaker object", "A screen or button is usually a weaker domain object than the Shift whose state enforces the rule.", "Prof study notes, W9 p.5")
card("w9", "Class vs instance", "A class describes attributes and methods. An instance is one concrete object, such as S24 or S12.", "Programming languages study notes, section 5")
card("w9", "Meaningful method", "It uses or changes the object’s own state.", "Programming languages study notes, section 6")

sheet("w9", "W9 Programming languages", [
  {"h": "Concepts", "rows": [
    ["Variable", "A named value, such as capacity = 6"],
    ["Condition", "A true/false test that chooses an action"],
    ["Loop", "Repeat for every shift or reading"],
    ["Function / method", "A named operation, such as availableSpots()"],
    ["Collection", "Several related values, such as readings"],
    ["Object", "Related state and behaviour for one entity"]
  ]},
  {"h": "Paradigms", "rows": [
    ["Procedural", "A sequence of operations and reusable functions"],
    ["Object-oriented", "Entities with state and methods"],
    ["Functional", "Functions transform values, often without changing the original data"],
    ["Declarative", "State the wanted result, such as a SQL query"]
  ]},
  {"h": "Primary fits", "rows": [
    ["JavaScript", "Browser events and page updates"],
    ["Python", "Read CSV and repeat the local workflow"],
    ["C#", ".NET desktop ecosystem for a Windows kiosk"],
    ["Swift", "Apple application frameworks for a native iPhone app"],
    ["HTML / CSS", "Structure / presentation, beside JavaScript"]
  ]},
  {"h": "Choice chain", "ol": [
    "Requirement",
    "Platform or workflow",
    "Language feature or tool",
    "Choice"
  ]},
  {"h": "Domain object, in order", "ol": [
    "Find nouns",
    "Choose a candidate with meaningful information and actions",
    "List attributes",
    "List methods that use or change that information",
    "State an invariant, then create a concrete instance"
  ]},
  {"h": "Numbers", "rows": [
    ["S24", "Capacity 6, volunteers 4, availableSpots() = 2"],
    ["Full S24", "Reject the next sign-up; count stays 6"],
    ["CSV", "6, blank, -3, 18 → accept 6 and 18 → average 12"],
    ["Invariant", "Volunteer count <= capacity"]
  ]},
  {"h": "Leave out", "p": "Favourite music does not matter to sign-up. Sensor casing colour does not matter to the air-quality average. A screen or button is a weaker candidate than Shift."}
])
