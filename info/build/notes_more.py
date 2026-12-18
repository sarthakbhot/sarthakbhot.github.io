# Rest of the notes-and-slides bank.

# more W8
mc("w8", "os-services",
  "Which operating-system service gives a process its memory?",
  ["Allocating memory", "Refreshing package metadata", "Choosing a programming language", "Writing a user story"],
  "Allocating memory",
  "The operating system allocates memory as one of its services.",
  "It also starts processes, schedules CPU work, organizes files, checks access, and uses drivers.",
  "Prof study notes, W8 p.2", SCHED)

mc("w8", "processes",
  "A running editor has its own identifier and address space. What else do the notes require of a process?",
  ["Open handles, and at least one thread", "A package name", "A recycle bin entry", "A user story"],
  "Open handles, and at least one thread",
  "A process is a running instance with its own identifier, address space, open handles, and at least one thread.",
  "The installed editor that is not running is still only a program.",
  "Prof study notes, W8 p.2", SCHED)

mc("w8", "processes",
  "The editor is waiting for a file, not for a key. Must it occupy the CPU the whole time?",
  ["No. Waiting work need not occupy the CPU continuously", "Yes. Every open program holds a core", "Yes, unless id -u prints 0", "Only while apt update is running"],
  "No. Waiting work need not occupy the CPU continuously",
  "A process waiting for input or a file need not occupy the CPU continuously.",
  "The scheduler can give time to a runnable thread instead.",
  "Prof study notes, W8 p.2", SCHED)

mc("w8", "paths",
  "Which form is a Windows absolute path in the notes?",
  ["A drive and backslashes, such as C drive, Users, Student, notes.txt", "A path that starts with a forward slash from the Ubuntu root", "The bare name notes.txt", "The home shortcut alone"],
  "A drive and backslashes, such as C drive, Users, Student, notes.txt",
  "Windows paths commonly use backslashes and a drive. Ubuntu paths use forward slashes.",
  "notes.txt by itself is relative to the current directory.",
  "Prof study notes, W8 p.3", PATHS)

mc("w8", "paths",
  "cp notes.txt backup slash notes.txt succeeds. What is true of the original file?",
  ["It is still in place. cp leaves the source", "It is deleted", "It moves to the recycle bin", "It becomes a package"],
  "It is still in place. cp leaves the source",
  "cp copies the file and leaves the source present.",
  "rm is the command that deletes.",
  "Prof study notes, W8 p.3", PATHS)

mc("w8", "paths",
  "What does mkdir -p do in the notes?",
  ["Creates the directory and any needed parent directories", "Deletes a directory after asking", "Installs a package", "Prints the current directory"],
  "Creates the directory and any needed parent directories",
  "The -p form creates the directory and needed parents.",
  "pwd prints the current directory. It does not create folders.",
  "Prof study notes, W8 p.3", PATHS, "", "medium")

od("w8", "paths",
  "Put the practice file's create-and-check story in order.",
  ["Create the practice directories",
   "Write the source text with printf and redirection",
   "Copy it with cp",
   "Verify the copy with ls and cat"],
  "Create, write, copy, then check. A silent cp is not the check.",
  "rm is not part of a successful copy.",
  "Prof study notes, W8 p.3", PATHS)

ma("w8", "paths",
  "Match the path fact to the system in the notes.",
  [["Backslash and a drive letter", "The common Windows form"],
   ["Forward slash from the root", "The common Ubuntu form"],
   ["Case-insensitive filename lookup, commonly", "Windows"],
   ["Case-sensitive filename lookup, commonly", "Ubuntu"]],
  "Separator and case lookup are separate facts, and both can have filesystem exceptions.",
  "The home shortcut is an Ubuntu path abbreviation, not a case rule.",
  "Prof study notes, W8 p.3", PATHS)

mc("w8", "os-services",
  "A device driver, in the notes, communicates with a device on behalf of whom?",
  ["The operating system", "The editor, directly", "The scheduler", "The package index"],
  "The operating system",
  "A driver communicates with a device on behalf of the operating system.",
  "The application asks the operating system. It does not drive the device itself.",
  "Prof study notes, W8 p.2", FILE)

# ----- W10 -----
mc("w10", "sdlc",
  "Students cannot see which loaner laptops are free before they travel. What is that sentence?",
  ["The problem", "A pull request", "The Definition of Done", "A commit"],
  "The problem",
  "Problem identification names who has a difficulty and what outcome matters.",
  "The functional requirement is the later behaviour: the student can see which laptops are free.",
  "Prof study notes, W10 p.6", LOAN)

mc("w10", "requirements",
  "Which sentence is the acceptance criterion for zero stock?",
  ["Given stock is 0, when the page opens, then the request is blocked", "As a student, I want to see available laptops so I can choose one", "The screens should be accessible", "Merge the branch"],
  "Given stock is 0, when the page opens, then the request is blocked",
  "An acceptance criterion is a checkable condition.",
  "The As-a sentence is the user story. Accessible screens are a quality requirement.",
  "Prof study notes, W10 p.6", LOAN)

mc("w10", "requirements",
  "Protected student data and accessible screens are which kind of requirement?",
  ["Quality requirements", "Functional requirements", "Commits", "Sprint events"],
  "Quality requirements",
  "A quality requirement constrains how well the product behaves, such as privacy or accessibility.",
  "Seeing stock or requesting a laptop is functional, because it is observable behaviour.",
  "Prof study notes, W10 p.6", LOAN)

mc("w10", "requirements",
  "“Let a student cancel a reservation” is which kind of requirement?",
  ["Functional, because it is observable behaviour", "Quality, because it mentions a student", "A retrospective", "A branch"],
  "Functional, because it is observable behaviour",
  "Functional requirements describe observable behaviour.",
  "Accessibility, privacy, responsiveness, and reliability are the quality examples.",
  "Prof study notes, W10 p.6", LOAN)

mc("w10", "sdlc",
  "Two inventory spreadsheets disagree. What comes before a new record is designed?",
  ["Find the authoritative source and how it is updated", "Open a pull request", "Publish the whole app once", "Skip analysis"],
  "Find the authoritative source and how it is updated",
  "Analysis discovers what already exists. Design selects a structure after that.",
  "Both the one-release approach and the incremental approach still need design.",
  "Prof study notes, W10 p.6", LOAN)

mc("w10", "sdlc",
  "The full loan rules are known, and the team can wait until every screen is finished. Which approach fits?",
  ["Waterfall: ordered phase deliverables, then one release", "An increment that ships only the stock page because information is missing", "A pull request", "A retrospective"],
  "Waterfall: ordered phase deliverables, then one release",
  "Waterfall emphasizes ordered phase deliverables when needs are relatively stable.",
  "Agile delivers small usable increments and adapts to feedback.",
  "Prof study notes, W10 p.6", AGILE)

mc("w10", "sdlc",
  "The team does not yet know the staff rules, so the first release only lets a student see stock. What is that release?",
  ["An increment", "The whole waterfall release", "A commit", "A device driver"],
  "An increment",
  "Agile delivers a small usable increment.",
  "The request, then staff confirmation, can be later increments.",
  "Prof study notes, W10 p.6", AGILE)

mc("w10", "sdlc",
  "What do both approaches still require?",
  ["Design, testing, documentation, and release", "Only coding", "No testing", "No documentation"],
  "Design, testing, documentation, and release",
  "The approaches differ in emphasis. Both still require those activities.",
  "A branch name does not replace design or testing.",
  "Prof study notes, W10 p.6", AGILE)

mc("w10", "requirements",
  "A workshop is fully booked. Another student tries to register. What must stay unchanged, and why?",
  ["The count, so a rejection does not pretend the booking grew", "The colour of the button", "The commit message", "The CPU scheduler"],
  "The count, so a rejection does not pretend the booking grew",
  "The criterion states the observable result, including what must not change.",
  "The zero-stock laptop page has the same shape.",
  "Prof study notes, W10 p.6", LOAN)

mc("w10", "scrum",
  "The inventory feed goes down during the sprint. Who helps with that impediment?",
  ["The Scrum Master", "The Product Owner, by rewriting the form", "The author of the pull request, by self-approval", "The scheduler"],
  "The Scrum Master",
  "The Scrum Master helps Scrum work and addresses impediments.",
  "Ordering the backlog is the Product Owner. How to build is the Developers.",
  "Prof study notes, W10 p.7", SCRUM)

mc("w10", "scrum",
  "A student tries the stock page and finds a confusing label. Which event is that feedback for?",
  ["The Sprint Review", "The Daily Scrum, because a label is only a blocker", "The Retrospective, because a label is teamwork", "The merge"],
  "The Sprint Review",
  "The Review inspects the increment with stakeholders.",
  "The Retrospective inspects teamwork, such as asking for review earlier next time.",
  "Prof study notes, W10 p.7", SCRUM)

mc("w10", "scrum",
  "Who orders the Product Backlog?",
  ["The Product Owner", "The Developers, because they build the increment", "The Scrum Master, because order is an impediment", "Whoever merges a pull request"],
  "The Product Owner",
  "The Product Owner maximizes value and orders the Product Backlog.",
  "Developers plan the sprint work and create the increment.",
  "Prof study notes, W10 p.7", SCRUM)

mc("w10", "scrum",
  "The Sprint Backlog contains which set?",
  ["The Sprint Goal, the selected items, and the plan for this sprint", "Every idea anyone has ever had", "Only finished work", "Only the merge commit"],
  "The Sprint Goal, the selected items, and the plan for this sprint",
  "The Product Backlog is the ordered list of possible work.",
  "The Sprint Backlog is the slice for this sprint.",
  "Prof study notes, W10 p.7", SCRUM)

mc("w10", "github",
  "The author of the stock-page pull request approves it. What rule does that break, from the software-engineering notes?",
  ["The author cannot approve their own pull request", "A branch is forbidden", "Opening a pull request already means Done", "GitHub replaces the Product Owner"],
  "The author cannot approve their own pull request",
  "Review is requested from someone other than the author.",
  "Opening the pull request does not mean the work is approved or Done.",
  "Software engineering student study notes, section 7", GH)

mc("w10", "github",
  "The pull request is merged and the Project card does not move. What should happen next?",
  ["Check the board. A merge does not move every card to Done", "Treat the card as Done because the merge succeeded", "Delete the acceptance criterion", "Skip the Definition of Done"],
  "Check the board. A merge does not move every card to Done",
  "Merging combines the change into the target branch.",
  "Done still means the acceptance criteria and the Definition of Done.",
  "Prof study notes, W10 p.7", GH)

mc("w10", "github",
  "What is a branch, in the notes?",
  ["A separate line of changes", "The acceptance criterion", "The Sprint Review", "A device driver"],
  "A separate line of changes",
  "A commit records a change. A pull request proposes combining changes. A merge combines them.",
  "Those four words are not interchangeable.",
  "Prof study notes, W10 p.7", GH)

mc("w10", "sdlc",
  "After the pilot, a laptop that is out still shows as free. Which activity is the fix?",
  ["Maintenance, and the correction is retested", "Problem identification, as if nothing had shipped", "Deleting the Definition of Done", "A new package install"],
  "Maintenance, and the correction is retested",
  "Maintenance is the care after release, including fixes and improvements.",
  "The fix is still tested.",
  "Prof study notes, W10 p.6", LOAN)

od("w10", "sdlc",
  "Put the incremental loan story in order.",
  ["A student can see which laptops are free",
   "A student can request an available laptop",
   "Staff confirm, and the errors are clearer",
   "Feedback from use reorders the later work"],
  "Each piece is usable. Feedback then changes what is next.",
  "If every rule were already known and the team could wait, one release at the end would fit instead.",
  "Prof study notes, W10 p.6", AGILE)

od("w10", "requirements",
  "Put a zero-stock laptop through to Done.",
  ["Name the behaviour: the student sees availability",
   "Write: given stock is 0, when the page opens, then the request is blocked",
   "Test that criterion",
   "Call it Done only when that check and the Definition of Done pass"],
  "The criterion is the check. Done uses the check.",
  "A branch is not the criterion.",
  "Prof study notes, W10 p.6", LOAN)

od("w10", "github",
  "Put the stock-page change in order.",
  ["Record the work and the acceptance criteria in an Issue",
   "Create a branch, edit, and commit",
   "Open a pull request, request review, and check the tests",
   "Merge only after feedback is addressed, then verify the board"],
  "The review comes before the merge. The board is checked after the merge.",
  "Opening the pull request is not Done.",
  "Prof study notes, W10 p.7", GH)

od("w10", "scrum",
  "Put one loan sprint in order.",
  ["The Product Owner orders seeing stock ahead of later requests",
   "Planning selects that work and how to build it",
   "Developers build the increment",
   "The Review shows the page to the people who will use it"],
  "Value and order come before the build. The Review looks at the increment.",
  "A down inventory feed during the build is an impediment for the Scrum Master.",
  "Prof study notes, W10 p.7", SCRUM)

ma("w10", "sdlc",
  "Match the loan moment to the activity.",
  [["Students cannot see free laptops before they travel", "Problem identification"],
   ["The page must show stock and block a request when stock is 0", "Requirements"],
   ["The records are chosen only after the authoritative spreadsheet is known", "Design, after analysis"],
   ["A wrong free label is fixed after the pilot", "Maintenance"]],
  "The stuck user, the required behaviour, the chosen records, and the later fix are different.",
  "Testing asks whether behaviour meets the criterion. Deployment is how a tested version reaches users.",
  "Prof study notes, W10 p.6", LOAN)

ma("w10", "scrum",
  "Match the decision to the accountability or event.",
  [["Stock is ahead of staff confirmation", "Product Owner"],
   ["The inventory feed is down", "Scrum Master"],
   ["How the form is built", "Developers"],
   ["A student finds a confusing label on the working page", "Sprint Review"]],
  "Order, impediment, implementation, and product feedback are different.",
  "The Retrospective would be a decision about how the team works.",
  "Prof study notes, W10 p.7", SCRUM)

ma("w10", "github",
  "Match the GitHub word to the notes' meaning.",
  [["Branch", "A separate line of changes"],
   ["Commit", "A recorded change"],
   ["Pull request", "A proposal to combine changes, not Done by itself"],
   ["Merge", "Combining the changes into the target branch"]],
  "Isolation, a recorded change, a proposal, and the combine are different.",
  "After the merge, still verify the Issue and the board.",
  "Prof study notes, W10 p.7", GH)

ma("w10", "requirements",
  "Match the sentence to its type.",
  [["As a student, I want to see available laptops so I can choose one", "User story"],
   ["Given stock is 0, when the page opens, then the request is blocked", "Acceptance criterion"],
   ["A student can request an available laptop", "Functional requirement"],
   ["Student data stays protected", "Quality requirement"]],
  "The story, the check, the behaviour, and the constraint are different sentences.",
  "Done uses the criterion. It is not a fifth kind of requirement.",
  "Prof study notes, W10 p.6", LOAN)

mc("w10", "scrum",
  "The Daily Scrum inspects progress toward what?",
  ["The Sprint Goal, and the plan can be adapted", "The company's quarterly budget", "The package index", "The file permission bits"],
  "The Sprint Goal, and the plan can be adapted",
  "The Daily Scrum inspects progress toward the Sprint Goal and adapts the plan.",
  "The Review inspects the increment. The Retrospective inspects teamwork.",
  "Prof study notes, W10 p.7", SCRUM)

mc("w10", "sdlc",
  "Lifecycle activities can overlap. When do the notes say they repeat?",
  ["When feedback exposes a missing requirement or a design problem", "Only after the package is installed", "Never", "Only when the author approves their own pull request"],
  "When feedback exposes a missing requirement or a design problem",
  "Activities are not a single straight line that can never be revisited.",
  "Both approaches still need design, testing, documentation, and release.",
  "Prof study notes, W10 p.6", LOAN)

mc("w10", "github",
  "“Closes number 1” can close the Issue when?",
  ["The pull request is merged into the default branch, under the conditions the notes describe", "The branch is created", "The author comments", "The card is dragged to In Progress"],
  "The pull request is merged into the default branch, under the conditions the notes describe",
  "The keyword links the work. The close follows the merge.",
  "You still check the board yourself.",
  "Software engineering student study notes, section 7", GH, "", "medium")

# ----- W11 charger, museum, cart -----
mc("w11", "oop-model",
  "Dave can see the available chargers and an approval only when the rule allows it. That observable result is:",
  ["The requirement", "The Python syntax", "The Project column", "A texture"],
  "The requirement",
  "A requirement explains allowed behaviour by what the user can observe.",
  "The algorithm is the ordered procedure that produces the decision.",
  "Prof study notes, W11 p.8", CHARGER)

mc("w11", "oop-model",
  "The steps are written with no Python syntax: find the charger, test Available and the battery, then update. What is that writing?",
  ["Pseudocode, which does not run", "A passing test", "The requirement", "A commit"],
  "Pseudocode, which does not run",
  "Pseudocode describes the logic without committing to one language's syntax.",
  "Source code is what implements the plan.",
  "Prof study notes, W11 p.8", CHARGER)

mc("w11", "trace-rules",
  "C12 is Available at 80 percent. The request is approved. What is stored?",
  ["A loan exists, C12 is On Loan, and the loan is due in two hours", "C12 stays Available and no loan is stored", "A loan exists and C12 stays Available", "The battery is set to 50 percent and no loan is stored"],
  "A loan exists, C12 is On Loan, and the loan is due in two hours",
  "Success creates the loan and marks the charger On Loan together.",
  "A rejection would have stored neither change.",
  "OOP student study notes, charger case", CHARGER)

mc("w11", "trace-rules",
  "C14 is Available at exactly 50 percent. What happens?",
  ["Approve. At least 50 percent includes 50", "Reject. 50 percent is below the rule", "Approve, but leave C14 Available", "Reject, because 50 percent is the museum rule"],
  "Approve. At least 50 percent includes 50",
  "The words at least include the boundary.",
  "49 percent on an available charger is a rejection.",
  "OOP student study notes, charger case", CHARGER)

mc("w11", "trace-rules",
  "C12 is Available at 49 percent. What is stored afterward?",
  ["No loan, and the status stays Available", "A loan, because 49 is close to 50", "No loan, and the status becomes On Loan", "A loan, and the battery is raised to 50"],
  "No loan, and the status stays Available",
  "A failed condition changes nothing stored.",
  "At least 50 percent does not include 49.",
  "OOP student study notes, charger case", CHARGER)

mc("w11", "trace-rules",
  "C12 is On Loan at 80 percent. A second student submits. Which condition fails?",
  ["Availability. The charge does not override an active loan", "The charge, because 80 percent is too high", "The price", "The storyboard"],
  "Availability. The charge does not override an active loan",
  "One charger cannot have two active loans.",
  "A rejection changes nothing stored.",
  "OOP student study notes, charger case", CHARGER)

mc("w11", "oop-model",
  "loanOut sets C12 to On Loan and never checks Available or the battery. Which idea failed?",
  ["Encapsulation", "Leaving the sticker out of the model", "The Sprint Review", "Texture filtering"],
  "Encapsulation",
  "Encapsulation keeps the rule with the state it protects.",
  "Leaving out a decorative sticker is abstraction, a different choice.",
  "Prof study notes, W11 p.9", CHARGER)

mc("w11", "testing",
  "isReady passes at 80 percent, but the loan is stored while C12 stays Available. Which further test is required?",
  ["An integration test that the loan and On Loan happen together", "Another call of the same method only", "A storyboard", "A package install"],
  "An integration test that the loan and On Loan happen together",
  "A unit test sees one method. An integration test sees the cooperating parts.",
  "Success is both changes, or neither.",
  "Prof study notes, W11 p.9", CHARGER)

mc("w11", "testing",
  "The test fails. The expected result is edited so it matches the bug. What has been hidden?",
  ["The defect", "The class name", "The sprint goal", "The cube's normal"],
  "The defect",
  "A defect is a mismatch with the requirement.",
  "Write the expected result before the run.",
  "Prof study notes, W11 p.9", CHARGER)

mc("w11", "trace-rules",
  "Guide M8 is available at 59 percent. What happens under the museum rule?",
  ["Reject. No LendingRecord, and M8 stays available", "Approve, because 59 is close to 60", "Approve, using 50 percent", "Reject, and set M8 to In Use anyway"],
  "Reject. No LendingRecord, and M8 stays available",
  "The museum threshold is at least 60 percent. A failure changes nothing stored.",
  "50 percent is the charger number, not this rule.",
  "Prof study notes, W11 p.8", MUSEUM)

mc("w11", "trace-rules",
  "M8 is available at 60 percent and every other condition holds. What is stored?",
  ["A LendingRecord, and M8 is In Use", "Nothing, because 60 percent is only the boundary", "A two-hour charger loan", "A LendingRecord, and M8 stays available"],
  "A LendingRecord, and M8 is In Use",
  "At least 60 percent includes 60 when the guide is available.",
  "The two updates happen together.",
  "Prof study notes, W11 p.8", MUSEUM)

mc("w11", "trace-rules",
  "M8 is In Use at 90 percent. A second request arrives. Why does it fail?",
  ["The guide is already out. The charge does not matter while a loan is active", "90 percent is below 60 percent", "Past loans must be deleted", "The price changed"],
  "The guide is already out. The charge does not matter while a loan is active",
  "One guide cannot have two active lending records.",
  "A past loan does not by itself block a new one when none is active.",
  "Prof study notes, W11 p.8", MUSEUM)

mc("w11", "history-price",
  "The line was added while stock was enough. Before completion, someone else takes the last folder. What must completion do?",
  ["Fail the whole request, with no purchase and no stock change", "Trust the earlier check", "Buy the other lines only", "Let stock go negative"],
  "Fail the whole request, with no purchase and no stock change",
  "Adding a line does not reserve stock. Completion is all or nothing.",
  "An earlier check does not guarantee a later success.",
  "Prof study notes, W11 p.10", CART)

mc("w11", "history-price",
  "Three folders were bought at 4 Canadian dollars. The catalogue later shows 5. What does the completed purchase show?",
  ["4 Canadian dollars each", "5 Canadian dollars each, because the catalogue is the historical record", "No price", "4 on the catalogue and 5 on the purchase"],
  "4 Canadian dollars each",
  "The purchase keeps the unit price at completion.",
  "The current catalogue price can change without rewriting the purchase.",
  "Prof study notes, W11 p.10", CART)

mc("w11", "oop-model",
  "AudioGuide is the class and M8 is one guide. chargePercent is:",
  ["An attribute", "A second class", "A test level", "A paradigm"],
  "An attribute",
  "Attributes store state. Methods are the behaviour.",
  "canLend is a method. M8 is the object.",
  "Prof study notes, W11 p.9", MUSEUM)

mc("w11", "oop-model",
  "The lending rule never mentions a decorative sticker. Abstraction says:",
  ["Leave the sticker out, unless a later requirement uses it", "Store every visible detail", "Store the sticker as the invariant", "Store the sticker instead of the charge"],
  "Leave the sticker out, unless a later requirement uses it",
  "Abstraction keeps what the task uses.",
  "Encapsulation is what forces the operation to check charge and availability before the status changes.",
  "Prof study notes, W11 p.9", MUSEUM)

mc("w11", "testing",
  "A passing set of tests is evidence for which cases?",
  ["The cases that were actually run, not every possible behaviour", "Every future input", "Only the class name", "The Definition of Done for every later sprint"],
  "The cases that were actually run, not every possible behaviour",
  "Testing does not prove the cases that were not run.",
  "After a repair, repeat the case that exposed the defect.",
  "Prof study notes, W11 p.9", CHARGER)

od("w11", "trace-rules",
  "C12 is Available at 49 percent. Put the trace in order.",
  ["Record the start: Available, 49 percent",
   "The at-least-50-percent check fails",
   "Do not create a loan",
   "Leave the status Available"],
  "A failed condition stops before any stored change.",
  "50 percent with the same availability would pass and then update both facts.",
  "OOP student study notes, charger case", CHARGER)

od("w11", "oop-model",
  "Put an approved loan of C12 in order.",
  ["The requirement says approval only if C12 is Available and at least 50 percent",
   "The checks run before any write",
   "Pseudocode records that order without one language's syntax",
   "Source code implements it, and a test compares the result with the requirement"],
  "What the user should see comes first. The checks come before the write.",
  "Pseudocode does not run, so it is not the test.",
  "Prof study notes, W11 p.8", CHARGER)

od("w11", "history-price",
  "Put the folder purchase in order.",
  ["The line is added. Stock is checked and not reserved",
   "Completion checks every line again",
   "Every line passes, so the purchase records 4 Canadian dollars and stock falls together",
   "The catalogue later becomes 5 Canadian dollars and the purchase still shows 4"],
  "The historical price is written at completion and is not rewritten by the catalogue.",
  "One failed line would have stopped the purchase and the stock change.",
  "Prof study notes, W11 p.10", CART)

od("w11", "testing",
  "The loan was stored while C12 stayed Available. Put the repair in order.",
  ["The expected result was written first: loan and On Loan together",
   "The run shows only the loan, so this is a defect",
   "Repair the paired update",
   "Run that same case again"],
  "The expected result comes first, or the defect is not visible.",
  "The rerun is regression evidence for that case.",
  "Prof study notes, W11 p.9", CHARGER)

ma("w11", "trace-rules",
  "Match the charger Dave submits to the stored result.",
  [["Available at 80 percent", "A loan exists and the status is On Loan"],
   ["Available at 50 percent", "Approved, because at least 50 percent includes the boundary"],
   ["Available at 49 percent", "No loan, and the status stays Available"],
   ["On Loan at 80 percent", "No new loan. The charge does not override an active loan"]],
  "Success updates both facts. Failure updates neither.",
  "A successful charger loan is due in two hours.",
  "OOP student study notes, charger case", CHARGER)

ma("w11", "oop-model",
  "Match the piece to the idea.",
  [["Charger, not C12", "The class"],
   ["C12 at 80 percent and Available", "The object"],
   ["The operation checks before it changes status", "Encapsulation"],
   ["The sticker is omitted", "Abstraction"]],
  "Kind, instance, protecting state, and dropping unused detail are different.",
  "The loan stores the charger id so the two objects stay connected.",
  "Prof study notes, W11 p.9", CHARGER)

ma("w11", "testing",
  "Match the test to what it can show.",
  [["Call one method alone", "Unit evidence for that method"],
   ["49 percent, 50 percent, and 80 percent while the charger stays available", "The charge boundary"],
   ["The loan and On Loan are written together", "Integration of the two updates"],
   ["The old failure is run again after the repair", "Regression evidence for that case"]],
  "Each test answers a different question.",
  "None of them proves every other input.",
  "Prof study notes, W11 p.9", CHARGER)

ma("w11", "trace-rules",
  "Match the museum moment to the result.",
  [["Available at 59 percent", "No LendingRecord, and the guide is unchanged"],
   ["Available at 60 percent, other conditions valid", "A LendingRecord exists and the guide is In Use"],
   ["In Use at 90 percent", "Rejected because it is already out"],
   ["A past loan, and no loan is active", "The past loan does not by itself block a new one"]],
  "The museum threshold is 60 percent. Failure changes nothing. Success updates both.",
  "Two hours is the charger loan, not this result.",
  "Prof study notes, W11 p.8", MUSEUM)

ma("w11", "history-price",
  "Match the stationery moment to what is stored.",
  [["Add a line while stock is enough", "Checked, not reserved"],
   ["One line fails at completion", "No purchase and no stock change"],
   ["Three folders complete at 4 Canadian dollars", "The purchase records that price"],
   ["The catalogue later shows 5 Canadian dollars", "The current price can change. The purchase still shows 4"]],
  "The pending line, the failed completion, the snapshot, and the later catalogue are different.",
  "Payment and delivery are outside this case.",
  "Prof study notes, W11 p.10", CART)

mc("w11", "history-price",
  "Which record holds the current catalogue price?",
  ["SupplyItem", "PurchaseEntry", "The storyboard", "The pull request"],
  "SupplyItem",
  "SupplyItem holds the current price and the stock.",
  "PurchaseEntry holds the quantity and the unit price at completion.",
  "Prof study notes, W11 p.10", CART)

mc("w11", "oop-model",
  "An algorithm, in the notes, is:",
  ["A finite ordered procedure", "A language's syntax", "A passing test", "A branch"],
  "A finite ordered procedure",
  "The requirement is the allowed behaviour. Pseudocode writes the procedure without one language's syntax.",
  "Source code implements the plan.",
  "Prof study notes, W11 p.8", CHARGER)

# ----- W12 -----
mc("w12", "geometry",
  "Where is the origin of the axes in the notes?",
  ["x, y, and z are all 0", "x, y, and z are all 1", "The top-left pixel", "The first key frame"],
  "x, y, and z are all 0",
  "Positions are measured from that origin.",
  "x points right, y points up, and z is the depth out of the screen.",
  "Prof study notes, W12 p.11", CUBE)

mc("w12", "geometry",
  "Four vertices of the cube are grouped. What do they define?",
  ["One face, and the normal says which way that face points", "One pixel", "One key frame", "The storyboard"],
  "One face, and the normal says which way that face points",
  "A cube has 8 vertices and 6 faces. Four vertices define one face.",
  "The wood or metal look is a texture, not another vertex.",
  "Prof study notes, W12 p.11", CUBE)

mc("w12", "geometry",
  "The front face should look like wood. What represents that material?",
  ["A texture, a colour or an image on the surface", "A fourth coordinate beside x, y, and z", "The storyboard", "The scheduler"],
  "A texture, a colour or an image on the surface",
  "Geometry is the vertices and the faces. A material's colour or image is appearance.",
  "Wrapping repeats the image. Filtering changes its size for the screen.",
  "Prof study notes, W12 p.11", CUBE)

mc("w12", "geometry",
  "A student swaps the words normal and position. Which correction matches the notes?",
  ["The normal is the direction. The position is the x, y, z location", "They are the same attribute", "The normal is the alpha channel", "The position is the storyboard"],
  "The normal is the direction. The position is the x, y, z location",
  "Position, colour, normal, and texture are different facts.",
  "Alpha is transparency inside the colour. It is not the normal.",
  "Prof study notes, W12 p.11", CUBE)

mc("w12", "pipeline",
  "The cube is built and no pixel colours have been chosen. Which step is still ahead?",
  ["Rendering", "Modeling, done a second time", "The storyboard", "A package install"],
  "Rendering",
  "Modeling constructs the scene. Rendering determines the pixel colours.",
  "Displaying shows or stores the rendered image.",
  "Prof study notes, W12 p.11", PIPE)

mc("w12", "pipeline",
  "The wood image repeats across the face and is too large on screen. Which pair of operations is that?",
  ["Wrapping repeats it. Filtering resizes it", "Wrapping does both", "Filtering repeats it and wrapping resizes it", "Output merging does both before any fragment exists"],
  "Wrapping repeats it. Filtering resizes it",
  "Wrapping and filtering are the two texture adjustments.",
  "Both happen in fragment processing, before output merging writes pixels.",
  "Prof study notes, W12 p.11", PIPE)

mc("w12", "pipeline",
  "Rasterization has produced fragments. The screen is still blank. What has not happened?",
  ["Output merging has not produced the pixels", "Vertex processing has not run", "The origin has moved", "The storyboard has become the mesh"],
  "Output merging has not produced the pixels",
  "A fragment is a 3D projection of a pixel. The pixel is the screen point after output merging.",
  "Fragment processing, including texture, sits between rasterization and that merge.",
  "Prof study notes, W12 p.11", PIPE)

mc("w12", "animation",
  "The animator sets a starting pose and an ending pose, then fills the frames between them. What are those two jobs?",
  ["Key frames, then in-betweening", "A storyboard, then dynamics", "Fragments, then pixels", "A normal, then a texture"],
  "Key frames, then in-betweening",
  "A key frame is a selected moment. In-betweening creates the frames between those moments.",
  "The storyboard is the plan of the whole animation.",
  "Prof study notes, W12 p.12", ANIM)

mc("w12", "animation",
  "The arm has let go of the parcel. The question is where the parcel lands. Which approach uses physical laws?",
  ["Dynamics", "In-betweening", "The storyboard", "Texture wrapping"],
  "Dynamics",
  "Dynamics uses physical laws. A falling object is the example.",
  "Kinematics uses joints and appendages, such as the arm's pose.",
  "Prof study notes, W12 p.12", ANIM)

mc("w12", "light",
  "Light hits the cube and scatters. A second case says light passes into the surface. Which pair is that?",
  ["Diffuse reflection, then refraction", "A key frame, then a pixel", "Refraction, then a vertex", "Ambient light, then a scheduler"],
  "Diffuse reflection, then refraction",
  "A scattered bounce is diffuse reflection. Light that passes into the surface is refraction.",
  "A smooth bounce is specular reflection.",
  "Prof study notes, W12 p.12", LIGHT)

mc("w12", "light",
  "On the Phong slide, a distant light like the sun is which type?",
  ["Diffuse", "Specular, the bulb", "A key frame", "A fragment"],
  "Diffuse",
  "On that slide, diffuse is a distant directional light and specular is a point like a bulb.",
  "Use this list only when the question is about the Phong model. A smooth bounce in the notes is specular reflection.",
  "Computer graphics slides, slide 19", LIGHT, "", "medium")

od("w12", "pipeline",
  "Put the wooden cube through the pipeline.",
  ["Vertex processing works on the vertices",
   "Rasterization makes fragments",
   "Fragment processing applies the texture",
   "Output merging writes the pixels"],
  "Texture waits for fragment processing. Pixels wait for the merge.",
  "A fragment is not yet a pixel.",
  "Prof study notes, W12 p.11", PIPE)

od("w12", "animation",
  "The arm moves, then the parcel drops. Put the names in order.",
  ["Sketch the storyboard",
   "Set the starting and ending key frames",
   "Fill the in-between frames",
   "Use dynamics for the fall of the parcel"],
  "The planned frames come before the separate physics question.",
  "How the joints posed the arm would be kinematics.",
  "Prof study notes, W12 p.12", ANIM)

od("w12", "geometry",
  "Put the cube explanation in order.",
  ["Start from the origin at 0, 0, 0",
   "Place vertices",
   "Group four vertices into a face",
   "Give that face a normal for its direction and a texture for its material"],
  "The origin comes first, then points, then faces, then direction and material.",
  "The cube has 8 vertices and 6 faces.",
  "Prof study notes, W12 p.11", CUBE)

ma("w12", "geometry",
  "Match the cube fact to what it is.",
  [["x, y, and z are 0", "The origin"],
   ["8", "The number of vertices"],
   ["4 vertices", "One face"],
   ["Wood", "A texture, not another vertex"]],
  "The origin, the counts, and the material are different facts.",
  "A normal is a direction, not a count. The cube has 6 faces.",
  "Prof study notes, W12 p.11", CUBE)

ma("w12", "animation",
  "Match the job to the name.",
  [["Sketches of the whole animation", "Storyboard"],
   ["The starting pose and the ending pose", "Key frames"],
   ["Frames filled between those poses", "In-betweening"],
   ["Where the released parcel goes", "Dynamics"]],
  "Plan, chosen moments, fill, and physics are different.",
  "The arm's joints would be kinematics, not the parcel's fall.",
  "Prof study notes, W12 p.12", ANIM)

ma("w12", "light",
  "Match the sentence to the term in the notes.",
  [["Light bounces off", "Reflection"],
   ["The bounce is smooth", "Specular reflection"],
   ["The bounce scatters", "Diffuse reflection"],
   ["Light passes into the surface", "Refraction"]],
  "Read bounce versus pass-through first, then what kind of bounce.",
  "Ambient light is constant through the scene. Emissive light comes from the object. Those are not this split.",
  "Prof study notes, W12 p.12", LIGHT)

mc("w12", "pipeline",
  "A pixel, in the pipeline definitions, is:",
  ["A point on the 2D grid of the screen", "An input primitive", "A 3D projection of a pixel", "A key frame"],
  "A point on the 2D grid of the screen",
  "A primitive is an input. A fragment is a 3D projection of a pixel. A pixel is the screen point.",
  "Output merging produces the pixels.",
  "Computer graphics slides, slide 16", PIPE)

mc("w12", "animation",
  "The notes associate kinematics with which extra terms?",
  ["Animation variables and motion capture", "The laws used for a falling parcel", "TCP and UDP", "apt and sudo"],
  "Animation variables and motion capture",
  "Kinematics uses joints and appendages.",
  "A falling parcel is dynamics.",
  "Prof study notes, W12 p.12", ANIM, "", "medium")

# ----- W13 -----
mc("w13", "gdd-engine",
  "The document lists the story, the levels, and the cut scenes. Why is a tax record not part of it?",
  ["The document describes the game the team will build", "A tax record is a graphics library", "The document replaces the engine", "Cut scenes are source code"],
  "The document describes the game the team will build",
  "It is the shared description of story, play, levels, interface, animation, effects, sound, and cut scenes.",
  "Implementation comes after that description.",
  "Prof study notes, W13 p.13", GDD)

mc("w13", "gdd-engine",
  "A player presses a key and the character moves. Which component is that?",
  ["User controls", "Decision making", "Scene management", "A texture"],
  "User controls",
  "User controls handle player input.",
  "Decision making is an agent choosing an action. A missing sound would be audio.",
  "Prof study notes, W13 p.13", ENGINE)

mc("w13", "gdd-engine",
  "A character falls and collides. Which component owns that?",
  ["Mathematics and physics", "The Game Design Document by itself", "Audio", "A pull request"],
  "Mathematics and physics",
  "Mathematics and physics implement motion and falling objects.",
  "Rendering generates the visual scene. It does not supply the physical law.",
  "Prof study notes, W13 p.13", ENGINE)

mc("w13", "gdd-engine",
  "Two players share one online session. Which component is required?",
  ["Networking", "A second copy of a texture", "The storyboard", "File permission"],
  "Networking",
  "Networking supports players in a shared online session.",
  "Memory management is the component that manages the memory the game uses.",
  "Prof study notes, W13 p.13", ENGINE)

mc("w13", "graphics-net",
  "A chess move must arrive, in order. Which protocol fits the notes' example?",
  ["TCP", "UDP", "A texture wrap", "A key frame"],
  "TCP",
  "TCP is reliable and ordered, and it fits slower play where that delivery matters.",
  "UDP does not guarantee arrival or order, and it favours speed.",
  "Prof study notes, W13 p.14", NET)

mc("w13", "graphics-net",
  "A race position changes every moment. A packet never arrives. What did the faster protocol fail to promise?",
  ["That the data arrives, or arrives in order", "That a race may prefer it", "That it can be connectionless", "That the design document can mention it"],
  "That the data arrives, or arrives in order",
  "UDP does not guarantee arrival or order.",
  "The notes do not say every game must use only one protocol.",
  "Prof study notes, W13 p.14", NET)

mc("w13", "game-ai",
  "The agent picks the wrong cover and then follows that route correctly. Which role failed?",
  ["Decision making", "Steering", "Locomotion", "Scene management"],
  "Decision making",
  "Choosing the action is decision making.",
  "Following the route is steering. A bad running animation would be locomotion.",
  "Prof study notes, W13 p.14", AI)

mc("w13", "game-ai",
  "The cover was the right choice and the route goes through a wall. The run looks right. Which role failed?",
  ["Steering", "Decision making", "Audio", "The design document"],
  "Steering",
  "Steering is how the agent gets from one point to another.",
  "The choice of cover was already correct.",
  "Prof study notes, W13 p.14", AI)

mc("w13", "graphics-net",
  "A shape with many sides must be drawn by the hardware. What does the notes' workflow convert it into?",
  ["Triangles", "A storyboard", "A TCP packet", "A user story"],
  "Triangles",
  "Polygons are converted into triangles for hardware rendering.",
  "The image then appears as pixels. OpenGL and Direct3D are graphics libraries used to render from viewpoints.",
  "Prof study notes, W13 p.13", ENGINE)

mc("w13", "gdd-engine",
  "The program calls OpenGL, and the game is also built, run, and published inside Unity. Which one is the engine?",
  ["Unity", "OpenGL, because a library is the whole engine", "The design document", "TCP"],
  "Unity",
  "A library is code the program calls. An engine is also where the game runs.",
  "Irrlicht is a free engine example on the slides. Unreal is another commercial example beside Unity.",
  "Game development slides, engine examples", ENGINE)

mc("w13", "graphics-net",
  "The scene has so many triangles that rendering is getting heavy. What do the notes say organizes that work?",
  ["Scene-management structures", "Decision making", "Audio", "A user story"],
  "Scene-management structures",
  "Scene management helps keep a heavy render efficient. It is not an AI role.",
  "About many triangles, not about choosing cover.",
  "Prof study notes, W13 p.13", AI)

od("w13", "graphics-net",
  "Put the protocol choice in order.",
  ["Ask whether this game needs trusted, ordered messages or speed",
   "If the messages must arrive in order, choose TCP",
   "If the state changes constantly and speed matters, choose UDP",
   "Do not claim that UDP guarantees arrival, or that every game uses only one protocol"],
  "The need comes before the name.",
  "Chess fits TCP. A race fits UDP.",
  "Prof study notes, W13 p.14", NET)

od("w13", "game-ai",
  "The agent wants cover, the path is bad, and the run looks wrong. Put the diagnosis in order.",
  ["The choice of cover is decision making",
   "The bad path is steering",
   "The bad run is locomotion",
   "If the sound were also missing, that would be audio, a different component"],
  "Name the symptom before naming the part.",
  "One component does not stand for the others.",
  "Prof study notes, W13 p.14", AI)

od("w13", "graphics-net",
  "Put a 3D character on the screen.",
  ["Describe the shape as polygons",
   "Convert the polygons into triangles",
   "Render the triangles from a viewpoint",
   "Show pixels"],
  "The hardware path uses triangles, then the view, then pixels.",
  "A 2D character can instead be a sequence of pictures.",
  "Prof study notes, W13 p.13", ENGINE)

ma("w13", "game-ai",
  "Match the symptom to the role.",
  [["Picks the wrong cover, and the route was correct", "Decision making"],
   ["Picks the right cover, and the route hits a wall", "Steering"],
   ["The route is right, and the run animation is wrong", "Locomotion"],
   ["The scene has too many triangles", "Scene management, not an AI role"]],
  "Choice, route, body, and render efficiency are different.",
  "Missing sound would be audio.",
  "Prof study notes, W13 p.14", AI)

ma("w13", "gdd-engine",
  "Match the need to the component.",
  [["A key press moves the player", "User controls"],
   ["The character falls", "Mathematics and physics"],
   ["Two players share one session", "Networking"],
   ["The game's memory needs an owner", "Memory management"]],
  "Input, motion, online play, and memory are four components.",
  "Rendering would answer a missing picture. Audio would answer missing sound.",
  "Prof study notes, W13 p.13", ENGINE)

ma("w13", "graphics-net",
  "Match the game to the fit in the notes.",
  [["A chess move must arrive in order", "TCP"],
   ["A race position changes every moment", "UDP"],
   ["A claim that UDP always delivers", "Rejected, because UDP does not guarantee arrival"],
   ["A claim that every game must use only one protocol", "Rejected, because a game may use more than one"]],
  "Read the need before choosing the protocol, and do not add a guarantee the notes do not make.",
  "OpenGL is a graphics library, not a protocol.",
  "Prof study notes, W13 p.14", NET)

mc("w13", "game-ai",
  "Neural networks, genetic algorithms, and rule-based AI are grouped as techniques for which role?",
  ["Decision making", "Locomotion", "Scene management", "Texture filtering"],
  "Decision making",
  "They are ways to choose an action. The notes do not ask you to implement them.",
  "Walk, run, jump, and climb are locomotion.",
  "Prof study notes, W13 p.14", AI)

mc("w13", "gdd-engine",
  "Which preparation do the notes emphasize before development?",
  ["Mathematics and physics, 2D image editing, and programming in at least one language", "Only a tax spreadsheet", "Only a package install", "Only a pull request"],
  "Mathematics and physics, 2D image editing, and programming in at least one language",
  "Those are preparation. They do not replace the design document.",
  "The development route can still be a ready-made engine or a build from scratch.",
  "Prof study notes, W13 p.13", GDD, "", "medium")

mc("w13", "graphics-net",
  "2D games in the notes animate characters with:",
  ["Sequential pictures", "Only triangles from the start", "TCP packets", "User stories"],
  "Sequential pictures",
  "3D games construct models with triangles and render them from viewpoints.",
  "Both still end as pixels on a screen.",
  "Prof study notes, W13 p.13", ENGINE)
