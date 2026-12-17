# Scenario questions. Each one is a state from the professor's running example.
# smc/sod/sma mark scenario=True and keep the scoring type.

def smc(week, topic, prompt, options, answer, rule, why, source, example="", diagram="", pair=""):
    mc(week, topic, prompt, options, answer, rule, why, source, example, diagram, pair, "high")
    QUESTIONS[-1]["scenario"] = True

def sod(week, topic, prompt, items, rule, why, source, example="", diagram="", pair=""):
    od(week, topic, prompt, items, rule, why, source, example, diagram, pair, "high")
    QUESTIONS[-1]["scenario"] = True

def sma(week, topic, prompt, pairs, rule, why, source, example="", diagram="", pair=""):
    ma(week, topic, prompt, pairs, rule, why, source, example, diagram, pair, "high")
    QUESTIONS[-1]["scenario"] = True

# ----- W8: notes.txt, the editor, the music player, Word's printer -----
smc("w8", "os-services",
  "The editor asks for notes.txt. The path names a real file, and the reply is permission denied. Which step of his file-read story failed?",
  ["The access check, after the path was interpreted", "The driver, which already returned the bytes", "The scheduler, which refused a runnable thread", "apt update, which had not refreshed"],
  "The access check, after the path was interpreted",
  "A correct path does not grant access. Permission denied is the access check.",
  "A missing file and a disconnected device are different failures, and both also stop the request before data returns.",
  "Prof study notes, W8 p.2",
  "Retyping the same path does not change the permission decision.",
  "file-read")

smc("w8", "os-services",
  "The editor asks for notes.txt, the path is interpreted, and there is no such file. What should the editor receive?",
  ["An error, with no file contents", "The bytes, because the path was interpreted", "A new empty file created by the driver", "The music player's open handles"],
  "An error, with no file contents",
  "A missing file fails before data can return.",
  "The driver is not asked to retrieve bytes that are not there.",
  "Prof study notes, W8 p.2",
  "Permission denied and a disconnected device are the other two failures in that paragraph.")

smc("w8", "os-services",
  "Permission for notes.txt has already passed, and the disk is then unplugged. Which failure is that in the notes?",
  ["A disconnected device", "A missing path", "A waiting process", "A second copy of the editor"],
  "A disconnected device",
  "The notes list a missing file, denied access, and a disconnected device as different failures.",
  "The request has to succeed at the relevant check before data returns.",
  "Prof study notes, W8 p.2",
  "The driver is how the operating system reaches the device. It cannot return bytes from a device that is gone.")

smc("w8", "processes",
  "A music player is runnable. The editor is waiting for the next keypress. There is one CPU core. Who can receive the next turn?",
  ["The music player, because the scheduler chooses a runnable thread", "The editor, because waiting threads are served first", "Both at the same instant, because one core can do that", "Neither, until apt install finishes"],
  "The music player, because the scheduler chooses a runnable thread",
  "Waiting work need not occupy the CPU. The scheduler gives time to runnable work.",
  "On one core those turns are short. They are not simultaneous.",
  "Prof study notes, W8 p.2",
  "Starting the editor twice would be a different fact: two processes.")

smc("w8", "processes",
  "The same editor and music player are both runnable, and the machine has two cores. What can happen that cannot happen on one core?",
  ["Their threads can run at the same time", "The waiting state disappears", "The two programs become one process", "The file permission is skipped"],
  "Their threads can run at the same time",
  "Multiple cores can run threads at the same time. One core gives short turns.",
  "The scheduler still chooses among runnable work.",
  "Prof study notes, W8 p.2",
  "An editor waiting for a key still need not occupy a core.")

smc("w8", "processes",
  "The student launches the editor, then launches it again while the first one is still open. In the notes, what exists now?",
  ["Two processes from one program", "One process with two address spaces", "A program that is no longer stored", "A driver for each window"],
  "Two processes from one program",
  "A program is the stored instructions. Each launch can be its own process.",
  "Each process has its own id, address space, and open handles.",
  "Prof study notes, W8 p.2",
  "Closing both would leave the program installed.")

smc("w8", "os-services",
  "Word has prepared a page and the student presses Print. In the Nov 4 picture, who sends the job to the printer?",
  ["The operating system, using the printer driver", "Word, directly to the printer hardware", "The scheduler, because printing is a time slice", "The editor that is waiting for a key"],
  "The operating system, using the printer driver",
  "The application prepares the work. The operating system assigns the hardware.",
  "The printer is hardware. The driver is software the operating system uses.",
  "Lecture Nov 4",
  "He called the operating system the government of the computer for this reason.",
  "os-layers")

smc("w8", "paths",
  "The student runs cp of notes.txt into the backup folder and the terminal prints nothing. What do the notes say that silence means?",
  ["Nothing by itself. Check the copy with ls and cat", "The copy failed", "The source was deleted", "The shell is root"],
  "Nothing by itself. Check the copy with ls and cat",
  "No success message from cp does not by itself indicate failure.",
  "ls checks the location. cat checks the text.",
  "Prof study notes, W8 p.3",
  "The source is still in place after a successful cp.")

smc("w8", "paths",
  "The practice file already contains one line. The student runs printf of a new line through > into that same notes.txt. The next cat shows:",
  ["Only the new line, because > overwrote the file", "Both lines, because > always appends", "The old line, because > refuses to replace a file", "Nothing, because cat copies rather than displays"],
  "Only the new line, because > overwrote the file",
  "The greater-than redirection creates the file or overwrites it.",
  "cat is how you see the text that is there now.",
  "Prof study notes, W8 p.3",
  "cp is a different command. It leaves the source in place.")

smc("w8", "packages",
  "The shell prints 0 for id -u. The student then types sudo apt install tree, and sudo is not a command. What went wrong in the install story?",
  ["The shell is already root, so sudo should have been left off", "apt install was the wrong step after apt update", "tree --version had to come before apt update", "The editor was waiting, so apt cannot run"],
  "The shell is already root, so sudo should have been left off",
  "id -u printing 0 means the shell is already root. sudo can be omitted.",
  "The install order is still update, show, install, then tree --version.",
  "Prof study notes, W8 p.3",
  "apt update still only refreshes metadata.")

smc("w8", "packages",
  "The student has run sudo apt update and nothing else. The next thing they want is tree on the machine. Which command in the notes actually installs it?",
  ["sudo apt install tree", "sudo apt update, run a second time", "apt show tree", "tree --version"],
  "sudo apt install tree",
  "apt update refreshes metadata. apt install installs the named package.",
  "apt show only displays package information. tree --version is the check after the install.",
  "Prof study notes, W8 p.3",
  "If id -u is 0, drop sudo and keep that same order.")

sod("w8", "os-services",
  "The editor opens notes.txt and the read succeeds. Put his four steps in order.",
  ["The editor asks the operating system to open the file",
   "The operating system interprets the path and checks read permission",
   "The filesystem and the device driver retrieve the stored data",
   "The operating system returns the contents to the editor"],
  "The application asks. The operating system checks. The driver retrieves. The contents come back last.",
  "Any failed check stops the story before the contents return.",
  "Prof study notes, W8 p.2",
  "Word's print uses the same split: the application prepares, the operating system reaches the device.",
  "file-read")

sod("w8", "processes",
  "The editor is waiting for a key and the music player is runnable on one core. Put the scheduling story in order.",
  ["The editor is waiting, so it need not hold the CPU",
   "The music player is runnable",
   "The scheduler gives that runnable thread a short turn",
   "Both applications can still feel responsive"],
  "Waiting frees the CPU. The scheduler spends the turn on runnable work.",
  "Two cores would allow simultaneous threads. This story has one core.",
  "Prof study notes, W8 p.2",
  "A finished process is not a candidate for the next turn.")

sod("w8", "packages",
  "tree is not on the machine, and id -u is not 0. Put the notes' install in order.",
  ["sudo apt update",
   "apt show tree",
   "sudo apt install tree",
   "tree --version"],
  "Refresh metadata, inspect, install, then prove the command launches.",
  "apt update does not install. tree --version does not install.",
  "Prof study notes, W8 p.3",
  "If id -u prints 0, omit sudo and keep this order.")

sod("w8", "paths",
  "The student is about to delete the practice notes.txt with rm -i. Put the safe story in order.",
  ["Print the current directory with pwd",
   "List the target so the exact name is visible",
   "Run rm -i and read the question it asks",
   "Confirm the file is gone, knowing regular rm has no desktop recycle bin"],
  "You name the exact file before a delete that cannot be undone from a recycle bin.",
  "cp would be the wrong command here. cp leaves the source in place.",
  "Prof study notes, W8 p.3",
  "A second cp onto the same destination can overwrite that destination. Inspect first.")

sma("w8", "os-services",
  "The editor is mid-request for notes.txt. Match the symptom to the failed check.",
  [["The name is correct and the reply is permission denied", "The access check refused this user"],
   ["The path is interpreted and no file has that name", "A missing file, before any bytes are read"],
   ["Permission passed and the disk is unplugged", "A disconnected device"],
   ["The contents appear in the editor", "Every check passed and the driver retrieved the data"]],
  "Three failures stop the return. One success completes it.",
  "The scheduler is not one of these four outcomes.",
  "Prof study notes, W8 p.2",
  "Retyping a correct path does not fix permission denied.")

sma("w8", "processes",
  "Match the moment to the word in the editor and music-player story.",
  [["The editor is installed and not running", "A program"],
   ["The editor has been launched once", "A process, with its own address space"],
   ["The editor is paused for the next key", "Waiting, so it need not hold the CPU"],
   ["The music player is ready for a turn", "Runnable, so the scheduler may choose it"]],
  "Stored instructions, one running instance, waiting, and runnable are four different states.",
  "A driver is not a process state.",
  "Prof study notes, W8 p.2",
  "Launching the editor a second time usually adds a second process.")

sma("w8", "packages",
  "Match the command in the tree story to what it does.",
  [["sudo apt update", "Refreshes package metadata and does not install tree"],
   ["apt show tree", "Displays information about the package"],
   ["sudo apt install tree", "Installs the named package"],
   ["tree --version", "Shows that the command launches"]],
  "Refresh, inspect, install, and verify are four steps.",
  "cp is not a package command. id -u only tells you whether sudo is required.",
  "Prof study notes, W8 p.3",
  "WinGet's refresh on Windows is winget source update, not apt update.")

# ----- W9: shift sign-up, language fit, CSV -----
smc("w9", "domain-objects",
  "A student wants the Saturday welcome desk, 10 to 11. Four volunteers are already on a shift whose capacity is 6. What is the human goal, as he separated it from the rule?",
  ["Reserve a place if the shift has room", "Keep the volunteer count under or equal to capacity", "Choose JavaScript because the page has a button", "Average the sensor readings"],
  "Reserve a place if the shift has room",
  "The human goal is the user's aim. The program rule is the check that protects the count.",
  "availableSpots() on this shift is 2, so the human goal can still be met.",
  "Lecture Nov 13",
  "Favourite music is not part of either the goal or the rule.")

smc("w9", "domain-objects",
  "S24 has capacity 6 and 4 volunteers. Two more students are accepted. A fifth new student then submits. What must the stored count be?",
  ["6. The extra sign-up is refused", "7, because the click arrived", "4, because later sign-ups are ignored entirely", "2, which is the old number of open places"],
  "6. The extra sign-up is refused",
  "Two accepted sign-ups fill a shift that had 2 places. A further sign-up leaves the count at capacity.",
  "The invariant is volunteer count less than or equal to capacity.",
  "Prof study notes, W9 p.5",
  "availableSpots() was 2 before those two sign-ups.")

smc("w9", "domain-objects",
  "The sign-up form also asks for favourite music. The only rule is whether the shift has room. Abstraction says to:",
  ["Leave the music out of the Shift model", "Store it as the invariant", "Use it instead of capacity", "Treat the button as the domain object"],
  "Leave the music out of the Shift model",
  "Abstraction keeps the details the task uses. Capacity matters. Favourite music does not.",
  "A screen or a button is a weaker domain object than the Shift whose state enforces the rule.",
  "Prof study notes, W9 p.5",
  "The sensor's casing colour is the same kind of unused detail in the CSV task.")

smc("w9", "lang-choice",
  "The shift page must react when the student clicks Sign up and then change the number of open places. Which fit do the notes give that part?",
  ["JavaScript", "Python, because a click is a CSV row", "Swift, because the page is in a browser", "C#, because the count is an integer"],
  "JavaScript",
  "Browser interaction that responds to events and updates the page is the JavaScript fit.",
  "HTML would be the structure of that page. CSS would be the presentation.",
  "Prof study notes, W9 p.4",
  "A local CSV summary of the same volunteers would be the Python fit instead.")

smc("w9", "lang-choice",
  "The same club later wants a script on one computer that reads a volunteer CSV and writes a summary. The notes' primary fit is:",
  ["Python", "JavaScript, because a file is an event", "Swift, because the file is on a phone", "SQL, because the script has a loop"],
  "Python",
  "Local CSV processing is the Python example: read the file and repeat the workflow.",
  "The language still has to be tied to where that part runs. This part is not the browser.",
  "Prof study notes, W9 p.4",
  "A native iPhone version of the sign-up would be the Swift fit.")

smc("w9", "lang-choice",
  "The welcome desk is a Windows desktop kiosk, not a web page. Which primary fit do the notes name?",
  ["C#, using the .NET desktop ecosystem", "JavaScript, because every kiosk is a browser", "Python, because a kiosk reads CSV files", "Swift, because Windows is an Apple platform"],
  "C#, using the .NET desktop ecosystem",
  "The Windows desktop kiosk is the C# example.",
  "These fits are for the stated part. They are not universal rules.",
  "Prof study notes, W9 p.4",
  "The browser version of the same desk would point back to JavaScript.")

smc("w9", "paradigms",
  "The CSV summary is written as one function after another: open the file, drop bad rows, average, save. Which paradigm is that organization?",
  ["Procedural", "Declarative", "A class with no methods", "Functional, because the file is unchanged by definition"],
  "Procedural",
  "A sequence of operations and reusable functions is the procedural picture.",
  "A SQL query that only names the wanted rows would be declarative.",
  "Prof study notes, W9 p.5",
  "The Shift, with state and availableSpots(), is the object-oriented picture of the same week.")

smc("w9", "paradigms",
  "Someone writes a SQL query that asks for each sensor's monthly average and does not spell out the loop. The notes call that:",
  ["Declarative", "Procedural, because SQL runs on a CPU", "Object-oriented, because a table is a class", "A quality requirement"],
  "Declarative",
  "Declarative code states the wanted result rather than every control step.",
  "The file-processing functions are the contrasting procedural example.",
  "Prof study notes, W9 p.5",
  "One language can still support more than one paradigm. The organization decides.")

smc("w9", "domain-objects",
  "One sensor's rows are 6, blank, −3, and 18. The notes' monthly average uses:",
  ["6 and 18 only, so the average is 12", "All four numbers, treating blank and −3 as zero, so the average is 6", "18 only", "6, −3, and 18, so the average is 7"],
  "6 and 18 only, so the average is 12",
  "Missing and negative readings are rejected. They are not counted as zero.",
  "Another sensor's rows stay in a separate group.",
  "Prof study notes, W9 p.5",
  "The Shift's favourite-music rule is the same idea: drop what the task does not use.")

smc("w9", "lang-concepts",
  "The student says “let people sign up” and stops. The notes say that request still needs:",
  ["Design decisions, such as the capacity rule and the data to store", "No further work, because the sentence is already source code", "A printer driver", "The storyboard"],
  "Design decisions, such as the capacity rule and the data to store",
  "A natural-language request still needs design decisions.",
  "The design here includes the rule that checks capacity before adding a volunteer.",
  "Prof study notes, W9 p.4",
  "Source code comes after that design, in a language chosen for where the part runs.")

smc("w9", "lang-concepts",
  "He said a street-by-street route from Toronto to Guelph was hard to reuse, and “go west” was not. In the sign-up app, which detail is the street-name kind of detail?",
  ["Favourite music", "Capacity", "The volunteer count", "availableSpots()"],
  "Favourite music",
  "Abstraction hides detail the problem does not need, so the useful part can be reused.",
  "Capacity and the count are the direction: they decide every sign-up.",
  "Lecture Nov 13",
  "“Go west” was reusable from more than one starting point. The named streets were not.")

sod("w9", "domain-objects",
  "S24 starts with capacity 6 and 4 volunteers. Put the sign-up story in order.",
  ["availableSpots() is 2",
   "Two students are accepted and the shift is full",
   "Another student submits",
   "The count stays 6"],
  "Open places are filled first. The invariant then refuses the extra person.",
  "The human goal was to reserve a place if there was room. There is no longer room.",
  "Prof study notes, W9 p.5",
  "Favourite music never enters this sequence.")

sod("w9", "lang-choice",
  "A campus tool needs four parts. Put each part with the fit the notes give it, in this order: page structure, click handling, a local CSV summary, a native iPhone screen.",
  ["HTML for the page structure",
   "JavaScript for the click and the update",
   "Python for the local CSV summary",
   "Swift for the native iPhone screen"],
  "Each fit follows where that part runs and what it has to do.",
  "CSS would be the presentation, which this four-step list does not ask for.",
  "Prof study notes, W9 p.4",
  "C# would replace Swift if the screen were a Windows desktop kiosk.")

sod("w9", "domain-objects",
  "Put the sensor month in the order the notes describe.",
  ["Read rows of sensor id, date, and reading",
   "Reject the blank and the negative reading",
   "Average the accepted readings for that sensor-month",
   "Keep a different sensor-month in its own result"],
  "Bad readings leave before the average. Groups are not mixed.",
  "6 and 18 average to 12. Blank and −3 are not zeros.",
  "Prof study notes, W9 p.5",
  "A SQL statement of the same average would be declarative rather than a sequence of functions.")

sod("w9", "paradigms",
  "The club has one sign-up app. Put these four organizations in the order the notes introduce the ideas: the Shift, the file functions, the SQL average, a function that returns a new total without changing the stored count.",
  ["Object-oriented: Shift holds the count and availableSpots()",
   "Procedural: a sequence of file functions",
   "Declarative: a SQL query names the average",
   "Functional: a function returns a new value and leaves the original count alone"],
  "The paradigm is the organization, not the product name.",
  "One language can hold more than one of these.",
  "Prof study notes, W9 p.5",
  "Functional here means transforming a value and often avoiding a change to the original data.")

sma("w9", "domain-objects",
  "Match the sign-up piece to the role in S24.",
  [["Shift", "The class"],
   ["S24 with capacity 6 and 4 volunteers", "One object"],
   ["availableSpots() returning 2", "A method using that object's state"],
   ["Volunteer count stays at or below 6", "The invariant"]],
  "Kind, instance, behaviour, and the rule that must stay true are different.",
  "Favourite music is not a fifth role in this model.",
  "Prof study notes, W9 p.5",
  "Two further accepted sign-ups make availableSpots() return 0.")

sma("w9", "lang-choice",
  "Match the part of the campus tool to the primary fit.",
  [["The button updates the open-place count in the browser", "JavaScript"],
   ["A script on one computer reads a CSV and writes a summary", "Python"],
   ["A Windows desktop kiosk", "C#"],
   ["A native iPhone app", "Swift"]],
  "The fit follows the platform of that part.",
  "HTML is the page structure, not one of these four jobs.",
  "Prof study notes, W9 p.4",
  "A complete product may still use more than one of these languages.")

sma("w9", "paradigms",
  "Match the sentence from the week's examples to the paradigm.",
  [["Shift stores the count and exposes availableSpots()", "Object-oriented"],
   ["Open the file, drop bad rows, average, save", "Procedural"],
   ["A SQL query asks for the monthly average", "Declarative"],
   ["A function returns a new total and does not change the stored count", "Functional"]],
  "Look at how the solution is organized.",
  "The language name alone does not decide, because one language can support several of these.",
  "Prof study notes, W9 p.5",
  "The human goal, reserve a place, is not a paradigm.")

# ----- W10: equipment loans -----
smc("w10", "sdlc",
  "A student cannot tell which loaner laptops are free before travelling to campus. In his loan-app story, that sentence is:",
  ["The problem", "The pull request", "The Definition of Done", "The retrospective"],
  "The problem",
  "Problem identification names who is stuck and what outcome matters.",
  "The functional requirement is the later sentence: the student can see which laptops are free.",
  "Lecture Nov 20",
  "Staff confirmation can be a later slice. It is not this sentence.")

smc("w10", "requirements",
  "The loan page must show Unavailable and block the request when stock is zero. Which sentence is the acceptance criterion?",
  ["Given stock is 0, when the page opens, then the request is blocked", "As a student, I want to see available laptops so I can choose one", "The screens should be accessible", "Merge the branch"],
  "Given stock is 0, when the page opens, then the request is blocked",
  "The criterion is the checkable condition. The As-a sentence is the user story.",
  "Accessible screens are a quality requirement, not this behaviour check.",
  "Prof study notes, W10 p.6",
  "A rejection must not pretend the stock changed.")

smc("w10", "requirements",
  "The loan app must keep student data protected, and the student must be able to request an available laptop. Which is the quality requirement?",
  ["Student data stays protected", "The student can request an available laptop", "As a student, I want a laptop", "The Issue is open"],
  "Student data stays protected",
  "A quality requirement constrains how well. A functional requirement is observable behaviour.",
  "Both still need a check.",
  "Prof study notes, W10 p.6",
  "Accessible screens are the other quality example on that slide.")

smc("w10", "sdlc",
  "Two laptop spreadsheets disagree. He and the notes say to do what before designing a new record?",
  ["Find which existing record is authoritative, and how it is updated", "Open a pull request", "Publish the whole app once", "Skip analysis because Agile has no analysis"],
  "Find which existing record is authoritative, and how it is updated",
  "Analysis discovers what already exists. Design chooses a structure after that.",
  "Both waterfall and Agile still need that design.",
  "Prof study notes, W10 p.6",
  "Implementation is the build that follows the design.")

smc("w10", "sdlc",
  "The team already knows the full loan rules and can wait until every screen is finished. He said that situation is:",
  ["Waterfall: build the functions, the forms, and the database, then publish once", "Agile: ship the stock page this week because the information is missing", "A pull request", "A retrospective"],
  "Waterfall: build the functions, the forms, and the database, then publish once",
  "Waterfall publishes once, when you have the information and you can wait.",
  "The truck and the sedan were his picture that the two approaches have different uses.",
  "Lecture Nov 20",
  "Agile is the other case: you do not yet know enough, so you finish a usable part.")

smc("w10", "sdlc",
  "The team does not yet know how staff will confirm a loan. He told them to finish “students can see stock” first. That first slice is:",
  ["An Agile increment", "A waterfall release of the whole app", "The Definition of Done for every later feature", "A commit"],
  "An Agile increment",
  "Each iteration finishes a usable part. Seeing stock is the first one he named.",
  "The request is the next slice. Staff confirmation is the one after that.",
  "Lecture Nov 20",
  "Requirements, design, test, and release still happen, on that slice rather than once for everything.")

smc("w10", "scrum",
  "During the loan sprint the inventory feed goes down. Who helps with that impediment?",
  ["The Scrum Master", "The Product Owner, by rewriting the form", "The pull-request author, by approving it", "The scheduler"],
  "The Scrum Master",
  "The Scrum Master helps Scrum work and addresses impediments.",
  "A new feature's priority belongs to the Product Owner. How the form is built belongs to the Developers.",
  "Prof study notes, W10 p.7",
  "Make the blocker visible. Do not call the feature Done while the check fails.")

smc("w10", "scrum",
  "A student tries the stock page and says the label is confusing. Which event is that feedback for?",
  ["The Sprint Review", "The Daily Scrum, because a label is a blocker", "The Retrospective, because the label is teamwork", "The merge, because a label is a commit"],
  "The Sprint Review",
  "The Review inspects the increment with stakeholders.",
  "The Retrospective would be the team deciding to ask for review earlier next time.",
  "Prof study notes, W10 p.7",
  "The Daily Scrum inspects progress toward the Sprint Goal during the sprint.")

smc("w10", "github",
  "The loan stock page is on a branch. The author opens a pull request and approves it. What rule did that break?",
  ["The author cannot approve their own pull request", "A branch is not allowed for a new feature", "Opening a pull request already means Done", "GitHub replaces the Product Owner"],
  "The author cannot approve their own pull request",
  "The pull request is the review before the merge. The author is not the reviewer of their own change.",
  "Opening the pull request does not mean the work is approved or Done.",
  "Software engineering study notes, section 7",
  "Done still needs the acceptance criteria and the Definition of Done.")

smc("w10", "github",
  "The stock-page pull request is merged. The Project card does not move. What do the notes say to do?",
  ["Check the board yourself. A merge does not move every card", "Treat the card as Done because the merge succeeded", "Delete the acceptance criterion", "Reinstall apt"],
  "Check the board yourself. A merge does not move every card",
  "Merging combines the change. It does not guarantee that every Project card moves to Done.",
  "Done is the acceptance criteria plus the Definition of Done.",
  "Prof study notes, W10 p.7",
  "He also said GitHub is a tool, not a formal Scrum requirement.")

smc("w10", "github",
  "Version 2 of the loan app runs for a day and crashes. Version 1 worked. He said the team can:",
  ["Return to version 1, because the versions were kept, and then fix version 2", "Delete version 1, because version 2 is newer", "Call version 2 Done", "Skip the pull request on the fix"],
  "Return to version 1, because the versions were kept, and then fix version 2",
  "He called that versioning. GitHub is the tool he named for keeping the versions.",
  "A branch is how you try the fix without editing the working version in place.",
  "Lecture Nov 20",
  "Going back is not the same as marking the crashed version Done.")

smc("w10", "requirements",
  "A workshop in the same notes is fully booked. Another student registers. The criterion says the count is unchanged. Why is the unchanged count part of the test?",
  ["A rejection must not pretend the booking grew", "The count is a colour constraint", "The sentence is a commit message", "The sentence chooses waterfall"],
  "A rejection must not pretend the booking grew",
  "The criterion states the observable result, including what must not change.",
  "The zero-stock laptop page is the same shape.",
  "Prof study notes, W10 p.6",
  "The user story would still be the wish to register. This sentence is the check.")

smc("w10", "scrum",
  "The Product Owner wants students to see stock before they can request a laptop. Developers want to build the request form first. Who sets that order?",
  ["The Product Owner", "The Developers, because they build the increment", "The Scrum Master, because order is an impediment", "Whoever merges the pull request"],
  "The Product Owner",
  "The Product Owner orders the Product Backlog to maximize value.",
  "Developers decide how to build the selected work.",
  "Prof study notes, W10 p.7",
  "The Sprint Backlog is the goal, the selected items, and the plan for this sprint only.")

smc("w10", "sdlc",
  "The pilot is in students' hands. A saved laptop shows as free. Which lifecycle activity is the fix?",
  ["Maintenance, and the correction is retested", "Problem identification, as if the app had never shipped", "A new waterfall of every feature", "Deleting the Definition of Done"],
  "Maintenance, and the correction is retested",
  "Maintenance is the care after release, including fixes.",
  "Record the bug and test the correction. Do not skip the check because the pilot already shipped.",
  "Software engineering study notes, section 2",
  "He ended the lifecycle story by asking users what still fails.")

sod("w10", "sdlc",
  "The team does not yet know the staff rules. Put his Agile loan story in order.",
  ["Ship a slice where a student can see which laptops are free",
   "Next slice: the student can request an available laptop",
   "Next slice: staff confirm, and errors are clearer",
   "Use what users say to choose the work after that"],
  "Each slice is usable. Feedback then changes what is next.",
  "Waterfall would hold the release until the whole set was finished, if the information was already known.",
  "Lecture Nov 20",
  "Design, test, and release still happen on each slice.")

sod("w10", "requirements",
  "Put a zero-stock laptop through to Done.",
  ["Write the behaviour: the student sees availability",
   "Write Given stock is 0, When the page opens, Then the request is blocked",
   "Test that criterion",
   "Call it Done only when that check and the Definition of Done pass"],
  "The criterion is the check. Done uses the check.",
  "A branch is not the criterion, and an open pull request is not Done.",
  "Prof study notes, W10 p.6",
  "Protected student data would be a separate quality check.")

sod("w10", "github",
  "Put the stock-page change through GitHub in his order.",
  ["Keep the current loan feature and do the new work on a branch",
   "Open a pull request so someone other than the author can review it",
   "Merge after that review",
   "Check the board, because the merge may not have moved the card to Done"],
  "The branch isolates the new work. The review comes before the merge. Done is checked after.",
  "The author cannot approve the pull request.",
  "Lecture Nov 25",
  "GitHub remains a tool. It does not replace the Product Owner.")

sod("w10", "scrum",
  "Put one loan sprint's accountabilities in order.",
  ["The Product Owner puts “students can see stock” ahead of later requests",
   "Planning selects that work and how to build it",
   "Developers build the increment",
   "The Review shows the page to the people who will use it"],
  "Value and order come before the build. The Review looks at the result.",
  "A down inventory feed during the build is the Scrum Master's impediment.",
  "Lecture Nov 20",
  "The Retrospective, after the Review, would look at how the team worked.")

sma("w10", "sdlc",
  "Match the loan moment to the activity.",
  [["Students cannot see free laptops before they travel", "Problem"],
   ["The page must show stock and block a request when stock is 0", "Requirement"],
   ["The team decides the records only after finding the authoritative spreadsheet", "Design, after analysis"],
   ["A wrong “free” label is fixed after the pilot", "Maintenance"]],
  "The stuck user, the required behaviour, the chosen records, and the later fix are different.",
  "A pull request is not one of these four activities.",
  "Prof study notes, W10 p.6",
  "Testing asks whether the behaviour meets the criterion. Deployment is how a tested version reaches users.")

sma("w10", "scrum",
  "Match the loan decision to the accountability or event.",
  [["Stock is more important than staff confirmation this sprint", "Product Owner"],
   ["The inventory feed is down", "Scrum Master"],
   ["How the form is built", "Developers"],
   ["A student finds a confusing label on the working page", "Sprint Review"]],
  "Order, impediment, implementation, and product feedback are different.",
  "The Retrospective would be a decision about how the team works, such as asking for review earlier.",
  "Prof study notes, W10 p.7",
  "The Sprint Backlog holds the goal, the selected items, and the plan.")

sma("w10", "github",
  "Match the loan-app GitHub moment to what it means.",
  [["A branch for the stock page", "The current feature stays while the new work is tried"],
   ["The pull request", "Review and tests before a merge"],
   ["The author clicks Approve", "Not allowed"],
   ["The merge succeeded and the card did not move", "Look at the board. Done is not automatic"]],
  "Isolation, review, a forbidden self-approval, and the board check are four different facts.",
  "GitHub is still not a Scrum role.",
  "Lecture Nov 25",
  "Version 2 crashing is why he wanted the older version kept.")

sma("w10", "requirements",
  "Match each loan-app sentence to the kind of requirement language it is.",
  [["As a student, I want to see available laptops so I can choose one", "User story"],
   ["Given stock is 0, when the page opens, then the request is blocked", "Acceptance criterion"],
   ["A student can request an available laptop", "Functional requirement"],
   ["Student data stays protected", "Quality requirement"]],
  "The story, the check, the behaviour, and the constraint are different sentences.",
  "The workshop example is the same shape: a full class rejects the next student and the count stays put.",
  "Prof study notes, W10 p.6",
  "Done uses the criterion. It is not a fifth kind of requirement.")

# ----- W11: charger, museum, stationery -----
smc("w11", "oop-model",
  "Dave opens the charger app, sees C12, and presses submit. He said the requirement is which part of that story?",
  ["What Dave should observe", "The Python syntax of loanOut()", "The order of the if statements", "The Project column"],
  "What Dave should observe",
  "A requirement describes what the user should observe.",
  "The algorithm is the ordered decision that produces that observation.",
  "Lecture Nov 27",
  "Seeing an approval only when C12 is available and charged enough is the observable result.")

smc("w11", "oop-model",
  "The charger rule is written as steps with no Python syntax: find C12, test Available and the battery, then update. He called that writing:",
  ["Pseudocode, which does not run", "A passing test", "The requirement, because the user can read it", "A commit"],
  "Pseudocode, which does not run",
  "Pseudocode describes the logic without one language's syntax.",
  "Source code is what implements the plan and what a test can execute.",
  "Lecture Nov 27",
  "The algorithm is those ordered decisions. The requirement is what Dave should see.")

smc("w11", "trace-rules",
  "C12 is Available at 80%. Dave's request is approved. What is stored, and when is it due?",
  ["A loan exists, C12 is On Loan, and the due time is two hours after the start", "C12 stays Available and no loan is stored", "A loan exists and C12 stays Available", "The battery is set to 50% and no loan is stored"],
  "A loan exists, C12 is On Loan, and the due time is two hours after the start",
  "Success creates the loan and marks the charger On Loan together.",
  "A rejection would have stored neither change.",
  "OOP study notes, section 3",
  "The museum success creates a LendingRecord and sets In Use. Do not mix the two results.")

smc("w11", "trace-rules",
  "C14 is Available at exactly 50%. Dave submits. What happens?",
  ["Approve. At least 50% includes 50", "Reject. 50% is below the rule", "Approve, but leave C14 Available", "Reject, because 50% is the museum rule"],
  "Approve. At least 50% includes 50",
  "The word at least includes the boundary.",
  "49% on an available charger is the rejection.",
  "OOP lecture, slides 14 and 19",
  "The museum boundary is 60%, not 50%.")

smc("w11", "trace-rules",
  "C12 is Available at 49%. Dave submits. What is stored afterward?",
  ["No loan, and the status stays Available", "A loan, because 49 is close to 50", "No loan, and the status becomes On Loan", "A loan, and the battery is raised to 50"],
  "No loan, and the status stays Available",
  "A failed condition changes nothing stored.",
  "At least 50% does not include 49.",
  "OOP study notes, section 6",
  "Write that expected result before you run the test.")

smc("w11", "trace-rules",
  "C12 is On Loan at 80%. A second student submits. Which condition fails?",
  ["Availability. The charge does not override an active loan", "The charge, because 80% is too high", "The past history, which must be deleted", "The price"],
  "Availability. The charge does not override an active loan",
  "One charger cannot have two active loans.",
  "A rejection changes neither the loan records nor the status.",
  "Prof study notes, W11 p.8",
  "If no loan is active and the charger is Available at 80%, the charge rule passes.")

smc("w11", "oop-model",
  "loanOut() sets C12 to On Loan and never looks at Available or the battery. Which idea failed?",
  ["Encapsulation", "Abstraction of the sticker", "The Sprint Review", "Texture filtering"],
  "Encapsulation",
  "Encapsulation keeps the rule with the state it protects.",
  "Abstraction is the separate choice to omit the sticker unless a requirement uses it.",
  "Prof study notes, W11 p.9",
  "The loan object stores the charger id. It does not replace this check.")

smc("w11", "testing",
  "isReady() passes for C12 at 80%, but the loan is stored while C12 stays Available. Which further test does the story need?",
  ["An integration test that the loan and On Loan happen together", "Another call of isReady() only", "A storyboard", "apt install"],
  "An integration test that the loan and On Loan happen together",
  "A unit test sees one method. An integration test sees the cooperating parts.",
  "Success is both changes, or neither.",
  "Prof study notes, W11 p.9",
  "Passing the unit test is evidence for that method, not for the paired update.")

smc("w11", "testing",
  "The charger test fails. The student edits the expected result so it matches the bug. What has been hidden?",
  ["The defect", "The class name", "The sprint goal", "The storyboard"],
  "The defect",
  "A defect is a mismatch with the requirement. Moving the expected result erases the mismatch.",
  "Write the expected result before the run.",
  "Prof study notes, W11 p.9",
  "After a real repair, repeat the original case. That rerun is the regression test.")

smc("w11", "trace-rules",
  "Guide M8 is available at 59%. This is the museum rule, not the charger rule. What happens?",
  ["Reject. No LendingRecord, and M8 stays available", "Approve, because 59 is close to 60", "Approve, using the charger rule of 50%", "Reject, and set M8 to In Use anyway"],
  "Reject. No LendingRecord, and M8 stays available",
  "The museum threshold is at least 60%. A failure changes nothing stored.",
  "60% on an available guide can approve. 50% is the charger number.",
  "Prof study notes, W11 p.8",
  "In Use at a high charge would fail for availability, which is a different condition.")

smc("w11", "trace-rules",
  "M8 is available at 60%, and every other condition holds. What is stored?",
  ["A LendingRecord, and M8 is In Use", "Nothing, because 60% is only the boundary", "A charger loan due in two hours", "A LendingRecord, and M8 stays available"],
  "A LendingRecord, and M8 is In Use",
  "At least 60% includes 60 when the guide is available.",
  "The two updates happen together.",
  "Prof study notes, W11 p.8",
  "Do not create a two-hour charger loan for a museum guide.")

smc("w11", "history-price",
  "The cart checked the folders when the line was added. Before checkout, someone else buys the last folder. Checkout must:",
  ["Fail the whole cart, with no order and no stock change", "Trust the earlier check", "Order the other lines", "Let stock go negative"],
  "Fail the whole cart, with no order and no stock change",
  "Adding a line does not reserve stock. Checkout is all-or-nothing.",
  "The stationery request uses the same rule at completion.",
  "OOP study notes, section 7",
  "A successful checkout stores the price at that later moment.")

smc("w11", "history-price",
  "Three folders were bought at CAD 4. The catalogue later shows CAD 5. What does the completed purchase show?",
  ["CAD 4 each, CAD 12 in total", "CAD 5 each, because the catalogue is the historical record", "CAD 4 on the catalogue and CAD 5 on the purchase", "No price, because payment is in scope and missing"],
  "CAD 4 each, CAD 12 in total",
  "The purchase keeps the unit price at completion.",
  "SupplyItem may show the new current price. PurchaseEntry does not follow it.",
  "Prof study notes, W11 p.10",
  "Payment and delivery are out of scope. Do not invent a shipping rule.")

smc("w11", "oop-model",
  "He described himself as an object: name, PhD, and courses taught were state. Which of these did he call a method?",
  ["Conduct office hours", "The name El Sayed", "The degree PhD", "The course title"],
  "Conduct office hours",
  "State is information. A method is something the object can do.",
  "Teach and grade were the other methods he named.",
  "Lecture Nov 27",
  "Dave's email would be state on a student object, not a method.")

smc("w11", "testing",
  "You hold the guide available and try 59, then 60, then a high charge. Then you set it In Use at that high charge. Why is the last case its own case?",
  ["So a failure is blamed on availability, not on the charge", "Because a high charge is illegal", "Because integration tests cannot use a high charge", "Because the first three already proved every rule"],
  "So a failure is blamed on availability, not on the charge",
  "Change one condition at a time.",
  "59, 60, and a high value are the charge boundary. In Use is the other condition.",
  "Prof study notes, W11 p.8",
  "A failed case changes nothing stored.")

sod("w11", "oop-model",
  "Put Dave's approved loan of C12 in the safe order.",
  ["The requirement says he should see an approval only if C12 is available and at least 50%",
   "The algorithm checks Available and the battery before any write",
   "Pseudocode records that order without Python syntax",
   "Source code implements it, and a test compares the observed result with the requirement"],
  "What he should see comes first. The checks come before the write. The test uses the requirement.",
  "Pseudocode does not run, so it cannot be the test.",
  "Lecture Nov 27",
  "C12 Available at 80% is the case that should store a loan and On Loan together.")

sod("w11", "trace-rules",
  "C12 is Available at 49%. Put the trace in order.",
  ["Record the start: Available, 49%",
   "The at-least-50% check fails",
   "Do not create a loan",
   "Leave the status Available"],
  "A failed condition stops before any stored change.",
  "50% with the same availability would pass and then update both.",
  "OOP study notes, section 6",
  "On Loan at 80% would fail a different condition and still change nothing.")

sod("w11", "history-price",
  "Put the CAD 4 folder purchase in order.",
  ["The line is added. Stock is checked and not reserved",
   "Completion checks every line again",
   "All lines pass, so the purchase records CAD 4 and stock falls together",
   "The catalogue later becomes CAD 5 and the purchase still shows CAD 4"],
  "The historical price is written at completion and is not rewritten by the catalogue.",
  "One failed line would have stopped both the purchase and the stock change.",
  "Prof study notes, W11 p.10",
  "3 times 4 is 12.")

sod("w11", "testing",
  "The loan record was stored while C12 stayed Available. Put the repair evidence in order.",
  ["The expected result was already written: loan and On Loan together",
   "The run shows only the loan, so this is a defect against the requirement",
   "Repair the paired update",
   "Run that same case again"],
  "The expected result comes first, or the defect is not visible.",
  "The rerun is regression evidence for that case only.",
  "Prof study notes, W11 p.9",
  "Changing the expected result to match the bug would hide the defect.")

sma("w11", "trace-rules",
  "Match the charger Dave submits to the stored result.",
  [["Available at 80%", "A loan exists and the status is On Loan"],
   ["Available at 50%", "Also approved, because at least 50% includes the boundary"],
   ["Available at 49%", "No loan, and the status stays Available"],
   ["On Loan at 80%", "No new loan. The charge does not override an active loan"]],
  "Read the status and the number. Success updates both facts. Failure updates neither.",
  "The due time on a success is two hours.",
  "Prof study notes, W11 pp.8–9",
  "A museum guide uses 60% and a LendingRecord, not this table.")

sma("w11", "oop-model",
  "Match the piece of Dave's loan to the idea.",
  [["Charger, not C12", "The class"],
   ["C12 at 80% and Available", "The object"],
   ["loanOut() checks before it changes status", "Encapsulation"],
   ["The sticker is omitted", "Abstraction"]],
  "Kind, instance, protecting state, and dropping unused detail are different.",
  "The loan stores C12's id. That link is collaboration, not the sticker.",
  "Lecture Nov 27",
  "batteryPercent is the attribute. It is not a second class.")

sma("w11", "testing",
  "Match the charger test to what it can show.",
  [["Call isReady() alone", "Unit evidence for that method"],
   ["49%, 50%, and 80% while the charger stays available", "The charge boundary"],
   ["The loan and On Loan are written together", "Integration of the two updates"],
   ["The old failure is run again after the repair", "Regression evidence for that case"]],
  "Each test answers a different question.",
  "None of them proves every other input.",
  "Prof study notes, W11 p.9",
  "Writing the expected result after you see the bug hides the defect.")

sma("w11", "trace-rules",
  "Match the museum moment to the result. Do not use the charger numbers.",
  [["Available at 59%", "No LendingRecord, and the guide is unchanged"],
   ["Available at 60%, other conditions valid", "A LendingRecord exists and the guide is In Use"],
   ["In Use at 90%", "Rejected because it is already out, not because of the charge"],
   ["A past loan, and no loan is active", "The past loan does not by itself block a new one"]],
  "The museum threshold is 60%. Failure changes nothing. Success updates both.",
  "Two hours is the charger loan's due time, not this result.",
  "Prof study notes, W11 p.8",
  "Keep the other conditions valid while you test one number.")

sma("w11", "history-price",
  "Match the stationery moment to what is stored.",
  [["Add a line while stock is enough", "Checked, not reserved"],
   ["One line fails at completion", "No purchase and no stock change"],
   ["Three folders complete at CAD 4", "The purchase records CAD 4"],
   ["The catalogue later shows CAD 5", "SupplyItem changes. The purchase still shows CAD 4"]],
  "The pending line, the failed completion, the snapshot, and the later catalogue are different.",
  "Payment and delivery are out of scope.",
  "Prof study notes, W11 p.10",
  "Campus Cart checkout is the same all-or-nothing rule.")

# ----- W12: cube, pipeline, arm and parcel -----
smc("w12", "geometry",
  "He puts a cube at the origin and asks where that origin is.",
  ["x = 0, y = 0, and z = 0", "x = 1, y = 1, and z = 1", "The top-left pixel", "The first key frame"],
  "x = 0, y = 0, and z = 0",
  "Positions on the cube are measured from that origin.",
  "On the axes he showed, x points right, y points up, and z is the depth.",
  "Lecture Dec 4",
  "A normal is a direction from a face, not a second origin.")

smc("w12", "geometry",
  "On his cube, four vertices are grouped and he asks what they define.",
  ["One face, and the normal says which way that face points", "One pixel", "One key frame", "The storyboard"],
  "One face, and the normal says which way that face points",
  "Four vertices make one face. The cube has 8 vertices and 6 faces.",
  "On his diagram, 4, 5, 0, and 1 were the front face.",
  "Lecture Dec 4",
  "The wood or metal look of that face is the texture, not another vertex.")

smc("w12", "geometry",
  "The cube's front face is wood. He said that material is:",
  ["A texture, using a colour or an image", "A fourth coordinate beside x, y, and z", "The storyboard", "The scheduler"],
  "A texture, using a colour or an image",
  "Geometry is the vertices and the faces. Material is the texture.",
  "Wrapping repeats that image. Filtering resizes it.",
  "Lecture Dec 4",
  "Alpha in RGBA is transparency, not the wood grain.")

smc("w12", "pipeline",
  "The cube has been built. Nothing has decided the pixel colours. Which step is still ahead?",
  ["Rendering", "Modeling, a second time", "The storyboard", "apt install"],
  "Rendering",
  "Modeling constructs the scene. Rendering determines the pixel colours.",
  "Displaying shows or stores the rendered image. It does not colour it.",
  "Prof study notes, W12 p.11",
  "He told the class to pay attention to the rendering explanation.")

smc("w12", "pipeline",
  "The textured cube is in fragment processing. The image repeats across the face, and it is also too large on screen. Which pair of operations is that?",
  ["Wrapping repeats it. Filtering resizes it", "Wrapping does both", "Filtering repeats it. Wrapping resizes it", "Output merging does both, before any fragment exists"],
  "Wrapping repeats it. Filtering resizes it",
  "Wrapping and filtering are the two texture adjustments.",
  "Both happen while fragments are processed, before output merging writes pixels.",
  "Prof study notes, W12 p.11",
  "A fragment is not yet a pixel.")

smc("w12", "animation",
  "The animator sets the arm's starting pose and ending pose, then fills the frames between them. The notes' names for those two jobs are:",
  ["Key frames, then in-betweening", "A storyboard, then dynamics", "Fragments, then pixels", "A normal, then a texture"],
  "Key frames, then in-betweening",
  "A key frame is a selected moment. In-betweening creates the frames between those moments.",
  "The storyboard is the plan of the whole animation, not one of the two poses.",
  "Prof study notes, W12 p.12",
  "If the arm then drops a parcel, the parcel's path is dynamics.")

smc("w12", "animation",
  "The arm has placed the parcel and let go. The question is where the parcel lands. Which approach do the notes use?",
  ["Dynamics", "In-betweening", "The storyboard", "Texture wrapping"],
  "Dynamics",
  "Dynamics uses physical laws. The falling parcel is the example.",
  "Kinematics would name how the arm's joints made the pose.",
  "Prof study notes, W12 p.12",
  "Avars and motion capture stay with kinematics.")

smc("w12", "light",
  "Light hits the cube and scatters. A second sentence says light passes into the surface. Which pair is that?",
  ["Diffuse reflection, then refraction", "Specular reflection, then a key frame", "Refraction, then diffuse reflection", "Ambient light, then a vertex"],
  "Diffuse reflection, then refraction",
  "A scattered bounce is diffuse reflection. Light that passes into the surface is refraction.",
  "A smooth bounce is specular reflection.",
  "Prof study notes, W12 p.12",
  "Use the Phong “like the sun” wording only when the question says Phong.")

smc("w12", "geometry",
  "The cube's face has a normal pointing up, and a position at a particular x, y, z. A student swaps the two words. Which correction matches the lecture?",
  ["The normal is the direction. The position is the location", "They are the same attribute", "The normal is the RGBA alpha", "The position is the storyboard"],
  "The normal is the direction. The position is the location",
  "He listed position, colour, normal, and texture as different vertex attributes.",
  "Alpha is inside the colour. It is not the normal.",
  "Lecture Dec 4",
  "Four vertices with those attributes can define one face.")

smc("w12", "pipeline",
  "Rasterization has produced fragments of the cube. The screen is still blank. What has not happened?",
  ["Output merging has not produced the pixels", "Vertex processing has not run, so fragments cannot exist", "The origin has moved", "The storyboard has become the mesh"],
  "Output merging has not produced the pixels",
  "A fragment is a 3D projection of a pixel. The pixel is the screen point after output merging.",
  "Fragment processing, including texture, sits between rasterization and that merge.",
  "Prof study notes, W12 p.11",
  "Modeling was the step that built the cube, before this pipeline.")

sod("w12", "pipeline",
  "Put the wooden cube through the pipeline.",
  ["Vertex processing works on the eight vertices",
   "Rasterization makes fragments",
   "Fragment processing applies the wood texture",
   "Output merging writes the pixels"],
  "Texture waits for fragment processing. Pixels wait for the merge.",
  "A fragment is not yet a pixel.",
  "Prof study notes, W12 p.11",
  "Wrapping or filtering can happen in that texture step.",
  "pipeline")

sod("w12", "animation",
  "The arm moves, then the parcel drops. Put the names in order.",
  ["Sketch the storyboard",
   "Set the arm's starting and ending key frames",
   "Fill the in-between frames",
   "Use dynamics for the parcel's fall"],
  "The animation plan is finished as frames before the separate physics question.",
  "Kinematics would be the name if the question asked how the joints posed the arm.",
  "Prof study notes, W12 p.12",
  "Viewing the frame sequence is part of the plan, not the physics.")

sod("w12", "geometry",
  "Put the wooden cube, from the origin to its material, in his order.",
  ["Start from the origin at 0, 0, 0",
   "Place vertices where edges meet",
   "Group four vertices into a face",
   "Give that face a normal for its direction and a texture for its material"],
  "The origin comes first, then points, then faces, then direction and material.",
  "The cube has 8 vertices and 6 faces.",
  "Lecture Dec 4",
  "x is right, y is up, and z is the depth.")

sma("w12", "geometry",
  "Match the cube fact to what he said it is.",
  [["x = 0, y = 0, z = 0", "The origin"],
   ["8", "The number of vertices"],
   ["4 vertices", "One face"],
   ["Wood", "A texture, not another vertex"]],
  "The origin, the counts, and the material are different facts.",
  "A normal is a direction, not a count.",
  "Lecture Dec 4",
  "6 is the number of faces, which is not one of these four answers.")

sma("w12", "animation",
  "Match the job in the arm-and-parcel piece to the name.",
  [["Sketches of the whole animation", "Storyboard"],
   ["The starting pose and the ending pose", "Key frames"],
   ["Frames filled between those poses", "In-betweening"],
   ["Where the released parcel goes", "Dynamics"]],
  "Plan, chosen moments, fill, and physics are different.",
  "Kinematics would be the arm's joints, not the parcel.",
  "Prof study notes, W12 p.12",
  "The storyboard is not the final set of rendered frames.")

sma("w12", "light",
  "The cube is in a lit scene. Match the sentence to the term in the notes.",
  [["Light bounces off", "Reflection"],
   ["The bounce is smooth", "Specular reflection"],
   ["The bounce scatters", "Diffuse reflection"],
   ["Light passes into the surface", "Refraction"]],
  "Read bounce versus pass-through first, then what kind of bounce.",
  "Ambient and emissive are scene light and object light, not this surface split.",
  "Prof study notes, W12 p.12",
  "Phong diffuse means a distant light like the sun. That is a different list.")

# ----- W13: Snake, engine, protocols, AI -----
smc("w13", "gdd-engine",
  "The console shows O, F, and a hash boundary. He said a high-quality game replaces O and F with:",
  ["Images of a snake and a piece of fruit", "More letters", "A pull request", "An apt package"],
  "Images of a snake and a piece of fruit",
  "Letters were enough only because a console can print a character at x and y.",
  "Pictures are a reason to use a rendering component, and an engine.",
  "Lecture Dec 11",
  "The hash is the boundary. fruitX and fruitY are where the fruit is.")

smc("w13", "gdd-engine",
  "The fruit is eaten. Which module in his Snake split places a new one at random?",
  ["Logic", "Draw", "The design document", "Audio"],
  "Logic",
  "Logic updates the game, including a new fruit after one is eaten.",
  "Draw shows the screen. Input changes the direction.",
  "Lecture Dec 9",
  "He compared the modules to parts of a car so each job has a place.")

smc("w13", "gdd-engine",
  "Snake runs on one machine, made of letters, and nothing falls. He gave those limits as reasons to add:",
  ["Networking, rendering, and mathematics and physics", "A second copy of the letter O", "A retrospective", "A vertex normal"],
  "Networking, rendering, and mathematics and physics",
  "Online play needs networking. Images need rendering. A fall needs mathematics and physics.",
  "Memory management is the component that owns the memory the game uses.",
  "Lecture Dec 11",
  "The design document still says what the game is, before those components implement it.")

smc("w13", "graphics-net",
  "A chess move must arrive, in order. A race position changes every moment. He said you choose by:",
  ["Whether this game needs trusted delivery or speed", "Whichever protocol has the larger name", "The font in the design document", "The number of triangles"],
  "Whether this game needs trusted delivery or speed",
  "TCP is reliable and ordered, and slower. UDP does not guarantee arrival or order, and favours speed.",
  "Chess fits TCP. A race fits UDP. A game may use more than one.",
  "Lecture Dec 11",
  "His pictures were a signature for TCP and leaving the package for UDP.")

smc("w13", "graphics-net",
  "The race uses UDP. A packet never arrives. What did UDP fail to promise?",
  ["That the data arrives, or arrives in order", "That a race may prefer it", "That it is connectionless", "That the design document can mention it"],
  "That the data arrives, or arrives in order",
  "UDP is connectionless and does not guarantee arrival or order.",
  "TCP does check, and is slower.",
  "Lecture Dec 11",
  "Do not answer this race with TCP unless the question changes to trusted, ordered moves.")

smc("w13", "game-ai",
  "The agent picks the wrong cover and then follows that route correctly. Which role failed?",
  ["Decision making", "Steering", "Locomotion", "Scene management"],
  "Decision making",
  "Choosing the action is decision making. Following the route is steering.",
  "A bad running animation would be locomotion.",
  "Prof study notes, W13 p.14",
  "Too many triangles would be scene management, not an AI role.")

smc("w13", "game-ai",
  "The agent chose the right cover and the route walks through a wall. The run animation is fine. Which role failed?",
  ["Steering", "Decision making", "Audio", "The design document"],
  "Steering",
  "Steering is how the agent gets from one point to another.",
  "The choice of cover was already correct.",
  "Prof study notes, W13 p.14",
  "Path planning is listed with steering.")

smc("w13", "gdd-engine",
  "The design document lists the story, the levels, and the cut scenes. It does not list the company's tax records. Why is that the distinction he wants?",
  ["The document describes the game the team will build", "Tax records are a rendering API", "A design document replaces the engine", "Cut scenes are source code"],
  "The document describes the game the team will build",
  "It is the shared description: story, play, levels, interface, animation, effects, sound, and cut scenes.",
  "Implementation comes after that description.",
  "Prof study notes, W13 p.13",
  "Weapons are on the lecture list too. Tax records are not.")

smc("w13", "graphics-net",
  "The character is still a polygon with many sides. The hardware has not drawn it. The lecture says the next conversion is into:",
  ["Triangles", "A storyboard", "A TCP packet", "Letters O and F"],
  "Triangles",
  "Triangles are the building blocks. A polygon is converted into them.",
  "The image then appears as pixels. OpenGL or Direct3D is the API for that render.",
  "Prof study notes, W13 p.13",
  "A 2D character could instead be sequential pictures.")

smc("w13", "gdd-engine",
  "The team calls OpenGL from their own program, and they also run and publish the game inside Unity. Which of those is the engine?",
  ["Unity, because the game is built, run, and published there", "OpenGL, because an API is the whole engine", "The letter O", "The design document"],
  "Unity, because the game is built, run, and published there",
  "A library is something the program calls. An engine is also where the game runs.",
  "OpenGL and Direct3D are graphics APIs, not the whole engine.",
  "Lecture Dec 11",
  "Unreal is the other commercial engine. Irrlicht and Ogre3D are the free ones.")

sod("w13", "gdd-engine",
  "Put one pass of the console Snake in order.",
  ["Set up O, F, the hash boundary, and the starting x and y",
   "Read input and change x and y",
   "Run the logic, including a new random fruit after one is eaten",
   "Draw, then loop"],
  "Setup happens before the repeating input, logic, and draw.",
  "A high-quality game replaces those characters with images.",
  "Lecture Dec 11",
  "fruitX and fruitY are the fruit's position, not the snake's.")

sod("w13", "graphics-net",
  "A new game needs a protocol. Put his choice in order.",
  ["Ask whether this game needs trusted, ordered messages or speed",
   "If it needs trust, choose TCP",
   "If the state changes constantly, choose UDP",
   "Do not claim that UDP guarantees arrival, or that every game uses only one protocol"],
  "The need comes before the name.",
  "Chess fits TCP. A race fits UDP.",
  "Lecture Dec 11",
  "The signature and the package left at the door are the same choice.")

sod("w13", "gdd-engine",
  "The letter Snake is finished. Put the reasons for an engine in the order he gave the limits.",
  ["The console game is local and made of letters",
   "Images and motion need rendering",
   "Shared online play needs networking",
   "Falls and collisions need mathematics and physics"],
  "Each limit of the letter game is a reason for a component.",
  "Many triangles at about 48 frames a second are why the render gets heavy.",
  "Lecture Dec 11",
  "Memory management is the component that owns the memory, which this four-step list does not ask for.")

sma("w13", "gdd-engine",
  "Match each piece of the console Snake to the job he gave it.",
  [["Letter O", "Head"],
   ["Letter F", "Fruit"],
   ["Hash character", "Boundary"],
   ["The code that runs after the fruit is eaten", "Logic, which places a new fruit"]],
  "Two characters, the wall, and the update are different.",
  "Draw only shows the result. Input only changes direction.",
  "Lecture Dec 11",
  "x and y without the fruit prefix are the snake's position.")

sma("w13", "game-ai",
  "Match the symptom in his agent story to the role.",
  [["Picks the wrong cover, and the route was correct", "Decision making"],
   ["Picks the right cover, and the route hits a wall", "Steering"],
   ["The route is right, and the run animation is wrong", "Locomotion"],
   ["The scene has too many triangles", "Scene management, not an AI role"]],
  "Choice, route, body, and render efficiency are different.",
  "Missing sound would be audio.",
  "Prof study notes, W13 p.14",
  "Neural networks, genetic algorithms, and rules are decision-making techniques, not locomotion.")

sma("w13", "gdd-engine",
  "Match the need to the component or the protocol.",
  [["Two players share one online session", "Networking"],
   ["A chess move must arrive in order", "TCP"],
   ["A race position changes every moment", "UDP"],
   ["The snake must be a picture rather than the letter O", "Rendering"]],
  "Online play, trusted play, fast play, and pictures are four needs.",
  "Memory management would answer “who owns the game's memory.”",
  "Lecture Dec 11",
  "Scene management is what keeps a huge triangle count efficient.")
