# W8 Operating Systems and the Unix terminal. Facts from the OS study notes,
# the OS lecture slides, and the professor's Test 2 study notes.

M("w8", "os-services",
  "Which of these is a job of the operating system?",
  ["Choosing which work uses the CPU", "Writing user stories for a sprint", "Rendering a 3D scene into pixels", "Designing the screens of a web app"],
  "Choosing which work uses the CPU",
  "The OS chooses which work uses the CPU, among other services.",
  "The OS starts programs and manages their resources, chooses which work uses the CPU, organizes files and permissions, and lets apps use devices.",
  "OS lecture, slide 2",
  "Saving a document calls OS file services.",
  "os-layers")

M("w8", "processes",
  "What is the difference between a program and a process?",
  ["A program is saved instructions; a process is a running instance of it", "They are two names for the same thing", "A program is running; a process is saved on disk", "A process is the hardware that runs a program"],
  "A program is saved instructions; a process is a running instance of it",
  "A program is stored instructions. A process is a running instance.",
  "An installed editor remains a program even when it is not running. A process has its own identifier, address space, open handles, and at least one thread.",
  "Prof study notes, W8 p.2",
  "The editor on disk is a program. Opening it creates a process.",
  "program-process", "program-process")

M("w8", "processes",
  "You start the same text editor twice. What do you usually get?",
  ["Two separate processes", "One process shared by both windows", "Two programs saved on disk", "No process until you save a file"],
  "Two separate processes",
  "Starting the same program twice can create two processes.",
  "The lecture says: start an editor twice and you usually get two separate processes. One program can be launched many times.",
  "OS lecture, slide 4",
  "Two editor windows are usually two processes, not one shared process.",
  "program-process", "program-process")

M("w8", "processes",
  "On a single CPU core, how does the OS keep several apps responsive?",
  ["The scheduler gives each runnable task short time slices", "It runs every app at the exact same instant", "It closes every app except one", "It moves apps into the GPU"],
  "The scheduler gives each runnable task short time slices",
  "One core gives runnable work short turns. It does not run them all at the same instant.",
  "A music player and an editor can stay responsive on one core because runnable work receives short turns. Multiple cores can run threads at the same time.",
  "Prof study notes, W8 p.2",
  "Browser, editor, browser, install can take turns on one core.",
  "program-process")

M("w8", "processes",
  "A process is waiting for a file or for user input. What does it do with the CPU?",
  ["It need not occupy the CPU; the scheduler gives the CPU to runnable work", "It keeps using the CPU the whole time", "It shuts the CPU down", "It moves to a different computer"],
  "It need not occupy the CPU; the scheduler gives the CPU to runnable work",
  "Waiting is not the same as runnable. The scheduler only gives the CPU to runnable threads.",
  "A process waiting for a file or user input need not occupy the CPU continuously.",
  "OS study notes, section 2",
  "An editor waiting for the next keypress can leave CPU time for another app.",
  "", "waiting-runnable")

M("w8", "paths",
  "Which statement about path separators is correct?",
  ["Windows uses a backslash; Ubuntu Linux uses a forward slash", "Both use a backslash", "Windows uses / and Linux uses a backslash", "Linux does not use separators"],
  "Windows uses a backslash; Ubuntu Linux uses a forward slash",
  "Windows paths commonly use backslashes. Ubuntu paths use forward slashes.",
  "A Windows example is C:\\Users\\Student\\notes.txt. An Ubuntu example is /home/student/notes.txt.",
  "OS study notes, section 3",
  "Copy-Item uses a Windows path. cp uses a forward-slash path.")

M("w8", "paths",
  "Which Ubuntu command matches the Windows command Copy-Item notes.txt backup/?",
  ["cp notes.txt backup/", "rm -i notes.txt", "apt show notes.txt", "ls backup/"],
  "cp notes.txt backup/",
  "Copying on Ubuntu is cp. Copy-Item is the Windows copy command.",
  "The notes pair Copy-Item with cp, Remove-Item with rm -i, and Get-ChildItem with ls.",
  "OS study notes, section 3",
  "cp source destination leaves the source file in place.",
  "", "cp-rm")

M("w8", "paths",
  "Which statement about file-name case is correct?",
  ["Ubuntu commonly uses case-sensitive lookup; Windows commonly uses case-insensitive lookup", "Windows is case-sensitive and Ubuntu is not", "Both are always case-sensitive", "Neither system stores file names"],
  "Ubuntu commonly uses case-sensitive lookup; Windows commonly uses case-insensitive lookup",
  "Case rules are common defaults, and the notes allow exceptions by filesystem and configuration.",
  "On Ubuntu, Notes.txt and notes.txt are commonly two different files.",
  "Prof study notes, W8 p.3",
  "Do not assume every filesystem follows the common default.",
  "")

M("w8", "packages",
  "You run id -u and it prints 0. What does that mean for apt commands?",
  ["You are already root, so run apt without sudo", "You must type sudo twice", "apt is not installed", "You are logged out"],
  "You are already root, so run apt without sudo",
  "id -u printing 0 means the shell is already root, so sudo can be omitted.",
  "Use sudo only when elevated privilege is required. Do not type both the root form and the sudo form.",
  "Prof study notes, W8 p.3",
  "If id -u is not 0, prefix the apt command that needs privilege with sudo.",
  "apt")

M("w8", "paths",
  "What does the -p option do in mkdir -p ~/os-lab/source ~/os-lab/backup?",
  ["Creates the parent folder as well as both folders", "Prints the folder names", "Makes the folders private", "Prompts before creating each folder"],
  "Creates the parent folder as well as both folders",
  "mkdir -p creates the directory and any needed parents.",
  "One command creates ~/os-lab and both source and backup.",
  "OS study notes, section 6",
  "Without the parent, creating source inside a missing os-lab folder would fail.")

M("w8", "paths",
  "In printf 'OS practice' redirected with > into notes.txt, what does > do?",
  ["Redirects the output into notes.txt, creating or overwriting it", "Copies notes.txt to the screen", "Deletes notes.txt", "Compares two files"],
  "Redirects the output into notes.txt, creating or overwriting it",
  "The greater-than sign sends the command's output into the file.",
  "printf writes a short line. Redirection creates or overwrites that practice file.",
  "OS study notes, section 6",
  "cat is what displays the file afterwards. > is what writes it.")

M("w8", "paths",
  "Where does the tilde (~) point in a path like ~/os-lab?",
  ["Your home directory", "The root of the disk", "The Recycle Bin", "The current folder's parent"],
  "Your home directory",
  "In Ubuntu, ~ represents your home directory.",
  "The notes say the tilde expands to your home directory, for example /home/student.",
  "Prof study notes, W8 p.3",
  "~/os-lab/source/notes.txt is under your home directory, not the disk root.")

M("w8", "paths",
  "After cp ~/os-lab/source/notes.txt ~/os-lab/backup/notes.txt, what is true?",
  ["Both files now exist; the source stays in place", "The source file is removed", "Only the source file exists", "The backup folder is deleted"],
  "Both files now exist; the source stays in place",
  "cp copies. It leaves the source present.",
  "cp uses source then destination. A repeat copy can overwrite the destination, so inspect it first.",
  "OS study notes, section 6",
  "Check both folders with ls. You should see one file in source and one in backup.",
  "", "cp-rm")

M("w8", "paths",
  "Why does the lab use rm -i instead of plain rm?",
  ["-i asks for confirmation before deleting", "-i moves the file to the Recycle Bin", "-i installs the file", "-i deletes folders recursively"],
  "-i asks for confirmation before deleting",
  "rm -i asks before deleting the named file. Regular rm does not use a desktop recycle bin.",
  "When rm -i asks, type y and press Enter. The named copy disappears. The source file remains if you named only the copy.",
  "OS study notes, section 6",
  "Check pwd and ls the target before you confirm.",
  "", "cp-rm")

M("w8", "paths",
  "You type cp and get 'No such file'. What should you check first?",
  ["Run pwd and ls on the source path; the source file must exist", "Use rm -i first", "Add sudo to every command", "Reinstall Ubuntu"],
  "Run pwd and ls on the source path; the source file must exist",
  "cp needs a source that exists. pwd and ls show where you are and whether that file is there.",
  "The common-mistakes table says this check for 'No such file'.",
  "OS study notes, section 7",
  "A wrong relative path fails even when the file exists somewhere else.")

M("w8", "packages",
  "A terminal says 'apt: command not found'. What is the most likely reason in these notes?",
  ["The Linux distribution uses a different package manager, such as apk or dnf", "The file is read-only", "The path is relative", "You forgot to type pwd"],
  "The Linux distribution uses a different package manager, such as apk or dnf",
  "apt belongs to Ubuntu. Other distributions may use another package manager, and the commands are not interchangeable.",
  "The mistakes table says to check the distribution when apt is not found.",
  "OS study notes, sections 5 and 7",
  "JSLinux images vary, so do not assume apt is available there.")

M("w8", "processes",
  "An editor is waiting for your next keypress. Why can another app use the CPU meanwhile?",
  ["The editor is waiting, not runnable, so the scheduler gives CPU time to runnable work", "The editor shuts down until you press a key", "The OS deletes the editor's process and restarts it later", "Waiting processes are moved to the GPU"],
  "The editor is waiting, not runnable, so the scheduler gives CPU time to runnable work",
  "The scheduler chooses which runnable thread receives CPU time. A waiting process need not occupy the CPU.",
  "Use the three words from the notes: waiting, runnable, and scheduler.",
  "Prof study notes, W8 p.2",
  "The editor stays a process. It simply is not the one using the CPU during the wait.",
  "", "waiting-runnable")

M("w8", "paths",
  "On Ubuntu, a folder contains Notes.txt and notes.txt. What is most likely true?",
  ["They are commonly two different files, because Ubuntu commonly uses case-sensitive lookup", "They are always the same file on every system", "Ubuntu refuses to store both names", "Only Windows treats them as different files"],
  "They are commonly two different files, because Ubuntu commonly uses case-sensitive lookup",
  "Ubuntu commonly uses case-sensitive lookup. Windows commonly uses case-insensitive lookup.",
  "Exceptions depend on the filesystem and configuration, so the notes say 'commonly', not 'always'.",
  "Prof study notes, W8 p.3",
  "Typing the wrong case on Ubuntu can miss a file that is actually there.")

M("w8", "packages",
  "Which tool provides search, source update, and install commands on Windows?",
  ["WinGet", "apt", "ps", "cat"],
  "WinGet",
  "On Windows, WinGet provides search, source update, and installation commands.",
  "Ubuntu uses apt for those package tasks. ps and top observe processes. cat displays a file.",
  "Prof study notes, W8 p.3",
  "winget search, winget source update, and winget install --id are the Windows examples.")

M("w8", "packages",
  "What does sudo apt update do?",
  ["Refreshes package metadata; it does not install tree", "Installs the tree package", "Deletes unused packages", "Prints the current directory"],
  "Refreshes package metadata; it does not install tree",
  "apt update refreshes the package index. apt install is the step that installs.",
  "The sequence is update, then apt show tree, then apt install tree, then tree --version.",
  "Prof study notes, W8 p.3",
  "If you stop after apt update, tree is not installed yet.",
  "apt", "apt-update-install")

M("w8", "os-services",
  "A photo app names an existing folder correctly but receives 'permission denied'. Why will retyping the same path not fix it?",
  ["The OS is refusing access; a correct location does not grant permission", "The path is absolute, so it cannot be read", "The scheduler has finished the process", "apt update has not been run"],
  "The OS is refusing access; a correct location does not grant permission",
  "Path interpretation and permission checking are different OS responsibilities.",
  "The OS checks whether the user may access the folder. Retyping a path that is already correct does not change that decision.",
  "Prof study notes, W8 pp.15 and 17",
  "A missing file, denied access, or a disconnected device can cause different failures.",
  "os-layers")

M("w8", "paths",
  "You run cp and the terminal prints nothing. What should you conclude?",
  ["No message does not mean failure; verify the copy with ls and cat", "The copy failed, because cp always prints done", "The source file was deleted", "You must reinstall cp"],
  "No message does not mean failure; verify the copy with ls and cat",
  "No success message from cp does not by itself indicate failure.",
  "Check that the destination exists and that cat shows the expected text.",
  "Prof study notes, W8 p.3",
  "ls both folders, then cat the backup copy.")

M("w8", "processes",
  "What can multiple CPU cores do that one core cannot, in these notes?",
  ["Run threads at the same time", "Skip the permission check", "Store files without a filesystem", "Run programs without an operating system"],
  "Run threads at the same time",
  "Multiple cores can run threads at the same time. One core shares time in short turns.",
  "Scheduling on one core is about short turns, not about running every app at the same instant.",
  "Prof study notes, W8 p.2",
  "Task Manager on Windows and ps or top on Ubuntu help you observe activity.")

M("w8", "processes",
  "A process has its own identifier, address space, and open handles, and at least one what?",
  ["Thread", "Package manager", "Recycle bin", "Device driver"],
  "Thread",
  "A process is a running instance with its own identifier, address space, open handles, and at least one thread.",
  "The scheduler chooses which runnable thread receives CPU time.",
  "Prof study notes, W8 p.2",
  "Two processes from the same editor each have their own identity.",
  "program-process", "program-process")

M("w8", "packages",
  "When should you use sudo on Ubuntu?",
  ["Only when elevated privilege is required", "Before every command, to be safe", "Never on Ubuntu", "Only to list files with ls"],
  "Only when elevated privilege is required",
  "Use sudo only when the action needs elevated privilege.",
  "If id -u returns 0, the shell is already root and sudo can be omitted.",
  "Prof study notes, W8 p.3",
  "pwd, ls, cp, and cat in your home directory do not need sudo. Installing with apt often does.")

M("w8", "os-services",
  "Why can an application read a file without knowing the details of every storage device?",
  ["The OS and the device driver handle the device on its behalf", "Every application contains its own driver for each device", "Files are stored inside the application", "The scheduler reads the file"],
  "The OS and the device driver handle the device on its behalf",
  "An application can request a file operation without knowing every storage device.",
  "The driver communicates with a device on behalf of the operating system.",
  "Prof study notes, W8 p.2",
  "The same app-level read can work across supported hardware.",
  "os-layers")

M("w8", "os-services",
  "Which path is an absolute path?",
  ["/home/student/os-lab/notes.txt", "notes.txt", "backup/notes.txt", "~/os-lab/notes.txt"],
  "/home/student/os-lab/notes.txt",
  "An absolute path starts from the system root or a Windows drive.",
  "A relative path starts from the current working directory. ~ is your home directory, which the shell expands.",
  "Prof study notes, W8 p.3",
  "C:\\Users\\Student\\notes.txt is a Windows absolute path.",
  "", "absolute-relative")

M("w8", "processes",
  "Which tools help you observe running activity on Ubuntu?",
  ["ps and top", "apt show and apt install", "mkdir and cp", "Copy-Item and Remove-Item"],
  "ps and top",
  "Ubuntu ps and top, and Windows Task Manager, are the observation tools named in the notes.",
  "apt inspects and installs packages. mkdir and cp change files. Copy-Item is Windows.",
  "Prof study notes, W8 p.2",
  "The class focuses on the effect of scheduling, not on memorizing scheduling algorithms.")

M("w8", "packages",
  "What does apt show tree do?",
  ["Displays information about the tree package", "Installs tree", "Refreshes all package metadata", "Prints a folder tree of your home directory"],
  "Displays information about the tree package",
  "apt show displays package information. It is not the install step and not the metadata refresh.",
  "tree --version is the later check that the command launches. tree ~/os-lab prints a folder structure.",
  "OS study notes, section 5",
  "Inspect with apt show before you install.",
  "apt", "apt-update-install")

M("w8", "packages",
  "What does tree --version confirm in the install lab?",
  ["The tree command launches", "The package metadata was refreshed", "You are the root user", "The file was copied"],
  "The tree command launches",
  "Verification is running the command, not assuming install succeeded.",
  "If the environment says tree is already installed, the verification still works.",
  "OS study notes, section 6",
  "If a new program will not run, confirm apt finished and run command -v tree or tree --version.")

M("w8", "paths",
  "What does pwd print?",
  ["The current directory", "The contents of a file", "The package index", "The process list"],
  "The current directory",
  "pwd prints the current working directory. Relative paths start from there.",
  "Before deleting, print the current directory with pwd and list the target with ls.",
  "Prof study notes, W8 p.3",
  "cat displays text. ls -l lists entries and details.")

M("w8", "paths",
  "What is true of regular rm in this lab?",
  ["It does not send the file to a desktop recycle bin", "It always moves the file to the Recycle Bin", "It only renames the file", "It asks twice even without -i"],
  "It does not send the file to a desktop recycle bin",
  "Regular rm does not use a desktop recycle bin, so check the target first.",
  "rm -i adds a confirmation. The -i option is why the lab can stop you before the delete.",
  "Prof study notes, W8 p.3",
  "After deletion, ls the backup folder and the source folder to see which file remains.",
  "", "cp-rm")

M("w8", "os-services",
  "A missing file, denied permission, and a disconnected device are treated as what?",
  ["Different failures that can stop a request before data returns", "The same error, always called permission denied", "Proof that the path was relative", "A reason to skip the driver"],
  "Different failures that can stop a request before data returns",
  "The request must succeed at the relevant checks before data can return.",
  "The OS interprets the path, checks access, and uses a driver. Each of those can fail differently.",
  "Prof study notes, W8 p.2",
  "Retyping a correct path fixes a typo, not a permission refusal.",
  "file-read")

M("w8", "processes",
  "Which state means the scheduler may give the process CPU time?",
  ["Runnable", "Waiting for the next keypress", "Finished", "Stored on disk but not started"],
  "Runnable",
  "The scheduler chooses which runnable thread receives CPU time.",
  "Waiting for input and finished are not the same as runnable. A program on disk is not yet a process.",
  "OS study notes, section 2",
  "Short turns are shared among runnable work, not among processes that are only waiting.",
  "", "waiting-runnable")

M("w8", "processes",
  "Does this class ask you to memorize CPU scheduling algorithms?",
  ["No. The focus is the effect of scheduling, not the algorithm names", "Yes. You must name every algorithm", "Yes, but only for the GPU", "Only if id -u prints 0"],
  "No. The focus is the effect of scheduling, not the algorithm names",
  "The study notes say the class focuses on the effect of scheduling, not on memorizing scheduling algorithms.",
  "What you do need is runnable, waiting, short turns, and multiple cores running threads at the same time.",
  "OS study notes, section 2",
  "Explain why a waiting editor leaves CPU time for another app.")

M("w8", "packages",
  "The shell says 'sudo: command not found'. The notes say to check what first?",
  ["id -u, because a root shell runs apt without sudo", "apt show tree", "rm -i", "The graphics driver"],
  "id -u, because a root shell runs apt without sudo",
  "If the shell is already root, sudo may be missing and should be omitted.",
  "The mistakes table pairs 'sudo: command not found' with checking id -u.",
  "OS study notes, section 7",
  "If id -u prints 0, run apt update and apt install without sudo.")

M("w8", "paths",
  "Linux, in these notes, is described as what?",
  ["Unix-like, not identical to every Unix system", "Identical to every Unix system", "Unable to use a command line", "A Windows package manager"],
  "Unix-like, not identical to every Unix system",
  "Linux is Unix-like. File-name case and commands can still vary.",
  "Both Windows and Ubuntu have graphical file managers and command-line shells.",
  "OS study notes, section 3",
  "Do not assume a command from one Unix system exists unchanged on every Linux image.")

M("w8", "packages",
  "What does the lab say about installing sqlite3?",
  ["sqlite3 --version confirms it launches; creating a database is not required", "You must design a database schema", "sqlite3 replaces apt", "It only works with sudo twice"],
  "sqlite3 --version confirms it launches; creating a database is not required",
  "The version output confirms the program launches.",
  "Omit sudo on a root shell. This class does not require creating a database.",
  "OS study notes, section 6",
  "The same verify idea is used for tree --version.")

M("w8", "paths",
  "Which Windows command lists files, matching Ubuntu ls?",
  ["Get-ChildItem", "Copy-Item", "Remove-Item", "winget install"],
  "Get-ChildItem",
  "Get-ChildItem lists files. ls is the Ubuntu list command in the notes.",
  "Copy-Item copies. Remove-Item deletes. winget install installs a package.",
  "OS study notes, section 3",
  "File Explorer is the graphical way to list files on Windows.")

M("w8", "os-services",
  "Who communicates with a device on behalf of the operating system?",
  ["A driver", "The scheduler", "A relative path", "apt show"],
  "A driver",
  "A driver communicates with a device on behalf of the operating system.",
  "The scheduler chooses CPU time. apt manages packages. A path names a location.",
  "Prof study notes, W8 p.2",
  "In a file read, the filesystem and device driver retrieve the stored data.",
  "os-layers")

M("w8", "processes",
  "An installed editor that is not open is what?",
  ["A program, because stored instructions remain a program when they are not running", "A process, because it is installed", "A driver", "A thread"],
  "A program, because stored instructions remain a program when they are not running",
  "A program is stored instructions, even when it is not running.",
  "A process begins when that program is running, with its own identifier and at least one thread.",
  "Prof study notes, W8 p.2",
  "Installing the editor does not by itself create a process.",
  "program-process", "program-process")

M("w8", "paths",
  "Which command displays the text contents of a file on Ubuntu?",
  ["cat file", "pwd", "mkdir -p folder", "apt update"],
  "cat file",
  "cat displays the text contents. pwd prints the current directory.",
  "After a copy, cat the destination to verify the text, not only that a name exists.",
  "Prof study notes, W8 p.3",
  "ls -l lists entries and details. It does not print the file's text.")

M("w8", "packages",
  "Which pair is the Windows refresh of package information?",
  ["winget source update", "winget search only", "cp notes.txt backup/", "ps"],
  "winget source update",
  "winget source update refreshes information. sudo apt update is the Ubuntu refresh.",
  "winget search finds an app. winget install --id installs by package identifier.",
  "OS study notes, section 5",
  "Refresh, then install, then run the installed app to verify.",
  "", "apt-update-install")

O("w8", "os-services",
  "Put the steps of a successful file read in order.",
  ["The application asks the OS to open the file",
   "The OS interprets the path and checks read permission",
   "The filesystem and device driver retrieve the stored data",
   "The OS returns the contents to the application"],
  "Each later step needs the earlier check to succeed.",
  "The app cannot receive the contents until the OS has accepted the path and the permission, and the driver has retrieved the data.",
  "Prof study notes, W8 p.2",
  "If permission is denied, step 4 does not happen, even when the path is correct.",
  "file-read")

O("w8", "packages",
  "Put the package installation sequence for tree in order.",
  ["sudo apt update", "apt show tree", "sudo apt install tree", "tree --version"],
  "You refresh metadata, inspect the package, install it, then verify the command launches.",
  "apt update does not install. apt show does not install. tree --version is the check that it runs. Omit sudo if id -u is 0.",
  "Prof study notes, W8 p.3",
  "If tree is already installed, tree --version can still succeed.",
  "apt", "apt-update-install")

O("w8", "paths",
  "Put the create, copy, and verify steps in order.",
  ["mkdir -p the practice directories",
   "Write the source text with printf and redirection",
   "Copy it with cp",
   "Verify the copy with ls and cat"],
  "The destination copy cannot be checked until the directories, the source file, and the copy exist.",
  "mkdir -p creates parents. printf with > writes notes.txt. cp leaves the source in place. ls and cat verify.",
  "Prof study notes, W8 p.3",
  "A silent cp is not proof. cat the backup file.",
  "")

O("w8", "paths",
  "Put the safe-delete check in order.",
  ["pwd, to confirm where you are",
   "ls -l on the target folder, to check the exact file",
   "rm -i on that file, and answer y",
   "ls -l again, to confirm it is gone"],
  "You confirm the location and the exact target before a delete that does not use a recycle bin.",
  "Regular rm does not use a desktop recycle bin. The interactive option asks before the delete.",
  "Prof study notes, W8 p.3",
  "Afterward, the backup copy is gone and the source file is still there if you named only the copy.",
  "", "cp-rm")

O("w8", "os-services",
  "Put the path of a file request in order, from the lecture diagram.",
  ["The application requests the read",
   "The OS service checks access and coordinates the work",
   "The device driver communicates with the device",
   "The hardware, such as the SSD, is involved and the reply returns to the app"],
  "The app does not talk to the SSD directly. The OS and then the driver come first.",
  "The reply returns to the app as data or an error.",
  "OS lecture, slide 3",
  "A permission failure is decided in the OS check, before a successful read returns data.",
  "os-layers")

O("w8", "packages",
  "Put these account and install checks in order.",
  ["Run id -u to see if the shell is already root",
   "Refresh package metadata with apt update",
   "Install tree with apt install",
   "Run tree --version"],
  "You choose sudo or not before the privileged commands, then install, then verify.",
  "If id -u prints 0, omit sudo on update and install. tree --version is still last.",
  "OS study notes, sections 6 and 7",
  "apt show can sit between update and install when you want package information first.",
  "apt")

O("w8", "paths",
  "A copy failed with 'No such file'. Put a sensible check in the order the notes imply.",
  ["Run pwd to see the current directory",
   "Run ls on the source path",
   "Fix the path so the source file exists",
   "Run cp source destination again"],
  "cp cannot copy a source that the path does not name.",
  "The mistakes table says to run pwd and ls on the source path. The source file must exist.",
  "OS study notes, section 7",
  "sudo does not create a missing source file.")

O("w8", "processes",
  "Put these ideas in the order the notes use to explain a responsive editor.",
  ["The editor is waiting for a keypress",
   "Waiting work need not occupy the CPU",
   "The scheduler selects runnable work",
   "Another application receives a short turn"],
  "The scheduler only hands out CPU time that a waiting process is not required to hold.",
  "Waiting, runnable, and scheduler are the three words the study notes ask you to use.",
  "Prof study notes, W8 p.2",
  "On one core those turns are sequential. On several cores, threads can run at the same time.",
  "", "waiting-runnable")

P("w8", "processes",
  "Match each OS idea to its meaning.",
  [["Program", "Stored instructions, even when it is not running"],
   ["Process", "A running instance with its own identifier and address space"],
   ["Scheduler", "Chooses which runnable thread receives CPU time"],
   ["Driver", "Communicates with a device on behalf of the OS"]],
  "These four words are not interchangeable.",
  "A program can exist with no process. A process has at least one thread. The scheduler picks runnable work. The driver talks to hardware.",
  "Prof study notes, W8 p.2",
  "Opening the editor twice usually makes two processes from one program.",
  "program-process", "program-process")

P("w8", "paths",
  "Match each Ubuntu command to its purpose.",
  [["pwd", "Print the current directory"],
   ["ls -l folder", "List entries and details"],
   ["mkdir -p folder", "Create the directory and needed parents"],
   ["cat file", "Display the text contents"]],
  "Each command answers a different question: where, what is here, create, or show text.",
  "cp and rm are separate commands. They are not in this set.",
  "Prof study notes, W8 p.3",
  "Use pwd and ls before rm -i.")

P("w8", "paths",
  "Match each path idea to its meaning.",
  [["Absolute path", "Starts from the system root or a Windows drive"],
   ["Relative path", "Starts from the current working directory"],
   ["~ in Ubuntu", "Your home directory"],
   ["id -u prints 0", "The shell is already root, so sudo can be omitted"]],
  "Where a path starts is separate from whether you are root.",
  "notes.txt is relative. /home/student/notes.txt is absolute. ~ expands to home.",
  "Prof study notes, W8 p.3",
  "A correct absolute path can still be permission denied.",
  "", "absolute-relative")

P("w8", "packages",
  "Match each command to what it does.",
  [["apt show tree", "Displays information about the tree package"],
   ["sudo apt install tree", "Installs the tree package"],
   ["tree --version", "Verifies that the tree command launches"],
   ["winget search", "Finds an app on Windows"]],
  "Inspect, install, and verify are three different steps. WinGet is the Windows search example.",
  "apt update is the metadata refresh and is not one of these four.",
  "OS study notes, section 5",
  "On Windows, winget install --id installs, and you verify by running the app.",
  "apt", "apt-update-install")

P("w8", "paths",
  "Match each Windows command to the Ubuntu command in the notes.",
  [["Get-ChildItem", "ls"],
   ["Copy-Item notes.txt backup/", "cp notes.txt backup/"],
   ["Remove-Item notes.txt", "rm -i notes.txt"],
   ["Access control lists", "Owner, group, and other modes; ACLs may also apply"]],
  "The action is the same kind of file task. The command and the permission model differ.",
  "Windows commonly uses a backslash. Ubuntu uses a forward slash. Those are not commands.",
  "OS study notes, section 3",
  "Copying leaves the source. Deleting with rm does not use a recycle bin.",
  "", "cp-rm")

P("w8", "os-services",
  "Match each failure to the check that explains it.",
  [["Permission denied on a correct path", "The access check refused the user"],
   ["No such file from cp", "The source path does not name an existing file"],
   ["apt: command not found", "This Linux image may use a different package manager"],
   ["A waiting editor still lets another app run", "The scheduler can give the CPU to runnable work"]],
  "Name the failed check. Do not treat every failure as a bad path.",
  "A correct path does not grant permission. A missing apt command is not a file-permission error.",
  "OS study notes, sections 2, 4, and 7",
  "Disconnected hardware is yet another failure, different from a missing file.",
  "os-layers")

P("w8", "packages",
  "Match each install idea to the system in the notes.",
  [["sudo apt update", "Ubuntu refresh of package metadata"],
   ["apt install tree", "Ubuntu install of the named package"],
   ["winget source update", "Windows refresh of package information"],
   ["winget install --id", "Windows install by package identifier"]],
  "Refresh and install exist on both systems, with different commands.",
  "Package commands depend on the operating system and the Linux distribution.",
  "OS study notes, section 5",
  "tree --version is the Ubuntu verify step after install.",
  "apt")

P("w8", "processes",
  "Match each observation to the tool named for it.",
  [["See activity on Windows", "Task Manager"],
   ["See activity on Ubuntu", "ps or top"],
   ["Several apps on one core", "Short turns for runnable work"],
   ["Threads on different cores", "They can run at the same time"]],
  "Observation tools are not the scheduler. The scheduler is what assigns the turns.",
  "One core does not run every app at the same instant. Multiple cores can.",
  "Prof study notes, W8 p.2",
  "A music player and an editor can both feel responsive on one core.")

card("w8", "Program", "Stored instructions. It remains a program when it is not running.", "Prof study notes, W8 p.2")
card("w8", "Process", "A running instance with its own identifier, address space, open handles, and at least one thread.", "Prof study notes, W8 p.2")
card("w8", "Scheduler", "Chooses which runnable thread receives CPU time.", "Prof study notes, W8 p.2")
card("w8", "Waiting vs runnable", "A process waiting for input need not occupy the CPU. The scheduler serves runnable work.", "Prof study notes, W8 p.2")
card("w8", "Driver", "Communicates with a device on behalf of the operating system.", "Prof study notes, W8 p.2")
card("w8", "Successful file read", "1 App asks the OS. 2 OS checks path and read permission. 3 Filesystem and driver retrieve data. 4 OS returns the contents.", "Prof study notes, W8 p.2")
card("w8", "Permission denied", "A correct path does not grant access. Retyping that path does not change the permission decision.", "Prof study notes, W8 pp.15 and 17")
card("w8", "Absolute path", "Starts from the system root or a Windows drive.", "Prof study notes, W8 p.3")
card("w8", "Relative path", "Starts from the current working directory.", "Prof study notes, W8 p.3")
card("w8", "~", "Your home directory on Ubuntu.", "Prof study notes, W8 p.3")
card("w8", "Case", "Ubuntu commonly case-sensitive. Windows commonly case-insensitive. Exceptions depend on filesystem and configuration.", "Prof study notes, W8 p.3")
card("w8", "cp", "Copy source to destination. The source stays. No message is not proof; check with ls and cat.", "Prof study notes, W8 p.3")
card("w8", "rm -i", "Asks before deleting. Regular rm does not use a desktop recycle bin.", "Prof study notes, W8 p.3")
card("w8", "apt sequence", "sudo apt update, apt show tree, sudo apt install tree, tree --version. Omit sudo if id -u is 0.", "Prof study notes, W8 p.3")
card("w8", "apt update vs install", "update refreshes metadata and does not install. install installs the named package.", "OS study notes, section 5")
card("w8", "WinGet", "Windows commands for search, source update, and install.", "Prof study notes, W8 p.3")
card("w8", "Other package managers", "apk or dnf may be used on other Linux distributions. apt commands are not interchangeable with them.", "OS study notes, section 5")

sheet("w8", "W8 Operating Systems and the Unix terminal", [
  {"h": "Say these in one line", "rows": [
    ["Program", "Stored instructions, even when it is not running"],
    ["Process", "Running instance: id, address space, open handles, at least one thread"],
    ["Scheduler", "Chooses which runnable thread gets CPU time"],
    ["Driver", "Talks to a device for the OS"],
    ["Waiting", "Need not occupy the CPU"],
    ["Runnable", "Can receive a turn from the scheduler"]
  ]},
  {"h": "File read, in order", "ol": [
    "The application asks the OS to open the file",
    "The OS interprets the path and checks read permission",
    "The filesystem and device driver retrieve the stored data",
    "The OS returns the contents to the application"
  ]},
  {"h": "Permission denied", "p": "A correct path is not permission. Retyping the same path does not change the access decision. A missing file, denied access, and a disconnected device are different failures."},
  {"h": "Commands to memorize", "rows": [
    ["pwd", "Print the current directory"],
    ["ls -l", "List entries and details"],
    ["mkdir -p", "Create the folder and needed parents"],
    ["cp source dest", "Copy; source stays; silence is not proof"],
    ["cat file", "Show the text"],
    ["rm -i file", "Ask, then delete; no desktop recycle bin"],
    ["~", "Home directory"],
    ["id -u is 0", "Already root; omit sudo"]
  ]},
  {"h": "apt, in order", "ol": [
    "sudo apt update — refresh metadata, does not install",
    "apt show tree — display package information",
    "sudo apt install tree — install the named package",
    "tree --version — verify the command launches"
  ]},
  {"h": "Windows beside Ubuntu", "rows": [
    ["List", "Get-ChildItem / ls"],
    ["Copy", "Copy-Item / cp"],
    ["Delete", "Remove-Item / rm -i"],
    ["Separator", "Backslash / forward slash"],
    ["Case", "Often insensitive / often sensitive"],
    ["Packages", "WinGet / apt"]
  ]},
  {"h": "Before you delete", "ol": [
    "pwd",
    "ls -l on the exact target",
    "rm -i and answer y only if it is the right file",
    "ls -l again"
  ]}
])
