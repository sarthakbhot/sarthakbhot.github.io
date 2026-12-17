# Second batch. New exam items from the notes and lectures. Not repeats of extra.py.

# ----- W8 -----
mc("w8", "paths",
  "You run cp a second time onto the same destination. What can happen, and what should you do first?",
  ["The destination can be overwritten, so inspect it before the second copy", "The source file is removed", "cp refuses to run twice", "The second copy always creates a new name"],
  "The destination can be overwritten, so inspect it before the second copy",
  "A repeat copy can replace the file that is already at the destination.",
  "ls the destination before you copy again. cat confirms the text.",
  "OS study notes, section 6",
  "The first cp leaves the source in place. The risk is the destination, not the source.")

mc("w8", "packages",
  "The lab says tree is already installed. What still shows that the command works?",
  ["tree --version", "sudo apt update by itself", "pwd", "rm -i"],
  "tree --version",
  "Verification is launching the command. An already-installed package can still be verified.",
  "apt update only refreshes metadata. It does not prove tree runs.",
  "OS study notes, section 6",
  "The same idea is sqlite3 --version, but the install sequence the notes drill is tree.")

mc("w8", "paths",
  "printf sent through > into notes.txt a second time. What happens to the file?",
  ["The file is overwritten with the new text", "The new line is always appended", "The file is deleted", "The source is copied to backup"],
  "The file is overwritten with the new text",
  "The greater-than redirection creates the file or overwrites it.",
  "cat is what you use afterwards to see the text that is there now.",
  "OS study notes, section 6",
  "mkdir -p is unrelated. It only creates folders.")

mc("w8", "paths",
  "Which access model does the notes table give for Ubuntu, as distinct from Windows ACLs?",
  ["Owner, group, and other modes, and ACLs may also apply", "Only Windows-style ACLs", "No permissions at all", "The scheduler’s time slices"],
  "Owner, group, and other modes, and ACLs may also apply",
  "Windows is listed as typically ACLs. Ubuntu is owner, group, and other, and ACLs may also apply.",
  "A correct path still fails if that access check says no.",
  "OS study notes, section 3",
  "Permission denied is the access check, not a wrong path.")

mc("w8", "os-services",
  "Besides scheduling the CPU and checking access, which other service do the notes give the OS?",
  ["Allocating memory", "Writing user stories", "Choosing a programming paradigm", "Rendering pixels"],
  "Allocating memory",
  "OS services include starting processes, scheduling CPU work, allocating memory, organizing files, checking access, and using drivers.",
  "Rendering pixels is the graphics pipeline. User stories are software engineering.",
  "Prof study notes, W8 p.2",
  "An application can ask for a file without knowing each storage device.")

mc("w8", "paths",
  "Which pair of home locations matches the notes?",
  ["Windows C:\\Users\\Student\\ and Ubuntu /home/student/", "Both use /home/student/", "Both use C:\\Users\\Student\\", "Ubuntu uses a backslash home path"],
  "Windows C:\\Users\\Student\\ and Ubuntu /home/student/",
  "The home path and the separator both differ.",
  "The tilde on Ubuntu expands to that home directory.",
  "OS study notes, section 3",
  "An absolute Windows path starts at the drive. An absolute Ubuntu path starts at /.")

mc("w8", "paths",
  "You are already inside the folder that holds notes.txt and you run cat notes.txt. What does the folder change?",
  ["Only that a short relative name is enough. cat still displays the text", "cat now deletes the file", "cat becomes ls", "The file becomes absolute automatically"],
  "Only that a short relative name is enough. cat still displays the text",
  "cat displays text. The current directory only affects how a relative path is read.",
  "If you are in the wrong directory, the same short name can miss the file. pwd shows where you are.",
  "Lecture Nov 4",
  "After a copy, cat the destination even when cp printed nothing.")

mc("w8", "processes",
  "A process is finished. What does the scheduler do with it?",
  ["It does not give that process CPU time", "It keeps giving it short turns", "It moves it to the GPU", "It turns the program back into a package"],
  "It does not give that process CPU time",
  "The scheduler chooses a runnable thread. Finished is not runnable.",
  "Waiting is also not runnable, but the process still exists until it is finished.",
  "OS study notes, section 2",
  "A program on disk that was never started is not a process at all.")

mc("w8", "os-services",
  "Who decides whether the user may read the file, and who fetches the bytes from the device?",
  ["The OS checks permission. The filesystem and driver retrieve the data", "The driver decides permission. The scheduler fetches the bytes", "apt checks permission. cat fetches the bytes", "The application does both, with no OS"],
  "The OS checks permission. The filesystem and driver retrieve the data",
  "Those are steps 2 and 3 of a successful file read.",
  "Step 1 is the application asking. Step 4 is the OS returning the contents.",
  "Prof study notes, W8 p.2",
  "If permission fails, step 3 does not run for that request.")

mc("w8", "packages",
  "On Windows, which command refreshes package information, and which one installs by identifier?",
  ["winget source update refreshes. winget install --id installs", "winget search installs. dir refreshes", "apt update refreshes Windows. apt install installs Windows apps", "cls refreshes. dir installs"],
  "winget source update refreshes. winget install --id installs",
  "WinGet is the Windows package tool in the notes. apt is Ubuntu.",
  "winget search finds an application. It does not install it.",
  "OS study notes, section 5",
  "On Ubuntu the matching pair is apt update and apt install.")

mc("w8", "packages",
  "id -u prints 0, so you are root. What is wrong with also typing sudo on the same apt command?",
  ["The notes say not to use both the root form and sudo. Omit sudo", "You must type sudo twice", "apt will not run for root", "sudo changes a relative path into an absolute path"],
  "The notes say not to use both the root form and sudo. Omit sudo",
  "If the shell is already root, sudo is unnecessary.",
  "Use sudo only when the account is not root and the command needs privilege.",
  "Prof study notes, W8 p.3",
  "tree --version is unchanged either way. It does not need the privilege choice.")

mc("w8", "paths",
  "cp is written as cp source destination. Which file is named first?",
  ["The file you are copying from", "The folder you are copying into", "The file you want to delete", "The package to install"],
  "The file you are copying from",
  "cp takes the source and then the destination.",
  "The source remains. The destination receives the copy.",
  "OS study notes, section 6",
  "Swap them and you copy the wrong way.")

mc("w8", "os-services",
  "The notes say the class does not ask you to memorize scheduling algorithm names. What do they ask instead?",
  ["The effect: waiting work need not hold the CPU, and runnable work gets turns", "The name of every algorithm", "How to write a driver in C", "How a GPU shades a fragment"],
  "The effect: waiting work need not hold the CPU, and runnable work gets turns",
  "The tested idea is the effect of scheduling, not a list of algorithm names.",
  "One core uses short turns. Several cores can run threads at the same time.",
  "OS study notes, section 2",
  "Task Manager, ps, and top let you observe that effect.")

mc("w8", "paths",
  "Linux is described as Unix-like. What follows for commands?",
  ["A command from one Unix system is not guaranteed on every Linux image", "Every Unix command exists unchanged on Ubuntu", "Ubuntu cannot use a shell", "apt is the package manager of every Unix"],
  "A command from one Unix system is not guaranteed on every Linux image",
  "Linux is Unix-like, not identical to every Unix system.",
  "If apt is missing, the image may use another package manager.",
  "OS study notes, section 3",
  "Case sensitivity can also vary by filesystem.")

mc("w8", "packages",
  "command -v tree fails and tree --version fails after an install attempt. What do the notes say to confirm first?",
  ["That apt install actually finished", "That the webcam is on", "That the file was deleted", "That you are in a graphics lecture"],
  "That apt install actually finished",
  "A new program that will not run means confirm the install finished, then command -v or --version.",
  "pwd will not install the missing command.",
  "OS study notes, section 7",
  "If the package was already present, --version can still succeed.")

mc("w8", "os-services",
  "He compared publishing unreviewed software to a news reader given a microphone with no check. What was the software point?",
  ["Work is reviewed before it is published to users", "Every commit is immediately the live system", "The OS reviews pull requests", "A driver approves its own change"],
  "Work is reviewed before it is published to users",
  "He said a developer’s work is not published straight to users. People review it first.",
  "In the GitHub notes, that review is the pull request, and the author does not approve their own request.",
  "Lecture Nov 20",
  "The Sheridan grades example was the same idea: a form is reviewed before students rely on it.")

mc("w8", "processes",
  "Two cores are available. How does that differ from one core, in the notes?",
  ["Threads can run at the same time on different cores", "Both cores are required before any process can start", "One core is faster because it skips permissions", "Cores replace the driver"],
  "Threads can run at the same time on different cores",
  "One core shares short turns. Multiple cores can run threads together.",
  "The scheduler still chooses runnable work. Waiting work still need not occupy a core.",
  "Prof study notes, W8 p.2",
  "ps and top show the activity. They do not create the cores.")

mc("w8", "paths",
  "A path uses backslashes and starts with C:. Which system’s usual form is that?",
  ["Windows", "Ubuntu", "Both always", "Neither"],
  "Windows",
  "Windows commonly uses backslashes and a drive. Ubuntu uses forward slashes from the root.",
  "Copy-Item is the Windows copy. cp is the Ubuntu copy.",
  "Prof study notes, W8 p.3",
  "The file name’s case is a separate rule: Windows is commonly insensitive, Ubuntu commonly sensitive.")

mc("w8", "os-services",
  "The reply from a file request comes back to the application as:",
  ["The contents, or an error", "Always the contents", "A new process id only", "A package receipt"],
  "The contents, or an error",
  "The OS returns data only after the checks. Otherwise the application gets an error.",
  "Permission denied, a missing file, and a disconnected device are different errors.",
  "Prof study notes, W8 p.2",
  "Retyping a correct path does not turn a permission error into data.")

mc("w8", "packages",
  "apt show tree is run before apt install tree. What does show give you that install does not?",
  ["Information about the package, without installing it", "Proof the command already launches", "A copy of notes.txt", "Root access"],
  "Information about the package, without installing it",
  "show displays package information. install is the later step that installs.",
  "update, before show, only refreshes the index.",
  "Prof study notes, W8 p.3",
  "tree --version is later still, and it checks the command, not the description.")

mc("w8", "paths",
  "rm -i asks a question. What do you type to go ahead, and what does not happen?",
  ["Type y. The file is not sent to a desktop recycle bin", "Type y. The file moves to the recycle bin", "Type n. The file is installed", "Type sudo. The file is copied"],
  "Type y. The file is not sent to a desktop recycle bin",
  "The -i option asks before the delete. Regular rm has no recycle bin.",
  "If you name only the backup, the source file remains.",
  "OS study notes, section 6",
  "ls after the delete shows whether the named file is gone.")

od("w8", "paths",
  "A destination already has a file and you are about to copy again. Put the safe steps in order.",
  ["ls the destination and see the file that is already there",
   "Decide you still want to replace it",
   "cp the source onto that destination",
   "cat the destination and read the text that is there now"],
  "A second copy can overwrite, so you look before you replace.",
  "cp does not ask the way rm -i asks.",
  "OS study notes, section 6",
  "The source file is still in its original place after the copy.")

od("w8", "packages",
  "tree is already on the machine. Put a sensible check in order.",
  ["Do not assume the earlier install failed",
   "Run tree --version",
   "See that the command launches",
   "Then use tree on a folder if you want the structure"],
  "Verification is the launch, even when apt says the package is already installed.",
  "apt update is not required to prove an existing command runs.",
  "OS study notes, section 6",
  "command -v tree is the other check named in the mistakes table.")

od("w8", "os-services",
  "Put the OS services in the order the notes list them for a running machine.",
  ["Start the process",
   "Schedule CPU work and allocate memory",
   "Organize the file and check access",
   "Use a driver to reach the device"],
  "The process exists before it can be scheduled, and access is checked before the driver is asked for the data.",
  "These are services, not a single command.",
  "Prof study notes, W8 p.2",
  "The four file-read steps are the file case of this same stack.")

od("w8", "paths",
  "Put Windows and Ubuntu copy-and-check side by side as one sequence.",
  ["On Windows, Copy-Item notes.txt into backup",
   "On Ubuntu, cp notes.txt into backup",
   "Leave the source file where it was",
   "List and read the destination before you trust the copy"],
  "The command name changes. The rule does not: source stays, and you verify.",
  "Remove-Item and rm -i are the delete pair, not this sequence.",
  "OS study notes, section 3",
  "A silent cp is still not proof.")

od("w8", "processes",
  "A process ends. Put the states in the order the notes use to describe one run.",
  ["The program is only stored instructions",
   "Starting it creates a process",
   "The process may be runnable or waiting",
   "When it is finished, the scheduler no longer gives it the CPU"],
  "A program is not a process until it runs, and finished is not runnable.",
  "Waiting, while it still runs, also need not hold the CPU.",
  "OS study notes, section 2",
  "Starting the editor twice usually makes two processes, each of which can later finish.")

od("w8", "packages",
  "You are not sure whether to type sudo. Put the decision in order.",
  ["Run id -u",
   "If it prints 0, you are root and you omit sudo",
   "If it does not print 0, use sudo only on the command that needs privilege",
   "Do not type both forms of the same apt command"],
  "The account decides sudo. You do not stack sudo on top of root.",
  "pwd, ls, cp, and cat in your home directory are the commands that usually do not need it.",
  "Prof study notes, W8 p.3",
  "apt install is a command that often does need it when you are not root.")

ma("w8", "paths",
  "Match the access idea to the system in the notes.",
  [["Typically ACLs", "Windows"],
   ["Owner, group, and other modes", "Ubuntu"],
   ["Backslash in paths", "Windows paths"],
   ["Forward slash in paths", "Ubuntu paths"]],
  "The permission model and the slash are both system differences.",
  "Case is a third difference: Windows commonly insensitive, Ubuntu commonly sensitive.",
  "OS study notes, section 3",
  "A correct path is still subject to the access model.")

ma("w8", "packages",
  "Match the Windows tool action to the command.",
  [["Find an application", "winget search"],
   ["Refresh package information", "winget source update"],
   ["Install by package identifier", "winget install --id"],
   ["See files in a command window", "dir"]],
  "Search, refresh, and install are three package steps. dir is the file list.",
  "apt is not the Windows tool.",
  "Lecture Nov 4",
  "cls clears the Windows command screen. It is not one of these four.")

ma("w8", "os-services",
  "Match the OS service to the example.",
  [["Allocate memory", "Give the process its address space"],
   ["Schedule CPU work", "Choose a runnable thread for a short turn"],
   ["Check access", "Allow or refuse a read of notes.txt"],
   ["Use a driver", "Talk to the disk or the printer"]],
  "Memory, CPU, permission, and the device are four services.",
  "apt is a package tool, not this list.",
  "Prof study notes, W8 p.2",
  "The file-read steps use the access check and then the driver.")

ma("w8", "paths",
  "Match the risky moment to the check.",
  [["About to run cp again onto the same name", "Look at the destination first, because it can be overwritten"],
   ["cp printed nothing", "ls and cat the destination"],
   ["About to delete", "pwd and ls the exact file, then rm -i"],
   ["> used on an existing notes.txt", "The new text replaces what was in the file"]],
  "Overwrite, silence, delete, and redirection are four different risks.",
  "None of them is fixed by apt update.",
  "OS study notes, section 6",
  "The source of a copy stays. The destination is what changes.")

ma("w8", "processes",
  "Match the state to what the scheduler may do.",
  [["Runnable", "It may receive a turn"],
   ["Waiting for a key", "It need not occupy the CPU"],
   ["Finished", "It is not given more CPU time"],
   ["Program on disk, not started", "There is no process to schedule yet"]],
  "Only runnable work is in line for the CPU.",
  "Two starts of one program are two processes, each with its own state.",
  "OS study notes, section 2",
  "On one core those turns are short and sequential.")

# ----- W9 -----
mc("w9", "paradigms",
  "He said not to compare waterfall and Agile as if one were simply better, using a truck and a sedan. The languages week has the same kind of warning about paradigms. What is it?",
  ["Do not pick a language only because of a paradigm label", "Each language has exactly one paradigm", "SQL is procedural", "A paradigm is a kind of hardware"],
  "Do not pick a language only because of a paradigm label",
  "Look at how the solution is organized, and at where the code must run.",
  "Python can be procedural or object-oriented. The label alone does not choose it.",
  "Programming languages study notes, section 3",
  "JavaScript for a browser is a platform reason, not a paradigm reason.")

mc("w9", "domain-objects",
  "The lecture’s Friday registration desk has capacity 3 and 2 volunteers. What does availableSpots() return?",
  ["1", "2", "3", "5"],
  "1",
  "availableSpots() is capacity minus the volunteer count.",
  "S24 is a different object: capacity 6 and 4 volunteers returns 2. Use the numbers you are given.",
  "Programming languages lecture, slide 8",
  "The invariant is still that the count cannot pass capacity.")

mc("w9", "lang-choice",
  "He said a browser page that needs an immediate response to a click points naturally to JavaScript. What did he say the browser itself understands?",
  ["JavaScript", "The C# desktop libraries", "SwiftUI only", "apt"],
  "JavaScript",
  "The code has to run where the click happens.",
  "HTML structures that page. CSS presents it. Neither one is the click behaviour.",
  "Lecture Nov 11",
  "A local CSV summary does not need that browser, so he recommended Python instead.")

mc("w9", "domain-objects",
  "A screen that lists shifts, and the Shift that refuses a sign-up when it is full. Which one should own the rule?",
  ["The Shift", "The screen", "The keyboard", "The package manager"],
  "The Shift",
  "Prefer the domain object whose state enforces the rule.",
  "A screen or a button is usually the weaker candidate.",
  "Prof study notes, W9 p.5",
  "Capacity and the volunteer count live on the Shift. availableSpots() uses them.")

mc("w9", "paradigms",
  "He built a tiny calculator as separate functions, add and subtract, with the numbers kept apart from those functions. That organization is:",
  ["Procedural", "Declarative", "A driver", "A sprint"],
  "Procedural",
  "Procedural code is a sequence of functions, and the behaviour is not attached to the data.",
  "The same calculator could be one object. That would be a different organization.",
  "Lecture Nov 11",
  "SQL stating the result without those steps would be declarative.")

mc("w9", "lang-concepts",
  "The notes’ small table uses capacity = 4 and booked = 3. The condition for a sign-up is:",
  ["Permit it when booked is less than capacity", "Permit it when booked equals capacity", "Always permit it", "Permit it only when booked is negative"],
  "Permit it when booked is less than capacity",
  "A condition is a true/false test that chooses an action.",
  "availableSpots() would return 1 in that table. A further person past capacity is rejected.",
  "Programming languages study notes, section 2",
  "A loop would be the tool if you had to check every shift in a list.")

mc("w9", "domain-objects",
  "Sensor methods in the CSV demo are addReading() and monthlyAverage(). What must monthlyAverage() not do?",
  ["Mix this sensor’s month with another sensor’s month", "Use the sensor’s own accepted readings", "Reject a negative reading", "Return a number"],
  "Mix this sensor’s month with another sensor’s month",
  "Keep sensor-month groups separate.",
  "Missing and negative readings are rejected before the average.",
  "Prof study notes, W9 p.5",
  "6 and 18 average to 12 for that one group only.")

mc("w9", "lang-choice",
  "The iPhone campus guide in the lecture uses Swift and which object?",
  ["CampusLocation", "InventoryItem", "Shift", "Sensor"],
  "CampusLocation",
  "The object follows the application. Swift is the native iPhone fit.",
  "InventoryItem is the Windows kiosk object. Sensor is the CSV object. Shift is the browser sign-up object.",
  "Programming languages lecture, slide 15",
  "A web version of the same guide could justify a different language.")

mc("w9", "paradigms",
  "He said most object-oriented languages also support procedures. What do you report if the question shows a sequence of file functions?",
  ["Procedural, because that solution is a sequence of functions", "Object-oriented, because the language can do objects", "Declarative, because files are data", "Functional, because the files are mutated"],
  "Procedural, because that solution is a sequence of functions",
  "Name the paradigm from the organization in front of you.",
  "A Shift with capacity and availableSpots() would be the object-oriented organization.",
  "Lecture Nov 11",
  "A SQL query that only states the result would be declarative.")

mc("w9", "domain-objects",
  "The notes say a meaningful method uses or changes the object’s state. Which Shift method fails that test?",
  ["A method that only prints the word screen and never reads capacity or the count", "availableSpots()", "addVolunteer() when there is room", "A method that rejects a sign-up at capacity"],
  "A method that only prints the word screen and never reads capacity or the count",
  "A meaningful method uses or changes the object’s own data.",
  "availableSpots() uses capacity and the count. addVolunteer() changes the count when the rule allows it.",
  "Programming languages study notes, section 6",
  "The screen is not the domain object.")

mc("w9", "lang-choice",
  "Requirements in the languages lecture ask what users must be able to do. Design then asks what?",
  ["Which data, rules, and interface will do that", "Which apt command to run", "Which scrum event to hold", "Which polygon to draw"],
  "Which data, rules, and interface will do that",
  "Design chooses the data, the rules, and the interface. It is not the requirement and not the test.",
  "Run and test comes after that, with expected and unexpected inputs.",
  "Programming languages lecture, slide 4",
  "For the sign-up page, the rule is the capacity check.")

mc("w9", "lang-concepts",
  "A list of shifts is a collection. Checking every shift in that list is:",
  ["A loop", "A paradigm name", "A compiler", "An absolute path"],
  "A loop",
  "A loop repeats work over several items.",
  "A condition is one true/false test. A function is one named operation.",
  "Prof study notes, W9 p.4",
  "availableSpots() is the named operation. It is not the loop.")

mc("w9", "domain-objects",
  "Abstraction in the air-quality analyzer keeps sensor id, location, and readings. It drops:",
  ["The casing colour", "The sensor id", "The readings", "The month used for the average"],
  "The casing colour",
  "Keep what the task uses. The casing colour is not used to accept a reading or to average a month.",
  "Favourite music is the detail dropped from the sign-up model, for the same reason.",
  "Programming languages lecture, slide 9",
  "If a later requirement used the colour, the model could change.")

mc("w9", "lang-choice",
  "He said the first step is the application’s job and where it must run. A Windows-only inventory kiosk therefore points to:",
  ["C# and the .NET desktop tools", "Swift", "A SQL query with no application", "JavaScript, because every app is a browser"],
  "C# and the .NET desktop tools",
  "Where it runs is the constraint. This one runs as a Windows desktop program.",
  "The object in that demo is InventoryItem.",
  "Lecture Nov 11",
  "The same inventory as a native iPhone app would be reconsidered as Swift.")

mc("w9", "paradigms",
  "Functional style in the notes filters invalid readings and then calculates a summary. What does it avoid?",
  ["Changing the original data", "Using more than one function", "Stating a result", "Naming a sensor"],
  "Changing the original data",
  "Functional functions transform values and often leave the original data alone.",
  "Procedural file functions are the sequence that may walk and update as it goes.",
  "Prof study notes, W9 p.5",
  "The CSV workflow still rejects blank and negative values before the average. That filter is the functional picture.")

mc("w9", "domain-objects",
  "S24 has capacity 6 and 4 volunteers. One sign-up is accepted. Before any further sign-up, availableSpots() is:",
  ["1", "2", "4", "6"],
  "1",
  "It started at 2. One accepted sign-up uses one spot.",
  "A second accepted sign-up fills it. The one after that is rejected and the count stays 6.",
  "Prof study notes, W9 p.5",
  "Do not answer 2 unless no new sign-up has been accepted yet.")

mc("w9", "lang-concepts",
  "Tools such as a compiler, an interpreter, a runtime, and libraries do not remove which earlier step?",
  ["Design decisions that the plain-language request still needs", "The need for a computer", "The file read", "The sprint review"],
  "Design decisions that the plain-language request still needs",
  "A natural-language request still needs design.",
  "The tools help source code become a running application. They do not choose capacity for you.",
  "Prof study notes, W9 p.4",
  "“Reserve a place if there is room” still has to say what happens when the shift is full.")

mc("w9", "lang-choice",
  "A complete application may use several languages. The first-year recommendation still names:",
  ["The primary language for the specified part", "Every language the company owns", "Only SQL", "Only the paradigm"],
  "The primary language for the specified part",
  "Browser, server, and database parts can differ. The question is about the part you were given.",
  "HTML and CSS complement JavaScript in the browser part. They are not a second behaviour language in that example.",
  "Prof study notes, W9 p.4",
  "If the part changes from a local script to a browser page, reconsider the language.")

mc("w9", "domain-objects",
  "Find nouns, choose one, list attributes, list methods, state an invariant, create an instance. Which noun fails the choose step for the sign-up app?",
  ["Screen", "Shift", "Volunteer", "Event"],
  "Screen",
  "Choose the noun that has meaningful information and actions.",
  "Shift has capacity and sign-ups. Screen does not own the invariant.",
  "Prof study notes, W9 p.5",
  "Volunteer and Event can be nouns. The candidate that enforces the count is still the Shift.")

mc("w9", "paradigms",
  "A SQL query asks for the average reading by station and does not list the loops. He called SQL:",
  ["Declarative", "A device driver", "Procedural only", "The operating system"],
  "Declarative",
  "Declarative code states the wanted result rather than every control step.",
  "He also said you do not write how the database will find the rows.",
  "Lecture Nov 11",
  "The study notes use the same SQL example.")

od("w9", "domain-objects",
  "S24 starts at capacity 6 and 4 volunteers. Put the next events in order.",
  ["availableSpots() is 2",
   "One sign-up is accepted and one spot remains",
   "A second sign-up is accepted and the shift is full",
   "Another sign-up is rejected and the count stays 6"],
  "Each acceptance spends one remaining spot. The invariant stops the count at capacity.",
  "This is the same S24 story, told from the first remaining spots through the rejection.",
  "Prof study notes, W9 p.5",
  "6 minus 4 is 2 before those two sign-ups.")

od("w9", "lang-choice",
  "The task changes from a local CSV summary to a browser page that updates on a click. Put the reconsideration in order.",
  ["Name the new place the code must run",
   "See that the browser must respond to the click",
   "Change the primary language fit from Python to JavaScript",
   "Keep HTML as structure and CSS as presentation beside that JavaScript"],
  "The place changed, so the language fit changes. The page languages stay in their jobs.",
  "Python remains a fit for the local file part if that part still exists.",
  "Lecture Nov 11",
  "These fits are for the specified part, not a ban on using more than one language.")

od("w9", "paradigms",
  "Put the decision of a paradigm in order.",
  ["Read how this solution is organized",
   "Ignore the language name as the only evidence",
   "Match the organization to procedural, object-oriented, functional, or declarative",
   "State that organizing idea"],
  "The organization decides, because one language can support several paradigms.",
  "A sequence of file functions is procedural. A Shift with methods is object-oriented.",
  "Prof study notes, W9 p.5",
  "SQL that only states the result is declarative.")

od("w9", "domain-objects",
  "Put abstraction and the rule in order for the sign-up object.",
  ["Keep capacity and the volunteer count",
   "Drop favourite music",
   "Put availableSpots() and addVolunteer() on that state",
   "Reject a sign-up that would pass capacity"],
  "The fields you keep are the ones the methods and the invariant use.",
  "The screen is not where the rule lives.",
  "Prof study notes, W9 p.5",
  "The same drop-what-you-do-not-use step removes casing colour from the sensor.")

od("w9", "lang-concepts",
  "Put one sign-up check in order, using the notes’ condition.",
  ["Read booked and capacity",
   "Test whether booked is less than capacity",
   "If it is, permit the sign-up",
   "If it is not, leave the count unchanged"],
  "The true/false test chooses the action. A failed test does not change the count.",
  "capacity = 4 and booked = 3 permits one more. booked = 4 does not.",
  "Programming languages study notes, section 2",
  "A loop is only needed when many shifts must be checked.")

od("w9", "domain-objects",
  "Put the CSV reject-and-average rule in order for the readings 6, blank, -3, and 18.",
  ["Start with those four readings",
   "Drop the blank and the -3",
   "Average 6 and 18",
   "Save 12 for that sensor-month only"],
  "Rejected readings are not zeros, and they are not part of the average.",
  "Another sensor’s month is a different group.",
  "Prof study notes, W9 p.5",
  "6 and 18 average to 12.")

ma("w9", "lang-concepts",
  "Match the notes’ example to the concept.",
  [["capacity = 4", "A variable"],
   ["If booked is less than capacity, permit the sign-up", "A condition"],
   ["Check every shift in a list", "A loop"],
   ["A list of those shifts", "A collection"]],
  "A named value, a test, a repetition, and a group of values are four concepts.",
  "availableSpots() would be the function or method, not this set.",
  "Programming languages study notes, section 2",
  "The ideas stay the same when the syntax changes.")

ma("w9", "lang-choice",
  "Match the demo object to the application.",
  [["Shift", "The browser sign-up"],
   ["Sensor", "The CSV report"],
   ["InventoryItem", "The Windows inventory kiosk"],
   ["CampusLocation", "The native iPhone guide"]],
  "The object is the thing in that application, not the language’s name.",
  "The languages are JavaScript, Python, C#, and Swift in that same order.",
  "Programming languages lecture, slides 13 to 15",
  "A screen is not the object for the sign-up app.")

ma("w9", "paradigms",
  "Match the warning to the choice it blocks.",
  [["Picking Python only because someone called it object-oriented", "A paradigm label is not a reason by itself"],
   ["Calling a sequence of file functions object-oriented because Python can do objects", "The organization in front of you decides"],
   ["Using JavaScript for a local CSV script with no browser", "The place the code runs was ignored"],
   ["Treating SQL as a list of loops", "Declarative code states the result"]],
  "Label, organization, platform, and the SQL shape are four different mistakes.",
  "A justified alternative language can still be acceptable when it meets the same requirement.",
  "Lecture Nov 11",
  "The two factors he named first are the job and where it must run.")

ma("w9", "domain-objects",
  "Match the sign-up number to the result.",
  [["Capacity 3 and 2 volunteers", "availableSpots() returns 1"],
   ["Capacity 4 and 3 volunteers", "availableSpots() also returns 1, from a different pair"],
   ["Capacity 6 and 4 volunteers", "availableSpots() returns 2"],
   ["Capacity 6 and 6 volunteers", "The next sign-up is rejected and the count stays 6"]],
  "Subtract. Then apply the invariant when the shift is full.",
  "Two different objects can both return 1. Read the numbers.",
  "Prof study notes, W9 p.5",
  "Favourite music is not one of the numbers.")

ma("w9", "lang-choice",
  "Match the browser job to the language that does it in the example.",
  [["Page structure", "HTML"],
   ["Presentation", "CSS"],
   ["Click and update", "JavaScript"],
   ["Turning source into a running program", "A compiler, interpreter, or runtime"]],
  "Structure, look, behaviour, and the tool that runs code are different.",
  "A complete application may still use more languages in other parts.",
  "Prof study notes, W9 p.4",
  "Python is the fit when the part is a local CSV script instead.")

# ----- W10 -----
mc("w10", "sdlc",
  "He said waterfall means you build the functions, the forms, and the database, then publish once. When did he say to use that?",
  ["When you already have the information and you can wait until everything is finished", "When you know almost nothing and must ship a slice this week", "When you want to skip design and tests", "When the author approves their own pull request"],
  "When you already have the information and you can wait until everything is finished",
  "Waterfall publishes once, after the whole build, and only when you can wait.",
  "Agile is the other case: you do not have all the information, so you finish a usable part.",
  "Lecture Nov 20",
  "Both still need requirements, design, tests, and release. The difference is whether that cycle covers everything at once or one part at a time.")

mc("w10", "sdlc",
  "He compared Agile and waterfall to a truck and a sedan. What was the point?",
  ["They have different uses, so one is not simply better", "The truck is always the right process", "Agile has no requirements", "Waterfall has no release"],
  "They have different uses, so one is not simply better",
  "He said not to compare them as if they did the same job.",
  "Use waterfall when the information is known and you can wait. Use Agile when you must learn from a usable part.",
  "Lecture Nov 20",
  "The notes still say both need design, tests, documentation, and release.")

mc("w10", "sdlc",
  "In his Agile picture of the loan app, the first sprint only lets a student see stock. The next sprint adds the request. What is that pattern called in the same talk?",
  ["Iterative delivery", "A single waterfall release", "A pull request", "A regression test"],
  "Iterative delivery",
  "Each iteration finishes a usable part, then the next part is chosen.",
  "Iteration 1 is availability. Iteration 2 is the request. Iteration 3 is staff confirmation.",
  "Lecture Nov 20",
  "He said you apply requirements, design, test, and release to each part, not only once at the end.")

mc("w10", "github",
  "He said a branch lets you try a new version of a feature while keeping the current one. What can you do after the merge if you change your mind?",
  ["Return to the older version, because the history was kept", "The old version is deleted and cannot be restored", "The branch becomes the operating system", "The Product Owner must reinstall apt"],
  "Return to the older version, because the history was kept",
  "A branch isolates the new work so the current feature stays until you merge.",
  "He said GitHub keeps the versions, which is why you can go back.",
  "Lecture Nov 25",
  "The merge itself is still not Done until the acceptance criteria and the Definition of Done are met.")

mc("w10", "github",
  "In that GitHub talk, merge means:",
  ["Adding the reviewed change to production", "Opening a discussion", "Writing the Issue", "Skipping review"],
  "Adding the reviewed change to production",
  "The pull request is the discussion, the test, and the review. The merge comes after that.",
  "He also said GitHub is a tool and not a formal Scrum requirement.",
  "Lecture Nov 25",
  "The notes add that merging does not by itself move every Project card to Done.")

mc("w10", "github",
  "He said GitHub is a tool that maps the steps, not a Scrum rule. What does that leave in place?",
  ["The Product Owner, the Scrum Master, and the Developers, whether or not the team uses GitHub", "Scrum only exists inside GitHub", "A pull request replaces the Sprint Review", "The Definition of Done is optional if you use Issues"],
  "The Product Owner, the Scrum Master, and the Developers, whether or not the team uses GitHub",
  "The tool can show the work. It does not replace the accountabilities.",
  "Done is still the acceptance criteria and the Definition of Done.",
  "Lecture Nov 25",
  "The study notes say the same: Scrum does not require GitHub.")

mc("w10", "requirements",
  "A loan-desk student cannot see stock before travelling to campus. He called that the problem. The first behaviour the app must show is:",
  ["Whether a laptop is available", "The retrospective notes", "The printer driver", "The vertex normal"],
  "Whether a laptop is available",
  "The problem names who is stuck. The functional requirement names what they can then see or do.",
  "Staff confirmation can be a later increment.",
  "Lecture Nov 20",
  "Given stock is zero, the page shows Unavailable and blocks the request.")

mc("w10", "scrum",
  "He described the Product Owner as the person who meets users and gathers what the application must do. Developers then:",
  ["Decide how to build the selected work", "Order the whole Product Backlog", "Approve their own pull request", "Skip the Sprint Goal"],
  "Decide how to build the selected work",
  "The Product Owner orders value. Developers plan the sprint and build the increment.",
  "The Scrum Master helps the team and the impediments.",
  "Lecture Nov 20",
  "A change in feature priority goes back to the Product Owner.")

mc("w10", "sdlc",
  "He said at least two people should review a form before students rely on it. In the GitHub notes, who may not be the one who approves the pull request?",
  ["The author of that pull request", "A reviewer who did not write it", "The person running the tests", "The Product Owner, when they are not the author"],
  "The author of that pull request",
  "The author cannot approve their own pull request.",
  "The review he described in class is that second look before publication.",
  "Software engineering study notes, section 7",
  "Opening the pull request only starts that review. It is not the merge.")

mc("w10", "requirements",
  "“Create the database by Friday” hides the user. Which replacement matches the story pattern?",
  ["As a student, I want to see available laptops so I can choose one", "As a database, I want a table", "Given stock is zero, when the page opens, then it shows Unavailable", "Merge the branch"],
  "As a student, I want to see available laptops so I can choose one",
  "The pattern is user, capability, and benefit.",
  "The Given/When/Then line is the acceptance criterion, not the story.",
  "Software engineering study notes, section 5",
  "Stories invite conversation. The criterion guides the test.")

mc("w10", "scrum",
  "The Sprint Backlog, unlike the Product Backlog, contains:",
  ["The Sprint Goal, the selected items, and the plan for this sprint", "Every idea anyone has ever had", "Only finished work", "Only the merge commit"],
  "The Sprint Goal, the selected items, and the plan for this sprint",
  "The Product Backlog is the ordered list of possible work. The Sprint Backlog is the slice for this sprint.",
  "In the pilot, that slice was seeing models and requesting a laptop.",
  "Prof study notes, W10 p.7",
  "Staff approval can stay on the Product Backlog until a later sprint.")

mc("w10", "sdlc",
  "Two inventory spreadsheets disagree. He and the notes both say to do what before designing a new record?",
  ["Find the authoritative source and how it is updated", "Pick a new database immediately", "Open a pull request", "Delete the older file because it is older"],
  "Find the authoritative source and how it is updated",
  "Analysis discovers what exists. Design selects a structure after that.",
  "Confirm the design with a user before you implement it.",
  "Prof study notes, W10 p.6",
  "Implementation is the build that follows the design.")

mc("w10", "requirements",
  "Accessible screens are a quality requirement. Seeing the laptop stock is:",
  ["A functional requirement", "Also only a quality requirement", "A retrospective", "A commit"],
  "A functional requirement",
  "Functional requirements are observable behaviour. Quality requirements constrain how well, such as accessibility or privacy.",
  "Both need a check.",
  "Prof study notes, W10 p.6",
  "Protected student data is the other quality example on the loan slide.")

mc("w10", "scrum",
  "The Daily Scrum, in the notes, inspects progress toward the Sprint Goal. A confusing label found by a student trying the screen belongs in:",
  ["The Sprint Review", "The Daily Scrum only", "The commit message", "apt update"],
  "The Sprint Review",
  "The Review inspects the increment with stakeholders. The Retrospective inspects teamwork.",
  "Choosing an earlier reviewer to reduce delayed reviews is the Retrospective example.",
  "Prof study notes, W10 p.7",
  "The Daily Scrum would surface a blocker during the sprint, then the plan adapts.")

mc("w10", "github",
  "A card sits in In Review. What is true of the work?",
  ["A pull request is waiting. It is not Done", "The Definition of Done is already met", "The branch was never created", "The Issue was deleted"],
  "A pull request is waiting. It is not Done",
  "In Review means the proposal is open. Done means the acceptance criteria and the Definition of Done are met.",
  "Todo is selected and not started. In Progress means coding has started.",
  "Software engineering study notes, section 7",
  "After the merge, look at the board. It may not have moved.")

mc("w10", "sdlc",
  "Maintenance of the loan app, after the pilot, is:",
  ["Fixing what users still hit, and retesting the correction", "Only leaving the server on", "Deleting the backlog", "Skipping the acceptance test because it shipped"],
  "Fixing what users still hit, and retesting the correction",
  "Maintenance is care after release, including fixes and improvements.",
  "Record the bug as a backlog item and test the correction.",
  "Software engineering study notes, section 2",
  "He ended the lifecycle story by asking users what still fails.")

mc("w10", "scrum",
  "A calendar service the team needs goes down in the sprint. Who helps with that impediment?",
  ["The Scrum Master", "The Product Owner, by rewriting the code", "The pull request author, by self-approval", "Nobody, because the sprint is cancelled automatically"],
  "The Scrum Master",
  "The Scrum Master helps Scrum work and addresses impediments.",
  "Developers adapt the plan. The Product Owner orders a new product request.",
  "Prof study notes, W10 p.7",
  "Make the blocker visible. Do not call the feature Done while checks fail.")

mc("w10", "requirements",
  "Given a fully booked workshop, when another student registers, then the count is unchanged. Why is the unchanged count part of the criterion?",
  ["A rejection must not pretend the booking grew", "The count is a quality requirement about colour", "The sentence is a commit", "The sentence is a paradigm"],
  "A rejection must not pretend the booking grew",
  "The criterion states the observable result, including what must not change.",
  "The story would still be the user’s wish to register. This sentence is the check.",
  "Prof study notes, W10 p.6",
  "The zero-stock laptop page is the same shape: show Unavailable and block the request.")

mc("w10", "github",
  "“Closes #1” does not close the Issue when the pull request is opened. When can it close?",
  ["When the pull request is merged into the default branch, under GitHub’s conditions", "The moment the branch is created", "When the author comments", "Never"],
  "When the pull request is merged into the default branch, under GitHub’s conditions",
  "The keyword links the work. The close follows the merge.",
  "You still check the board yourself.",
  "Software engineering study notes, section 7",
  "The author still cannot approve that pull request.")

mc("w10", "sdlc",
  "He said both approaches need requirements, design, tests, and release. The choice is whether you:",
  ["Do that cycle once for the whole application, or once for each usable part", "Skip tests in Agile", "Skip release in waterfall", "Replace design with a branch name"],
  "Do that cycle once for the whole application, or once for each usable part",
  "Waterfall holds the release until the whole build. Agile repeats the cycle on each increment.",
  "The loan increments are availability, then request, then staff confirmation.",
  "Lecture Nov 20",
  "The notes add documentation to the list both approaches still need.")

mc("w10", "scrum",
  "The Increment must be usable and meet the Definition of Done. A branch that exists is:",
  ["Not enough to call the Increment Done", "The Increment", "The Product Backlog", "The Retrospective"],
  "Not enough to call the Increment Done",
  "Done needs the acceptance criteria and the Definition of Done.",
  "A commit is a recorded change. It is also not Done by itself.",
  "Prof study notes, W10 p.7",
  "The pilot is Done when the checks pass, the review is complete, and the pilot works.")

od("w10", "sdlc",
  "Put his waterfall-versus-Agile choice in order.",
  ["Ask whether you already know enough and can wait",
   "If yes, build the whole application and publish once",
   "If no, pick one usable part",
   "Apply requirements, design, test, and release to that part, then take the next part"],
  "The information you have chooses the shape. The cycle itself does not disappear.",
  "He used the loan app: show stock first, then the request, then staff confirmation.",
  "Lecture Nov 20",
  "The truck and the sedan were his picture of different uses, not of a winner.")

od("w10", "github",
  "Put the branch story he told in order.",
  ["Keep the current feature as it is",
   "Create a branch for the new version",
   "Review and test that branch in a pull request",
   "Merge it, and keep the history so you can return to the older version"],
  "The branch exists so the current feature is not edited in place.",
  "The pull request is the review before the merge. The merge adds it to production.",
  "Lecture Nov 25",
  "Done is still checked after that merge.")

od("w10", "scrum",
  "Put one loan sprint’s accountability in order.",
  ["The Product Owner sets the order: students must see stock",
   "Planning selects that work and how to build it",
   "Developers build the increment",
   "The Review shows it to the people who will use it"],
  "Value and order come before the build. The Review looks at the result.",
  "The Retrospective, after that, would look at how the team worked.",
  "Lecture Nov 20",
  "A down dependency during the build is the Scrum Master’s impediment, not a reason to skip the Review.")

od("w10", "requirements",
  "Put a zero-stock rule through to Done.",
  ["Write the functional need: the student sees availability",
   "Write Given stock is 0, When the page opens, Then the request is blocked",
   "Test that criterion",
   "Call it Done only when that check and the Definition of Done pass"],
  "The criterion is the check. Done uses the check.",
  "A branch is not the criterion.",
  "Prof study notes, W10 p.6",
  "Accessible screens would be a separate quality check.")

od("w10", "github",
  "Put the board next to the GitHub action.",
  ["Create the Issue and leave it in Todo",
   "Start coding and move it to In Progress",
   "Open the pull request and move it to In Review",
   "Merge and move it to Done only after the Definition of Done is met"],
  "The column follows the real gate, not the hope that a merge moves every card.",
  "The author cannot approve the pull request while it sits in In Review.",
  "Software engineering study notes, section 7",
  "Verify the board after the merge.")

od("w10", "sdlc",
  "Records disagree. Put the response in order.",
  ["Name the problem the users actually have",
   "Write the behaviour and the quality bar",
   "Find which existing record is authoritative",
   "Design the new records only after that"],
  "Design is a choice made after analysis.",
  "Implementation comes after the design, not before the authoritative source is known.",
  "Prof study notes, W10 p.6",
  "Then test the design against the acceptance criterion.")

ma("w10", "sdlc",
  "Match his picture to the approach.",
  [["Build every function, then publish once", "Waterfall, when you can wait"],
   ["Finish “student can see stock” in one sprint", "Agile, one usable part"],
   ["A truck and a sedan", "Different jobs, not a single winner"],
   ["Requirements, design, test, and release on every part", "What both approaches still do"]],
  "The pictures are the whole release, one slice, the comparison, and the shared cycle.",
  "A pull request is not one of these four.",
  "Lecture Nov 20",
  "The notes add documentation to the shared cycle.")

ma("w10", "github",
  "Match the GitHub word to his definition.",
  [["Branch", "A separate line so the current feature stays while you try a new one"],
   ["Pull request", "The discussion, test, and review before a merge"],
   ["Merge", "Adding the change to production"],
   ["History after the merge", "Why you can return to the older version"]],
  "Isolation, review, production, and the kept history are four different ideas.",
  "GitHub remains a tool. It is not a Scrum role.",
  "Lecture Nov 25",
  "Done is the acceptance criteria plus the Definition of Done, after the merge.")

ma("w10", "scrum",
  "Match the loan moment to the event.",
  [["Choose “students can view and request” as this sprint’s aim", "Sprint Planning"],
   ["A missing inventory feed shows up during the sprint", "Daily Scrum"],
   ["A student tries the screen and finds a confusing label", "Sprint Review"],
   ["The team decides to ask for review earlier next time", "Retrospective"]],
  "Aim, blocker, product, and teamwork are four events.",
  "The Product Owner would order a brand-new feature. That is not one of these four moments.",
  "Prof study notes, W10 p.7",
  "The Increment still has to meet the Definition of Done.")

ma("w10", "requirements",
  "Match the loan sentence to its type.",
  [["Students cannot tell which laptops are free", "Problem"],
   ["A student can request an available laptop", "Functional requirement"],
   ["Student data stays protected", "Quality requirement"],
   ["As a student, I want to see available laptops so I can choose one", "User story"]],
  "The stuck user, the behaviour, the constraint, and the story pattern are different.",
  "Given/When/Then would be the acceptance criterion.",
  "Prof study notes, W10 p.6",
  "Both the behaviour and the quality constraint need a check.")

ma("w10", "github",
  "Match the mistake to the rule it breaks.",
  [["The author approves the pull request", "The author cannot approve their own pull request"],
   ["The card moves to Done when the pull request opens", "Done waits for the acceptance criteria and the Definition of Done"],
   ["The Issue closes when the branch is created", "A closing keyword acts when the pull request is merged"],
   ["Every Project card jumps to Done on merge", "You still verify the board"]],
  "Self-approval, early Done, early close, and a magic board are four different mistakes.",
  "A branch is still just a separate line of changes.",
  "Software engineering study notes, section 7",
  "Review happens before the merge.")

ma("w10", "sdlc",
  "Match the increment to what the user can do.",
  [["Iteration 1", "See which laptop models are available"],
   ["Iteration 2", "Request an available laptop"],
   ["Iteration 3", "Staff confirm, and errors are clearer"],
   ["After the pilot", "Feedback reorders the later work"]],
  "Each increment is usable. Feedback then changes what is next.",
  "Waterfall would hold the release until the whole set was finished, if the information was already known.",
  "Lecture Nov 20",
  "Maintenance fixes what that feedback finds, and the fix is retested.")

ma("w10", "scrum",
  "Match the accountability to the loan decision.",
  [["Which request is next", "Product Owner"],
   ["The calendar service is down", "Scrum Master"],
   ["How the form is built", "Developers"],
   ["Whether the increment is usable", "Definition of Done"]],
  "Order, impediment, implementation, and the quality bar are different.",
  "A job title such as tester does not replace the accountability.",
  "Prof study notes, W10 p.7",
  "The Sprint Backlog holds the goal, the selected items, and the plan.")

# ----- W11 -----
mc("w11", "trace-rules",
  "An available charger is at 49%. What is the result, and what must not change?",
  ["Reject. No loan, and the status stays Available", "Approve, because 49 is close to 50", "Approve and set the battery to 50", "Create a loan and leave the status Available"],
  "Reject. No loan, and the status stays Available",
  "At least 50% does not include 49.",
  "50% on an available charger approves. 20% rejects. Already On Loan rejects even at 80%.",
  "OOP study notes, section 6",
  "Write that expected result before you run the test.")

mc("w11", "trace-rules",
  "An available guide is at 60%, and every other condition is valid. The museum rule says at least 60%. What happens?",
  ["Approve. Create the LendingRecord and set In Use together", "Reject, because 60 is only the boundary", "Approve, but leave the guide Available", "Reject, because past loans might exist"],
  "Approve. Create the LendingRecord and set In Use together",
  "At least 60% includes 60 when the guide is available.",
  "59% rejects and changes nothing. Already In Use rejects even when the charge is high.",
  "Prof study notes, W11 p.8",
  "Keep the other conditions valid while you test this one number.")

mc("w11", "history-price",
  "The cart checked stock when the line was added. Before checkout, someone else buys the last item. Checkout must:",
  ["Fail the whole cart if that line now fails, with no Order and no stock change", "Trust the earlier check", "Order the other lines", "Let stock go negative"],
  "Fail the whole cart if that line now fails, with no Order and no stock change",
  "Adding a line does not reserve stock. Checkout is all-or-nothing.",
  "The stationery request uses the same rule at completion.",
  "OOP study notes, section 7",
  "A successful checkout would store the price at that later moment.")

mc("w11", "oop-model",
  "He said a loan can be an object even though it is not a physical charger. What is the loan’s job?",
  ["A record of the borrowing, with its own id, the student, the charger, and the due time", "A second copy of the charger class", "The battery percentage", "The catalogue price"],
  "A record of the borrowing, with its own id, the student, the charger, and the due time",
  "An object can be a process record, not only a physical thing.",
  "The loan stores the charger id so the two objects stay connected.",
  "Lecture Nov 27",
  "One charger can have many past loans and at most one active loan.")

mc("w11", "testing",
  "You change the expected result so it matches the bug you just saw. What have you hidden?",
  ["The defect", "The class name", "The sprint goal", "The storyboard"],
  "The defect",
  "A defect is a mismatch with the requirement. Moving the expected result erases the mismatch.",
  "Write the expected result before the run.",
  "Prof study notes, W11 p.9",
  "After a real repair, repeat the original case. That is the regression test.")

mc("w11", "oop-model",
  "loanOut() changes the status without checking Available or the battery. Which idea failed?",
  ["Encapsulation", "Abstraction of the sticker", "The sprint review", "Texture filtering"],
  "Encapsulation",
  "Encapsulation keeps the rule with the state it protects.",
  "Abstraction is the separate choice to omit the sticker unless a requirement uses it.",
  "Prof study notes, W11 p.9",
  "An underscore in a Python name does not enforce that check.")

mc("w11", "trace-rules",
  "M8 is In Use at 90%. A second lending request arrives. Which condition fails?",
  ["Availability. The charge does not matter while a loan is active", "The charge, because 90% is too high", "The past history, which must be deleted", "The price"],
  "Availability. The charge does not matter while a loan is active",
  "One guide cannot have two active lending records.",
  "A rejection changes neither the record nor the guide.",
  "Prof study notes, W11 p.8",
  "If no loan is active and the guide is available at 90%, the charge rule passes.")

mc("w11", "history-price",
  "SupplyItem shows CAD 5. The purchase of three folders still shows CAD 4. Which record is allowed to change when the catalogue changes?",
  ["SupplyItem, the current price. Not the PurchaseEntry", "The PurchaseEntry, so the old total becomes 15", "Both, always", "Neither, so the catalogue cannot change either"],
  "SupplyItem, the current price. Not the PurchaseEntry",
  "The current price and the historical price are different facts.",
  "3 times CAD 4 stays CAD 12.",
  "Prof study notes, W11 p.10",
  "OrderLine in Campus Cart is the same historical snapshot.")

mc("w11", "testing",
  "A unit test of isReady() passes at 80%, but the loan record is created while the charger stays Available. Which further test is required?",
  ["An integration test that the record and the status change together", "Another unit test of the same method only", "A storyboard", "A package install"],
  "An integration test that the record and the status change together",
  "Unit is one method. Integration is the cooperating parts.",
  "The unit test cannot see that the two updates disagree.",
  "Prof study notes, W11 p.9",
  "Passing either test is evidence for that case, not for every case.")

mc("w11", "oop-model",
  "Pseudocode says: if Available and battery at least 50%, approve. The program has not been written. What can a test observe?",
  ["Nothing yet. Pseudocode does not run. Source code has to implement it", "The pseudocode’s own output", "A passing regression test", "The board moving to Done"],
  "Nothing yet. Pseudocode does not run. Source code has to implement it",
  "Pseudocode is a plan without one language’s syntax.",
  "The algorithm is the ordered procedure. The requirement is the allowed behaviour.",
  "OOP study notes, section 2",
  "The safe order in that plan is every check, then one combined update.")

mc("w11", "trace-rules",
  "C14 is Available at exactly 50%. Why is the loan approved?",
  ["At least 50% includes the boundary 50", "50% is below the rule", "The status does not matter", "The loan is two hours only when the battery is 80%"],
  "At least 50% includes the boundary 50",
  "The word at least includes the boundary value.",
  "49% does not. The museum boundary is 60, not 50.",
  "OOP lecture, slides 14 and 19",
  "Success still creates the loan and marks the charger On Loan together.")

mc("w11", "history-price",
  "RequestEntry holds a product reference and a positive quantity. It does not hold:",
  ["The unit price at completion. That belongs on PurchaseEntry", "The quantity", "The reference to the item", "A positive number"],
  "The unit price at completion. That belongs on PurchaseEntry",
  "The pending line is not the historical price.",
  "SupplyItem holds the current price and the stock.",
  "Prof study notes, W11 p.10",
  "Adding the entry checks quantity and does not reserve stock.")

mc("w11", "testing",
  "You hold the guide Available and try 59, then 60, then 80. Then you set it In Use at 80. Why is the last case separate?",
  ["So you know the failure is availability, not the charge", "Because 80% is not a real charge", "Because integration tests cannot use 80%", "Because the first three already proved every rule"],
  "So you know the failure is availability, not the charge",
  "Change one condition at a time.",
  "59, 60, and a high value are the charge boundary. In Use is the other condition.",
  "Prof study notes, W11 p.8",
  "A failed case changes nothing stored.")

mc("w11", "oop-model",
  "Dave is one student object. A Student class is extra unless:",
  ["A requirement needs student state or behaviour beyond an id on the loan", "Every noun becomes a class", "The battery is above 50%", "The catalogue price changes"],
  "A requirement needs student state or behaviour beyond an id on the loan",
  "Keep nouns that have identity, state, lifecycle, or behaviour.",
  "In the small model the student id can live on the loan.",
  "OOP study notes, section 4",
  "Battery percentage is an attribute of the charger, not its own object.")

mc("w11", "trace-rules",
  "Both the charger rule and the museum rule reject by leaving stored state alone. What is different?",
  ["The threshold: 50% for the charger, 60% for the guide", "The charger allows two active loans", "The museum changes the guide even on failure", "There is no difference, including the numbers"],
  "The threshold: 50% for the charger, 60% for the guide",
  "Do not reuse 50 when the question is the museum, or 60 when the question is the charger.",
  "Both still require availability, and both apply the success updates together.",
  "Prof study notes, W11 pp.8–9",
  "Past loans do not by themselves block a new one if none is active.")

mc("w11", "testing",
  "The notes say a passing set of tests is not proof of every behaviour. What is it?",
  ["Evidence for the cases you actually ran", "A guarantee there is no defect", "The Definition of Done for every future sprint", "A replacement for the requirement"],
  "Evidence for the cases you actually ran",
  "Testing does not prove the cases you did not run.",
  "A defect remains a mismatch with the requirement.",
  "Prof study notes, W11 p.9",
  "Repeat the old failure after a fix if you want regression evidence.")

mc("w11", "oop-model",
  "Objects collaborate. The loan does not become the charger. How do they stay connected?",
  ["The loan stores the charger id", "They share one class", "The sticker colour links them", "The catalogue price links them"],
  "The loan stores the charger id",
  "The loan refers to the charger. It is a different object.",
  "Create the loan and update the charger together only after the checks.",
  "Lecture Nov 27",
  "Many historical loans can store that id. Only one of them may be active.")

mc("w11", "history-price",
  "Payment and delivery are out of scope in Campus Cart. A question that asks how the order is shipped should be answered:",
  ["That decision is outside this case", "By reducing stock twice", "By reserving stock at add-to-cart", "By changing the old OrderLine price"],
  "That decision is outside this case",
  "The notes put payment and delivery out of scope.",
  "In scope: the recheck, the all-or-nothing checkout, and the price snapshot.",
  "OOP study notes, section 7",
  "Do not invent a shipping rule for this case.")

mc("w11", "trace-rules",
  "C12 is Available at 80% and the loan is approved. The due time is:",
  ["Two hours after the start", "Thirty minutes", "The next day, always", "Unchanged, because approval does not create a loan"],
  "Two hours after the start",
  "A successful charger loan lasts two hours and marks the charger On Loan.",
  "A rejection does not create that due time, because it does not create the loan.",
  "OOP study notes, section 3",
  "The museum success creates a LendingRecord instead. Do not mix the two results.")

mc("w11", "testing",
  "canLend() is a method. M8 is an object. AudioGuide is a class. chargePercent is:",
  ["An attribute", "A second class", "A test level", "A paradigm"],
  "An attribute",
  "Attributes store state. Methods are the behaviour.",
  "The phrase “charge is 68%” is a value of that attribute, not another object.",
  "Prof study notes, W11 p.9",
  "Charger, C12, batteryPercent, and loanOut() are the same four roles.")

mc("w11", "oop-model",
  "A decorative sticker is on the guide. The lending rule never mentions it. Abstraction says:",
  ["Leave it out, unless a later requirement uses it", "Store every visible detail", "Store it as the invariant", "Store it instead of the charge"],
  "Leave it out, unless a later requirement uses it",
  "Abstraction keeps what the task uses.",
  "Encapsulation is what forces the lending operation to check charge and availability.",
  "Prof study notes, W11 p.9",
  "The charger notes omit desk-drawer location for the same reason.")

od("w11", "trace-rules",
  "Put an available guide at 59% through the rule.",
  ["Record the start: Available, 59%",
   "Check at least 60% and see that it fails",
   "Do not create a LendingRecord",
   "Leave the guide Available"],
  "A failed condition stops before any stored change.",
  "60% with the same availability would pass and then update both.",
  "Prof study notes, W11 p.8",
  "In Use would be a different failed condition even at a high charge.")

od("w11", "history-price",
  "Put the CAD 4 purchase in order.",
  ["The folders are added. Stock is checked and not reserved",
   "Completion checks every line",
   "All lines pass, so the purchase records CAD 4 and stock falls together",
   "The catalogue later becomes CAD 5 and the purchase still shows CAD 4"],
  "The historical price is written at completion and is not rewritten by the catalogue.",
  "One failed line would have stopped the purchase and the stock change.",
  "Prof study notes, W11 p.10",
  "3 times 4 is 12.")

od("w11", "testing",
  "Put the evidence in order.",
  ["Write what should happen before you run anything",
   "Run the case and record what did happen",
   "If they differ, call it a defect against the requirement",
   "After the repair, run that same case again"],
  "The expected result comes first, or the defect is not visible.",
  "The rerun is regression evidence for that case only.",
  "Prof study notes, W11 p.9",
  "He said a defect is an observed result that violates the requirement.")

od("w11", "oop-model",
  "Put a charger and a loan being created in the safe order.",
  ["Find charger C12",
   "See that it is Available and at least 50%",
   "Create the loan that stores C12’s id",
   "Mark C12 On Loan as part of that same success"],
  "The loan and the status change together, and only after the checks.",
  "If the battery were 20%, you would stop before either change.",
  "OOP study notes, section 3",
  "The loan is its own object. It is connected by the charger id.")

od("w11", "testing",
  "Put the four test kinds next to one museum rule.",
  ["Call canLend() alone",
   "Try 59, 60, and a high charge while the guide stays available",
   "Check that a success writes the LendingRecord and In Use together",
   "After a bug fix, run the case that used to fail"],
  "That order is unit, boundary, integration, then regression.",
  "Each one answers a different question.",
  "Prof study notes, W11 p.9",
  "None of them proves every other input.")

od("w11", "history-price",
  "Put a failed stationery completion in order.",
  ["The request has several lines. Nothing was reserved",
   "Completion checks every line",
   "One line fails",
   "No purchase is recorded and no stock changes"],
  "One failure rolls back the whole completion.",
  "The lines that would have passed are not purchased on their own.",
  "Prof study notes, W11 p.10",
  "Campus Cart checkout is the same all-or-nothing rule.")

od("w11", "oop-model",
  "Put his class-versus-object steps in order.",
  ["Name the kind, such as Charger",
   "List the state and behaviour every charger has",
   "Make one instance, such as C12 at 80% and Available",
   "Let that instance’s method enforce the rule"],
  "The kind comes before the example, and the method stays with the state.",
  "Professor is a kind. El Sayed is one instance. The same split.",
  "Lecture Nov 27",
  "A model name such as Mazda CX-5 is still a kind until you point at one car.")

ma("w11", "trace-rules",
  "Match the number to the rule that uses it.",
  [["49%", "Below the charger threshold, so reject"],
   ["50%", "The charger boundary, so approve if Available"],
   ["59%", "Below the museum threshold, so reject"],
   ["60%", "The museum boundary, so approve if available and the other conditions hold"]],
  "Read which object the question names before you use the number.",
  "On Loan or In Use fails even at a high number.",
  "Prof study notes, W11 pp.8–9",
  "A rejection changes nothing stored.")

ma("w11", "history-price",
  "Match the Campus Cart moment to the stored result.",
  [["Add a line while stock is enough", "Checked, not reserved"],
   ["Stock drops before checkout", "The earlier check is stale"],
   ["One line fails checkout", "No Order and no stock change"],
   ["Checkout works, then the catalogue price changes", "The OrderLine keeps the old price"]],
  "The cart is an intention until success.",
  "Payment and delivery are out of scope.",
  "OOP study notes, sections 7 and 8",
  "The stationery PurchaseEntry is the same kind of snapshot.")

ma("w11", "oop-model",
  "Match the word to the charger piece.",
  [["Charger", "The class"],
   ["C12", "The object"],
   ["batteryPercent", "The attribute"],
   ["loanOut()", "The method that must check before it changes status"]],
  "Kind, instance, state, and behaviour are four roles.",
  "The loan is a second class, not a field of the charger.",
  "Prof study notes, W11 p.9",
  "AudioGuide, M8, chargePercent, and canLend() are the museum version of the same four.")

ma("w11", "testing",
  "Match the mistake to what it breaks.",
  [["Expected result written after you see the bug", "You can no longer see the defect"],
   ["Only isReady() is tested, then the status is wrong", "You needed an integration test"],
   ["49% is treated as a pass", "At least 50% does not include 49"],
   ["The old failure is never run again", "You have no regression evidence"]],
  "The expected result, the scope of the test, the boundary, and the rerun are four different checks.",
  "A passing test is still only evidence for that case.",
  "Prof study notes, W11 p.9",
  "He said the test asks whether the outcome matches the requirement, not whether the code looks elegant.")

ma("w11", "trace-rules",
  "Match the success to the pair of changes.",
  [["Charger approved", "A loan exists and the status is On Loan"],
   ["Charger rejected", "No loan, and the status is unchanged"],
   ["Guide approved", "A LendingRecord exists and the status is In Use"],
   ["Guide rejected", "No LendingRecord, and the guide is unchanged"]],
  "Success updates the record and the status together. Failure updates neither.",
  "The due time on a charger loan is two hours. That is not the museum result.",
  "Prof study notes, W11 pp.8–9",
  "Do not approve on charge alone when the item is already out.")

ma("w11", "oop-model",
  "Match the idea to the example he wanted.",
  [["Encapsulation", "The operation checks the rule before the status changes"],
   ["Abstraction", "The sticker is omitted"],
   ["Invariant", "One active loan"],
   ["Collaboration", "The loan stores the charger id"]],
  "Protecting state, dropping detail, the rule that stays true, and the link between objects are different.",
  "Pseudocode is the plan that does not run.",
  "Lecture Nov 27",
  "A class is the kind. C12 is the instance.")

ma("w11", "history-price",
  "Match the stationery piece to what it stores.",
  [["SupplyItem", "Current price and stock"],
   ["RequestEntry", "Item reference and a positive quantity, with nothing reserved"],
   ["Purchase", "The completed request"],
   ["PurchaseEntry", "Quantity and the unit price at completion"]],
  "Current facts and historical facts are on different records.",
  "CAD 5 can appear on SupplyItem while CAD 4 remains on PurchaseEntry.",
  "Prof study notes, W11 p.10",
  "One failed line at completion blocks every stock change.")

# ----- W12 -----
mc("w12", "geometry",
  "He put the origin of the WebGL axes at:",
  ["x = 0, y = 0, and z = 0", "x = 1, y = 1, and z = 1", "The top-left pixel only", "A key frame"],
  "x = 0, y = 0, and z = 0",
  "The directions are then x to the right, y up, and z as depth out of the screen.",
  "A vertex position is measured from that origin.",
  "Lecture Dec 4",
  "Do not swap y and z.")

mc("w12", "geometry",
  "He described a vertex as the intersection of edges, and a face as:",
  ["A plane made from four vertices on the cube", "A single pixel", "A storyboard panel", "A joint in a skeleton"],
  "A plane made from four vertices on the cube",
  "The cube has 8 vertices and 6 faces. Each of those faces uses 4 vertices.",
  "Geometry is the vertices and the faces. Material is the texture.",
  "Lecture Dec 4",
  "On his diagram, vertices 4, 5, 0, and 1 were the front face, and 7, 4, 5, and 6 were the top.")

mc("w12", "geometry",
  "He said the material, such as metal or wood, is represented by:",
  ["A texture, using a colour or an image", "The vertex count alone", "The storyboard", "The physical law of a fall"],
  "A texture, using a colour or an image",
  "Geometry is the vertex and the face. Material is the texture.",
  "The notes say a texture is a 2D image used to decorate a surface.",
  "Lecture Dec 4",
  "Wrapping repeats that image. Filtering resizes it.")

mc("w12", "geometry",
  "A normal, as he pointed around the cube, is a direction such as up or toward the front. It is not:",
  ["The x, y, z location", "The way the face points", "An attribute of the vertex", "Used to tell faces apart"],
  "The x, y, z location",
  "Position is the location. The normal is the direction.",
  "Colour is RGBA. Texture is the image.",
  "Lecture Dec 4",
  "Alpha inside RGBA is transparency, not the normal.")

mc("w12", "pipeline",
  "Rasterization converts the 3D description into fragments. Those fragments are not yet:",
  ["Pixels on the 2D screen", "Related to the primitives", "Inputs to fragment processing", "Part of the pipeline"],
  "Pixels on the 2D screen",
  "A fragment is a 3D projection of a pixel. The pixel is the screen point after output merging.",
  "Fragment processing prepares appearance, including texture, before that merge.",
  "Prof study notes, W12 p.11",
  "Vertex processing is the stage before rasterization.")

mc("w12", "light",
  "The question says “Phong” and “like the sun.” Which light type is that on the slide?",
  ["Diffuse", "Specular as a smooth-surface bounce", "Refraction", "A key frame"],
  "Diffuse",
  "On the Phong slide, diffuse is a distant light like the sun, and specular is a point like a bulb.",
  "If the question instead says the bounce off a smooth surface, that notes wording is specular reflection.",
  "Computer graphics lecture, slide 19",
  "Ambient is constant scene light. Emissive is light the object emits.")

mc("w12", "animation",
  "Key frames fix the arm’s poses. The parcel then falls. Which name belongs to the fall?",
  ["Dynamics", "In-betweening", "The storyboard", "Texture wrapping"],
  "Dynamics",
  "Dynamics uses physical laws. In-betweening only fills frames between key poses.",
  "Kinematics would name how the arm’s joints made the pose.",
  "Prof study notes, W12 p.12",
  "Avars and motion capture stay with kinematics.")

mc("w12", "light",
  "A texture is the right size on the model and too large on screen. Which operation adjusts it?",
  ["Filtering", "Wrapping", "A storyboard", "A scheduler"],
  "Filtering",
  "Filtering minifies or magnifies when the resolutions differ.",
  "Wrapping repeats the image. It does not fix the size.",
  "Prof study notes, W12 p.11",
  "Both happen while fragments are processed.")

mc("w12", "pipeline",
  "Modeling has built the scene. Rendering has coloured the pixels. Displaying then:",
  ["Shows the image in real time or stores it", "Builds the mesh again", "Writes the key frames", "Chooses TCP"],
  "Shows the image in real time or stores it",
  "Displaying presents or stores the rendered result.",
  "A game viewing the image is the real-time case. A motion picture file is the stored case.",
  "Computer graphics lecture, slide 7",
  "He told the class to watch the explanation of rendering, which is the colouring step before this.")

mc("w12", "geometry",
  "RGBA channels run from 0.0 to 1.0. If alpha is 0, the notes’ meaning is:",
  ["Fully transparent", "Fully to the right on x", "A finished animation", "A specular bulb"],
  "Fully transparent",
  "Alpha is transparency. The range on the slide is 0.0 to 1.0.",
  "R, G, and B are the colour channels, not directions.",
  "Computer graphics lecture, slide 5",
  "The normal is a different attribute.")

mc("w12", "animation",
  "The storyboard is finished as sketches. No key frames exist yet. What is still missing before in-betweening?",
  ["The selected moments the in-between frames must connect", "The GPU", "The package install", "The Product Backlog"],
  "The selected moments the in-between frames must connect",
  "Key frames come after the storyboard and before the fill.",
  "The storyboard is the plan, not the final rendered frames.",
  "Prof study notes, W12 p.12",
  "Viewing the sequence is the last of the four animation steps.")

mc("w12", "light",
  "Light goes into the surface instead of bouncing. The notes call that refraction. A smooth bounce is:",
  ["Specular reflection", "Refraction as well", "Emissive light", "Rasterization"],
  "Specular reflection",
  "Reflection bounces. Specular is the smooth case. Diffuse scatters.",
  "Refraction passes through. It is not a bounce.",
  "Prof study notes, W12 p.12",
  "Do not use the Phong “bulb” meaning unless the question says Phong.")

mc("w12", "pipeline",
  "The four stages in order are vertex processing, rasterization, fragment processing, output merging. Texture is used in:",
  ["Fragment processing", "Vertex processing", "Modeling, before any stage", "The storyboard"],
  "Fragment processing",
  "Fragment processing prepares appearance, including texture.",
  "Vertex processing works on vertices. Output merging produces pixels.",
  "Prof study notes, W12 p.11",
  "Wrapping and filtering are the two texture adjustments in that stage.")

mc("w12", "geometry",
  "On his cube diagram, vertices 7, 4, 5, and 6 were one face and vertices 4, 5, 0, and 1 were another. What do four vertices define?",
  ["A face, and the normal says which way that face points", "A pixel", "A key frame", "A protocol"],
  "A face, and the normal says which way that face points",
  "Four vertices make one face of the cube. The normal is that face’s direction.",
  "The cube still has 8 vertices and 6 faces altogether.",
  "Lecture Dec 4",
  "Geometry is those vertices and faces. The wood or metal look is the texture.",
  "", "", "medium")

mc("w12", "animation",
  "Kinematics is selected for a character’s arm. Which extra terms did the slide put with it?",
  ["Avars and motion capture", "The laws used for a falling ball", "TCP and UDP", "apt and sudo"],
  "Avars and motion capture",
  "Kinematics uses joints and appendages. The slide lists avars and motion capture there.",
  "A falling ball is dynamics.",
  "Computer graphics lecture, slide 21",
  "In-betweening is neither of those motion methods.")

mc("w12", "pipeline",
  "The GPU can run calculations that are not graphics. The graphics card that holds it is:",
  ["Attached to the computer’s bus", "The storyboard", "A Scrum artifact", "The file permission check"],
  "Attached to the computer’s bus",
  "The GPU speeds graphics work and can do other calculations.",
  "It does not replace modeling or the need to render.",
  "Computer graphics lecture, slide 17",
  "Scheduling CPU threads is the operating system, not the GPU.",
  "", "", "medium")

mc("w12", "light",
  "Ambient light is constant through the scene. A glowing object that is the light source is:",
  ["Emissive", "Ambient as well", "A fragment", "A relative path"],
  "Emissive",
  "Emissive light is emitted by the object. Ambient light is the constant scene light.",
  "They are easy to swap, so read which one the question names.",
  "Prof study notes, W12 p.12",
  "The Phong slide uses the same pair.")

mc("w12", "geometry",
  "2D graphics manipulates flat images. 3D graphics adds:",
  ["Depth, so the object has width, height, and depth", "A requirement that there is no rendering", "Only sound", "A ban on vertices"],
  "Depth, so the object has width, height, and depth",
  "A 3D object can be turned and seen from other angles.",
  "Rendering still turns that scene into a flat image.",
  "Computer graphics lecture, slide 3",
  "The game week uses sequential pictures for 2D games and triangles for 3D games.")

od("w12", "geometry",
  "Put his cube explanation in order.",
  ["Start from the origin at 0, 0, 0",
   "Place vertices as intersections of edges",
   "Group four vertices into a face",
   "Give that face a normal for its direction, and a texture for its material"],
  "The origin comes first, then points, then faces, then direction and material.",
  "The cube has 8 vertices and 6 faces.",
  "Lecture Dec 4",
  "x is right, y is up, and z is the depth.")

od("w12", "pipeline",
  "Put a textured cube through the pipeline.",
  ["Vertex processing works on the eight vertices",
   "Rasterization makes fragments",
   "Fragment processing applies the texture",
   "Output merging writes the pixels"],
  "Texture waits for fragment processing. Pixels wait for the merge.",
  "A primitive is the input. A fragment is not yet a pixel.",
  "Prof study notes, W12 p.11",
  "Wrapping or filtering can happen in that texture step.")

od("w12", "animation",
  "An arm moves, then a ball drops. Put the names in order.",
  ["Sketch the storyboard",
   "Set the arm’s key frames",
   "Fill the in-between frames",
   "Use dynamics for the ball’s fall"],
  "The animation plan is finished as frames before the separate physics question.",
  "Kinematics would be the name if the question asked how the joints posed the arm.",
  "Prof study notes, W12 p.12",
  "Viewing the frame sequence is part of the plan, not the physics.")

od("w12", "light",
  "Put the light words in the order a surface is explained in the notes.",
  ["Light hits the surface",
   "If it bounces, call it reflection",
   "If the bounce is smooth, call it specular. If it scatters, call it diffuse",
   "If it passes into the surface, call it refraction instead"],
  "Reflection and refraction are the first split. Specular and diffuse split the bounce.",
  "Ambient and emissive are scene light and object light, not this surface split.",
  "Prof study notes, W12 p.12",
  "The Phong list is a different wording. Use it when the question says Phong.")

od("w12", "pipeline",
  "Put modeling, rendering, and displaying in order, with the pixel decision in its place.",
  ["Modeling constructs the scene",
   "Rendering decides the pixel colours",
   "The result is a 2D image of the 3D scene",
   "Displaying shows it live or stores it"],
  "You cannot display a picture rendering has not made.",
  "He told the class to pay attention to the rendering explanation.",
  "Prof study notes, W12 p.11",
  "A game is the live case. A motion picture file is the stored case.")

od("w12", "geometry",
  "Put the four vertex attributes in the order the lecture named them.",
  ["Position, the x, y, and z",
   "Colour, the RGBA value",
   "Normal, the direction",
   "Texture, the image on the surface"],
  "He listed position, then colour, then the direction, then the texture.",
  "Alpha is inside the colour. It is not the normal.",
  "Lecture Dec 4",
  "Four vertices with those attributes can define one face.")

ma("w12", "geometry",
  "Match the cube fact to the number or role.",
  [["Vertices on the cube", "8"],
   ["Faces on the cube", "6"],
   ["Vertices that define one of those faces", "4"],
   ["Origin of the axes", "x, y, and z are all 0"]],
  "The counts and the origin are four different facts.",
  "A normal is a direction, not a count.",
  "Lecture Dec 4",
  "Material is a texture, not another count.")

ma("w12", "pipeline",
  "Match the pipeline word to the definition.",
  [["Primitive", "An input to the pipeline"],
   ["Fragment", "A 3D projection of a pixel"],
   ["Pixel", "A point on the 2D grid"],
   ["Output merging", "The stage that produces those pixels"]],
  "Input, projection, screen point, and the last stage are different.",
  "Rasterization is the stage that produces fragments.",
  "Computer graphics lecture, slide 16",
  "Texture is applied before the merge, in fragment processing.")

ma("w12", "light",
  "Match the phrase to the term in the notes.",
  [["Bounces off", "Reflection"],
   ["Smooth bounce", "Specular reflection"],
   ["Scattered bounce", "Diffuse reflection"],
   ["Passes into the surface", "Refraction"]],
  "Read bounce versus pass-through first, then what kind of bounce.",
  "Ambient and emissive are not bounces.",
  "Prof study notes, W12 p.12",
  "Phong diffuse means a distant light like the sun. That is a different list.")

ma("w12", "animation",
  "Match the job to the name.",
  [["Sketches of the whole animation", "Storyboard"],
   ["One chosen moment", "Key frame"],
   ["Frames filled between those moments", "In-betweening"],
   ["Where a dropped ball goes", "Dynamics"]],
  "Plan, moment, fill, and physics are different.",
  "Kinematics would be the arm’s joints, not the ball.",
  "Prof study notes, W12 p.12",
  "The storyboard is not the final set of rendered frames.")

ma("w12", "geometry",
  "Match the attribute to what he said it is not.",
  [["Position", "Not the direction"],
   ["Normal", "Not the x, y, z location"],
   ["Alpha", "Not a joint angle"],
   ["Texture", "Not the mesh itself"]],
  "Location, direction, transparency, and the image are easy to swap.",
  "The mesh is vertices and faces. The texture is the material.",
  "Lecture Dec 4",
  "RGBA values on the slide run from 0.0 to 1.0.")

ma("w12", "pipeline",
  "Match the step to what it does not do.",
  [["Modeling", "Does not yet decide the final pixel colours"],
   ["Rendering", "Does not stop at the mesh"],
   ["Displaying", "Does not build the geometry"],
   ["The GPU", "Does not replace the need to model and render"]],
  "Build, colour, present, and accelerate are different.",
  "A storyboard is an animation plan, not one of these.",
  "Prof study notes, W12 p.11",
  "He flagged rendering as the step that turns the scene into an image.")

# ----- W13 -----
mc("w13", "gdd-engine",
  "The console Snake used the letter O for the head and F for the fruit. He said a high-quality game replaces those with:",
  ["Images, such as a snake and a piece of fruit you can see", "More letters", "A pull request", "An apt package"],
  "Images, such as a snake and a piece of fruit you can see",
  "Letters were enough only because a console can print a character at x and y.",
  "High-quality graphics and animation are a reason to use an engine.",
  "Lecture Dec 11",
  "The boundary in that demo was a hash character. Position was x, y and fruitX, fruitY.")

mc("w13", "gdd-engine",
  "He compared modules in the Snake program to parts of a car. Why split main, input, logic, and draw?",
  ["So each job can be found in its own place", "So the game has no loop", "So UDP is unnecessary", "So the design document can be skipped"],
  "So each job can be found in its own place",
  "Separation puts each responsibility in its own module.",
  "Main keeps looping. Input reads the direction. Logic updates. Draw shows the screen.",
  "Lecture Dec 9",
  "After the fruit is eaten, logic places a new one at random.")

mc("w13", "graphics-net",
  "He said you cannot call TCP or UDP better in general. What chooses?",
  ["Whether this game needs trusted delivery or speed", "Whichever has the larger buffer always", "The Game Design Document’s font", "The number of triangles"],
  "Whether this game needs trusted delivery or speed",
  "TCP is reliable and ordered, and slower. UDP does not guarantee arrival or order, and favours speed.",
  "Chess and Ludo fit TCP. Shooters and races fit UDP.",
  "Lecture Dec 11",
  "His Amazon picture was a signature for TCP and leaving the package for UDP.")

mc("w13", "gdd-engine",
  "A local console program is not online. He gave that as a reason to add:",
  ["A network engine, if players must share a session", "A second copy of the letter O", "A retrospective", "A vertex normal"],
  "A network engine, if players must share a session",
  "The Snake program ran on one machine. Online play needs networking.",
  "Mathematics and physics are the reason for falling and collisions, which is a different need.",
  "Lecture Dec 11",
  "The seven components still include memory management.")

mc("w13", "graphics-net",
  "He wanted about 48 frames each second so the motion still reads as animation. Many triangles then need:",
  ["Scene-management structures, so the render stays efficient", "A slower frame rate on purpose", "TCP for every triangle", "The letter F"],
  "Scene-management structures, so the render stays efficient",
  "Scene management organizes a heavy render. It is not an AI role.",
  "Polygons become triangles before that render.",
  "Lecture Dec 11",
  "OpenGL and Direct3D are the graphics APIs used to draw those triangles.")

mc("w13", "game-ai",
  "He used AI for a score or a winner as well as for movement. Choosing the winner is:",
  ["Decision making", "Locomotion", "Steering", "Rendering"],
  "Decision making",
  "Decision making chooses the action or the game decision.",
  "Neural networks, genetic algorithms, and rules are the techniques for that choice.",
  "Lecture Dec 11",
  "Walk, run, jump, and climb are locomotion. The route is steering.")

mc("w13", "gdd-engine",
  "He said a game engine is an environment you build inside, and a library is something your program calls. Which is the engine?",
  ["The place where you also run and publish the game", "Only one function you call", "The design document", "The console letter O"],
  "The place where you also run and publish the game",
  "The engine exposes functions, and it is also where the game runs.",
  "OpenGL and Direct3D are libraries for drawing, not the whole engine.",
  "Lecture Dec 11",
  "Unity and Unreal are commercial engines. Irrlicht and Ogre3D are free engines.")

mc("w13", "graphics-net",
  "A polygon is any shape with many sides. Before the hardware draws it, the lecture says it becomes:",
  ["Triangles", "A storyboard", "A TCP packet", "A sprint"],
  "Triangles",
  "Triangles are the building blocks. A polygon is converted into them.",
  "The image then appears as pixels.",
  "Prof study notes, W13 p.13",
  "2D games can use sequential pictures instead of that triangle path.")

mc("w13", "gdd-engine",
  "The Game Design Document is written so the team shares one description. It includes cut scenes. It does not include:",
  ["The company’s tax records", "The story", "The level design", "The sound"],
  "The company’s tax records",
  "The document describes the game: story, play, levels, interface, animation, effects, sound, and cut scenes.",
  "Weapons and dramatic cut scenes are on the lecture list too.",
  "Prof study notes, W13 p.13",
  "Implementation comes after that description.")

mc("w13", "game-ai",
  "The route is correct and the choice was correct, but the run animation is wrong. Which role failed?",
  ["Locomotion", "Steering", "Decision making", "Audio"],
  "Locomotion",
  "Locomotion is how the body moves: walk, run, jump, climb.",
  "Steering would be a bad route. Decision making would be a bad action.",
  "Prof study notes, W13 p.14",
  "A wrong fall, physically, would be mathematics and physics instead.")

mc("w13", "graphics-net",
  "UDP does not check every delivery, which is why he called it fast. What does it not promise?",
  ["That the data arrives, or arrives in order", "That it can be used in a game", "That it is connectionless", "That a race can prefer it"],
  "That the data arrives, or arrives in order",
  "UDP is connectionless and does not guarantee arrival or order.",
  "TCP does check, and is slower. A game may use more than one protocol.",
  "Lecture Dec 11",
  "The slide also lists a 4096-byte maximum buffer on UDP.")

mc("w13", "gdd-engine",
  "He told the class to give graphics and game development extra study time because together they are about 30%. The study notes split that 30% as:",
  ["15% graphics and 15% game development", "30% graphics and 0% games", "20% graphics and 10% games", "The whole test"],
  "15% graphics and 15% game development",
  "He rounded the spoken weights. The notes use 15% and 15%.",
  "OOP is the largest single share, at 20%. There had been quizzes on the earlier weeks, which is why he flagged this 30%.",
  "Lecture Dec 11",
  "Test 2 is still weeks 8 to 13 only.")

mc("w13", "gdd-engine",
  "Memory management is easy to leave off the engine list. The notes include it so that:",
  ["The memory the game uses has an owner", "Input has two owners", "Audio can be skipped", "Triangles are optional"],
  "The memory the game uses has an owner",
  "It is one of the seven components.",
  "The other six are user controls, mathematics and physics, rendering, audio, networking, and artificial intelligence.",
  "Prof study notes, W13 p.13",
  "Scene management is the efficiency tool for many triangles. It is not a substitute for this component.")

mc("w13", "graphics-net",
  "2D games animate with sequential pictures. 3D games:",
  ["Build models from triangles and render them from a viewpoint", "Also use only sequential pictures", "Cannot show pixels", "Use the letter O as the only model"],
  "Build models from triangles and render them from a viewpoint",
  "A transformation places the view. The result is pixels.",
  "The Snake demo was neither of those. It was characters on a console.",
  "Game development lecture, slide 12",
  "OpenGL and Direct3D are the APIs for the 3D path.")

mc("w13", "game-ai",
  "Path planning is listed with steering, not with decision making. A character who picks the right cover but walks through the wall failed:",
  ["Steering", "Decision making", "The design document", "Rendering only"],
  "Steering",
  "Steering is how the agent gets from one point to another.",
  "The choice of cover was already correct, so decision making did its job.",
  "Prof study notes, W13 p.14",
  "If the running motion itself is wrong, that is locomotion.")

mc("w13", "gdd-engine",
  "From scratch, in the lecture, uses C++ and an IDE such as Visual Studio. A free downloaded engine is a different path. Which pair is the free one?",
  ["Irrlicht and Ogre3D", "Unreal and Unity", "OpenGL and Direct3D", "TCP and UDP"],
  "Irrlicht and Ogre3D",
  "Unreal and Unity are the commercial examples.",
  "OpenGL and Direct3D are graphics APIs. TCP and UDP are protocols.",
  "Game development lecture, slide 8",
  "The Snake video was the from-scratch path, not a free engine.")

mc("w13", "graphics-net",
  "An API, in his graphics explanation, is how you call an existing function. You would call OpenGL or Direct3D instead of:",
  ["Writing every render function yourself", "Writing the Game Design Document", "Choosing a sprint length", "Naming the snake with the letter O"],
  "Writing every render function yourself",
  "The API is the call into the library.",
  "The engine is more than that library, because you build and run the game inside it.",
  "Lecture Dec 11",
  "Triangles are what those libraries render.")

mc("w13", "game-ai",
  "Rule-based AI is grouped with neural networks and genetic algorithms. All three are:",
  ["Ways to choose an action, not ways to walk", "Locomotion methods", "Network protocols", "Pipeline stages"],
  "Ways to choose an action, not ways to walk",
  "They are decision-making techniques.",
  "You are not asked to implement them. Know which question they answer.",
  "Game development lecture, slide 14",
  "Walking is locomotion.")

od("w13", "gdd-engine",
  "Put the Snake from-scratch loop in order.",
  ["Set up the starting values",
   "Read input and change x and y",
   "Run the logic, including a new random fruit after one is eaten",
   "Draw O, F, and the hash boundary, then loop"],
  "Setup happens before the repeating input, logic, and draw.",
  "O is the head, F is the fruit, and the hash is the boundary.",
  "Lecture Dec 11",
  "A high-quality game replaces those characters with images.")

od("w13", "graphics-net",
  "Put his protocol decision in order.",
  ["Ask whether this game needs trusted, ordered messages or speed",
   "If it needs trust, choose TCP",
   "If the state changes constantly, choose UDP",
   "Do not claim UDP guarantees arrival, and do not claim every game uses only one"],
  "The need comes before the name.",
  "Chess fits TCP. A race fits UDP.",
  "Lecture Dec 11",
  "The signature-versus-leaving-the-package story is the same choice.")

od("w13", "game-ai",
  "The agent wants cover, the path is bad, and the run looks wrong. Put the diagnosis in order.",
  ["The choice of cover is decision making",
   "The bad path is steering",
   "The bad run is locomotion",
   "If the sound were also missing, that would be audio, a fourth component"],
  "Decide which symptom you were given before you name the part.",
  "One component does not stand for the others.",
  "Prof study notes, W13 p.14",
  "A physically wrong fall would be mathematics and physics instead of audio.")

od("w13", "gdd-engine",
  "Put the reasons for an engine after the console demo.",
  ["The console game is local and made of letters",
   "Images and motion need a graphics and animation engine",
   "Shared online play needs networking",
   "Falls and collisions need mathematics and physics you would otherwise write"],
  "Each limitation of the letter game is a reason for a component.",
  "Many triangles at about 48 frames a second are why the render gets heavy.",
  "Lecture Dec 11",
  "The design document still says what the game is.")

od("w13", "graphics-net",
  "Put a 3D character on screen.",
  ["Describe the shape as polygons",
   "Convert the polygons into triangles",
   "Render the triangles from a viewpoint",
   "Show pixels"],
  "The hardware path uses triangles, then the view, then pixels.",
  "A 2D character could instead be sequential pictures.",
  "Prof study notes, W13 p.13",
  "OpenGL or Direct3D is the API for that render.")

od("w13", "gdd-engine",
  "Put the build choices in the order the methods slide groups them.",
  ["Decide between a ready-made engine and writing one",
   "A free ready-made engine is downloaded at no cost",
   "A commercial ready-made engine may need a license",
   "Writing one uses a language such as C++ and an IDE such as Visual Studio"],
  "The first fork is ready-made or from scratch. Free and commercial are the two ready-made paths.",
  "Unity and Unreal are commercial. Irrlicht and Ogre3D are free.",
  "Game development lecture, slide 7",
  "The seven components still have to be accounted for either way.")

ma("w13", "gdd-engine",
  "Match the Snake piece to its job.",
  [["Letter O", "Head"],
   ["Letter F", "Fruit"],
   ["Hash character", "Boundary"],
   ["fruitX and fruitY", "Where the fruit is"]],
  "Two characters, the wall, and the fruit’s coordinates are different.",
  "x and y without the fruit prefix are the snake’s position.",
  "Lecture Dec 11",
  "Eating the fruit is logic. Drawing the letters is draw.")

ma("w13", "graphics-net",
  "Match the need to the choice.",
  [["A chess move must arrive in order", "TCP"],
   ["A race position changes every moment", "UDP"],
   ["A shape with many sides must be drawn", "Convert it to triangles"],
   ["Players share one online session", "Networking"]],
  "Reliable play, fast play, geometry, and online play are four needs.",
  "UDP does not guarantee the chess move. TCP is the slow careful one.",
  "Lecture Dec 11",
  "Scene management is what keeps a huge triangle count efficient.")

ma("w13", "game-ai",
  "Match the technique to the role that uses it.",
  [["Neural networks", "Decision making"],
   ["Genetic algorithms", "Decision making, alongside neural networks"],
   ["Rule-based AI", "Decision making, alongside the other two"],
   ["Path planning", "Steering"]],
  "Three techniques choose an action. Path planning is the route.",
  "You do not implement the techniques. You place them.",
  "Game development lecture, slide 14",
  "Walk and run are locomotion, not this list.")

ma("w13", "gdd-engine",
  "Match the limitation of the console game to the component that answers it.",
  [["Letters instead of a visible snake", "Rendering"],
   ["The program never leaves one machine", "Networking"],
   ["A fall has no physical law", "Mathematics and physics"],
   ["The game’s memory use has no owner", "Memory management"]],
  "Picture, online play, motion, and memory are four components.",
  "User controls would answer a key press. Audio would answer missing sound.",
  "Lecture Dec 11",
  "The engine slide is the one he called most important.")

ma("w13", "gdd-engine",
  "Match the path to the example.",
  [["C++ console Snake", "From scratch"],
   ["Unity", "Commercial engine"],
   ["Ogre3D", "Free engine"],
   ["Story, levels, and cut scenes", "Game Design Document"]],
  "Scratch, paid, free, and the design document are four paths or artifacts.",
  "Direct3D is a graphics API, not one of these four.",
  "Lecture Dec 11",
  "Irrlicht is the other free engine. Unreal is the other commercial engine.")

ma("w13", "game-ai",
  "Match the sentence to the role.",
  [["How does the body climb?", "Locomotion"],
   ["Which way around the obstacle?", "Steering"],
   ["Seek cover or keep going?", "Decision making"],
   ["The scene has too many triangles", "Scene management, not an AI role"]],
  "Body, route, choice, and render efficiency are different.",
  "Scene management keeps the frame rate usable. He wanted about 48 frames a second.",
  "Prof study notes, W13 p.14",
  "Audio is the component if the question is missing sound.")

# Shortfall to clear 200, still from the notes and the lectures he marked important.

mc("w8", "os-services",
  "The notes say an application may ask the OS to draw a window, not only to open a file. Who reaches the display hardware?",
  ["The operating system, through a driver", "The application, directly", "The scheduler, because drawing is a time slice", "apt, because drawing is a package"],
  "The operating system, through a driver",
  "The application requests a service. The OS arranges it and uses a driver for the hardware.",
  "The same split is the file read: the app asks, the OS checks, the driver retrieves.",
  "OS study notes, section 4",
  "A missing file, denied permission, and a disconnected device are still different failures of that request.")

ma("w8", "os-services",
  "Match each OS service from the opening list to the job that is actually that service.",
  [["Schedule CPU work", "Choose which runnable thread receives time"],
   ["Allocate memory", "Give the process its address space"],
   ["Check access", "Decide whether this user may read the file"],
   ["Use a driver", "Talk to the device after the access check"]],
  "Scheduling, memory, permission, and the device are four services.",
  "The application asks. It does not replace any of these four.",
  "Prof study notes, W8 p.2",
  "A waiting process need not occupy the CPU while the scheduler gives time to a runnable thread.")

mc("w9", "lang-concepts",
  "He compared a street-by-street route from Toronto to Guelph with the instruction “go west.” What did he say abstraction keeps?",
  ["The direction the problem needs, and it hides street names that are not required", "Every street name, because each one is necessary", "The volunteer’s favourite music", "The compiler"],
  "The direction the problem needs, and it hides street names that are not required",
  "Abstraction keeps the detail the problem uses and hides the rest.",
  "He said the street list is not reusable from a different start, such as York instead of downtown.",
  "Lecture Nov 13",
  "Capacity matters to sign-up. Favourite music is the same kind of hidden detail.")

mc("w9", "lang-concepts",
  "He said the detailed Toronto route is useful in one place and still fails a test he cares about. Which test?",
  ["You cannot reuse those street names from a different starting point", "It hides too much", "It has no direction", "It is written in SQL"],
  "You cannot reuse those street names from a different starting point",
  "“Go west” can be reused. The named streets cannot, once you start somewhere those streets are not.",
  "He called the direction the important part and asked the class to pay attention to abstraction.",
  "Lecture Nov 13",
  "A Shift still keeps capacity and the volunteer count. It does not keep an unrelated fact.")

od("w9", "lang-concepts",
  "Put his Toronto-to-Guelph abstraction in the order he argued it.",
  ["The problem is to head from Toronto toward Guelph",
   "A full list of street names includes detail the direction does not need",
   "“Go west” keeps the direction and hides those names",
   "That shorter instruction can be reused from more than one starting place"],
  "He used the example to show what to keep and what you can reuse.",
  "The detailed route is not wrong for one start. It is not the abstracted instruction.",
  "Lecture Nov 13",
  "Favourite music fails the same keep-or-hide test on the sign-up app.")

mc("w10", "github",
  "Version 2 of the loan app runs for a day and then crashes. He said the customers can return to version 1, which was working. What must be kept for that to be possible?",
  ["The earlier versions, so you can go back and then fix the new one", "Only version 2, because it is newer", "Only the Issue title", "The scheduler’s algorithm name"],
  "The earlier versions, so you can go back and then fix the new one",
  "He called that versioning, and he named GitHub as the tool that keeps the versions.",
  "Going back is not the same as calling the crashed version Done.",
  "Lecture Nov 20",
  "A branch is the separate line you use while the current version stays in place.")

ma("w10", "requirements",
  "The library practice asks for a page that renews an eligible loan. Match each sentence to its type.",
  [["As a borrower, I want to renew an eligible loan so I can keep it for the permitted period", "User story"],
   ["Given an eligible loan, when the borrower renews, then the due date moves and the loan stays out", "Acceptance criterion"],
   ["The renew control can be used with a keyboard, and that check is written down", "Quality requirement"],
   ["A borrower can renew an eligible loan", "Functional requirement"]],
  "The story, the check, the quality bar, and the behaviour are four different sentences.",
  "The notes say the criterion has an initial condition, an action, and an observable result.",
  "Prof study notes, W10 pp.15–17",
  "A confusing label found by trying the page belongs in the Sprint Review, not in this match.")

mc("w11", "oop-model",
  "He called the chain of evidence one thing to watch. In that chain, a requirement is:",
  ["What the user should observe", "The ordered decisions inside the computer", "The Python syntax", "The board column"],
  "What the user should observe",
  "The requirement is the observable result. The algorithm is the ordered decisions that produce it.",
  "Source code comes later. A test compares what happened with the requirement.",
  "Lecture Nov 27",
  "Seeing the available chargers and submitting a loan is the observable requirement in the charger app.")

mc("w11", "oop-model",
  "He said an application is a set of related objects. The job he gave the class was to break the application into:",
  ["Objects, and each object into state and behaviour", "One function with no objects", "Packages only", "Pixels and fragments"],
  "Objects, and each object into state and behaviour",
  "Object-oriented design organizes the application around kinds of things that have state and behaviour.",
  "The objects are related. A loan stores the charger it refers to.",
  "Lecture Nov 27",
  "Student studies a course, and a professor teaches a course, were his pictures of those relations.")

mc("w11", "oop-model",
  "He described himself as an object. Name, highest degree, and the courses taught were state. Which of these did he call a method?",
  ["Conduct office hours", "The name El Sayed", "The degree PhD", "The course title"],
  "Conduct office hours",
  "State is information. A method is something the object can do.",
  "Teach and grade were the other methods he named for that professor object.",
  "Lecture Nov 27",
  "A student object’s state, in the same talk, included id, name, email, and program.")

mc("w11", "oop-model",
  "For a student object he listed id, name, email, and program. Which of those is state rather than a method?",
  ["The email address", "Submit a loan", "Teach", "Grade"],
  "The email address",
  "Those four are attributes. Submit, teach, and grade are behaviour.",
  "The class is Student. One student, such as Dave, is the object.",
  "Lecture Nov 27",
  "The charger’s state is id, battery percentage, and status. loanOut() is the method.")

mc("w11", "oop-model",
  "He assigned the charger a responsibility: check whether it is ready to be given out. Where does that check live?",
  ["With the charger object, because the object owns the state the check uses", "On the decorative sticker", "In the catalogue price", "In the storyboard"],
  "With the charger object, because the object owns the state the check uses",
  "Responsibility here means the behaviour that belongs with that object’s state.",
  "The check uses availability and battery. Both are the charger’s state.",
  "Lecture Nov 27",
  "A loan is a different object. It stores the charger id. It does not replace the charger’s check.")

od("w11", "testing",
  "Put the chain of evidence he described in order.",
  ["The stakeholder says what the user should observe",
   "That observable result is the requirement",
   "The algorithm orders the decisions that produce it",
   "A test compares what happened with that requirement"],
  "The requirement comes from the user-visible result. The test uses that same result.",
  "Source code implements the algorithm. It is not the requirement.",
  "Lecture Nov 27",
  "For the charger, the user should see an approval only when the charger is available and at least 50%.")

ma("w11", "oop-model",
  "Match the piece from his professor-and-student picture to what it is.",
  [["The name El Sayed", "State of one professor object"],
   ["Conduct office hours", "A method of that professor object"],
   ["A student’s email address", "State of one student object"],
   ["Grade", "A method, not a stored fact about the professor"]],
  "Information and behaviour stay distinct, and the two people are two objects.",
  "Professor is the class. El Sayed is one instance.",
  "Lecture Nov 27",
  "Dave is one student instance. Student is the class.")

mc("w12", "animation",
  "The notes ask you to name the work when an animator sets a character’s starting pose and ending pose, then fills the frames between them.",
  ["The two poses are key frames. The fill is in-betweening", "The two poses are a storyboard. The fill is dynamics", "The two poses are fragments. The fill is a pixel", "The two poses are a normal. The fill is a texture"],
  "The two poses are key frames. The fill is in-betweening",
  "A key frame is a selected moment. In-betweening creates the frames between those moments.",
  "The storyboard is the plan of the whole animation, not one of those two poses.",
  "Prof study notes, W12 p.12",
  "If the character then drops a ball, the ball’s path is dynamics.")

mc("w13", "gdd-engine",
  "The player presses a key and the character moves. The notes say to match the task to the component. Which component is the key?",
  ["User controls", "Decision making", "Scene management", "A texture"],
  "User controls",
  "User controls handle player input. Decision making is the agent choosing an action.",
  "A missing sound would be audio. A bad route would be steering.",
  "Prof study notes, W13 p.13",
  "The engine holds these components together. One of them does not stand for the others.")

