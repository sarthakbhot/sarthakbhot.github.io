# W10 Software engineering. Study notes, lecture slides, prof Test 2 notes.

M("w10", "sdlc",
  "What can happen when testing or release feedback reveals a problem?",
  ["The team goes back to clarify requirements, redesign, or retest", "Testing is skipped next time", "SDLC steps can never repeat", "The project must start from zero with no previous learning"],
  "The team goes back to clarify requirements, redesign, or retest",
  "Lifecycle activities can overlap and repeat when feedback exposes a missing requirement or a design problem.",
  "Maintenance includes fixes and improvements after release, not only keeping a server on.",
  "Prof study notes, W10 p.6",
  "A pilot can send the team back to a requirement.",
  "sdlc")

M("w10", "requirements",
  "Which is a quality requirement for the laptop-loan app?",
  ["Accessible screens and protected student data", "Students can see available models", "Students can submit a request", "Staff can approve a request"],
  "Accessible screens and protected student data",
  "A quality requirement constrains accessibility, privacy, responsiveness, or reliability.",
  "Seeing availability, submitting a request, and staff approval are observable behaviour: functional requirements.",
  "Software engineering lecture, slide 4",
  "Both kinds should be verifiable.",
  "", "functional-quality")

M("w10", "sdlc",
  "Mapping the current spreadsheet workflow, missing data, and constraints belongs to which activity?",
  ["Analysis", "Design", "Testing", "Maintenance"],
  "Analysis",
  "Analysis asks what data, workflow, and constraints already exist.",
  "Design asks how screens, records, and rules should work together. Do analysis before choosing the new structure.",
  "Prof study notes, W10 p.6",
  "If two spreadsheets disagree, find the authoritative source and the update procedure first.",
  "", "analysis-design")

M("w10", "sdlc",
  "'When zero laptops remain, the service rejects another request' is an example of a:",
  ["Unit test", "Integration test", "User story", "Retrospective"],
  "Unit test",
  "The lecture calls that single rejection rule a unit test.",
  "Checking that the form and the stored inventory show the same count is the integration example.",
  "Software engineering lecture, slide 6",
  "A user story is “As a student, I want…”. A retrospective is about teamwork.")

M("w10", "sdlc",
  "Checking that the form and the stored inventory show the same visible count is a:",
  ["Integration test", "Unit test", "Sprint Review", "Requirement only"],
  "Integration test",
  "Integration checks cooperating parts and their combined result.",
  "The unit example on the same slide is the zero-stock rejection by itself.",
  "Software engineering lecture, slide 6",
  "The form plus the inventory is more than one part.",
  "", "unit-integration")

M("w10", "sdlc",
  "After release, a bug is found. What do the slides say to do?",
  ["Record it as a new backlog item and test the correction", "Mark the sprint Done anyway", "Delete the repository", "Ignore it until next year"],
  "Record it as a new backlog item and test the correction",
  "Maintenance is correcting and improving the software, then retesting.",
  "The lecture’s trace line is: record a bug as a new backlog item and test the correction.",
  "Software engineering lecture, slide 7",
  "“Maintenance” does not mean merely keeping a server on.")

M("w10", "sdlc",
  "What do both Waterfall and Agile still need?",
  ["Analysis, design, tests, documentation, and release", "Only coding", "No testing", "No documentation"],
  "Analysis, design, tests, documentation, and release",
  "The approaches differ in emphasis. Both still require design, testing, documentation, and release.",
  "Waterfall emphasizes ordered phase deliverables when needs are relatively stable. Agile delivers small usable increments and adapts to feedback.",
  "Prof study notes, W10 p.6",
  "An iteration is a short cycle of planning, building, checking, and learning.",
  "", "waterfall-agile")

M("w10", "requirements",
  "Given stock is 0, when the student opens the laptop page, then it shows Unavailable and blocks the request. This is a:",
  ["Acceptance criterion", "User story", "Commit message", "Sprint Goal"],
  "Acceptance criterion",
  "Acceptance criteria are checkable conditions. Given, When, Then is the shape used in the notes.",
  "A user story is “As a [user], I want [capability] so that [benefit].”",
  "Prof study notes, W10 p.6",
  "The fully booked workshop that rejects another student and keeps the count unchanged is the same kind of criterion.")

M("w10", "scrum",
  "Mid-sprint a stakeholder asks for a new cancellation feature. Who orders this new request?",
  ["Product Owner", "Scrum Master", "The newest developer alone", "Whoever opens the pull request"],
  "Product Owner",
  "A request to change feature priority or order belongs with the Product Owner.",
  "The Product Owner maximizes product value and orders the Product Backlog.",
  "Prof study notes, W10 p.7",
  "Developers adjust implementation tasks. Delayed reviews as a teamwork issue belong in the Retrospective.",
  "scrum")

M("w10", "scrum",
  "The calendar service the team depends on goes down. Who helps address this impediment?",
  ["Scrum Master", "Product Owner, by rewriting the code", "No one; the sprint is cancelled automatically", "The pull-request author, by approving their own pull request"],
  "Scrum Master",
  "The Scrum Master helps Scrum work and addresses impediments.",
  "Developers adapt the sprint plan. The Product Owner orders product work. Do not mark the feature Done if its checks fail.",
  "Software engineering study notes, section 8",
  "Make the blocker visible. Protect the Sprint Goal.")

M("w10", "scrum",
  "Which list names the three Scrum artifacts in the lecture?",
  ["Product Backlog, Sprint Backlog, and Increment", "Sprint Planning, Daily Scrum, and Review", "Issues, branches, and pull requests", "Requirements, design, and test"],
  "Product Backlog, Sprint Backlog, and Increment",
  "Those three are the artifacts. The Definition of Done is the quality state of an Increment.",
  "Planning, the Daily Scrum, and the Review are events. Issues and pull requests are GitHub records.",
  "Software engineering lecture, slide 13",
  "A completed increment must be usable and meet the Definition of Done.")

M("w10", "scrum",
  "What is in the Sprint Backlog?",
  ["The Sprint Goal, the selected Product Backlog items, and the delivery plan", "Every idea anyone ever had", "Only finished work", "Only the list of team members"],
  "The Sprint Goal, the selected Product Backlog items, and the delivery plan",
  "The Product Backlog is ordered possible product work. The Sprint Backlog is the selected slice plus the goal and the plan.",
  "Developers plan the sprint work. The Product Owner orders the Product Backlog.",
  "Prof study notes, W10 p.7",
  "Stories for the pilot were the availability list and the request form, plus their tasks.",
  "", "backlogs")

M("w10", "github",
  "When can a board item be marked Done?",
  ["Only when its acceptance criteria and the Definition of Done are satisfied", "As soon as a branch is created", "As soon as a pull request is opened", "As soon as the first commit is made"],
  "Only when its acceptance criteria and the Definition of Done are satisfied",
  "Opening a pull request does not mean the work is approved or Done.",
  "Merging does not guarantee that every Project card automatically moves to Done. Verify the board.",
  "Prof study notes, W10 p.7",
  "A branch is a separate line of changes. A commit records a change. A pull request proposes combining them.",
  "github", "pr-done")

M("w10", "scrum",
  "For the pilot sprint in the lecture, which stories were selected?",
  ["See available models, and request a laptop", "All five stories", "Only the monthly export", "Staff approval, email, and export"],
  "See available models, and request a laptop",
  "The Sprint Goal was that students can view and submit a laptop request in a pilot.",
  "Staff approval, the email receipt, and the export stayed in the Product Backlog unless capacity allowed them.",
  "Software engineering lecture, slides 15 and 16",
  "The selected items plus the goal and the plan are the Sprint Backlog.")

M("w10", "github",
  "In GitHub, what records a backlog item together with its acceptance criteria?",
  ["An Issue", "A branch", "A merge", "A README by itself"],
  "An Issue",
  "An Issue records the work and the acceptance criteria.",
  "A branch is a separate line of changes. A merge combines changes into the target branch.",
  "Prof study notes, W10 p.7",
  "Link the real Issue from the pull request.",
  "github")

M("w10", "github",
  "What does writing “Closes #1” in a pull request do, in these notes?",
  ["It links the pull request to that Issue so the Issue can close when the pull request is merged", "It deletes the Issue immediately", "It closes the repository", "It approves the author’s own pull request"],
  "It links the pull request to that Issue so the Issue can close when the pull request is merged",
  "A closing keyword can close the linked issue after the merge, under GitHub’s supported conditions.",
  "The pull request author cannot approve their own pull request.",
  "Software engineering study notes, section 7",
  "After the merge, still verify issue closure and the board status.")

M("w10", "github",
  "Who can approve a pull request, according to the study notes?",
  ["A reviewer other than the pull request author", "Only the pull request author", "Nobody; pull requests merge with no review", "Only the Scrum Master"],
  "A reviewer other than the pull request author",
  "The pull request author cannot approve their own pull request.",
  "A reviewer may ask for more work. Address feedback before merging.",
  "Software engineering study notes, section 7",
  "Opening the pull request only proposes the change.")

M("w10", "scrum",
  "What does a Product Owner not decide, in these notes?",
  ["Exactly how the developers write the code", "The order of the Product Backlog", "How to maximize product value", "Whether a new feature request is ordered as product work"],
  "Exactly how the developers write the code",
  "Developers decide how to build and manage their sprint work.",
  "The Product Owner orders the Product Backlog and is accountable for product value.",
  "Software engineering study notes, section 6",
  "Adjusting implementation tasks belongs with Developers.")

M("w10", "scrum",
  "What is the purpose of the Daily Scrum?",
  ["Inspect progress toward the Sprint Goal and adapt the plan", "Order the Product Backlog", "Inspect teamwork and choose a process improvement", "Release the product to all users"],
  "Inspect progress toward the Sprint Goal and adapt the plan",
  "The Daily Scrum is about progress toward the Sprint Goal.",
  "The Retrospective inspects teamwork. The Sprint Review inspects the increment with stakeholders.",
  "Prof study notes, W10 p.7",
  "A blocker on inventory data becomes visible, and the plan adapts.",
  "scrum", "review-retro")

M("w10", "sdlc",
  "What does Waterfall emphasize?",
  ["Ordered phase deliverables when needs are relatively stable", "Skipping design and testing", "No documentation", "Small increments with no release work"],
  "Ordered phase deliverables when needs are relatively stable",
  "Waterfall emphasizes ordered phases when needs are relatively stable. Agile delivers small usable increments.",
  "Both still require design, testing, documentation, and release.",
  "Prof study notes, W10 p.6",
  "Useful when phase sign-off matters and needs are relatively stable.",
  "", "waterfall-agile")

M("w10", "requirements",
  "“Let a student cancel a reservation” is what kind of requirement?",
  ["Functional requirement", "Quality requirement", "Deployment plan", "Retrospective note"],
  "Functional requirement",
  "A functional requirement describes observable behaviour.",
  "A quality requirement constrains accessibility, privacy, responsiveness, or reliability.",
  "Prof study notes, W10 p.6",
  "Both should be verifiable.",
  "", "functional-quality")

M("w10", "requirements",
  "A quality requirement constrains things like:",
  ["Accessibility, privacy, responsiveness, or reliability", "Which button label is the capability in a user story", "The name of a Git branch", "The order of Scrum events"],
  "Accessibility, privacy, responsiveness, or reliability",
  "Quality requirements are constraints on how well the product must behave, and they should be verifiable.",
  "Observable behaviour, such as cancelling a reservation, is functional.",
  "Prof study notes, W10 p.6",
  "An acceptance check can make a quality requirement verifiable too.",
  "", "functional-quality")

M("w10", "scrum",
  "What is the Product Backlog?",
  ["Ordered possible product work", "The Sprint Goal and the delivery plan only", "A list of finished increments", "The team’s retrospective notes"],
  "Ordered possible product work",
  "The Product Backlog is ordered possible product work.",
  "The Sprint Backlog contains the Sprint Goal, the selected items, and the delivery plan.",
  "Prof study notes, W10 p.7",
  "The Product Owner orders it.",
  "", "backlogs")

M("w10", "sdlc",
  "Two records disagree about the same data. What should the team do first?",
  ["Investigate the authoritative source and the update procedure before choosing a new data structure", "Pick a new database immediately", "Start coding a fix with no look at the current process", "Delete the older record because it is older"],
  "Investigate the authoritative source and the update procedure before choosing a new data structure",
  "Analysis comes before selecting a solution.",
  "Analysis discovers what exists and what the system must respect. Design then selects a way to meet those needs.",
  "Prof study notes, W10 p.6",
  "Confirm assumptions with a real user before implementing.",
  "", "analysis-design")

M("w10", "requirements",
  "Given a fully booked workshop, when another student tries to register, then the app rejects the request and keeps the count unchanged. This is:",
  ["An acceptance criterion", "A user story", "A deployment step", "A retrospective note"],
  "An acceptance criterion",
  "Given, When, Then states a checkable condition.",
  "The story would name the user, the capability, and the benefit. This sentence names the condition and the observable result.",
  "Prof study notes, W10 p.6",
  "The count staying unchanged is part of the expected result.")

M("w10", "scrum",
  "What happens in the Sprint Review?",
  ["The increment is inspected with stakeholders and future product work is adapted", "The team discusses only how they worked together", "Developers must write the first line of code", "The Product Backlog is deleted"],
  "The increment is inspected with stakeholders and future product work is adapted",
  "The Review is about the product. The Retrospective is about teamwork.",
  "Students trying the availability screen and clarifying a confusing label is the loan-app illustration.",
  "Prof study notes, W10 p.7",
  "Choosing an earlier reviewer to reduce delayed reviews belongs in the Retrospective.",
  "", "review-retro")

M("w10", "github",
  "A developer opens a pull request. What is true?",
  ["It proposes combining changes; it does not mean the work is approved or Done", "The changes are already merged into main", "The work is now Done", "The Issue is automatically closed by opening the pull request"],
  "It proposes combining changes; it does not mean the work is approved or Done",
  "A pull request is a proposal. Approval and Done are later gates.",
  "Address feedback before merging. Afterwards, verify Issue closure and the board.",
  "Prof study notes, W10 p.7",
  "The author cannot approve their own pull request.",
  "github", "pr-done")

M("w10", "sdlc",
  "How does Agile deliver work, in the professor’s notes?",
  ["In small usable increments that adapt to feedback", "In one delivery with no feedback", "Without design", "Without testing"],
  "In small usable increments that adapt to feedback",
  "Agile delivers small usable increments and adapts to feedback.",
  "Waterfall emphasizes ordered phase deliverables when needs are relatively stable. Both still need design, testing, documentation, and release.",
  "Prof study notes, W10 p.6",
  "One loan-app increment can show availability. Another can accept a request.",
  "", "waterfall-agile")

M("w10", "github",
  "After a merge, what should you still do?",
  ["Verify Issue closure and the board status", "Assume every Project card moved to Done", "Delete the main branch", "Open a second pull request that repeats the same change with no reason"],
  "Verify Issue closure and the board status",
  "Merging does not guarantee that every Project card automatically moves to Done.",
  "Delete the merged feature branch if that is appropriate. Do not delete main as the cleanup step.",
  "Prof study notes, W10 p.7",
  "Done still requires the acceptance criteria and the Definition of Done.",
  "github")

M("w10", "requirements",
  "Which line follows the user-story pattern?",
  ["As a student, I want to see available laptops so I can choose one", "Create the database by Friday", "Given stock is 0, then the page shows Unavailable", "Merge the pull request"],
  "As a student, I want to see available laptops so I can choose one",
  "The pattern is “As a [user], I want [capability] so that [benefit].”",
  "“Create the database by Friday” hides the user value. Given/When/Then is an acceptance criterion, not the story pattern.",
  "Software engineering study notes, section 5",
  "Stories invite conversation. Acceptance criteria guide tests.")

M("w10", "sdlc",
  "What does maintenance include?",
  ["Fixes and improvements after release, then retesting", "Only keeping a server switched on", "Skipping tests because the software shipped", "Deleting the Product Backlog"],
  "Fixes and improvements after release, then retesting",
  "Maintenance is caring for the software as needs change, including corrections and improvements.",
  "The study notes say maintenance does not mean merely keeping a server on.",
  "Software engineering study notes, section 2",
  "Record a bug as a new backlog item and test the correction.")

M("w10", "scrum",
  "Scrum is described as what?",
  ["One framework for complex product work; Agile is a family of approaches", "The only way to write GitHub issues", "A replacement for testing", "A kind of pull request"],
  "One framework for complex product work; Agile is a family of approaches",
  "Agile is the family. Scrum is one framework. GitHub is a tool Scrum does not require.",
  "The three accountabilities are Product Owner, Scrum Master, and Developers.",
  "Software engineering study notes, section 4",
  "A tester or designer can contribute inside a Scrum Team. Job titles do not change the accountabilities.")

M("w10", "github",
  "What is a commit?",
  ["A recorded change", "A proposal to combine branches", "The act of combining branches", "A separate line of changes"],
  "A recorded change",
  "A branch is a separate line of changes. A pull request proposes combining them. A merge combines them.",
  "Creating a commit does not mean the story is Done.",
  "Prof study notes, W10 p.7",
  "Use a descriptive commit message, such as the lecture’s “Show available laptop models.”",
  "github")

M("w10", "sdlc",
  "Which question belongs to deployment?",
  ["How does a tested version reach users?", "How is the planned behaviour built in code?", "Who has a difficulty, and what outcome matters?", "What fixes are needed after release?"],
  "How does a tested version reach users?",
  "Deployment is how a tested version reaches users.",
  "Implementation is building the behaviour. Problem identification names who has the difficulty. Maintenance is the care after release.",
  "Prof study notes, W10 p.6",
  "The loan example releases a small pilot with monitoring and support.",
  "sdlc")

M("w10", "scrum",
  "Where do delayed code reviews, treated as a teamwork problem, belong?",
  ["The Retrospective", "The Product Backlog order", "The Sprint Review’s product demo only", "A pull request approval by the author"],
  "The Retrospective",
  "The Retrospective inspects teamwork and chooses a process improvement.",
  "The notes’ example is assigning a reviewer earlier to reduce delayed reviews.",
  "Prof study notes, W10 p.7",
  "The Sprint Review would be the place to inspect the increment with stakeholders.",
  "", "review-retro")

M("w10", "requirements",
  "Which activity’s main question is “What behaviour and quality does the product need?”",
  ["Requirements", "Problem identification", "Analysis", "Implementation"],
  "Requirements",
  "Requirements ask what behaviour and quality the product needs.",
  "Problem identification asks who has a difficulty and what outcome matters. Analysis asks what already exists.",
  "Prof study notes, W10 p.6",
  "Functional behaviour and quality constraints are both part of that question.",
  "", "functional-quality")

O("w10", "sdlc",
  "Put the first four lifecycle activities in order.",
  ["Problem identification", "Requirements", "Analysis", "Design"],
  "You name the problem and the needed behaviour before you study what exists, and you design after that.",
  "Implementation, testing, deployment, and maintenance follow these four.",
  "Prof study notes, W10 p.6",
  "If records disagree, analysis of the authoritative source comes before a new data structure.",
  "sdlc", "analysis-design")

O("w10", "sdlc",
  "Put the last four lifecycle activities in order.",
  ["Implementation", "Testing", "Deployment", "Maintenance"],
  "You build the planned behaviour, check it, get a tested version to users, then care for it.",
  "Testing asks whether behaviour meets acceptance and quality criteria. Maintenance includes fixes and improvements after release.",
  "Prof study notes, W10 p.6",
  "Feedback can send the team back to an earlier activity.",
  "sdlc")

O("w10", "scrum",
  "Put the Scrum events in sprint order.",
  ["Sprint Planning", "Daily Scrum", "Sprint Review", "Retrospective"],
  "Planning sets the goal and the work. The Daily Scrum inspects progress during the sprint. The Review inspects the increment. The Retrospective improves the process.",
  "The Daily Scrum can happen many times. In the order of the sprint it sits between Planning and the Review.",
  "Prof study notes, W10 p.7",
  "The Review is the product. The Retrospective is teamwork.",
  "scrum", "review-retro")

O("w10", "github",
  "Put these GitHub steps in order.",
  ["Create a feature branch from main",
   "Edit and commit",
   "Open a pull request linked to the Issue and request review",
   "Address feedback, then merge"],
  "The branch has to exist before the commit on it, and the pull request proposes that commit before review and merge.",
  "An Issue that records the work comes before the branch in the full flow. Opening the pull request is not approval or Done.",
  "Prof study notes, W10 p.7",
  "After the merge, verify Issue closure and the board, and delete the merged branch if appropriate.",
  "github", "pr-done")

O("w10", "sdlc",
  "Put the laptop-loan increments in the lecture’s order.",
  ["Show which laptop models are available",
   "Allow students to request an available laptop",
   "Add staff confirmation and clearer error messages",
   "Use the pilot feedback to reorder later work"],
  "Each increment builds on a usable earlier one, and feedback then changes what comes next.",
  "The lecture’s three iterations are availability, then requests, then staff confirmation and clearer errors. Learning from the pilot reorders later work.",
  "Software engineering lecture, slide 10",
  "Each completed increment should be usable and meet the quality standard.")

O("w10", "github",
  "Put the board moments in the order work moves.",
  ["Todo: selected, not started",
   "In Progress: work has started",
   "In Review: a pull request is waiting for review",
   "Done: acceptance criteria and the Definition of Done are met"],
  "The board should show the real state. Done is the quality gate, not the moment a branch is created.",
  "Moving a card is not a substitute for testing.",
  "Software engineering study notes, section 7",
  "The lecture moves the availability story to In Progress when coding begins.",
  "github")

O("w10", "scrum",
  "A new request arrives and a dependency fails. Put the responses in the order the notes separate them.",
  ["Make the blocker visible",
   "Let the Scrum Master help address the impediment",
   "Let the Product Owner order the new request",
   "Let Developers adjust the plan while protecting the Sprint Goal"],
  "The impediment, the product order, and the implementation plan are different accountabilities.",
  "Do not mark a feature Done if its checks fail.",
  "Software engineering study notes, section 8",
  "The room-booking scenario uses a down calendar service and a new cancellation request.")

O("w10", "requirements",
  "Put the work of turning a request into something testable in order.",
  ["Name the user and the outcome",
   "Write the story: As a user, I want a capability so that a benefit",
   "Write a Given, When, Then acceptance criterion",
   "Check that criterion with a test"],
  "The criterion makes the story checkable, and the test uses that criterion.",
  "Stories invite conversation. Acceptance criteria guide tests.",
  "Software engineering study notes, section 5",
  "Avoid a story such as “Create the database by Friday” when it hides the user value.")

P("w10", "github",
  "Match each GitHub term to its meaning.",
  [["Branch", "A separate line of changes"],
   ["Commit", "A recorded change"],
   ["Pull request", "A proposal to combine changes, with review and checks"],
   ["Merge", "Combine the changes into the target branch"]],
  "A proposal is not the merge, and none of these words means Done by itself.",
  "Opening a pull request does not approve the work. The author cannot approve their own pull request.",
  "Prof study notes, W10 p.7",
  "Verify the board after the merge.",
  "github", "pr-done")

P("w10", "scrum",
  "Match each accountability to its responsibility.",
  [["Product Owner", "Maximize product value and order the Product Backlog"],
   ["Scrum Master", "Help Scrum work and address impediments"],
   ["Developers", "Plan sprint work and create a usable increment"],
   ["Definition of Done", "The shared quality state an increment must meet"]],
  "Value and order, impediments, the increment, and the quality bar are four different ideas.",
  "A job title such as tester does not replace these accountabilities.",
  "Prof study notes, W10 p.7",
  "Mark Done only when acceptance criteria and the Definition of Done are satisfied.",
  "scrum")

P("w10", "scrum",
  "Match each event to its purpose.",
  [["Sprint Planning", "Decide why the sprint matters, what to select, and how to deliver"],
   ["Daily Scrum", "Inspect progress toward the Sprint Goal and adapt the plan"],
   ["Sprint Review", "Inspect the increment with stakeholders and adapt future product work"],
   ["Retrospective", "Inspect teamwork and choose a process improvement"]],
  "The Review is the product. The Retrospective is how the team works.",
  "Planning produces the Sprint Goal, the selected items, and the plan.",
  "Prof study notes, W10 p.7",
  "Discussing delayed reviews belongs in the Retrospective.",
  "scrum", "review-retro")

P("w10", "sdlc",
  "Match each later lifecycle activity to its main question.",
  [["Implementation", "How is the planned behaviour built in code?"],
   ["Testing", "Does behaviour meet acceptance and quality criteria?"],
   ["Deployment", "How does a tested version reach users?"],
   ["Maintenance", "What fixes and improvements are needed after release?"]],
  "Build, check, release, and care are four different questions.",
  "The first four activities are problem identification, requirements, analysis, and design.",
  "Prof study notes, W10 p.6",
  "Maintenance is not “only keep the server on.”",
  "sdlc")

P("w10", "sdlc",
  "Match each earlier lifecycle activity to its main question.",
  [["Problem identification", "Who has a difficulty, and what outcome matters?"],
   ["Requirements", "What behaviour and quality does the product need?"],
   ["Analysis", "What data, workflow, and constraints already exist?"],
   ["Design", "How should screens, records, and rules work together?"]],
  "Analysis discovers what exists. Design selects a way to meet the need.",
  "If records disagree, investigate the authoritative source before the new structure.",
  "Prof study notes, W10 p.6",
  "Requirements include both behaviour and quality.",
  "", "analysis-design")

P("w10", "scrum",
  "Match each situation to where it belongs.",
  [["A request to change feature priority", "Product Owner"],
   ["Adjusting implementation tasks", "Developers"],
   ["Discussing delayed reviews as a teamwork issue", "Retrospective"],
   ["Inspecting progress toward the Sprint Goal", "Daily Scrum"]],
  "Product order, implementation, teamwork, and sprint progress are different.",
  "The Scrum Master is the accountability for impediments, which is not one of these four prompts.",
  "Prof study notes, W10 p.7",
  "Do not give the priority change to whoever is free to code.",
  "scrum")

P("w10", "requirements",
  "Match each sentence to what it is.",
  [["As a student, I want to see available laptops so I can choose one", "User story"],
   ["Given stock is 0, when the page opens, then it shows Unavailable", "Acceptance criterion"],
   ["Students can submit a request", "Functional requirement"],
   ["Protected student data", "Quality requirement"]],
  "A story names a user outcome. A criterion is checkable. Behaviour and quality are different requirements.",
  "Quality examples in the notes include accessibility, privacy, responsiveness, and reliability.",
  "Prof study notes, W10 p.6",
  "Both the functional and the quality requirement should be verifiable.",
  "", "functional-quality")

P("w10", "github",
  "Match each board column to the moment it is used.",
  [["Todo", "Work selected but not started"],
   ["In Progress", "Work has started"],
   ["In Review", "A pull request is waiting for review"],
   ["Done", "The Definition of Done is met"]],
  "The column should match reality. Opening a branch is not Done.",
  "Project statuses are updated by the team. A merge does not universally move every card to Done.",
  "Software engineering study notes, section 7",
  "The lecture moves the availability issue to In Progress when work starts.",
  "github")

card("w10", "Eight lifecycle steps", "Problem identification, requirements, analysis, design, implementation, testing, deployment, maintenance. They can overlap and repeat.", "Prof study notes, W10 p.6")
card("w10", "Functional vs quality", "Functional: observable behaviour, such as cancelling a reservation. Quality: accessibility, privacy, responsiveness, or reliability. Both should be verifiable.", "Prof study notes, W10 p.6")
card("w10", "User story", "As a [user], I want [capability] so that [benefit].", "Prof study notes, W10 p.6")
card("w10", "Given / When / Then", "Given a fully booked workshop, when another student tries to register, then the app rejects the request and keeps the count unchanged.", "Prof study notes, W10 p.6")
card("w10", "Analysis vs design", "Analysis discovers what exists and the constraints. Design selects a way to meet the need. If records disagree, find the authoritative source first.", "Prof study notes, W10 p.6")
card("w10", "Waterfall vs Agile", "Waterfall: ordered phase deliverables when needs are stable. Agile: small usable increments and feedback. Both still need design, testing, documentation, and release.", "Prof study notes, W10 p.6")
card("w10", "Three accountabilities", "Product Owner: value and Product Backlog order. Scrum Master: Scrum and impediments. Developers: sprint plan and a usable increment.", "Prof study notes, W10 p.7")
card("w10", "Four events", "Sprint Planning, Daily Scrum, Sprint Review, Retrospective. Review is the product. Retrospective is teamwork.", "Prof study notes, W10 p.7")
card("w10", "Two backlogs", "Product Backlog: ordered possible work. Sprint Backlog: Sprint Goal, selected items, and delivery plan.", "Prof study notes, W10 p.7")
card("w10", "Done", "Only when acceptance criteria and the Definition of Done are satisfied.", "Prof study notes, W10 p.7")
card("w10", "GitHub flow", "Issue, feature branch from main, edit and commit, pull request, review and checks, address feedback, merge, verify the board. A pull request is not approval or Done.", "Prof study notes, W10 p.7")
card("w10", "Author cannot approve", "The pull request author cannot approve their own pull request.", "Software engineering study notes, section 7")

sheet("w10", "W10 Software engineering", [
  {"h": "Lifecycle, in order", "ol": [
    "Problem identification — who has a difficulty, and what outcome matters?",
    "Requirements — what behaviour and quality are needed?",
    "Analysis — what data, workflow, and constraints already exist?",
    "Design — how should screens, records, and rules work?",
    "Implementation — how is the behaviour built?",
    "Testing — does it meet acceptance and quality criteria?",
    "Deployment — how does a tested version reach users?",
    "Maintenance — what fixes and improvements come after release?"
  ]},
  {"h": "Tell these apart", "rows": [
    ["Functional", "Observable behaviour, such as cancelling a reservation"],
    ["Quality", "Accessibility, privacy, responsiveness, or reliability"],
    ["User story", "As a user, I want a capability so that a benefit"],
    ["Acceptance criterion", "Given / When / Then, checkable"],
    ["Analysis", "What already exists"],
    ["Design", "The chosen way to meet the need"],
    ["Waterfall", "Ordered phases when needs are stable"],
    ["Agile", "Small usable increments and feedback"]
  ]},
  {"h": "Scrum", "rows": [
    ["Product Owner", "Value and the order of the Product Backlog"],
    ["Scrum Master", "Help Scrum and address impediments"],
    ["Developers", "Plan the sprint and create a usable increment"],
    ["Product Backlog", "Ordered possible product work"],
    ["Sprint Backlog", "Goal + selected items + delivery plan"],
    ["Planning", "Why, what, and how"],
    ["Daily Scrum", "Progress toward the Sprint Goal"],
    ["Review", "Inspect the increment with stakeholders"],
    ["Retrospective", "Inspect teamwork and pick an improvement"],
    ["Done", "Acceptance criteria and the Definition of Done"]
  ]},
  {"h": "GitHub, in order", "ol": [
    "Issue with acceptance criteria",
    "Feature branch from main",
    "Edit and commit",
    "Pull request linked to the Issue; request review; check tests",
    "Address feedback, then merge",
    "Verify Issue closure and the board; delete the merged branch if appropriate"
  ]},
  {"h": "Memorize this gate", "p": "A branch, a commit, or an open pull request is not Done. The author cannot approve their own pull request. Merging does not automatically move every Project card to Done."}
])
