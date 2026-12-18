# Questions. Each call uses helpers from notes_bank.py.

# ----- W8 -----
mc("w8", "os-services",
  "The path to notes.txt is correct, and the reply is permission denied. Which check failed?",
  ["The access check, after the path was already interpreted", "The driver, which already returned the bytes", "The scheduler, which only runs runnable threads", "The package refresh, which had not finished"],
  "The access check, after the path was already interpreted",
  "A correct path does not grant permission.",
  "Permission denied is the access decision. The bytes are not returned.",
  "Prof study notes, W8 p.2", FILE,
  "A missing file and a disconnected device are different failures.")

mc("w8", "os-services",
  "The path is interpreted and no file has that name. What does the editor receive?",
  ["An error, and no file contents", "The bytes, because the path was understood", "A new empty file created by the driver", "The music player's open handles"],
  "An error, and no file contents",
  "A missing file fails before data can return.",
  "The driver is not asked to retrieve bytes that are not stored.",
  "Prof study notes, W8 p.2", FILE)

mc("w8", "os-services",
  "Read permission has already passed, and then the disk is unplugged. Which failure is that?",
  ["A disconnected device", "A wrong path", "A waiting process", "A second process"],
  "A disconnected device",
  "The notes list a missing file, denied access, and a disconnected device as different failures.",
  "Each failure stops the request before the contents come back.",
  "Prof study notes, W8 p.2", FILE)

mc("w8", "os-services",
  "Why can the editor ask for notes.txt without knowing the model of the disk?",
  ["The operating system provides the file service and uses a driver for the device", "The editor contains a driver for every disk", "The scheduler reads the file during a time slice", "The package manager mounts the disk"],
  "The operating system provides the file service and uses a driver for the device",
  "Applications request a service. The operating system reaches the hardware.",
  "The driver communicates with the device on behalf of the operating system.",
  "Prof study notes, W8 p.2", FILE)

od("w8", "os-services",
  "The read of notes.txt succeeds. Put the four steps in order.",
  ["The editor asks the operating system to open the file",
   "The operating system interprets the path and checks read permission",
   "The filesystem and the device driver retrieve the stored data",
   "The operating system returns the contents to the editor"],
  "The application asks, the operating system checks, the driver retrieves, and the contents return last.",
  "A failed check stops the story before the contents return.",
  "Prof study notes, W8 p.2", FILE)

ma("w8", "os-services",
  "Match the result of the notes.txt request to the check that explains it.",
  [["Permission denied, and the path is already correct", "The access check refused this user"],
   ["The path is interpreted and no such file exists", "A missing file, before any bytes are read"],
   ["Permission passed and the disk is then unplugged", "A disconnected device"],
   ["The editor receives the text", "Every check passed and the driver retrieved the data"]],
  "Three failures stop the return. One success completes it.",
  "Retyping a correct path does not change a permission decision.",
  "Prof study notes, W8 p.2", FILE)

mc("w8", "processes",
  "The editor is waiting for a key. The music player is runnable. There is one CPU core. Who can receive the next turn?",
  ["The music player, because the scheduler chooses a runnable thread", "The editor, because waiting work is served first", "Both at the same instant", "Neither, until a package install finishes"],
  "The music player, because the scheduler chooses a runnable thread",
  "Waiting work need not occupy the CPU.",
  "On one core the turns are short. They are not simultaneous.",
  "Prof study notes, W8 p.2", SCHED)

mc("w8", "processes",
  "Both programs are runnable and the computer has two cores. What becomes possible?",
  ["Their threads can run at the same time", "Waiting no longer exists", "The two programs become one process", "File permission is skipped"],
  "Their threads can run at the same time",
  "Multiple cores can run threads at the same time.",
  "One core instead gives short turns to runnable work.",
  "Prof study notes, W8 p.2", SCHED)

mc("w8", "processes",
  "The editor is launched, and then launched again while the first window is still open. What exists now?",
  ["Two processes from one program", "One process with two address spaces", "A program that is no longer stored", "A driver for each window"],
  "Two processes from one program",
  "A program is stored instructions. Each launch can be its own process.",
  "Each process has its own identifier, address space, and open handles.",
  "Prof study notes, W8 p.2", SCHED)

mc("w8", "processes",
  "The editor is installed and is not running. What is it?",
  ["A program", "A process", "A driver", "A runnable thread"],
  "A program",
  "A program is stored instructions, even when it is not running.",
  "A process is a running instance.",
  "Prof study notes, W8 p.2", SCHED)

mc("w8", "processes",
  "A process has finished. Should the scheduler keep giving it CPU turns?",
  ["No. The scheduler chooses a runnable thread", "Yes. Finished work is served first", "Yes, but only on one core", "Only if the file permission passed"],
  "No. The scheduler chooses a runnable thread",
  "A finished process is not runnable.",
  "A process may be runnable, waiting, or finished. Only runnable work is selected for CPU time.",
  "OS student study notes, section 2", SCHED)

od("w8", "processes",
  "Put the one-core story in order.",
  ["The editor is waiting for a key, so it need not hold the CPU",
   "The music player is runnable",
   "The scheduler gives that runnable thread a short turn",
   "Both applications can still feel responsive"],
  "Waiting frees the CPU. The scheduler spends the turn on runnable work.",
  "Two cores would allow threads at the same time. This story has one core.",
  "Prof study notes, W8 p.2", SCHED)

ma("w8", "processes",
  "Match the moment to the term.",
  [["The editor is installed and not running", "A program"],
   ["The editor has been launched once", "A process, with its own address space"],
   ["The editor is paused for the next key", "Waiting, so it need not hold the CPU"],
   ["The music player is ready for a turn", "Runnable, so the scheduler may choose it"]],
  "Stored instructions, one running instance, waiting, and runnable are four different states.",
  "A driver is not a process state.",
  "Prof study notes, W8 p.2", SCHED)

mc("w8", "paths",
  "cp of notes.txt into the backup folder prints nothing. What does that silence mean?",
  ["Nothing by itself. Check the copy with ls and cat", "The copy failed", "The source was deleted", "The shell is root"],
  "Nothing by itself. Check the copy with ls and cat",
  "No message from cp does not by itself mean failure.",
  "ls checks that the file is there. cat checks the text.",
  "Prof study notes, W8 p.3", PATHS)

mc("w8", "paths",
  "notes.txt already has one line. A new line is sent into that same file with >. What does cat show next?",
  ["Only the new line, because > overwrites the file", "Both lines, because > always appends", "The old line, because > refuses to replace a file", "Nothing, because cat copies the file"],
  "Only the new line, because > overwrites the file",
  "The greater-than redirection creates the file or overwrites it.",
  "cat displays the text that is there now.",
  "Prof study notes, W8 p.3", PATHS)

mc("w8", "paths",
  "On Ubuntu, the names Notes.txt and notes.txt are stored in the same folder. What is the common result?",
  ["They are commonly two files, because Ubuntu lookup is case-sensitive", "They are always the same file", "Ubuntu refuses the second name", "Only Windows treats them as different"],
  "They are commonly two files, because Ubuntu lookup is case-sensitive",
  "Ubuntu commonly uses case-sensitive lookup. Windows commonly uses case-insensitive lookup.",
  "A filesystem or a configuration can be an exception.",
  "Prof study notes, W8 p.3", PATHS)

mc("w8", "paths",
  "The student runs rm on the practice file, without -i. Where does the file go?",
  ["It is deleted, and it does not go to a desktop recycle bin", "It moves to the recycle bin", "It is renamed", "It is copied to the backup folder"],
  "It is deleted, and it does not go to a desktop recycle bin",
  "Regular rm does not use a desktop recycle bin.",
  "rm -i asks before deleting the named file. Check the exact name first.",
  "Prof study notes, W8 p.3", PATHS)

mc("w8", "paths",
  "Which path starts from the current working directory?",
  ["A relative path, such as notes.txt", "An absolute path, such as slash home slash student slash notes.txt", "The home shortcut, which expands to the home directory", "A Windows drive path"],
  "A relative path, such as notes.txt",
  "A relative path is interpreted from the current directory.",
  "An absolute path starts from the system root or a Windows drive.",
  "Prof study notes, W8 p.3", PATHS)

od("w8", "paths",
  "The practice notes.txt is about to be deleted with rm -i. Put the safe order in place.",
  ["Print the current directory with pwd",
   "List the target so the exact name is visible",
   "Run rm -i and answer the question it asks",
   "Remember that regular rm has no desktop recycle bin"],
  "Name the exact file before a delete that cannot be undone from a recycle bin.",
  "cp would leave the source in place. This story is a delete.",
  "Prof study notes, W8 p.3", PATHS)

ma("w8", "paths",
  "Match the job to the command pair in the notes.",
  [["List files", "Get-ChildItem on Windows, ls on Ubuntu"],
   ["Copy a file and leave the source", "Copy-Item on Windows, cp on Ubuntu"],
   ["Delete, asking first on Ubuntu", "Remove-Item on Windows, rm -i on Ubuntu"],
   ["Show the current directory on Ubuntu", "pwd"]],
  "Listing, copying, deleting, and locating the directory are different jobs.",
  "Copying leaves the source. Deleting with rm does not use a recycle bin.",
  "Prof study notes, W8 p.3", PATHS)

mc("w8", "packages",
  "Only sudo apt update has been run. Which command installs tree?",
  ["sudo apt install tree", "sudo apt update, a second time", "apt show tree", "tree --version"],
  "sudo apt install tree",
  "apt update refreshes metadata. It does not install.",
  "apt show displays information. tree --version checks that the command launches.",
  "Prof study notes, W8 p.3", PKG)

mc("w8", "packages",
  "id -u prints 0. What changes in the install?",
  ["The shell is already root, so sudo can be left off", "apt update can be skipped", "tree --version must come first", "The install must use WinGet"],
  "The shell is already root, so sudo can be left off",
  "Use sudo only when elevated privilege is required.",
  "The order is still update, show, install, then version.",
  "Prof study notes, W8 p.3", PKG)

mc("w8", "packages",
  "The Ubuntu commands are tried on a distribution that uses dnf. What is the problem?",
  ["apt commands are not interchangeable with another distribution's package manager", "dnf is the command that checks file permission", "The path was relative", "The scheduler is not running"],
  "apt commands are not interchangeable with another distribution's package manager",
  "Other distributions may use another package manager, such as apk or dnf.",
  "The notes' install sequence is the Ubuntu apt sequence.",
  "OS student study notes, section 5", PKG, "", "medium")

od("w8", "packages",
  "id -u is not 0, and tree is not installed. Put the install in order.",
  ["sudo apt update",
   "apt show tree",
   "sudo apt install tree",
   "tree --version"],
  "Refresh metadata, inspect, install, then prove the command launches.",
  "If id -u prints 0, omit sudo and keep this order.",
  "Prof study notes, W8 p.3", PKG)

ma("w8", "packages",
  "Match the step to what it does.",
  [["sudo apt update", "Refreshes package metadata and does not install tree"],
   ["apt show tree", "Displays information about the package"],
   ["sudo apt install tree", "Installs the named package"],
   ["tree --version", "Shows that the command launches"]],
  "Refresh, inspect, install, and verify are four steps.",
  "On Windows, WinGet is the package tool in the notes, not apt.",
  "Prof study notes, W8 p.3", PKG)

mc("w8", "packages",
  "Which tool does the notes name for search, source update, and install on Windows?",
  ["WinGet", "apt", "pwd", "the scheduler"],
  "WinGet",
  "WinGet is the Windows package example.",
  "apt is the Ubuntu example.",
  "Prof study notes, W8 p.3", PKG, "", "medium")

mc("w8", "os-services",
  "Which pair helps observe running activity?",
  ["Task Manager on Windows, and ps or top on Ubuntu", "apt show and apt install", "mkdir and cp", "Copy-Item and Remove-Item"],
  "Task Manager on Windows, and ps or top on Ubuntu",
  "Those tools show processes. They do not install packages.",
  "The focus is the effect of scheduling, not the names of scheduling algorithms.",
  "Prof study notes, W8 p.2", SCHED, "", "medium")

mc("w8", "paths",
  "The home shortcut in Ubuntu stands for what?",
  ["The user's home directory", "The system root", "The current package", "The recycle bin"],
  "The user's home directory",
  "In Ubuntu, the tilde represents the home directory.",
  "An absolute path still starts from the root or a Windows drive.",
  "Prof study notes, W8 p.3", PATHS, "", "medium")

# ----- W9 -----
mc("w9", "domain-objects",
  "Four volunteers are on a shift of capacity 6. What is the user's aim, as distinct from the rule the program enforces?",
  ["Reserve a place if the shift has room", "Keep the count at or below capacity", "Choose a language because the page has a button", "Average the sensor readings"],
  "Reserve a place if the shift has room",
  "The user's aim is the place. The program rule stops the count from passing capacity.",
  "availableSpots on this shift is 2, so a place still exists.",
  "Prof study notes, W9 p.5", SHIFT)

mc("w9", "domain-objects",
  "S24 has capacity 6 and 4 volunteers. Two more are accepted. A further student submits. What is the stored count?",
  ["6. The extra sign-up is refused", "7, because the submit arrived", "4, because later sign-ups are ignored from the start", "2, the old number of open places"],
  "6. The extra sign-up is refused",
  "Two accepted sign-ups fill the open places. A further sign-up leaves the count at capacity.",
  "The invariant is volunteer count at most capacity.",
  "Prof study notes, W9 p.5", SHIFT)

mc("w9", "domain-objects",
  "The form also asks for favourite music. The only rule is whether the shift has room. What should the model do with the music?",
  ["Leave it out", "Store it as the invariant", "Use it instead of capacity", "Treat the button as the domain object"],
  "Leave it out",
  "Abstraction keeps the details the task uses.",
  "Capacity matters. Favourite music does not. A screen is a weaker domain object than the Shift.",
  "Prof study notes, W9 p.5", SHIFT)

mc("w9", "domain-objects",
  "S24, with capacity 6 and 4 volunteers, is which of these?",
  ["One object", "The class", "A paradigm", "A CSV row"],
  "One object",
  "Shift is the class. S24 is one instance.",
  "availableSpots returns 2 for that instance.",
  "Prof study notes, W9 p.5", SHIFT)

od("w9", "domain-objects",
  "S24 starts at capacity 6 with 4 volunteers. Put the sign-ups in order.",
  ["availableSpots returns 2",
   "Two students are accepted and the shift is full",
   "Another student submits",
   "The stored count stays 6"],
  "Open places are filled first. The invariant then refuses the extra person.",
  "Favourite music never enters this sequence.",
  "Prof study notes, W9 p.5", SHIFT)

ma("w9", "domain-objects",
  "Match the piece of S24 to its role.",
  [["Shift", "The class"],
   ["S24 with capacity 6 and 4 volunteers", "One object"],
   ["availableSpots returning 2", "A method that uses the object's state"],
   ["The volunteer count stays at or below 6", "The invariant"]],
  "Kind, instance, behaviour, and the rule that must stay true are different.",
  "Two further accepted sign-ups make the open places zero.",
  "Prof study notes, W9 p.5", SHIFT)

mc("w9", "lang-choice",
  "The page must react when the student clicks Sign up and then change the number of open places. Which primary fit do the notes give that part?",
  ["JavaScript", "Python", "Swift", "C#"],
  "JavaScript",
  "Browser interaction that responds to events and updates the page is the JavaScript fit.",
  "HTML is the structure of the page. CSS is the presentation.",
  "Prof study notes, W9 p.4", LANG)

mc("w9", "lang-choice",
  "A script on one computer reads a volunteer CSV and writes a summary. Which primary fit do the notes give?",
  ["Python", "JavaScript", "Swift", "C#"],
  "Python",
  "Local CSV processing is the Python example.",
  "The choice follows where that part runs. This part is not the browser.",
  "Prof study notes, W9 p.4", LANG)

mc("w9", "lang-choice",
  "The welcome desk is a Windows desktop kiosk, not a web page. Which primary fit do the notes name?",
  ["C#, using the .NET desktop ecosystem", "JavaScript, because a kiosk is a browser", "Python, because a kiosk reads files", "Swift, because the screen is native"],
  "C#, using the .NET desktop ecosystem",
  "The Windows desktop kiosk is the C# example.",
  "These fits are for the stated part. They are not universal rules.",
  "Prof study notes, W9 p.4", LANG)

mc("w9", "lang-choice",
  "The same desk needs a native iPhone screen. Which primary fit do the notes name?",
  ["Swift, using Apple application frameworks", "C#", "Python", "HTML"],
  "Swift, using Apple application frameworks",
  "A native iPhone app is the Swift example.",
  "A browser version of the same screen would point back to JavaScript.",
  "Prof study notes, W9 p.4", LANG)

mc("w9", "lang-concepts",
  "The request is only the sentence “let people sign up.” What do the notes say is still required?",
  ["Design decisions, including the capacity rule and the data to store", "Nothing, because the sentence is already source code", "A device driver", "A storyboard"],
  "Design decisions, including the capacity rule and the data to store",
  "A natural-language request still needs design decisions.",
  "The design includes the rule that checks capacity before adding a volunteer.",
  "Prof study notes, W9 p.4", SHIFT)

od("w9", "lang-choice",
  "Put the four parts with the fit the notes give them.",
  ["HTML for the page structure",
   "JavaScript for the click and the page update",
   "Python for the local CSV summary",
   "Swift for the native iPhone screen"],
  "Each fit follows where that part runs and what it must do.",
  "A Windows desktop kiosk would be C# instead of Swift.",
  "Prof study notes, W9 p.4", LANG)

ma("w9", "lang-choice",
  "Match the part to the primary fit.",
  [["The button updates the open-place count in the browser", "JavaScript"],
   ["A script on one computer reads a CSV and writes a summary", "Python"],
   ["A Windows desktop kiosk", "C#"],
   ["A native iPhone screen", "Swift"]],
  "The fit follows the platform of that part.",
  "HTML is page structure, not one of these four jobs.",
  "Prof study notes, W9 p.4", LANG)

mc("w9", "paradigms",
  "The CSV summary is written as one function after another: open, drop bad rows, average, save. Which organization is that?",
  ["Procedural", "Declarative", "A class with no methods", "Functional only because the file name is unchanged"],
  "Procedural",
  "A sequence of operations and reusable functions is procedural.",
  "A query that only names the wanted result would be declarative.",
  "Prof study notes, W9 p.5", CSV)

mc("w9", "paradigms",
  "A SQL query asks for each sensor's monthly average and does not spell out the loop. What do the notes call that?",
  ["Declarative", "Procedural, because the query runs on a CPU", "Object-oriented, because a table is a class", "A quality requirement"],
  "Declarative",
  "Declarative code states the wanted result rather than every control step.",
  "The file-processing functions are the procedural contrast.",
  "Prof study notes, W9 p.5", CSV)

mc("w9", "paradigms",
  "One language is used for both a Shift class and a sequence of file functions. What decides the paradigm?",
  ["The organization of the solution", "The name of the language alone", "The file extension", "The operating system"],
  "The organization of the solution",
  "One language can support several paradigms.",
  "Identify the approach from how the solution is organized.",
  "Prof study notes, W9 p.5", CSV)

mc("w9", "domain-objects",
  "One sensor's rows are 6, blank, negative 3, and 18. Which values does the monthly average use?",
  ["6 and 18 only, so the average is 12", "All four, treating blank and negative 3 as zero", "18 only", "6, negative 3, and 18"],
  "6 and 18 only, so the average is 12",
  "Missing and negative readings are rejected. They are not zeros.",
  "Another sensor's rows stay in a separate group.",
  "Prof study notes, W9 p.5", CSV)

od("w9", "domain-objects",
  "Put the sensor month in the order the notes describe.",
  ["Read rows of sensor id, date, and reading",
   "Reject the blank and the negative reading",
   "Average the accepted readings for that sensor-month",
   "Keep a different sensor-month in its own result"],
  "Bad readings leave before the average. Groups are not mixed.",
  "6 and 18 average to 12.",
  "Prof study notes, W9 p.5", CSV)

ma("w9", "paradigms",
  "Match the solution to the paradigm.",
  [["Shift stores the count and exposes availableSpots", "Object-oriented"],
   ["Open the file, drop bad rows, average, save", "Procedural"],
   ["A SQL query names the monthly average", "Declarative"],
   ["A function returns a new total and does not change the stored count", "Functional"]],
  "The paradigm is the organization of the solution.",
  "The user's wish to reserve a place is not a paradigm.",
  "Prof study notes, W9 p.5", SHIFT)

mc("w9", "lang-concepts",
  "capacity equals 6 is an example of which concept?",
  ["A variable, a named value", "A loop", "A paradigm", "A driver"],
  "A variable, a named value",
  "A variable stores a named value.",
  "A condition chooses with a true or false test. A loop repeats work.",
  "Prof study notes, W9 p.4", SHIFT)

mc("w9", "lang-concepts",
  "What do compilers, interpreters, runtimes, and libraries do in the notes?",
  ["Help source code become a running application", "Replace the need to choose a language", "Schedule CPU threads", "Check file permission"],
  "Help source code become a running application",
  "The exact route depends on the language and the platform.",
  "They do not remove the need for design.",
  "Prof study notes, W9 p.4", LANG, "", "medium")
