# New Test 2 questions. Study notes are the core. Lectures add what he stressed.
# pri() marks the priority explicitly so the builder does not downgrade these.

def mc(week, topic, prompt, options, answer, rule, why, source, example="", diagram="", pair="", priority="high"):
    M(week, topic, prompt, options, answer, rule, why, source, example, diagram, pair)
    pri(priority)

def od(week, topic, prompt, items, rule, why, source, example="", diagram="", pair="", priority="high"):
    O(week, topic, prompt, items, rule, why, source, example, diagram, pair)
    pri(priority)

def ma(week, topic, prompt, pairs, rule, why, source, example="", diagram="", pair="", priority="high"):
    P(week, topic, prompt, pairs, rule, why, source, example, diagram, pair)
    pri(priority)

# ----- W8 -----
mc("w8", "os-services",
  "In class the operating system was called the government of the computer. What does that picture decide?",
  ["Applications reach hardware only by going through the OS", "Each application talks to the SSD directly", "The scheduler installs packages", "A driver chooses which thread is runnable"],
  "Applications reach hardware only by going through the OS",
  "The OS is the only layer that communicates with the hardware. Everything passes through it.",
  "Word prepares a page. The OS assigns the printer. The printer does not take orders from Word.",
  "Lecture Nov 4",
  "A Python program talks to Python, Python talks to the OS, and the OS talks to the hardware.",
  "os-layers")

mc("w8", "os-services",
  "Which order of layers matches the Nov 4 explanation?",
  ["Hardware, then the operating system, then languages and applications", "Applications, then hardware, then the OS", "Drivers, then the scheduler, then apt", "The command line, then the GPU, then the file"],
  "Hardware, then the operating system, then languages and applications",
  "Hardware is the first layer. The OS sits on it. Languages and applications sit above the OS.",
  "Windows, Linux, and macOS were the operating-system examples. Python, Java, and C# were language examples. Word, Excel, and WhatsApp were application examples.",
  "Lecture Nov 4",
  "The printer is hardware. The printer driver is software the OS uses.")

mc("w8", "os-services",
  "Microsoft Word is asked to print a page. Who actually sends the job to the printer?",
  ["The operating system, after Word has prepared the page", "Word, because it owns the document", "The scheduler, because printing uses CPU turns", "apt, because printing is a package"],
  "The operating system, after Word has prepared the page",
  "The application prepares the work. The OS assigns the hardware resource.",
  "Word does not know how to drive the printer. It asks the OS.",
  "Lecture Nov 4",
  "The same split is the file read: the app asks, the OS checks, the driver retrieves.")

mc("w8", "os-services",
  "A printer from HP is plugged in. What is the printer driver, in that lecture?",
  ["Software, supplied for that printer, that the OS uses to talk to the device", "The paper tray", "A runnable thread", "The Windows dir command"],
  "Software, supplied for that printer, that the OS uses to talk to the device",
  "A driver is software that communicates with a device on behalf of the OS.",
  "Without that software the OS cannot give the device its instructions.",
  "Lecture Nov 4",
  "The study notes use the same word for the driver in a file read.",
  "", "", "program-process")

mc("w8", "os-services",
  "The CPU and the printer were both called what, when the OS was described as assigning them?",
  ["Resources the OS controls: who may use them, and for how long", "Packages", "Relative paths", "Paradigms"],
  "Resources the OS controls: who may use them, and for how long",
  "A resource is something applications need and cannot take for themselves.",
  "The scheduler is how CPU time is handed out. A driver is how a device is reached.",
  "Lecture Nov 4",
  "An editor waiting for a keypress is not holding the CPU the whole time.")

mc("w8", "paths",
  "On the Windows command line in the Nov 4 demo, what does dir do?",
  ["Lists the files in the current place", "Deletes a file after asking", "Installs a package", "Clears the screen"],
  "Lists the files in the current place",
  "dir is the Windows command-line list. The graphical list is a window of icons.",
  "cls clears that command screen. It does not list files.",
  "Lecture Nov 4",
  "The study-note pair for listing is Get-ChildItem on Windows and ls on Ubuntu.",
  "", "", "cp-rm")

mc("w8", "paths",
  "What did cls do in the Windows command-line demonstration?",
  ["Cleared the command screen", "Copied a file", "Printed the current directory", "Installed tree"],
  "Cleared the command screen",
  "cls is a screen command, not a file or package command.",
  "dir lists names. pwd, on Ubuntu, prints the current directory.",
  "Lecture Nov 4",
  "Do not treat cls as rm.")

mc("w8", "os-services",
  "A window on the desktop and the command line are, in that lecture, two what?",
  ["Interfaces to the operating system", "Device drivers", "Package managers", "Schedulers"],
  "Interfaces to the operating system",
  "You can ask the OS through a window or by typing a command. The OS is still the layer that acts.",
  "Opening Word opens one window for that program. dir is a typed command that lists files.",
  "Lecture Nov 4",
  "Linux in the same class is the command-line interface for the file tasks.")

mc("w8", "packages",
  "The Linux practice in that class was described as an activity with what stake?",
  ["A bonus of 0.25% of the final grade, open, without LockDown Browser", "The whole Test 2 mark", "A closed-book quiz worth 20 points", "The graphics pipeline quiz"],
  "A bonus of 0.25% of the final grade, open, without LockDown Browser",
  "He separated that activity from the closed tests. Its job was to learn the commands.",
  "The activity name he gave is w8c1activity. Test 2 itself is a different sitting.",
  "Lecture Nov 4",
  "His advice was to try the commands once before looking up the answer.",
  "", "", "medium")

mc("w8", "paths",
  "He told the class to review the Linux commands by doing which first attempt?",
  ["Answer once without searching, then check, and use a tool only to understand the command", "Ask for the letter of the answer before reading the command", "Skip pwd and go straight to rm", "Install every package before listing the directory"],
  "Answer once without searching, then check, and use a tool only to understand the command",
  "The point of the activity is to know what the command does.",
  "Searching for the answer first hides whether you can choose pwd, ls, cp, or rm.",
  "Lecture Nov 4",
  "The deciding rule is still the command’s job: list, copy, show text, or delete.",
  "", "", "medium")

mc("w8", "os-services",
  "A program written in Python wants to use the disk. Which chain did he draw?",
  ["The program, then Python, then the operating system, then the hardware", "The program straight to the hardware", "apt, then the scheduler, then the file name", "The driver, then the relative path, then Python"],
  "The program, then Python, then the operating system, then the hardware",
  "The language runtime does not replace the OS. It still asks the OS for the hardware.",
  "That is why an application can read a file without knowing the SSD model.",
  "Lecture Nov 4",
  "The study notes put the same idea in four file-read steps.")

mc("w8", "processes",
  "He said several programs can be open, each in its own window. What is each running program?",
  ["Its own process, even though one OS is scheduling them", "One shared process for every window", "A package", "A path"],
  "Its own process, even though one OS is scheduling them",
  "A process is one running instance. The OS is what shares the CPU among them.",
  "Word and the slideshow were two programs on the screen at once in the demo.",
  "Lecture Nov 4",
  "Starting the same editor twice usually makes two processes.",
  "program-process", "", "program-process")

mc("w8", "paths",
  "He walked a Windows path as C:, then folders, then notes.txt. That path is:",
  ["Absolute, because it starts at the drive", "Relative, because it names a file", "A package name", "A process id"],
  "Absolute, because it starts at the drive",
  "An absolute path starts at the system root or a Windows drive.",
  "notes.txt by itself, with no drive or root, is relative to the current directory.",
  "Lecture Nov 4",
  "Ubuntu’s absolute example in the notes is /home/student/os-lab/notes.txt.",
  "", "", "absolute-relative")

mc("w8", "paths",
  "In the terminal demo he used cat while already inside the folder. What was cat for?",
  ["To show the text stored in the named file", "To create the parent folders", "To refresh package metadata", "To ask before deleting"],
  "To show the text stored in the named file",
  "cat displays the text. Being in the folder only changes whether a relative name is enough.",
  "If the shell is not in that folder, the relative name can miss the file. pwd shows where you are.",
  "Lecture Nov 4",
  "After cp, cat the destination. Silence from cp is not proof.")

mc("w8", "os-services",
  "He asked how a file request reaches a device. The order he pointed at on the slide was:",
  ["Application, then OS service, then device driver, then the device", "Device, then the application, then apt", "Scheduler, then the home directory, then cat", "Package metadata, then the printer, then the path"],
  "Application, then OS service, then device driver, then the device",
  "The app does not cross to the device by itself.",
  "The reply comes back to the app as data or as an error.",
  "Lecture Nov 4",
  "Permission denied is decided in the OS check, before a successful read returns.",
  "os-layers")

mc("w8", "packages",
  "Other distributions may use apk or dnf. Why does that matter for the Ubuntu lab commands?",
  ["apt commands are not interchangeable with another distribution’s package manager", "apk is a safer name for apt update", "dnf is how Ubuntu checks read permission", "You must run both apt and apk on every install"],
  "apt commands are not interchangeable with another distribution’s package manager",
  "The package command depends on the distribution.",
  "apt: command not found means you may not be on Ubuntu’s package manager.",
  "OS study notes, section 5",
  "tree --version is still the Ubuntu check after apt install tree.",
  "", "", "medium")

mc("w8", "paths",
  "Before rm, the notes tell you to print the directory and list the target. Why is the list step required?",
  ["So you see the exact file name that will be deleted, with no recycle bin to undo it", "Because ls installs the file", "Because pwd changes the permission bits", "Because rm only works on absolute paths"],
  "So you see the exact file name that will be deleted, with no recycle bin to undo it",
  "Regular rm does not use a desktop recycle bin.",
  "rm -i then asks you to type y. The source file stays if you named only the copy.",
  "Prof study notes, W8 p.3",
  "A correct folder name does not mean you have named the right file inside it.",
  "", "", "cp-rm")

mc("w8", "processes",
  "A music player and an editor share one CPU core and both stay responsive. Which explanation matches the notes?",
  ["Runnable work gets short turns from the scheduler", "Both processes run at the same instant on that one core", "The waiting editor is moved to the GPU", "The OS closes one of them"],
  "Runnable work gets short turns from the scheduler",
  "One core does not run every app at the same instant. It shares short turns.",
  "Several cores can run threads at the same time. That is a different machine.",
  "Prof study notes, W8 p.2",
  "If the editor is waiting for a key, it need not hold the CPU.")

mc("w8", "os-services",
  "The file is missing, the user is denied, or the device is unplugged. Why are these not one error?",
  ["Each one fails a different check, so the read stops for a different reason", "The scheduler treats them as the same permission denial", "apt update fixes all three", "A relative path causes all three"],
  "Each one fails a different check, so the read stops for a different reason",
  "Data returns only after the relevant checks succeed.",
  "Retyping a path that is already correct does not change a permission decision.",
  "Prof study notes, W8 p.2",
  "Name the failed check before you choose a fix.")

mc("w8", "packages",
  "apt update has finished and tree is not on the machine yet. Which command actually installs it?",
  ["sudo apt install tree", "apt show tree", "tree --version", "sudo apt update again"],
  "sudo apt install tree",
  "update refreshes metadata. show displays information. install installs. --version verifies.",
  "Omit sudo only when id -u prints 0.",
  "Prof study notes, W8 p.3",
  "Stopping after apt update leaves tree uninstalled.",
  "apt", "", "apt-update-install")

mc("w8", "paths",
  "cp prints nothing and you need to know whether the backup exists. What do you run?",
  ["ls on both folders and cat on the destination", "rm -i on the source", "apt show tree", "id -u"],
  "ls on both folders and cat on the destination",
  "No message from cp is not proof of success or of failure.",
  "The source must still be there. cp does not remove it.",
  "Prof study notes, W8 p.3",
  "A second cp can overwrite the destination, so look before you repeat it.")

od("w8", "os-services",
  "Put the printer story from the lecture in order.",
  ["Word prepares the page to be printed",
   "Word asks the operating system",
   "The OS assigns the printer and uses the driver",
   "The printer receives the instructions from the OS"],
  "The application cannot skip the OS and drive the printer.",
  "He used this story to show that every hardware request passes through the OS.",
  "Lecture Nov 4",
  "A missing driver stops the OS from talking to that printer.",
  "os-layers")

od("w8", "os-services",
  "Put the software stack he drew, from the bottom, in order.",
  ["Hardware, such as the disk or a printer",
   "The operating system",
   "A language runtime such as Python, if the program needs one",
   "The application the person is using"],
  "Each upper layer asks the one under it. Only the OS talks to the hardware.",
  "Word is an application. Python is a language layer. Windows or Linux is the OS.",
  "Lecture Nov 4",
  "The file-read steps are the same stack, written as a request.")

od("w8", "packages",
  "You are not root. Put the tree install in the order the notes require.",
  ["Run id -u and see that it is not 0",
   "sudo apt update",
   "sudo apt install tree",
   "tree --version"],
  "You learn whether sudo is required before the privileged commands, and you verify last.",
  "apt show can sit between update and install when you want the package description.",
  "Prof study notes, W8 p.3",
  "If id -u is 0, drop sudo and keep the same order of update, install, version.",
  "apt")

od("w8", "paths",
  "Put a careful copy in order.",
  ["pwd, so you know the current directory",
   "ls, so you see the source file",
   "cp source destination",
   "ls and cat on the destination"],
  "You cannot copy a source you have not found, and you cannot trust a silent cp.",
  "Relative names are resolved from the directory pwd prints.",
  "OS study notes, section 6",
  "Then rm -i only the copy, if that is the task.")

od("w8", "processes",
  "One core, two programs. Put the scheduling story in order.",
  ["Both programs have been started, so each is a process",
   "A process that is waiting does not have to hold the CPU",
   "The scheduler picks a runnable thread",
   "That thread gets a short turn, then another runnable thread can run"],
  "The scheduler only hands out time that a waiting process is not required to keep.",
  "Multiple cores are the case where threads run at the same time.",
  "Prof study notes, W8 p.2",
  "Task Manager or ps and top let you see the processes. They are not the scheduler.")

ma("w8", "os-services",
  "Match each lecture example to the layer it belongs to.",
  [["The printer hardware", "The device the OS assigns"],
   ["The HP printer driver", "Software the OS uses to talk to that device"],
   ["Microsoft Word", "An application that prepares the page"],
   ["Windows or Linux", "The operating system everything passes through"]],
  "Hardware, driver, application, and OS are four different layers.",
  "Word does not print by itself. The driver is not the printer.",
  "Lecture Nov 4",
  "Python would sit as a language layer between a Python program and the OS.")

ma("w8", "paths",
  "Match each command from the lecture and the notes to its job.",
  [["dir", "List files from the Windows command line"],
   ["cls", "Clear the Windows command screen"],
   ["ls", "List files on Ubuntu"],
   ["cat", "Show the text in a file"]],
  "Listing, clearing the screen, and showing text are different jobs.",
  "cp copies and leaves the source. rm deletes. Neither is in this set.",
  "Lecture Nov 4",
  "Get-ChildItem is the other Windows list command in the study notes.")

ma("w8", "processes",
  "Match each word to the decision it controls.",
  [["Program", "Stored instructions, including an editor that is not open"],
   ["Process", "One running instance, with its own id and at least one thread"],
   ["Waiting", "Does not have to occupy the CPU"],
   ["Scheduler", "Chooses which runnable thread gets the next turn"]],
  "Stored, running, waiting, and choosing the turn are four different ideas.",
  "A driver is not in this set. A driver talks to a device.",
  "Prof study notes, W8 p.2",
  "Two launches of one editor are usually two processes.")

ma("w8", "packages",
  "Match each apt step to what it does not do.",
  [["apt update", "Refreshes metadata and does not install tree"],
   ["apt show tree", "Displays package information and does not install tree"],
   ["apt install tree", "Installs tree and is not the version check"],
   ["tree --version", "Checks that the command launches and is not the install"]],
  "Refresh, inspect, install, and verify are four gates.",
  "sudo is omitted only when id -u is 0. That does not change this order.",
  "Prof study notes, W8 p.3",
  "WinGet’s refresh is winget source update, not apt update.")

ma("w8", "os-services",
  "Match the failure to the check that failed.",
  [["permission denied on a path that is already correct", "The access check refused the user"],
   ["cp says No such file", "The source path does not name an existing file"],
   ["the device is disconnected", "The driver cannot retrieve the data from that hardware"],
   ["an editor is waiting for a key", "The scheduler may give the CPU to runnable work"]],
  "Do not repair a permission refusal by retyping a correct path.",
  "A missing apt command is a different problem: the distribution may not use apt.",
  "Prof study notes, W8 p.2",
  "Write the failed check, then the result. Data returns only after the checks pass.")

# ----- W9 -----
mc("w9", "paradigms",
  "He contrasted a procedural solution with an object-oriented one using the volunteer rows. What was the procedural picture?",
  ["A volunteer is a row, and a separate function reads that row", "A Shift object holds the row and the functions together", "A SQL query states the average without the steps", "The original readings are changed in place"],
  "A volunteer is a row, and a separate function reads that row",
  "Procedural work keeps the steps and the data in separate blocks.",
  "The object-oriented picture puts the data and the operations on one Shift.",
  "Lecture Nov 11",
  "A calculator add() that is not attached to the numbers is the same procedural idea.",
  "", "", "procedural-functional")

mc("w9", "paradigms",
  "He said Java and C# are examples of languages that support objects, and that Python supports both procedures and objects. What must you still use to name the paradigm?",
  ["How this solution is organized, not the language name alone", "The operating system", "The file extension", "Whether the program uses apt"],
  "How this solution is organized, not the language name alone",
  "One language can hold more than one paradigm.",
  "SQL was his declarative example because you state the result and not the control steps.",
  "Lecture Nov 11",
  "Filtering readings without changing the original list was the functional example.",
  "paradigms")

mc("w9", "lang-choice",
  "What two factors did he say to use first when choosing a language?",
  ["The job of the application, and where that code must run", "The paradigm label, and the number of lines", "The package manager, and the GPU", "The author’s favourite language, and the font"],
  "The job of the application, and where that code must run",
  "He called those the two factors. Everything else follows them.",
  "A browser page that must react to a click points to JavaScript. A local CSV script points to Python.",
  "Lecture Nov 11",
  "The Nov 13 class repeated the same pair: language choice, and finding the objects.",
  "", "", "lang-choice")

mc("w9", "lang-choice",
  "The Nov 13 class used one application for the whole explanation. What was it?",
  ["A campus-event sign-up app where a student volunteers for a shift", "A laptop-loan desk", "A museum audio guide", "A console Snake game"],
  "A campus-event sign-up app where a student volunteers for a shift",
  "He said every lecture is tied to one application, so the words have a meaning.",
  "A shift in that app is a scheduled work period, such as Saturday welcome desk from 10 to 11.",
  "Lecture Nov 13",
  "The laptop loan is the software-engineering application. Do not mix them.")

mc("w9", "domain-objects",
  "In that sign-up app, what is the human goal, as he separated it from the program rule?",
  ["A student wants to reserve a place if the shift has room", "The program checks capacity before it adds a volunteer", "The page is written in HTML", "The average of the readings is 12"],
  "A student wants to reserve a place if the shift has room",
  "The human goal is the user’s aim. The program rule is how the computer enforces it.",
  "The critical program rule is to check capacity before adding the volunteer.",
  "Lecture Nov 13",
  "availableSpots() is the method that uses capacity and the current count.")

mc("w9", "domain-objects",
  "He said vehicle is a class. When is a car an object rather than still a class?",
  ["When it is one specific car, such as one plate, not merely a model name", "When it has four wheels", "When the word car is shorter than vehicle", "When it is stored in a CSV file"],
  "When it is one specific car, such as one plate, not merely a model name",
  "A class is a kind. An object is one real instance.",
  "He said Mazda CX-5 is still a class, because many cars share that model. El Sayed is one instance of professor.",
  "Lecture Nov 11",
  "Shift is the class. S24 with capacity 6 and 4 volunteers is one object.",
  "class-object", "", "class-object")

mc("w9", "domain-objects",
  "He described himself as a professor object. Which pair matches his split of data and behaviour?",
  ["Name, degree, and college are data; teach and research are behaviours", "Teach is data; the college name is a method", "Both lists are paradigms", "Both lists are package commands"],
  "Name, degree, and college are data; teach and research are behaviours",
  "An object keeps state and behaviour together.",
  "A method is meaningful when it uses or changes that state.",
  "Lecture Nov 11",
  "On a Shift, capacity is state and addVolunteer() is behaviour.")

mc("w9", "paradigms",
  "He said a SQL query does not make you write how the database finds the rows. Which paradigm is that?",
  ["Declarative", "Procedural", "A device driver", "A sprint"],
  "Declarative",
  "Declarative code states the result. Procedural code writes the control steps.",
  "His procedural example was a sequence of functions, such as add, kept apart from the data.",
  "Lecture Nov 11",
  "The study notes use a SQL average-by-station query as the same idea.",
  "", "", "declarative-procedural")

mc("w9", "lang-choice",
  "A browser must update the open places as soon as the student clicks Sign Up. Why JavaScript, in his words?",
  ["The browser understands JavaScript and can respond to the click", "JavaScript is the only language that can store a number", "JavaScript is required for every CSV file", "JavaScript is the Windows desktop language"],
  "The browser understands JavaScript and can respond to the click",
  "Where the code runs decides the language.",
  "HTML is the structure of that page. CSS is the presentation. They do not handle the click.",
  "Lecture Nov 11",
  "If the same task became a local CSV summary, he switched the recommendation to Python.")

mc("w9", "lang-choice",
  "He tied C# to which job?",
  ["A Windows desktop program, such as a local inventory screen", "A native iPhone app", "A SQL report that only states the result", "Reading a file permission"],
  "A Windows desktop program, such as a local inventory screen",
  "C# was the fit for a Windows-only desktop inventory because of where it runs.",
  "Swift was the native iPhone fit. JavaScript was the browser fit.",
  "Lecture Nov 11",
  "These are fits for the stated job, not a rule that no other language could be justified.")

mc("w9", "domain-objects",
  "Saturday welcome desk, 10 to 11, is used as what in the sign-up explanation?",
  ["One shift: a scheduled block of work with a role, a time, and places", "A class named Desk", "A paradigm", "A quality requirement"],
  "One shift: a scheduled block of work with a role, a time, and places",
  "The shift is the domain object. The screen that lists shifts is a weaker candidate.",
  "The app records the student and updates the open places only when the rule allows it.",
  "Lecture Nov 13",
  "Capacity and the volunteer count are the state that availableSpots() uses.")

mc("w9", "lang-concepts",
  "He said a program is instructions for the computer. Why does a sentence like “reserve a place if there is room” still need design?",
  ["The sentence does not yet say how capacity is checked or what happens when the shift is full", "Plain English runs as the program", "The operating system chooses the language", "A paradigm replaces the requirement"],
  "The sentence does not yet say how capacity is checked or what happens when the shift is full",
  "A natural-language request still needs design decisions.",
  "The program rule he wanted was: check capacity before adding the volunteer.",
  "Lecture Nov 13",
  "The study notes use the same warning on page 4.")

mc("w9", "paradigms",
  "Functional programming, as he defined it beside the other three, does what with the readings?",
  ["Transforms the collection, for example by filtering and averaging, without changing the original list", "Stores volunteers as rows and calls a separate function", "States a SQL result and hides the steps", "Puts capacity and addVolunteer on one object"],
  "Transforms the collection, for example by filtering and averaging, without changing the original list",
  "Functional work transforms values and often leaves the original data unchanged.",
  "That is different from a procedural script that walks the rows and writes into them.",
  "Lecture Nov 11",
  "The CSV notes reject blank and negative readings before the average. That filter is the same idea.")

mc("w9", "domain-objects",
  "Shift S12 in the study-note table has capacity 4 and 3 volunteers. What must availableSpots() return, and what happens to a fifth volunteer?",
  ["1 spot remains, and a fifth volunteer is rejected", "4 spots remain", "The capacity becomes 5", "The fifth volunteer is stored and the count becomes 5"],
  "1 spot remains, and a fifth volunteer is rejected",
  "availableSpots() is capacity minus volunteers. The invariant is volunteer count <= capacity.",
  "S24 is the other example: capacity 6 and 4 volunteers returns 2. Use the numbers in the question.",
  "Programming languages study notes, section 5",
  "Once four are booked, the next sign-up does not increase the count.")

mc("w9", "domain-objects",
  "Two sensors each have their own accepted readings for March. Why must the averages stay apart?",
  ["Each sensor-month group is its own average", "The notes average every sensor in the file into one number", "Blank cells count as zero across sensors", "Negative readings are kept so the groups match"],
  "Each sensor-month group is its own average",
  "Keep different sensor-month groups separate.",
  "Inside one group, drop missing and negative readings, then average what remains.",
  "Prof study notes, W9 p.5",
  "6 and 18 in one group average to 12. They are not mixed with another sensor.")

mc("w9", "lang-choice",
  "He said to link every concept to the application used in that class. For the languages week, which mistake does that prevent?",
  ["Explaining a Shift rule with the laptop-loan story, or a loan rule with the sign-up story", "Using JavaScript in a browser", "Writing an invariant", "Reading the study notes"],
  "Explaining a Shift rule with the laptop-loan story, or a loan rule with the sign-up story",
  "The sign-up app is the languages example. The equipment loan is the software-engineering example.",
  "The charger and the museum guide are the object-oriented examples.",
  "Lecture Nov 20",
  "His study tip was: understand the application first, because every term refers to it.",
  "", "", "medium")

mc("w9", "domain-objects",
  "Abstraction, which he told the class to pay attention to, drops which detail from the sign-up model?",
  ["A volunteer’s favourite music", "The shift’s capacity", "The volunteer count", "availableSpots()"],
  "A volunteer’s favourite music",
  "Keep the details the task uses. Capacity matters. Favourite music does not.",
  "A screen or a button is a weaker object than the Shift that enforces the count.",
  "Prof study notes, W9 p.5",
  "The air-quality task drops the sensor casing colour for the same reason.")

mc("w9", "lang-concepts",
  "Requirements, in the languages lecture, were defined as which question?",
  ["What must users be able to do?", "Which package manager is installed?", "How long is a sprint?", "Which protocol is faster?"],
  "What must users be able to do?",
  "The requirement is the user’s observable ability. Design then chooses data, rules, and an interface.",
  "For the sign-up app, the user must see the shift and sign up when there is room.",
  "Lecture Nov 13",
  "The study-note chain after the requirement is platform or workflow, then the language feature, then the choice.")

mc("w9", "paradigms",
  "A small Python script reads two numbers and calls a separate add function. He classified that organization as:",
  ["Procedural, because the behaviour is not attached to the data", "Declarative, because Python is not SQL", "Functional, because the original numbers must change", "Object-oriented, because Python can also use objects"],
  "Procedural, because the behaviour is not attached to the data",
  "Name the paradigm from this solution, not from the language’s other abilities.",
  "The same calculator could be rebuilt as an object. That would be a different organization.",
  "Lecture Nov 11",
  "SQL stating the result without the steps would be declarative.")

mc("w9", "domain-objects",
  "The five-step object method ends by stating an invariant and creating an instance. For the sign-up Shift, the invariant is:",
  ["Volunteer count <= capacity", "Every shift starts at 10", "availableSpots() is always 2", "A screen is the domain object"],
  "Volunteer count <= capacity",
  "The invariant is the rule a valid object must keep.",
  "S24 starts at 4 volunteers and capacity 6. Two more sign-ups fill it. The next one leaves the count at 6.",
  "Prof study notes, W9 p.5",
  "Find the nouns, choose the Shift, list attributes, list methods, then this rule and one instance.")

od("w9", "lang-choice",
  "Put his language-choice steps in order.",
  ["Name the application’s job",
   "Name where that code must run",
   "Match the platform to a language feature",
   "State the language, as a fit for that job rather than a universal rule"],
  "The language is the last step, after the job and the place.",
  "He said those two factors come first. The study notes write the same chain.",
  "Lecture Nov 11",
  "Browser click feedback ends at JavaScript. A local CSV file ends at Python.")

od("w9", "domain-objects",
  "A student clicks Sign Up on a shift that has one place left. Put the program’s work in order.",
  ["Read the shift’s capacity and volunteer count",
   "Check that the count is still below capacity",
   "Accept the volunteer and increase the count",
   "Show the new number of open places"],
  "The check has to happen before the count changes, or a full shift would grow.",
  "If the check fails, the count stays where it was.",
  "Lecture Nov 13",
  "S24 at 6 of 6 rejects the next person and stays at 6.")

od("w9", "paradigms",
  "Put these organizations in the order he introduced them in that paradigms stretch.",
  ["Procedural: steps and functions kept apart from the data",
   "Object-oriented: state and behaviour on one entity",
   "Functional: transform values and leave the original list",
   "Declarative: state the result, as in SQL"],
  "He built the four pictures one after another so they would not collapse into the language name.",
  "Python can be used in more than one of these ways. The organization of the solution decides.",
  "Lecture Nov 11",
  "A Shift with availableSpots() is the object-oriented picture.")

od("w9", "domain-objects",
  "Put the CSV work for one sensor-month in order.",
  ["Take only that sensor’s rows for that month",
   "Drop blank and negative readings",
   "Average the accepted readings",
   "Save that average without mixing in another sensor"],
  "The average is meaningless until the group is isolated and the rejected readings are gone.",
  "6, blank, -3, and 18 leave 6 and 18, whose average is 12.",
  "Prof study notes, W9 p.5",
  "Do not count the rejected readings as zero.")

od("w9", "lang-concepts",
  "Put the path from a volunteer’s sentence to a running sign-up rule in order.",
  ["Hear the human goal: reserve a place if the shift has room",
   "Write the program rule: check capacity before adding",
   "Choose the language from where the page runs",
   "Test a full shift and confirm the count does not grow"],
  "The sentence is not yet the rule, and the rule is not yet proved.",
  "Design sits between the requirement and the code.",
  "Lecture Nov 13",
  "JavaScript is the browser fit for the click. The invariant is still volunteer count <= capacity.")

ma("w9", "paradigms",
  "Match each of his classroom pictures to the paradigm.",
  [["A volunteer stored as a row, read by a separate function", "Procedural"],
   ["A Shift that stores capacity and offers addVolunteer()", "Object-oriented"],
   ["Filter and average without changing the original list", "Functional"],
   ["A SQL query that states the result and not the control steps", "Declarative"]],
  "Match the picture, not the programming language’s name.",
  "Java, C#, and Python can support objects. SQL was the declarative example.",
  "Lecture Nov 11",
  "The study notes use the same four organizing ideas.")

ma("w9", "lang-choice",
  "Match the job he named to the language he recommended.",
  [["A browser page that updates as soon as the student clicks", "JavaScript"],
   ["A local script that reads CSV rows and writes a summary", "Python"],
   ["A Windows desktop inventory screen", "C#"],
   ["A native iPhone app", "Swift"]],
  "The place the code runs is the deciding factor.",
  "HTML and CSS sit beside JavaScript. They are not the behaviour.",
  "Lecture Nov 11",
  "He called these fits for the stated job, not exclusive laws.")

ma("w9", "domain-objects",
  "Match each sign-up idea to its role.",
  [["Saturday welcome desk from 10 to 11", "One shift instance"],
   ["Capacity and the volunteer count", "State the object must remember"],
   ["availableSpots() and addVolunteer()", "Behaviours that use that state"],
   ["Volunteer count <= capacity", "The invariant"]],
  "The example, the fields, the methods, and the rule are different.",
  "Favourite music is not state this app needs.",
  "Lecture Nov 13",
  "A full shift rejects the next sign-up and leaves the count unchanged.")

ma("w9", "lang-concepts",
  "Match the term to the question he used.",
  [["Requirement", "What must the user be able to do?"],
   ["Human goal", "Reserve a place if the shift has room"],
   ["Program rule", "Check capacity before adding a volunteer"],
   ["Design", "Choose the data, the rules, and the interface"]],
  "The user’s sentence, the computer’s check, and the design are three steps.",
  "A paradigm is not the requirement.",
  "Lecture Nov 13",
  "The study notes put testing after the code, comparing expected and observed results.")

ma("w9", "domain-objects",
  "Match the example to class or object, as he drew it.",
  [["Professor", "A class: a kind of person"],
   ["El Sayed, with a name and a college", "One object of that class"],
   ["Vehicle", "A class"],
   ["One car with a specific plate", "One object, not the model name"]],
  "A model name such as Mazda CX-5 is still a class until you point at one car.",
  "Shift is a class. S24 is an object.",
  "Lecture Nov 11",
  "Tariq was his other example of one professor instance.")

# ----- W10 -----
mc("w10", "sdlc",
  "He defined software engineering, at the start of the Nov 20 class, as:",
  ["A process for producing software: steps, and the techniques used to do them", "Only the code in one file", "The operating system", "A game engine"],
  "A process for producing software: steps, and the techniques used to do them",
  "The process is how the software is built, not only the finished file.",
  "The application for that process is the campus equipment-loan app.",
  "Lecture Nov 20",
  "The eight steps still run from the problem through maintenance.",
  "sdlc")

mc("w10", "scrum",
  "He described a sprint, from industry practice in that lecture, as:",
  ["A fixed period of about two weeks with a chosen objective", "The whole life of the product", "A pull request", "A test case"],
  "A fixed period of about two weeks with a chosen objective",
  "A sprint is timeboxed. In that lecture he gave two weeks as the practical company length.",
  "The study notes define a sprint as a timeboxed period that aims at a usable increment. They do not replace the two-week example he gave in class.",
  "Lecture Nov 20",
  "The pilot sprint’s objective was that students can view and request a laptop.",
  "scrum")

mc("w10", "requirements",
  "Who are the two user groups he named for the laptop-loan app?",
  ["Students who request a laptop, and staff who confirm availability", "Only the Product Owner", "Only the Scrum Master", "Printers and drivers"],
  "Students who request a laptop, and staff who confirm availability",
  "Start by naming who has the problem and who uses the result.",
  "The problem is that students cannot tell which laptops are free for a short loan.",
  "Lecture Nov 20",
  "A functional requirement is the observable behaviour, such as seeing availability. Staff confirmation is another behaviour.")

mc("w10", "scrum",
  "He said the Product Owner is the person who:",
  ["Knows the application, meets the users, and gathers the requirements", "Writes every line of code alone", "Approves their own pull request", "Runs apt update"],
  "Knows the application, meets the users, and gathers the requirements",
  "The Product Owner is accountable for value and for the order of the Product Backlog.",
  "Developers decide how to build. The Scrum Master helps the team and the impediments.",
  "Lecture Nov 20",
  "A new feature’s priority is a Product Owner decision.")

mc("w10", "sdlc",
  "He told the class to link every concept to the application. Which application is the software-engineering one?",
  ["The campus equipment-loan app", "The volunteer shift sign-up", "The museum audio guide", "The Snake console game"],
  "The campus equipment-loan app",
  "If the story is about laptops, stock, and a loan desk, you are in this week.",
  "The sign-up Shift belongs to the languages week.",
  "Lecture Nov 20",
  "Problem: students cannot see which laptops are available.")

mc("w10", "sdlc",
  "He summarized the lifecycle on Nov 20 as which sequence?",
  ["Problem, requirements, analysis, design, build, test, deploy, maintain", "Commit, pull request, merge, retro", "Vertex, raster, fragment, output", "Idea, design document, triangles, UDP"],
  "Problem, requirements, analysis, design, build, test, deploy, maintain",
  "Those are the eight activities. They can overlap and repeat.",
  "Build is implementation. Maintain includes the fixes after release.",
  "Lecture Nov 20",
  "Feedback can send the team back to an earlier activity.",
  "sdlc")

mc("w10", "requirements",
  "A student at home wants a laptop and might waste a trip if the cupboard is empty. Which requirement does that force?",
  ["The student can see current availability before requesting", "The sprint must last two weeks", "The pull request author approves it", "The price is kept at CAD 4"],
  "The student can see current availability before requesting",
  "That is observable behaviour, so it is a functional requirement.",
  "Protected data and accessible screens are quality requirements for the same app.",
  "Lecture Nov 20",
  "Given stock is zero, the page shows Unavailable and blocks the request. That is the acceptance criterion.")

mc("w10", "scrum",
  "He said the team meets during the two weeks and may discover a laptop was already taken. That meeting is closest to:",
  ["The Daily Scrum: inspect progress and adapt the plan", "The Retrospective only", "Merging to main", "A unit test of one method"],
  "The Daily Scrum: inspect progress and adapt the plan",
  "The Daily Scrum looks at progress toward the Sprint Goal.",
  "The Review inspects the increment with stakeholders. The Retrospective inspects teamwork.",
  "Lecture Nov 20",
  "A blocker should become visible. Do not mark the feature Done if the checks fail.")

mc("w10", "github",
  "On Nov 25 he said GitHub’s importance for software development had become 99%, and that a GitHub account was required. What is still true about a pull request?",
  ["Opening it proposes the change. It is not approval and it is not Done", "Opening it merges the branch and closes every board card", "The author approves it", "It replaces the Definition of Done"],
  "Opening it proposes the change. It is not approval and it is not Done",
  "A pull request is a proposal. Done still needs the acceptance criteria and the Definition of Done.",
  "He stressed that the account and the tool matter. The study notes still separate the proposal from the merge.",
  "Lecture Nov 25",
  "After the merge, verify the Issue and the board. The author cannot approve their own pull request.",
  "github", "", "pr-done")

mc("w10", "scrum",
  "The Product Backlog, in his Nov 20 wording, is:",
  ["The ordered list of work still to do for the product", "The two-week plan plus the Sprint Goal only", "The merged code", "The test log"],
  "The ordered list of work still to do for the product",
  "He glossed backlog as the list to do. The Product Owner orders it.",
  "The Sprint Backlog is the goal, the selected items, and the plan for this sprint.",
  "Lecture Nov 20",
  "Staff approval can stay on the Product Backlog while the pilot sprint does availability and requests.",
  "", "", "backlogs")

mc("w10", "sdlc",
  "Analysis, before a new record design, has to answer which question when two spreadsheets disagree?",
  ["Which source is authoritative, and how it is updated", "Which branch name to use", "Which protocol is faster", "Which key frame to draw"],
  "Which source is authoritative, and how it is updated",
  "Analysis discovers what already exists. Design chooses a structure after that.",
  "Do not pick the new database first.",
  "Prof study notes, W10 p.6",
  "Then design a device record and a request record.")

mc("w10", "requirements",
  "“As a student, I want to see available laptops so I can choose one.” What is missing if someone writes only “Create the database by Friday”?",
  ["The user and the benefit. That line hides the value", "The sprint length", "The driver", "The alpha channel"],
  "The user and the benefit. That line hides the value",
  "A user story follows As a user, I want a capability, so that a benefit.",
  "Given, When, Then is the acceptance criterion, not the story pattern.",
  "Software engineering study notes, section 5",
  "The criterion for zero stock is: the page shows Unavailable and the request is blocked.")

mc("w10", "github",
  "A board card moves to Done when the pull request opens. What did the notes require instead?",
  ["Acceptance criteria and the Definition of Done, checked after review", "Any commit", "A branch name", "The Sprint Review being skipped"],
  "Acceptance criteria and the Definition of Done, checked after review",
  "The board should show the real state. Opening a pull request is In Review, not Done.",
  "Merging does not automatically move every Project card.",
  "Prof study notes, W10 p.7",
  "Verify Issue closure and the board after the merge.")

mc("w10", "scrum",
  "A stakeholder adds automated cancellation mid-sprint, and a calendar service goes down. Who does which job?",
  ["The Product Owner orders the new request. The Scrum Master helps with the impediment. Developers adapt the plan", "The Scrum Master orders the backlog", "Developers cancel the sprint by themselves", "The pull request author approves both"],
  "The Product Owner orders the new request. The Scrum Master helps with the impediment. Developers adapt the plan",
  "Value and order, impediments, and the sprint plan are three accountabilities.",
  "Do not mark the new feature Done if its checks fail.",
  "Software engineering study notes, section 8",
  "Make the blocker visible.")

mc("w10", "sdlc",
  "Waterfall, as the notes contrast it with Agile, is the better emphasis when:",
  ["Needs are relatively stable and ordered phase deliverables matter", "The team wants no design and no tests", "Every day must change the requirements", "There is no release"],
  "Needs are relatively stable and ordered phase deliverables matter",
  "Agile delivers small usable increments and adapts to feedback.",
  "Both still need analysis, design, tests, documentation, and release.",
  "Prof study notes, W10 p.6",
  "The loan app can show availability in one increment and requests in the next. That is the Agile picture.")

mc("w10", "requirements",
  "Given a fully booked workshop, when another student tries to register, then the count stays unchanged. This sentence is:",
  ["An acceptance criterion", "A user story", "A commit message", "A driver"],
  "An acceptance criterion",
  "Given, When, Then is a checkable condition.",
  "The story would name the user, the capability, and the benefit.",
  "Prof study notes, W10 p.6",
  "The same shape is used for zero laptop stock.")

mc("w10", "github",
  "“Closes #1” in a pull request, in the study notes, means:",
  ["The linked Issue can close when the pull request is merged into the default branch", "The Issue is deleted the moment the pull request opens", "The repository is closed", "The author has approved the pull request"],
  "The linked Issue can close when the pull request is merged into the default branch",
  "The keyword links the code to the work. The close happens after the merge, under GitHub’s conditions.",
  "You still verify the board. A merge does not move every card by itself.",
  "Software engineering study notes, section 7",
  "The author cannot approve their own pull request.")

mc("w10", "scrum",
  "He said not to focus on a company-wide quarterly planning event. The course focus is:",
  ["One team: Product Owner, Scrum Master, and Developers", "Only the GitHub bill", "The graphics pipeline", "The printer driver"],
  "One team: Product Owner, Scrum Master, and Developers",
  "He set aside a larger planning ceremony and kept the overview to one development team.",
  "The three accountabilities stay the same whether or not the team uses GitHub.",
  "Lecture Nov 20",
  "GitHub is a tool. Scrum does not require it. The notes still teach the flow.")

mc("w10", "sdlc",
  "Maintenance, after the loan app is in the pilot, includes:",
  ["Fixing defects and improving the software, then retesting", "Only keeping a server switched on", "Deleting the Product Backlog", "Skipping the acceptance checks"],
  "Fixing defects and improving the software, then retesting",
  "Maintenance is care after release, not merely uptime.",
  "Record a bug as a new backlog item and test the correction.",
  "Software engineering study notes, section 2",
  "The lecture’s last step was: ask the users what still fails, then maintain.")

mc("w10", "requirements",
  "Quality, for the loan app, is illustrated by which constraint?",
  ["Accessible screens and protected student data", "A student can submit a request", "Staff can approve a request", "The sprint is two weeks"],
  "Accessible screens and protected student data",
  "Quality constrains accessibility, privacy, responsiveness, or reliability.",
  "Seeing stock and submitting a request are functional.",
  "Prof study notes, W10 p.6",
  "Both kinds need a check you can perform.")

od("w10", "sdlc",
  "Put the loan-app story he told in order.",
  ["Students cannot tell which laptops are free",
   "Write the requirement that availability is visible before a request",
   "Build a small pilot that shows availability and accepts a request",
   "Maintain it when users report what still fails"],
  "The problem comes before the requirement, and the pilot comes before the care.",
  "Analysis and design sit between the requirement and the build. This four-step slice keeps his narrative.",
  "Lecture Nov 20",
  "Staff confirmation can be a later increment.")

od("w10", "scrum",
  "Put one sprint, as he described the two-week rhythm, in order.",
  ["Choose the sprint objective, such as view and request a laptop",
   "Do the selected work during the sprint",
   "Inspect the increment with the people who will use it",
   "Look at how the team worked and pick one improvement"],
  "The objective comes first. The product inspection comes before the process improvement.",
  "The Daily Scrum happens during the work. The Review is the increment. The Retrospective is the teamwork.",
  "Lecture Nov 20",
  "The study notes name those events Sprint Planning, Sprint Review, and Retrospective.")

od("w10", "github",
  "Put a GitHub change in the order the notes insist on, including the gate after the merge.",
  ["An Issue records the work and the acceptance criteria",
   "A feature branch is created from main, then the change is committed",
   "A pull request proposes the change and a reviewer who is not the author checks it",
   "After the merge, verify the Issue and the board before calling it Done"],
  "The proposal is not the merge, and the merge is not automatically Done.",
  "He told the class the tool matters. The notes still keep the quality gate.",
  "Prof study notes, W10 p.7",
  "Delete the merged feature branch if that cleanup is appropriate. Do not delete main.")

od("w10", "requirements",
  "Put a story through to a test.",
  ["Name the student and the benefit of seeing a free laptop",
   "Write the story in the As a / I want / so that shape",
   "Write Given stock is zero, When the page opens, Then the request is blocked",
   "Run that criterion as a test before calling the work Done"],
  "The criterion makes the story checkable. Done uses that check.",
  "“Create the database by Friday” skips the user.",
  "Software engineering study notes, section 5",
  "A quality requirement, such as an accessible screen, needs its own check.")

od("w10", "scrum",
  "A new request and a down dependency arrive together. Put the responses in order of accountability, as the notes separate them.",
  ["Make the blocker visible",
   "The Scrum Master helps address the impediment",
   "The Product Owner orders the new request on the Product Backlog",
   "Developers adapt the sprint plan and protect the Sprint Goal"],
  "The impediment, the product order, and the implementation plan are different jobs.",
  "Do not mark the feature Done while its checks fail.",
  "Software engineering study notes, section 8",
  "The room-booking scenario uses the same split.")

od("w10", "sdlc",
  "Put analysis and design in the only order the notes allow when the records disagree.",
  ["Find who has the problem",
   "Write what behaviour and quality are required",
   "Find the authoritative source and the update procedure",
   "Then design the records and the screens"],
  "Design selects a structure after analysis knows what must be respected.",
  "Implementation comes after that design.",
  "Prof study notes, W10 p.6",
  "Confirm the design with a real user before coding.")

ma("w10", "scrum",
  "Match the person to the job he assigned in the Nov 20 summary.",
  [["Product Owner", "Orders the Product Backlog and is accountable for value"],
   ["Scrum Master", "Helps the team use Scrum and addresses impediments"],
   ["Developers", "Plan the sprint work and create a usable increment"],
   ["Sprint", "A fixed period, about two weeks in his industry example, with one objective"]],
  "The three accountabilities are not the sprint itself.",
  "A tester’s job title does not replace these accountabilities.",
  "Lecture Nov 20",
  "Done still means the acceptance criteria and the Definition of Done.")

ma("w10", "requirements",
  "Match each loan-app sentence to what it is.",
  [["Students cannot tell which laptops are free", "The problem"],
   ["A student can see availability before requesting", "A functional requirement"],
   ["Accessible screens and protected student data", "A quality requirement"],
   ["Given stock is 0, the page shows Unavailable and blocks the request", "An acceptance criterion"]],
  "The problem, the behaviour, the quality constraint, and the check are different.",
  "A user story would add the so-that benefit.",
  "Prof study notes, W10 p.6",
  "Both the functional and the quality requirement should be verifiable.")

ma("w10", "github",
  "Match the GitHub moment to the board column.",
  [["Selected, not started", "Todo"],
   ["Coding has started", "In Progress"],
   ["A pull request is waiting for review", "In Review"],
   ["Acceptance criteria and the Definition of Done are met", "Done"]],
  "The column follows the real state.",
  "Opening the pull request is not Done. The author cannot approve it.",
  "Software engineering study notes, section 7",
  "After the merge, look at the board. It may not have moved by itself.")

ma("w10", "sdlc",
  "Match the loan-app increment to its place in the lecture’s sequence.",
  [["Show which models are free", "The first usable slice"],
   ["Let a student request an available laptop", "The next slice"],
   ["Add staff confirmation and clearer errors", "A later slice"],
   ["Use the pilot feedback to reorder later work", "What the team does with what it learned"]],
  "Each slice should be usable. Feedback then changes what is next.",
  "Waterfall would instead emphasize finishing ordered phases when needs are stable.",
  "Software engineering lecture, slide 10",
  "Both approaches still need design, tests, documentation, and release.")

ma("w10", "scrum",
  "Match the event to the question it answers.",
  [["Sprint Planning", "Why this sprint matters, what is selected, and how to deliver it"],
   ["Daily Scrum", "Are we moving toward the Sprint Goal, and does the plan change?"],
   ["Sprint Review", "What do stakeholders see in the increment?"],
   ["Retrospective", "What teamwork change will we try next?"]],
  "The Review is the product. The Retrospective is how the team worked.",
  "Delayed reviews, as a teamwork problem, belong in the Retrospective.",
  "Prof study notes, W10 p.7",
  "Planning produces the Sprint Goal, the selected items, and the plan.")

# ----- W11 -----
mc("w11", "oop-model",
  "He defined object-oriented programming as organizing a design around:",
  ["Kinds of things that have state and behaviour", "One long procedure with no data", "Only the screens", "Package metadata"],
  "Kinds of things that have state and behaviour",
  "The application is broken into objects. Each object has state and behaviour.",
  "A class is the kind. An object is one real instance.",
  "Lecture Nov 27",
  "Charger is the class. C12 at 80% and Available is the object.",
  "class-object", "", "class-object")

mc("w11", "oop-model",
  "He said a class is not El Sayed, and a charger class is not charger number one. What is the class?",
  ["The reusable definition of the attributes and the behaviours", "One specific charger", "The test result", "The price at purchase"],
  "The reusable definition of the attributes and the behaviours",
  "The class is the kind. The object is one example of that kind.",
  "Professor is a class. El Sayed is an object. Charger is a class. C12 is an object.",
  "Lecture Nov 27",
  "He said the difference between class and object was very important.")

mc("w11", "oop-model",
  "A loan, in that lecture, can represent something that is not a physical charger. What was his point?",
  ["An object can be a record of a process, such as a loan, as well as a physical thing", "Only physical devices can be objects", "A loan is a paradigm", "A loan is the operating system"],
  "An object can be a record of a process, such as a loan, as well as a physical thing",
  "The loan class has its own id, the student id, the charger id, and the due time.",
  "The charger class has id, battery, and status. They are different kinds.",
  "Lecture Nov 27",
  "Dave was his example of one student object. A loan object points at a student and a charger.")

mc("w11", "trace-rules",
  "Responsibility, as he assigned it to the charger, means:",
  ["The charger object checks whether it is ready to be loaned", "Any code may set the status", "The screen stores the battery", "The price is historical"],
  "The charger object checks whether it is ready to be loaned",
  "Give the object the behaviour that protects its own state.",
  "loanOut() or isReady() checks Available and the battery before the status changes.",
  "Lecture Nov 27",
  "That grouping is encapsulation. Leaving out the sticker is abstraction.")

mc("w11", "testing",
  "He said a defect exists when:",
  ["The observed result violates the requirement", "The code looks uneven", "A test has not been written", "The class name is long"],
  "The observed result violates the requirement",
  "The test does not ask whether the code looks elegant. It asks whether the outcome matches the requirement.",
  "Write the expected result before you run the test.",
  "Lecture Nov 27",
  "After the repair, repeat that same case. That repeat is the regression test.")

mc("w11", "trace-rules",
  "C12 is Available at 80%. C13 is Available at 20%. C14 is Available at 50%. C12 is already On Loan at 80%. Which one fails only because of availability?",
  ["C12 already On Loan at 80%", "C13 at 20%", "C14 at 50%", "C12 Available at 80%"],
  "C12 already On Loan at 80%",
  "Read the start state. A high battery does not override On Loan.",
  "C13 fails the 50% battery rule. C14 passes because at least 50% includes 50. Available C12 at 80% passes.",
  "OOP study notes, section 3",
  "A rejection changes no loan and no charger status.")

mc("w11", "trace-rules",
  "The museum rule is at least 60% and available. Which start state fails the charge rule and must change nothing?",
  ["Available at 59%", "Available at 60%", "Available at 68%", "A guide that is In Use is a different failed condition"],
  "Available at 59%",
  "59% is below at least 60%. A failed request changes neither the guide nor the lending record.",
  "60% passes the threshold when the other conditions hold. Already In Use fails availability even at 68%.",
  "Prof study notes, W11 p.8",
  "Test 59, 60, and a clearly higher value, with availability held valid, then vary availability separately.")

mc("w11", "history-price",
  "Three folders were bought at CAD 4. The catalogue is now CAD 5. What does the completed purchase still show, and why?",
  ["CAD 4 each, CAD 12 total, because the purchase keeps the price at completion", "CAD 5 each, because the catalogue is the purchase", "The purchase is deleted", "CAD 4.50"],
  "CAD 4 each, CAD 12 total, because the purchase keeps the price at completion",
  "SupplyItem holds the current price. PurchaseEntry holds the unit price at completion.",
  "3 times 4 is 12. The later catalogue price does not rewrite the purchase.",
  "Prof study notes, W11 p.10",
  "The same split is the OrderLine price in Campus Cart.")

mc("w11", "history-price",
  "A stationery request checked the quantity when the item was added. Before completion the stock falls. What must happen?",
  ["Check the whole request again. One failure means no purchase and no stock change", "Keep the first check and reduce stock anyway", "Create a purchase for the lines that still pass", "Let stock go negative"],
  "Check the whole request again. One failure means no purchase and no stock change",
  "Adding the item does not reserve stock. Completion is all-or-nothing.",
  "Campus Cart uses the same rule at checkout.",
  "Prof study notes, W11 p.10",
  "An earlier check does not guarantee the later operation.")

mc("w11", "testing",
  "He told the class the W11 exercise answers live in the study notes. What case do those notes use for the quiz?",
  ["Campus Cart: cart lines do not reserve stock, and a failed checkout changes nothing", "The museum guide at 60%", "The Snake game", "The apt install sequence"],
  "Campus Cart: cart lines do not reserve stock, and a failed checkout changes nothing",
  "The charger loan is the teaching example. Campus Cart is the separate quiz case in the notes.",
  "Payment and delivery are out of scope in that case.",
  "Lecture Nov 27",
  "OrderLine stores the unit price at purchase so a later catalogue change does not change the old order.")

mc("w11", "oop-model",
  "An underscore at the start of a Python field was discussed as privacy. What did the notes decide?",
  ["A naming convention alone does not enforce privacy", "The underscore makes the field private in every language", "The underscore deletes the field", "The underscore is an invariant"],
  "A naming convention alone does not enforce privacy",
  "Encapsulation is the operation that checks the rule, not a punctuation mark.",
  "loanOut() must check availability and charge before it changes status.",
  "OOP study notes, section 5",
  "Abstraction is the separate choice to omit the sticker unless a requirement uses it.",
  "", "", "medium")

mc("w11", "testing",
  "A unit test of canLend() and an integration test of the lending record plus the guide status differ because:",
  ["The unit test can pass while the two stored updates still disagree", "They are the same test", "The integration test ignores the requirement", "The unit test proves every future case"],
  "The unit test can pass while the two stored updates still disagree",
  "Unit is one method. Integration is the cooperating parts.",
  "Passing either test is evidence for that case, not proof of every behaviour.",
  "Prof study notes, W11 p.9",
  "A boundary test moves 59, 60, and a high value. A regression test repeats the old failure after the fix.")

mc("w11", "trace-rules",
  "Both conditions must hold for the charger. Which pair is the pass rule?",
  ["Status Available and battery at least 50%", "Battery at least 50% even when the status is On Loan", "Any existing charger id", "A battery of 20% if the student is known"],
  "Status Available and battery at least 50%",
  "Check every condition before you change stored state.",
  "Success creates a loan due two hours later and marks the charger On Loan.",
  "OOP study notes, section 1",
  "The museum pass rule is different: Available and at least 60% charge.")

mc("w11", "oop-model",
  "He said objects collaborate. In the charger model, what does the loan store so the two objects stay connected?",
  ["The charger id, on the loan", "The charger’s sticker colour", "The catalogue price", "A second active loan"],
  "The charger id, on the loan",
  "The loan refers to the charger. It does not become the charger.",
  "One charger may have many past loans and at most one active loan.",
  "Lecture Nov 27",
  "Create the loan and mark the charger together, only after every check passes.")

mc("w11", "testing",
  "Write the expected result after you see the program’s output. What does that habit hide?",
  ["A defect, because the expected result has been changed to match the bug", "Nothing, because observed results are the requirement", "The class diagram", "The sprint goal"],
  "A defect, because the expected result has been changed to match the bug",
  "Write the expected result before the run.",
  "A defect is a mismatch with the agreed requirement.",
  "Prof study notes, W11 p.9",
  "Then compare. If they differ, repair, and repeat that case.")

mc("w11", "history-price",
  "Product stock in Campus Cart is never negative. A checkout fails one line. What are stock and the Order allowed to do?",
  ["Neither changes", "Stock goes negative for that line", "An Order is created for the other lines", "The cart reserves the failed line"],
  "Neither changes",
  "Checkout is all-or-nothing.",
  "Adding to the cart checked stock and reserved nothing, which is why checkout must check again.",
  "OOP study notes, section 7",
  "A successful checkout records the price at that moment and reduces stock together.")

mc("w11", "oop-model",
  "Pseudocode for the charger rule does not run. What has to exist before a test can observe a result?",
  ["Source code that implements the plan", "Another copy of the pseudocode", "A pull request", "A storyboard"],
  "Source code that implements the plan",
  "Pseudocode describes the logic without one language’s syntax. It does not run by itself.",
  "The algorithm is the finite ordered procedure. The requirement is the allowed behaviour.",
  "OOP study notes, section 2",
  "The safe order is: all checks, then the loan and the status change together.")

mc("w11", "trace-rules",
  "M8 has many past lending records and none of them is active. Charge is 68% and the guide is available. What do the past records decide?",
  ["Nothing about this request. Past use does not block a new loan when none is active", "The request is rejected because history exists", "Two active loans are allowed", "The charge is ignored"],
  "Nothing about this request. Past use does not block a new loan when none is active",
  "The invariant is one active lending record, not zero history.",
  "If one record is already active, the same 68% is not enough.",
  "Prof study notes, W11 p.9",
  "Success creates the LendingRecord and sets In Use together.")

mc("w11", "testing",
  "Keep availability valid and move the museum charge through 59, 60, and 68. What kind of test is that?",
  ["A boundary test of the 60% rule", "An integration test of the audio hardware", "A regression test of a storyboard", "A unit test of the purchase price"],
  "A boundary test of the 60% rule",
  "A boundary test uses values at and near the decision limit, with the other conditions held still.",
  "Then vary availability in a separate case.",
  "Prof study notes, W11 p.8",
  "The charger boundary is 49, 50, and 80, not 59 and 60.")

mc("w11", "oop-model",
  "Dave is one student. A class named Student would be justified only when:",
  ["A requirement needs student state or behaviour beyond an id stored on the loan", "Every noun in the sentence becomes a class", "The battery is 80%", "The price changes"],
  "A requirement needs student state or behaviour beyond an id stored on the loan",
  "Underline nouns, then keep those with identity, state, lifecycle, or behaviour.",
  "In the small charger model the student id can live on the loan.",
  "OOP study notes, section 4",
  "Battery percentage is an attribute, not its own object, in that model.")

od("w11", "trace-rules",
  "Put a successful museum loan in order.",
  ["Locate guide M8 and record that it is Available at 68%",
   "Check available and at least 60%",
   "Create the LendingRecord and set In Use together",
   "Return success"],
  "Both changes happen only after every condition holds.",
  "A failed check returns the reason and leaves the stored state as it was.",
  "Prof study notes, W11 p.8",
  "Already In Use at 68% stops at the check.")

od("w11", "testing",
  "Put a defect through to regression evidence.",
  ["Write the expected result before the run",
   "Observe a result that breaks the requirement",
   "Repair the code",
   "Repeat that same case"],
  "The expected result is fixed first, so the mismatch is real.",
  "The repeat is the regression test. It is evidence for that case only.",
  "Prof study notes, W11 p.9",
  "He defined a defect as an observed result that violates the requirement.")

od("w11", "history-price",
  "Put a stationery purchase that must keep CAD 4 in order.",
  ["Add the folders. Quantity is checked and nothing is reserved",
   "The catalogue price is still the current price on SupplyItem",
   "Completion rechecks every line and, if all pass, records CAD 4 and reduces stock together",
   "A later catalogue price of CAD 5 leaves the purchase at CAD 4"],
  "The historical price is written at completion, not updated from the catalogue afterward.",
  "If any line fails at completion, no purchase and no stock change.",
  "Prof study notes, W11 p.10",
  "3 times CAD 4 is CAD 12.")

od("w11", "trace-rules",
  "Put the charger checks in the safe order.",
  ["Find the charger or reject",
   "Reject unless the student id is valid and the status is Available",
   "Reject unless the battery is at least 50%",
   "Create the two-hour loan and mark On Loan as one success"],
  "No stored change happens before the last step.",
  "C14 at exactly 50% passes the battery check. C13 at 20% does not.",
  "OOP study notes, section 3",
  "Return the confirmation only after that combined update.")

od("w11", "oop-model",
  "Put his class-and-object explanation in order.",
  ["Name the kind, such as Charger or Professor",
   "List the state and the behaviour that every one of that kind has",
   "Create one instance, such as C12 or El Sayed, with its own values",
   "Give that instance the behaviour that protects its own state"],
  "The kind comes before the example, and the behaviour stays with the state.",
  "Mazda CX-5 is still a kind. One plate is an instance.",
  "Lecture Nov 27",
  "The loan is a second kind, connected by the charger id.")

od("w11", "testing",
  "Put the museum tests in an order that isolates one rule at a time.",
  ["Hold the guide Available",
   "Try 59% and expect no change",
   "Try 60% and a higher charge as successes",
   "Then make the guide In Use and expect a reject even at a high charge"],
  "Change one condition at a time or you will not know which rule failed.",
  "59, 60, and a high value are the boundary set. The In Use case is the availability case.",
  "Prof study notes, W11 p.8",
  "An integration test then checks that the record and the status change together.")

ma("w11", "oop-model",
  "Match his example to class or object.",
  [["Charger", "The charger kind, a class"],
   ["C12 at 80% and Available", "One charger, an object"],
   ["Professor", "The professor kind, a class"],
   ["El Sayed", "One professor, an object"]],
  "The kind and the one real instance are different.",
  "batteryPercent is an attribute of the charger, not a second object in the small model.",
  "Lecture Nov 27",
  "Dave was one student object in the same explanation.")

ma("w11", "testing",
  "Match the test to the question it can answer.",
  [["isReady() or canLend() alone", "Does this one method apply the rule?"],
   ["Loan record and charger status together", "Do the cooperating updates agree?"],
   ["49, 50, and 80, or 59, 60, and 68", "What happens at the decision limit?"],
   ["The old failure, run again after the repair", "Does that defect stay fixed?"]],
  "Unit, integration, boundary, and regression answer different questions.",
  "None of them proves every possible behaviour.",
  "Prof study notes, W11 p.9",
  "Use 50% for the charger and 60% for the museum. Do not swap the thresholds.")

ma("w11", "history-price",
  "Match the price fact to the record.",
  [["Current catalogue price", "SupplyItem"],
   ["CAD 4 stored when the folders were bought", "PurchaseEntry"],
   ["A pending line that did not reserve stock", "RequestEntry"],
   ["The completed request as a whole", "Purchase"]],
  "The current price and the historical price are not the same field.",
  "Campus Cart uses Product and OrderLine for the same split.",
  "Prof study notes, W11 p.10",
  "One failed line at completion blocks the whole purchase.")

ma("w11", "trace-rules",
  "Match the start state to the result.",
  [["Available charger at 49%", "Reject, no loan, status unchanged"],
   ["Available charger at 50%", "Approve, because at least 50% includes 50"],
   ["Available guide at 59%", "Reject, no lending record, status unchanged"],
   ["Available guide at 60% with every other condition valid", "Approve"]],
  "Read the threshold in the question before you apply it.",
  "On Loan or In Use fails even when the charge is high.",
  "Prof study notes, W11 pp.8–9",
  "Success updates the record and the status together.")

ma("w11", "oop-model",
  "Match the idea to the charger example.",
  [["Encapsulation", "loanOut() checks the rules before it changes status"],
   ["Abstraction", "Omit the sticker unless a requirement uses it"],
   ["Invariant", "At most one active loan"],
   ["Pseudocode", "The plan, written without one language’s syntax, which does not run by itself"]],
  "Protecting the rule, choosing the relevant details, the rule that must stay true, and the plan are different.",
  "An underscore is not encapsulation.",
  "OOP study notes, sections 2 and 5",
  "The museum invariant is one active lending record.")

ma("w11", "testing",
  "Match the Campus Cart event to the stored result.",
  [["Add a line while stock is sufficient", "Stock is checked and not reserved"],
   ["Stock falls before checkout", "The cart does not protect the earlier check"],
   ["One line fails at checkout", "No Order, and no stock change"],
   ["Checkout succeeds and the catalogue later changes", "The OrderLine keeps the purchase price"]],
  "The cart is an intention until a successful checkout.",
  "Payment and delivery are out of scope.",
  "OOP study notes, sections 7 and 8",
  "The stationery request uses the same all-or-nothing completion.")

# ----- W12 -----
mc("w12", "pipeline",
  "He told the class to pay attention at the point that explains rendering. Rendering, in the notes, is:",
  ["Projecting the 3D scene to a flat image and deciding pixel colours", "Building the mesh only", "The storyboard", "The physics of a falling ball"],
  "Projecting the 3D scene to a flat image and deciding pixel colours",
  "Modeling constructs the scene. Displaying presents the image or stores it.",
  "He flagged rendering because the pipeline’s job is that conversion.",
  "Lecture Dec 4",
  "The four stages are vertex processing, rasterization, fragment processing, and output merging.",
  "pipeline", "", "model-render")

mc("w12", "geometry",
  "WebGL, in the lecture, points x, y, and z which way?",
  ["x right, y up, z out of the screen", "x up, y right, z into the screen", "x into the screen, y down, z left", "There is no z axis"],
  "x right, y up, z out of the screen",
  "That is the right-hand system on the slide.",
  "Do not swap y and z. Up is y. Toward the viewer is z.",
  "Prof study notes, W12 p.11",
  "A vertex position is an x, y, z triple in that system.")

mc("w12", "geometry",
  "A cube in the lecture has how many vertices and faces?",
  ["8 vertices and 6 faces", "6 vertices and 8 faces", "4 vertices and 4 faces", "1 vertex and 6 faces"],
  "8 vertices and 6 faces",
  "A vertex is a point. A face is a plane between vertices.",
  "Each of those faces is built from 4 vertices in the slide’s example.",
  "Computer graphics lecture, slide 6",
  "The mesh is the shape. A texture is the material.")

mc("w12", "pipeline",
  "Rasterization produces fragments. The lecture defines a fragment as:",
  ["A 3D projection of a pixel", "A point already on the 2D screen grid", "A key frame", "A joint angle"],
  "A 3D projection of a pixel",
  "A pixel is the point on the 2D grid. A fragment is not yet that screen point.",
  "Fragment processing then prepares appearance, including texture.",
  "Computer graphics lecture, slide 16",
  "Output merging produces the final screen result.")

mc("w12", "light",
  "Smooth-surface reflection and a Phong “point of light like a bulb” both use the word specular. Which question decides the answer?",
  ["Whether the question is about the bounce off a smooth surface, or about the Phong light type", "They are always the same choice", "Specular always means the sun", "Specular means refraction"],
  "Whether the question is about the bounce off a smooth surface, or about the Phong light type",
  "In the notes, specular reflection is the smooth-surface highlight. On the Phong slide, specular is a point of light like a bulb.",
  "Diffuse reflection scatters. Phong diffuse is a distant light like the sun.",
  "Prof study notes, W12 p.12",
  "Read the wording of the question before you pick.",
  "", "", "specular-diffuse")

mc("w12", "animation",
  "A character’s arm is posed with joints, and the parcel it releases then falls. Which approach does which motion?",
  ["Kinematics for the arm, dynamics for the fall", "Dynamics for the arm, kinematics for the fall", "Both are in-betweening", "Both are texture filtering"],
  "Kinematics for the arm, dynamics for the fall",
  "Kinematics uses joints and appendages. Dynamics uses physical laws.",
  "Avars and motion capture sit with kinematics on the slide.",
  "Prof study notes, W12 p.12",
  "The frames between the arm’s key poses are in-betweening, which is not the physics.",
  "motion", "", "dynamics-kinematics")

mc("w12", "animation",
  "The storyboard is easy to confuse with the finished frames. The notes say a storyboard is:",
  ["Sketches that summarize the whole animation, not the final rendered frames", "Every pixel of the finished film", "One key frame", "The GPU"],
  "Sketches that summarize the whole animation, not the final rendered frames",
  "Key frames fix selected moments. In-betweening fills the gaps. Viewing the sequence comes last.",
  "Plan the storyboard before you fill the gaps.",
  "Prof study notes, W12 p.12",
  "A frame is one image in that sequence.")

mc("w12", "light",
  "Texture wrapping and texture filtering are both used while a fragment is prepared. Which is which?",
  ["Wrapping repeats the image. Filtering minifies or magnifies when the resolutions differ", "Filtering repeats the image. Wrapping changes the resolution", "Both are physics", "Both are key frames"],
  "Wrapping repeats the image. Filtering minifies or magnifies when the resolutions differ",
  "They solve different texture problems.",
  "Textures are applied in fragment processing.",
  "Prof study notes, W12 p.11",
  "The mesh is the shape. The texture is the surface image.",
  "", "", "wrap-filter")

mc("w12", "light",
  "Ambient light and emissive light are easy to swap. The notes assign them as:",
  ["Ambient is constant light in the scene. Emissive is light the object itself emits", "Emissive is the constant scene light. Ambient is the object’s glow", "Both are refraction", "Both are vertices"],
  "Ambient is constant light in the scene. Emissive is light the object itself emits",
  "The scene’s constant light is not the object’s own glow.",
  "The Phong slide uses the same pair of meanings.",
  "Prof study notes, W12 p.12",
  "Reflection bounces. Refraction passes into or through the surface.",
  "", "", "ambient-emissive")

mc("w12", "pipeline",
  "The GPU, on the lecture slide, can be programmed for work that is not graphics. It still also:",
  ["Speeds the graphics calculations. The graphics card is on the computer’s bus", "Replaces the model", "Is the storyboard", "Schedules CPU threads"],
  "Speeds the graphics calculations. The graphics card is on the computer’s bus",
  "The GPU accelerates graphics and can do non-graphics work.",
  "It is not the operating-system scheduler.",
  "Computer graphics lecture, slide 17",
  "Rendering still means turning the scene into pixel colours.",
  "", "", "medium")

mc("w12", "geometry",
  "RGBA values on the vertex slide run from 0.0 to 1.0. Alpha stores:",
  ["Transparency", "The joint angle", "The frame number", "Ambient light"],
  "Transparency",
  "R, G, and B are the colour channels. A is transparency.",
  "A normal is direction, not alpha.",
  "Computer graphics lecture, slide 5",
  "A texture is a 2D image on the surface, separate from the RGBA colour.")

mc("w12", "pipeline",
  "Vertex processing, rasterization, fragment processing, output merging. What does the third stage add that the first does not?",
  ["Appearance, including texture", "The original vertices", "The storyboard", "The physical law for a fall"],
  "Appearance, including texture",
  "Fragment processing prepares appearance. Vertex processing works on vertices.",
  "Rasterization, between them, produces fragments from primitives.",
  "Prof study notes, W12 p.11",
  "Output merging then produces the pixels.")

mc("w12", "animation",
  "An animator sets a start pose and an end pose and then fills the frames between them. Name the two jobs.",
  ["The poses are key frames. The fill is in-betweening", "The poses are the storyboard. The fill is dynamics", "The poses are fragments. The fill is filtering", "The poses are pixels. The fill is refraction"],
  "The poses are key frames. The fill is in-betweening",
  "A key frame is a specified moment. In-betweening produces the frames between those moments.",
  "The storyboard is the plan of the whole sequence, made before that fill.",
  "Prof study notes, W12 p.12",
  "If the character drops a ball, the ball’s path is dynamics.")

mc("w12", "geometry",
  "2D graphics and 3D graphics, on the first graphics slides, differ as:",
  ["2D manipulates flat images. 3D represents width, height, and depth", "2D always uses triangles. 3D never does", "They are the same pipeline stage", "2D is dynamics and 3D is kinematics"],
  "2D manipulates flat images. 3D represents width, height, and depth",
  "A 3D object can be rotated and seen from different angles. Rendering still makes a flat image.",
  "The game lecture uses sequential pictures for 2D games and triangles for 3D games.",
  "Computer graphics lecture, slide 3",
  "A vertex is a point in the 3D space.")

mc("w12", "light",
  "Light passes into the surface instead of bouncing off it. The notes call that:",
  ["Refraction", "Specular reflection", "Diffuse reflection", "In-betweening"],
  "Refraction",
  "Reflection sends light back. Refraction lets it pass into or through.",
  "Smooth reflection is specular. Scattered reflection is diffuse.",
  "Prof study notes, W12 p.12",
  "Emissive light is light the object emits, which is neither bounce nor pass-through.")

mc("w12", "pipeline",
  "Displaying, as distinct from rendering, includes:",
  ["Showing the image in real time, as in a game, or storing it, as in a motion picture", "Building the mesh", "Writing the storyboard", "Choosing TCP"],
  "Showing the image in real time, as in a game, or storing it, as in a motion picture",
  "Rendering has already decided the pixel colours. Displaying presents or stores that result.",
  "Modeling is the earlier construction of the scene.",
  "Computer graphics lecture, slide 7",
  "A GPU can speed the calculations that rendering needs.")

mc("w12", "geometry",
  "Position, colour, normal, and texture are four attributes of a vertex. The normal is:",
  ["The direction the vertex or surface faces", "The x, y, z location", "Transparency", "A 2D image"],
  "The direction the vertex or surface faces",
  "Position is location. Colour is RGBA. Texture is the decorative image.",
  "Do not answer “location” when the question says normal.",
  "Prof study notes, W12 p.11",
  "The mesh connects vertices into faces. Material is the texture.")

mc("w12", "animation",
  "Kinematics on the slide is listed with avars and motion capture. Those belong with:",
  ["Joints and appendages, not with the laws used for a falling object", "Dynamics", "Output merging", "Refraction"],
  "Joints and appendages, not with the laws used for a falling object",
  "Dynamics applies physical laws. Kinematics applies joints and appendages.",
  "Motion capture is not a decision-making technique from the game week.",
  "Computer graphics lecture, slide 21",
  "A dropped ball is the dynamics example.")

od("w12", "pipeline",
  "Put one triangle through the four stages.",
  ["Vertex processing works on the vertices",
   "Rasterization produces fragments from the primitives",
   "Fragment processing prepares colour and texture",
   "Output merging produces the pixels"],
  "Each stage needs the previous stage’s result.",
  "The data progression is vertices, primitives, fragments, processed fragments, pixels.",
  "Prof study notes, W12 p.11",
  "Textures are applied in the fragment stage, not in modeling.")

od("w12", "animation",
  "Put the animation plan in order.",
  ["Sketch the storyboard of the whole action",
   "Set key frames at the important times",
   "Produce the in-between frames",
   "View the sequence"],
  "The plan comes before the gaps are filled.",
  "The storyboard is not the finished set of rendered frames.",
  "Prof study notes, W12 p.12",
  "Joint positions of an arm are a kinematics question, asked separately.")

od("w12", "light",
  "Put the appearance work in the order the pipeline forces.",
  ["The mesh already describes the shape",
   "Fragment processing starts on the fragments",
   "Wrapping may repeat the texture",
   "Filtering may resize it when the resolutions differ"],
  "Wrapping and filtering adjust a texture. They do not build the mesh.",
  "Both can be needed. They are not substitutes.",
  "Computer graphics lecture, slide 18",
  "Output merging still comes after this appearance work.")

od("w12", "geometry",
  "Put the cube’s construction in the lecture’s order.",
  ["A vertex is a point with a position",
   "A face is a plane between vertices",
   "The cube uses 8 vertices and 6 faces",
   "A texture can cover that shape as material"],
  "Points come before faces, and material is not the mesh.",
  "Each face in the example uses 4 vertices.",
  "Computer graphics lecture, slides 5 and 6",
  "RGBA on a vertex is colour, including alpha for transparency.")

od("w12", "animation",
  "An arm places a parcel and lets go. Put the explanations in order.",
  ["The storyboard summarizes the action",
   "Key frames fix the arm’s poses",
   "In-betweening fills the frames between those poses",
   "Dynamics, using physical laws, places the parcel after it is released"],
  "Frame planning and the physics of the fall are different jobs.",
  "Kinematics would be the joint method for the arm, if the question asks how the pose is found.",
  "Prof study notes, W12 p.12",
  "Do not call the in-between frames a physics simulation.")

ma("w12", "pipeline",
  "Match the stage to its product.",
  [["Vertex processing", "Primitives from the vertices"],
   ["Rasterization", "Fragments"],
   ["Fragment processing", "Processed fragments, including texture"],
   ["Output merging", "Pixels on the screen"]],
  "Follow the arrows on the pipeline diagram.",
  "A pixel is a point on the 2D grid. A fragment is a 3D projection of a pixel.",
  "Computer graphics lecture, slide 16",
  "Modeling is not one of these four stages. Modeling builds the scene earlier.")

ma("w12", "animation",
  "Match the motion word to the example.",
  [["Dynamics", "Where a released parcel falls"],
   ["Kinematics", "How the arm’s joints make a pose"],
   ["Key frame", "A pose the animator specified"],
   ["In-betweening", "The frames filled in between those poses"]],
  "Physics, joints, a chosen moment, and the fill are different.",
  "Avars and motion capture belong with kinematics.",
  "Prof study notes, W12 p.12",
  "The storyboard is the plan of the whole sequence.")

ma("w12", "light",
  "Match the light word in the study notes to its meaning.",
  [["Reflection", "Light bounces off the surface"],
   ["Refraction", "Light passes into or through the surface"],
   ["Ambient", "Constant light through the scene"],
   ["Emissive", "Light the object emits"]],
  "Bounce, pass-through, scene light, and the object’s own light are four meanings.",
  "Specular and diffuse are kinds of reflection, not this set.",
  "Prof study notes, W12 p.12",
  "The Phong slide uses diffuse for a distant light like the sun and specular for a bulb. Read which list the question names.")

ma("w12", "geometry",
  "Match the vertex attribute to what it stores.",
  [["Position", "x, y, and z"],
   ["Colour", "RGBA, with alpha for transparency"],
   ["Normal", "Direction"],
   ["Texture", "A 2D image on the surface"]],
  "Location, colour, direction, and the image are different attributes.",
  "The cube’s 8 vertices each can carry these.",
  "Computer graphics lecture, slide 5",
  "Values for the colour channels on that slide run from 0.0 to 1.0.")

ma("w12", "pipeline",
  "Match the image step to its job.",
  [["Modeling", "Construct the digital scene"],
   ["Rendering", "Decide the pixel colours of the flat image"],
   ["Displaying", "Show that image in real time or store it"],
   ["GPU", "Speed the graphics calculations, and it can do other calculations too"]],
  "Build, colour the image, present or store, and the processor are different.",
  "Rendering is the step he told the class to watch.",
  "Prof study notes, W12 p.11",
  "A storyboard is an animation plan, not rendering.")

# ----- W13 -----
mc("w13", "gdd-engine",
  "On Dec 9 he said there are no further quizzes and Test 2 is the remaining assessment. What did he still say to study for the games week?",
  ["The game-engine slide, which he called the most important slide in that lecture", "Only the research-project dataset", "Cloud scaling", "The Windows dir command"],
  "The game-engine slide, which he called the most important slide in that lecture",
  "He repeated on Dec 11 that the engine slide is the one to remember.",
  "The two ways on that slide are a ready-made engine, such as Unity, or a game built from scratch.",
  "Lecture Dec 11",
  "Graphics plus game development are the 30% he told the class to give extra time, because there had been no quiz on that material.")

mc("w13", "gdd-engine",
  "The Snake demo was built from scratch in C++ on a console. How was the snake’s head shown?",
  ["The letter O", "A 3D mesh", "A PNG of a snake", "A triangle strip"],
  "The letter O",
  "The fruit was the letter F. The boundary was a hash character.",
  "Position was x and y for the snake and fruitX and fruitY for the fruit.",
  "Lecture Dec 11",
  "He used the letters because a console can print a character at a coordinate. A high-quality game would need a real image.")

mc("w13", "gdd-engine",
  "He split the from-scratch Snake program into modules. Which set matches what he named?",
  ["A main loop, setup, draw, logic, and input", "Only a Game Design Document", "apt update and apt install", "Sprint Planning and the Retrospective"],
  "A main loop, setup, draw, logic, and input",
  "Main keeps looping: read input, update, draw.",
  "He compared the split to a car: electrical parts in one place, the engine in another, so a problem can be found.",
  "Lecture Dec 9",
  "After the snake eats the fruit, a new fruit is placed at a random position.")

mc("w13", "gdd-engine",
  "Why did he say a letter-O snake is not enough for a high-quality game?",
  ["A real game needs images, colour, and motion the console letters do not provide", "Letters cannot store an x and a y", "C++ cannot loop", "UDP forbids letters"],
  "A real game needs images, colour, and motion the console letters do not provide",
  "High-quality graphics and animation are a reason to use or build an engine.",
  "The console program was also local. An online game needs networking as well.",
  "Lecture Dec 11",
  "Mathematics and physics for falling and collisions are a third reason he gave for an engine.")

mc("w13", "gdd-engine",
  "He said a game engine is more than a library. What extra does the engine do?",
  ["You build inside it, and it can run and publish the game", "It only stores one function you call", "It replaces the Game Design Document", "It is the letter O"],
  "You build inside it, and it can run and publish the game",
  "A library is called from your program. The engine is the environment the game is built in, and it also exposes many functions.",
  "OpenGL and Direct3D are graphics libraries used for the rendering, not the whole engine.",
  "Lecture Dec 11",
  "Unity and Unreal were the ready-made examples. Irrlicht and Ogre3D are the free examples on the slide.")

mc("w13", "graphics-net",
  "He gave a minimum frame rate for animation that still looks acceptable. What was the number?",
  ["About 48 frames per second", "4 frames per second", "1 frame for the whole game", "110 frames, because that is the test total"],
  "About 48 frames per second",
  "Many triangles, redrawn that often, need a powerful machine. That is why scene management matters.",
  "He tied the mountain example to triangles joined in different ways.",
  "Lecture Dec 11",
  "A polygon, a shape with many sides, is converted into triangles before the hardware renders it.",
  "", "", "medium")

mc("w13", "graphics-net",
  "His Amazon story was about TCP and UDP. Which mapping did he use?",
  ["TCP is like waiting for a signature. UDP is like leaving the package and moving on", "UDP waits for the signature. TCP never checks", "Both always take a photo", "Neither is a protocol"],
  "TCP is like waiting for a signature. UDP is like leaving the package and moving on",
  "TCP checks delivery and is reliable and ordered, and slower. UDP does not check every delivery, so it is faster and does not guarantee arrival or order.",
  "He said you cannot call one protocol better in general. It depends on the game.",
  "Lecture Dec 11",
  "Chess and Ludo fit TCP. Fast shooters and races fit UDP.",
  "tcpudp", "", "tcp-udp")

mc("w13", "graphics-net",
  "A protocol, in that networking explanation, is:",
  ["A set of rules for how the programs communicate", "A triangle", "A Game Design Document", "A sprint"],
  "A set of rules for how the programs communicate",
  "TCP and UDP are two sets of rules. The game uses them so players can exchange state.",
  "An API is a different idea: calling a function that already exists in a library.",
  "Lecture Dec 11",
  "The notes still say a game need not use only one protocol, and UDP does not guarantee delivery.")

mc("w13", "game-ai",
  "He listed locomotion as how to walk, run, jump, and climb, and he also called that physical motion. Steering is:",
  ["How the agent moves from one point to another", "The choice of which action to take", "The audio mix", "The frame rate"],
  "How the agent moves from one point to another",
  "Decision making chooses the action. Locomotion performs the body movement. Steering is the route.",
  "Neural networks, genetic algorithms, and rules are decision-making techniques. You are not asked to code them.",
  "Lecture Dec 11",
  "Seek cover, then plan around an obstacle, then run: decision, steering, locomotion.")

mc("w13", "gdd-engine",
  "On Dec 11 he read the Test 2 weights and said graphics and game development together are 30%. Why give that 30% extra time?",
  ["There had been no quiz on the game material, unlike the earlier weeks", "Those weeks are the only weeks on the test", "Cloud is included in the 30%", "The 30% is only the Snake letters"],
  "There had been no quiz on the game material, unlike the earlier weeks",
  "He wanted the class to plan study time from the percentages.",
  "The study notes fix the shares at 16.25, 16.25, 17.5, 20, 15, and 15. His spoken 16, 16, 17, 20, 15, 15 are the same plan rounded.",
  "Lecture Dec 11",
  "Test 2 is weeks 8 to 13, the same format as the earlier test: multiple choice, ordering, and matching.")

mc("w13", "gdd-engine",
  "The Game Design Document is the shared description of the game. Which list matches the notes?",
  ["Story, gameplay, levels, interface, animation, effects, sound, and cut scenes", "Only the source code of the engine", "TCP settings and nothing else", "The sprint board"],
  "Story, gameplay, levels, interface, animation, effects, sound, and cut scenes",
  "The document says what to build before the engine work.",
  "The lecture also names weapons and dramatic cut scenes.",
  "Prof study notes, W13 p.13",
  "Tax records and payroll are not in that document.")

mc("w13", "graphics-net",
  "2D games and 3D games, on the game slides, show their worlds as:",
  ["2D uses sequential pictures. 3D uses triangles, a transformation, and pixels", "2D uses triangles. 3D uses only letters", "Both use UDP as the picture", "Both are storyboards"],
  "2D uses sequential pictures. 3D uses triangles, a transformation, and pixels",
  "Do not swap the two methods.",
  "Polygons are converted into triangles before hardware rendering.",
  "Game development lecture, slide 12",
  "The Snake demo is a console picture made of characters, which is why he called it basic.")

mc("w13", "gdd-engine",
  "Scene-management structures are needed when:",
  ["Thousands of triangles would otherwise drop the frame rate", "The player presses a key", "The design document is printed", "A chess move is sent with TCP"],
  "Thousands of triangles would otherwise drop the frame rate",
  "Scene management organizes rendering. It is not one of the three AI roles.",
  "He wanted on the order of 48 frames per second so the motion still reads as animation.",
  "Lecture Dec 11",
  "Memory management is a separate engine component: it manages the memory the game uses.")

mc("w13", "game-ai",
  "The character picks a bad destination, follows that route correctly, and the sound is missing. Three different fixes are:",
  ["Decision making, steering is fine, and audio", "One component for all three", "Only UDP", "Only the storyboard"],
  "Decision making, steering is fine, and audio",
  "The wrong action is decision making. A correct route means steering did its job. Missing sound is audio.",
  "A poor route with the right action would be steering instead.",
  "Prof study notes, W13 p.14",
  "An unrealistic fall points at mathematics and physics, not at audio.")

mc("w13", "graphics-net",
  "The slide lists a UDP maximum buffer of 4096 bytes and says TCP is not as fast as UDP in most cases. What is still the deciding rule?",
  ["Pick the protocol from the game’s need for reliability or for speed", "Always pick the larger buffer", "Always pick UDP", "The buffer size chooses the AI role"],
  "Pick the protocol from the game’s need for reliability or for speed",
  "TCP is reliable and ordered. UDP does not guarantee arrival or order.",
  "Chess and Ludo are the slower reliable examples. Shooters and races are the fast examples.",
  "Game development lecture, slide 13",
  "A game is not required to use only one of them.",
  "", "", "medium")

mc("w13", "gdd-engine",
  "Preparation he emphasized before the engines is:",
  ["Mathematics and physics, 2D image editing such as Photoshop, and programming, preferably C++ or C", "Only one engine’s menu", "Only a networking certificate", "Only drawing"],
  "Mathematics and physics, 2D image editing such as Photoshop, and programming, preferably C++ or C",
  "Those are skills. The design document and the engine choice come with the game itself.",
  "The from-scratch path in the lecture uses C++ and an IDE such as Visual Studio.",
  "Game development lecture, slide 5",
  "The Snake video was that from-scratch path, with no graphics engine.")

mc("w13", "gdd-engine",
  "User controls, mathematics and physics, rendering, audio, networking, artificial intelligence, and memory management are:",
  ["The seven engine components", "The seven Scrum events", "The seven pipeline stages", "The seven paradigms"],
  "The seven engine components",
  "Match the need to the component: input, falling, the picture, sound, online play, action choice, or memory.",
  "Missing sound is audio. A bad route is not audio.",
  "Prof study notes, W13 p.13",
  "He said not to forget memory management when you list them.")

mc("w13", "game-ai",
  "Genetic algorithms appear in the AI slide as:",
  ["A decision-making technique, not a locomotion method", "A way to walk", "A network protocol", "A texture filter"],
  "A decision-making technique, not a locomotion method",
  "The three decision techniques are neural networks, genetic algorithms, and rule-based AI.",
  "You need to know their role. You are not asked to implement them.",
  "Game development lecture, slide 14",
  "Locomotion is walk, run, jump, and climb.")

mc("w13", "graphics-net",
  "An API, as he defined it while talking about graphics libraries, is:",
  ["A way to call a function that already exists in a library", "The Game Design Document", "The letter F for fruit", "A sprint objective"],
  "A way to call a function that already exists in a library",
  "OpenGL and Direct3D are the two graphics libraries he named.",
  "You call them instead of writing every render function from scratch.",
  "Lecture Dec 11",
  "The engine is more than those libraries, because you also build and run the game inside it.",
  "", "", "medium")

od("w13", "gdd-engine",
  "Put the from-scratch Snake loop in the order he described.",
  ["Set the initial values",
   "Read the input and update x and y for the direction",
   "Apply the logic, including eating the fruit and placing a new one",
   "Draw the screen, then loop"],
  "Setup comes before the repeating input, logic, and draw.",
  "The head is O, the fruit is F, and the boundary is a hash. Those are what draw shows.",
  "Lecture Dec 11",
  "A high-quality version replaces the letters with images and needs an engine.")

od("w13", "graphics-net",
  "Put his protocol choice in order.",
  ["Name whether the game needs reliable ordered messages or speed",
   "If the messages must be trusted, TCP fits the slower games such as chess",
   "If the state changes rapidly, UDP fits",
   "Remember UDP does not guarantee arrival, and a game may use more than one protocol"],
  "The game’s need comes before the protocol name.",
  "The Amazon signature was his picture of TCP. Leaving the package was UDP.",
  "Lecture Dec 11",
  "Do not say UDP guarantees delivery.")

od("w13", "game-ai",
  "The agent gets to cover. Put the work in order.",
  ["Choose seek cover",
   "Plan a route around the obstacle",
   "Run along that route",
   "Arrive"],
  "The action, the route, and the body movement are decision, steering, and locomotion.",
  "A wrong destination with a correct run is still a decision-making problem.",
  "Prof study notes, W13 p.14",
  "Missing sound would be a fourth, separate, audio problem.")

od("w13", "gdd-engine",
  "Put the reasons he gave for an engine in the order he argued them.",
  ["A console prototype can be letters on a local machine",
   "High-quality images and motion need a graphics and animation engine",
   "Online play needs networking the local program does not have",
   "Falling and collisions need mathematics and physics you would otherwise write yourself"],
  "Each reason appears when the letter-O game cannot do the next job.",
  "Many triangles and a frame rate around 48 per second are why the work gets heavy.",
  "Lecture Dec 11",
  "The design document still says what game you are building.")

od("w13", "graphics-net",
  "Put a 3D model on screen in the lecture’s order.",
  ["Build the shape as polygons",
   "Convert the polygons into triangles",
   "Render them from a viewpoint with a transformation",
   "Show the result as pixels"],
  "The hardware path uses triangles, then the view, then pixels.",
  "2D games, by contrast, can use sequential pictures.",
  "Prof study notes, W13 p.13",
  "OpenGL and Direct3D are the APIs for that rendering.")

ma("w13", "gdd-engine",
  "Match the Snake symbol to what it stood for.",
  [["The letter O", "The snake’s head"],
   ["The letter F", "The fruit"],
   ["A hash character", "The boundary"],
   ["x and y", "The snake’s position"]],
  "The console game stored characters and coordinates, not a mesh.",
  "fruitX and fruitY are the fruit’s position, a different pair of variables.",
  "Lecture Dec 11",
  "After the fruit is eaten, a new one is placed at random.")

ma("w13", "graphics-net",
  "Match the networking idea to TCP or UDP as he taught it.",
  [["Wait for a signature before you leave", "His picture of TCP"],
   ["Leave the package and move on", "His picture of UDP"],
   ["Chess or Ludo", "The slower game that fits reliable ordered delivery"],
   ["A shooter or a race", "The fast game whose state changes constantly"]],
  "Reliability and speed are the tradeoff. Neither protocol wins every game.",
  "UDP does not guarantee arrival or order.",
  "Lecture Dec 11",
  "The slide’s 4096-byte note is a UDP limit, not a reason to ignore the game’s need.")

ma("w13", "game-ai",
  "Match the question to the AI role.",
  [["Walk, run, jump, or climb", "Locomotion"],
   ["Which route avoids the obstacle?", "Steering"],
   ["Seek cover or do something else?", "Decision making"],
   ["Neural networks, genetic algorithms, or rules", "Techniques used for that decision"]],
  "The three roles ask different questions. The technique list belongs to decision making.",
  "You do not have to implement the techniques.",
  "Lecture Dec 11",
  "Scene management is not an AI role. It keeps a heavy render efficient.")

ma("w13", "gdd-engine",
  "Match the need to the component.",
  [["The player presses a key", "User controls"],
   ["A crate falls", "Mathematics and physics"],
   ["The picture of the scene", "Rendering"],
   ["The memory the game is using", "Memory management"]],
  "Input, falling, the picture, and memory are four of the seven components.",
  "Audio, networking, and artificial intelligence are the other three.",
  "Prof study notes, W13 p.13",
  "A missing sound is audio, not memory management.")

ma("w13", "gdd-engine",
  "Match the build path to the example.",
  [["Console Snake in C++", "From scratch, with modules for input, logic, and draw"],
   ["Unity or Unreal", "A commercial ready-made engine"],
   ["Irrlicht or Ogre3D", "A free ready-made engine"],
   ["The Game Design Document", "The shared description of story, play, levels, and cut scenes, written before the build"]],
  "From scratch, a paid engine, a free engine, and the design document are four different things.",
  "The engine slide is the one he called most important.",
  "Lecture Dec 11",
  "High-quality graphics are why the letter-O game is not the last step.")

mc("w8", "processes",
  "Finished, waiting, and runnable are three process states in the OS notes. Which one can receive CPU time?",
  ["Runnable", "Waiting for the next keypress", "Finished", "Stored on disk and not started"],
  "Runnable",
  "The scheduler chooses among runnable threads.",
  "A finished process is done. A waiting process need not occupy the CPU.",
  "OS study notes, section 2",
  "Short turns are shared among runnable work.")

mc("w8", "paths",
  "Ubuntu commonly treats Notes.txt and notes.txt as two files. Windows commonly does not. What limit do the notes put on that rule?",
  ["It is the common case, and a filesystem or configuration can differ", "It is true on every disk with no exception", "Windows is the case-sensitive one", "Neither system stores names"],
  "It is the common case, and a filesystem or configuration can differ",
  "The notes say commonly, and they allow exceptions.",
  "Typing the wrong case on Ubuntu can miss a file that is there.",
  "Prof study notes, W8 p.3",
  "Do not treat the common case as a promise about every disk.")

mc("w9", "lang-concepts",
  "Compilers, interpreters, runtimes, and libraries, in the study notes, are:",
  ["Tools that help source code become a running application", "The four paradigms", "The four Scrum events", "File permissions"],
  "Tools that help source code become a running application",
  "The exact route depends on the language and the platform.",
  "They do not remove the need for a requirement and a design.",
  "Prof study notes, W9 p.4",
  "HTML, CSS, and JavaScript are the browser page’s structure, presentation, and behaviour, not those tools.")

mc("w10", "github",
  "A branch, a commit, and a merge are three records. Which one combines the change into the target branch?",
  ["The merge", "The branch", "The commit", "The Issue"],
  "The merge",
  "A branch is a separate line of changes. A commit records a change. A merge combines them.",
  "A pull request only proposes the combination.",
  "Prof study notes, W10 p.7",
  "Done is still a separate gate after the merge.")

mc("w10", "scrum",
  "The three Scrum artifacts named on the lecture slide are:",
  ["Product Backlog, Sprint Backlog, and Increment", "Issues, branches, and pull requests", "Planning, Daily Scrum, and Review", "Requirements, design, and test"],
  "Product Backlog, Sprint Backlog, and Increment",
  "Those three are the artifacts. The Definition of Done is the quality bar for the Increment.",
  "The events are Planning, the Daily Scrum, the Review, and the Retrospective.",
  "Software engineering lecture, slide 13",
  "A completed increment must be usable.")

mc("w11", "oop-model",
  "One charger, many past loans, one active loan. Which sentence matches the notes?",
  ["History is allowed. A second active loan is not", "History deletes the charger", "Many active loans are allowed if the battery is high", "The loan stores the sticker colour"],
  "History is allowed. A second active loan is not",
  "The invariant is at most one active loan.",
  "The museum guide uses the same shape for lending records.",
  "OOP lecture, slide 12",
  "Create the new loan and the status change together, only after the checks pass.")

mc("w12", "pipeline",
  "A primitive, a fragment, and a pixel are three pipeline words. Which is the input to the pipeline?",
  ["The primitive", "The fragment", "The pixel", "The storyboard"],
  "The primitive",
  "A primitive is an input. A fragment is a 3D projection of a pixel. A pixel is a point on the 2D grid.",
  "Rasterization turns primitives into fragments.",
  "Computer graphics lecture, slide 16",
  "Output merging is what produces the pixels.")

mc("w13", "gdd-engine",
  "Free and commercial engines on the lecture slide are:",
  ["Irrlicht and Ogre3D are free. Unreal and Unity are commercial", "All four are free", "OpenGL and Direct3D are the free engines", "TCP is commercial and UDP is free"],
  "Irrlicht and Ogre3D are free. Unreal and Unity are commercial",
  "A free engine is downloaded at no cost. A commercial engine may need a license fee.",
  "OpenGL and Direct3D are graphics APIs, not those engines.",
  "Game development lecture, slide 8",
  "A third path is to write the engine from scratch.")

od("w8", "paths",
  "Put the safe delete of only the backup copy in order.",
  ["pwd, to confirm the directory",
   "ls -l on the backup folder",
   "rm -i on that backup file and answer y",
   "ls again, and confirm the source file is still there"],
  "You name the exact file before a delete that has no recycle bin.",
  "The source stays because you did not name it.",
  "Prof study notes, W8 p.3",
  "Check both folders at the end.")

od("w9", "domain-objects",
  "Put the five-step object method’s last four steps in order.",
  ["Choose the noun that has information and actions",
   "List the attributes",
   "List the methods that use those attributes",
   "State the invariant and write one instance"],
  "You cannot list methods before you know the state they use.",
  "The first step, before these four, is to find the nouns.",
  "Prof study notes, W9 p.5",
  "For the sign-up app the noun is Shift, not the screen.")

od("w10", "github",
  "Put the review gate in order.",
  ["Open the pull request from the feature branch into main",
   "Link the Issue and request a review from someone who is not the author",
   "Address the feedback",
   "Merge only when the checks and the Definition of Done are met"],
  "The author cannot approve their own pull request, and feedback comes before the merge.",
  "Opening the pull request is the proposal, not Done.",
  "Prof study notes, W10 p.7",
  "Then verify the board.")

od("w11", "history-price",
  "Put a failed Campus Cart checkout in order.",
  ["The cart holds lines that were checked and not reserved",
   "Checkout checks every line again",
   "One line fails the stock check",
   "No Order is created and no stock changes"],
  "The failure stops the whole checkout. Passing lines are not ordered by themselves.",
  "Stock is never allowed to go negative.",
  "OOP study notes, section 7",
  "A later success would store the price at that later moment.")

od("w12", "light",
  "Put a falling ball and a posed arm in the order you would explain them.",
  ["Name the arm’s start and end poses as key frames",
   "Name the filled frames as in-betweening",
   "Name the arm’s joint method as kinematics",
   "Name the ball’s fall, under physical laws, as dynamics"],
  "Frame names come from the animation plan. The motion methods are a separate pair.",
  "Do not call the in-between frames dynamics.",
  "Prof study notes, W12 p.12",
  "Avars and motion capture stay with kinematics.")

od("w13", "gdd-engine",
  "Put the seven-component check in the order a requirement arrives.",
  ["Read the need: input, motion, picture, sound, online play, a choice, or memory",
   "Match that need to one engine component",
   "Refuse to let one component stand for a different need",
   "Keep memory management on the list even when the question is about graphics"],
  "The component follows the task. Memory management is still one of the seven.",
  "Missing sound is audio. A bad route is steering, which is an AI role, not audio.",
  "Prof study notes, W13 p.13",
  "The engine slide is the one he called most important.")

ma("w8", "paths",
  "Match the path fact to its meaning.",
  [["Starts at C: or at /", "An absolute path"],
   ["Starts from the directory pwd prints", "A relative path"],
   ["The ~ in an Ubuntu path", "The home directory"],
   ["id -u prints 0", "Already root, so sudo can be omitted"]],
  "Where a path starts is separate from whether the shell is root.",
  "A correct absolute path can still be permission denied.",
  "Prof study notes, W8 p.3",
  "notes.txt alone is relative.")

ma("w11", "trace-rules",
  "Match the failed condition to the start state.",
  [["Battery 20% and Available", "The charger battery rule fails"],
   ["Battery 80% and already On Loan", "The charger availability rule fails"],
   ["Charge 59% and available", "The museum charge rule fails"],
   ["Charge 68% and already In Use", "The museum availability rule fails"]],
  "Name the failed condition before you predict a state change.",
  "In every one of these four, nothing stored should change.",
  "Prof study notes, W11 pp.8–9",
  "50% and 60% are the two thresholds. At least includes the boundary.")

ma("w12", "light",
  "Match the Phong type on the lecture slide to its example.",
  [["Diffuse", "A distant light, like the sun"],
   ["Specular", "A point of light, like a bulb"],
   ["Ambient", "Constant light on the whole scene"],
   ["Emissive", "Light the object emits"]],
  "Use the Phong list, not the reflection wording, when the question says Phong.",
  "Specular reflection in the notes is the smooth-surface highlight. That is a different sentence.",
  "Computer graphics lecture, slide 19",
  "Refraction is light passing through, and it is not on this list.")

ma("w13", "game-ai",
  "Match the symptom to the part that needs work.",
  [["Chooses an unsuitable destination", "Decision making"],
   ["Takes a poor route after a correct choice", "Steering"],
   ["The run itself looks wrong", "Locomotion"],
   ["The fall looks physically wrong", "Mathematics and physics"]],
  "Four symptoms, four parts.",
  "Audio would be the answer if the sound were missing instead.",
  "Prof study notes, W13 pp.14 and 16",
  "One component does not cover the other three.")

mc("w11", "testing",
  "The study notes say testing gives evidence for the cases you ran. What does that evidence not do?",
  ["It does not prove every possible behaviour", "It replaces the requirement", "It creates the loan by itself", "It moves a board card to Done"],
  "It does not prove every possible behaviour",
  "A passing test supports the case you exercised.",
  "A defect is still a mismatch with the agreed requirement, even after other tests pass.",
  "Prof study notes, W11 p.9",
  "Write the expected result first, then compare it with what you observe.")
