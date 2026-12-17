(function (root) {
  root.INFO_QUESTIONS = [
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "Which of these is a job of the operating system?",
    "options": [
      "Choosing which work uses the CPU",
      "Writing user stories for a sprint",
      "Rendering a 3D scene into pixels",
      "Designing the screens of a web app"
    ],
    "answer": "Choosing which work uses the CPU",
    "rule": "The OS chooses which work uses the CPU, among other services.",
    "why": "The OS starts programs and manages their resources, chooses which work uses the CPU, organizes files and permissions, and lets apps use devices.",
    "source": "OS lecture, slide 2",
    "example": "Saving a document calls OS file services.",
    "diagram": "os-layers",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-001",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "mcq",
    "prompt": "What is the difference between a program and a process?",
    "options": [
      "A program is saved instructions; a process is a running instance of it",
      "They are two names for the same thing",
      "A program is running; a process is saved on disk",
      "A process is the hardware that runs a program"
    ],
    "answer": "A program is saved instructions; a process is a running instance of it",
    "rule": "A program is stored instructions. A process is a running instance.",
    "why": "An installed editor remains a program even when it is not running. A process has its own identifier, address space, open handles, and at least one thread.",
    "source": "Prof study notes, W8 p.2",
    "example": "The editor on disk is a program. Opening it creates a process.",
    "diagram": "program-process",
    "pair": "program-process",
    "priority": "high",
    "id": "w8-mcq-002",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "mcq",
    "prompt": "You start the same text editor twice. What do you usually get?",
    "options": [
      "Two separate processes",
      "One process shared by both windows",
      "Two programs saved on disk",
      "No process until you save a file"
    ],
    "answer": "Two separate processes",
    "rule": "Starting the same program twice can create two processes.",
    "why": "The lecture says: start an editor twice and you usually get two separate processes. One program can be launched many times.",
    "source": "OS lecture, slide 4",
    "example": "Two editor windows are usually two processes, not one shared process.",
    "diagram": "program-process",
    "pair": "program-process",
    "priority": "high",
    "id": "w8-mcq-003",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "mcq",
    "prompt": "On a single CPU core, how does the OS keep several apps responsive?",
    "options": [
      "The scheduler gives each runnable task short time slices",
      "It runs every app at the exact same instant",
      "It closes every app except one",
      "It moves apps into the GPU"
    ],
    "answer": "The scheduler gives each runnable task short time slices",
    "rule": "One core gives runnable work short turns. It does not run them all at the same instant.",
    "why": "A music player and an editor can stay responsive on one core because runnable work receives short turns. Multiple cores can run threads at the same time.",
    "source": "Prof study notes, W8 p.2",
    "example": "Browser, editor, browser, install can take turns on one core.",
    "diagram": "program-process",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-004",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "mcq",
    "prompt": "A process is waiting for a file or for user input. What does it do with the CPU?",
    "options": [
      "It need not occupy the CPU; the scheduler gives the CPU to runnable work",
      "It keeps using the CPU the whole time",
      "It shuts the CPU down",
      "It moves to a different computer"
    ],
    "answer": "It need not occupy the CPU; the scheduler gives the CPU to runnable work",
    "rule": "Waiting is not the same as runnable. The scheduler only gives the CPU to runnable threads.",
    "why": "A process waiting for a file or user input need not occupy the CPU continuously.",
    "source": "OS study notes, section 2",
    "example": "An editor waiting for the next keypress can leave CPU time for another app.",
    "diagram": "",
    "pair": "waiting-runnable",
    "priority": "high",
    "id": "w8-mcq-005",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "Which statement about path separators is correct?",
    "options": [
      "Windows uses a backslash; Ubuntu Linux uses a forward slash",
      "Both use a backslash",
      "Windows uses / and Linux uses a backslash",
      "Linux does not use separators"
    ],
    "answer": "Windows uses a backslash; Ubuntu Linux uses a forward slash",
    "rule": "Windows paths commonly use backslashes. Ubuntu paths use forward slashes.",
    "why": "A Windows example is C:\\Users\\Student\\notes.txt. An Ubuntu example is /home/student/notes.txt.",
    "source": "OS study notes, section 3",
    "example": "Copy-Item uses a Windows path. cp uses a forward-slash path.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-006",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "Which Ubuntu command matches the Windows command Copy-Item notes.txt backup/?",
    "options": [
      "cp notes.txt backup/",
      "rm -i notes.txt",
      "apt show notes.txt",
      "ls backup/"
    ],
    "answer": "cp notes.txt backup/",
    "rule": "Copying on Ubuntu is cp. Copy-Item is the Windows copy command.",
    "why": "The notes pair Copy-Item with cp, Remove-Item with rm -i, and Get-ChildItem with ls.",
    "source": "OS study notes, section 3",
    "example": "cp source destination leaves the source file in place.",
    "diagram": "",
    "pair": "cp-rm",
    "priority": "high",
    "id": "w8-mcq-007",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "Which statement about file-name case is correct?",
    "options": [
      "Ubuntu commonly uses case-sensitive lookup; Windows commonly uses case-insensitive lookup",
      "Windows is case-sensitive and Ubuntu is not",
      "Both are always case-sensitive",
      "Neither system stores file names"
    ],
    "answer": "Ubuntu commonly uses case-sensitive lookup; Windows commonly uses case-insensitive lookup",
    "rule": "Case rules are common defaults, and the notes allow exceptions by filesystem and configuration.",
    "why": "On Ubuntu, Notes.txt and notes.txt are commonly two different files.",
    "source": "Prof study notes, W8 p.3",
    "example": "Do not assume every filesystem follows the common default.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-008",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "You run id -u and it prints 0. What does that mean for apt commands?",
    "options": [
      "You are already root, so run apt without sudo",
      "You must type sudo twice",
      "apt is not installed",
      "You are logged out"
    ],
    "answer": "You are already root, so run apt without sudo",
    "rule": "id -u printing 0 means the shell is already root, so sudo can be omitted.",
    "why": "Use sudo only when elevated privilege is required. Do not type both the root form and the sudo form.",
    "source": "Prof study notes, W8 p.3",
    "example": "If id -u is not 0, prefix the apt command that needs privilege with sudo.",
    "diagram": "apt",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-009",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "What does the -p option do in mkdir -p ~/os-lab/source ~/os-lab/backup?",
    "options": [
      "Creates the parent folder as well as both folders",
      "Prints the folder names",
      "Makes the folders private",
      "Prompts before creating each folder"
    ],
    "answer": "Creates the parent folder as well as both folders",
    "rule": "mkdir -p creates the directory and any needed parents.",
    "why": "One command creates ~/os-lab and both source and backup.",
    "source": "OS study notes, section 6",
    "example": "Without the parent, creating source inside a missing os-lab folder would fail.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w8-mcq-010",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "In printf 'OS practice' redirected with > into notes.txt, what does > do?",
    "options": [
      "Redirects the output into notes.txt, creating or overwriting it",
      "Copies notes.txt to the screen",
      "Deletes notes.txt",
      "Compares two files"
    ],
    "answer": "Redirects the output into notes.txt, creating or overwriting it",
    "rule": "The greater-than sign sends the command's output into the file.",
    "why": "printf writes a short line. Redirection creates or overwrites that practice file.",
    "source": "OS study notes, section 6",
    "example": "cat is what displays the file afterwards. > is what writes it.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w8-mcq-011",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "Where does the tilde (~) point in a path like ~/os-lab?",
    "options": [
      "Your home directory",
      "The root of the disk",
      "The Recycle Bin",
      "The current folder's parent"
    ],
    "answer": "Your home directory",
    "rule": "In Ubuntu, ~ represents your home directory.",
    "why": "The notes say the tilde expands to your home directory, for example /home/student.",
    "source": "Prof study notes, W8 p.3",
    "example": "~/os-lab/source/notes.txt is under your home directory, not the disk root.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w8-mcq-012",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "After cp ~/os-lab/source/notes.txt ~/os-lab/backup/notes.txt, what is true?",
    "options": [
      "Both files now exist; the source stays in place",
      "The source file is removed",
      "Only the source file exists",
      "The backup folder is deleted"
    ],
    "answer": "Both files now exist; the source stays in place",
    "rule": "cp copies. It leaves the source present.",
    "why": "cp uses source then destination. A repeat copy can overwrite the destination, so inspect it first.",
    "source": "OS study notes, section 6",
    "example": "Check both folders with ls. You should see one file in source and one in backup.",
    "diagram": "",
    "pair": "cp-rm",
    "priority": "high",
    "id": "w8-mcq-013",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "Why does the lab use rm -i instead of plain rm?",
    "options": [
      "-i asks for confirmation before deleting",
      "-i moves the file to the Recycle Bin",
      "-i installs the file",
      "-i deletes folders recursively"
    ],
    "answer": "-i asks for confirmation before deleting",
    "rule": "rm -i asks before deleting the named file. Regular rm does not use a desktop recycle bin.",
    "why": "When rm -i asks, type y and press Enter. The named copy disappears. The source file remains if you named only the copy.",
    "source": "OS study notes, section 6",
    "example": "Check pwd and ls the target before you confirm.",
    "diagram": "",
    "pair": "cp-rm",
    "priority": "high",
    "id": "w8-mcq-014",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "You type cp and get 'No such file'. What should you check first?",
    "options": [
      "Run pwd and ls on the source path; the source file must exist",
      "Use rm -i first",
      "Add sudo to every command",
      "Reinstall Ubuntu"
    ],
    "answer": "Run pwd and ls on the source path; the source file must exist",
    "rule": "cp needs a source that exists. pwd and ls show where you are and whether that file is there.",
    "why": "The common-mistakes table says this check for 'No such file'.",
    "source": "OS study notes, section 7",
    "example": "A wrong relative path fails even when the file exists somewhere else.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-015",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "A terminal says 'apt: command not found'. What is the most likely reason in these notes?",
    "options": [
      "The Linux distribution uses a different package manager, such as apk or dnf",
      "The file is read-only",
      "The path is relative",
      "You forgot to type pwd"
    ],
    "answer": "The Linux distribution uses a different package manager, such as apk or dnf",
    "rule": "apt belongs to Ubuntu. Other distributions may use another package manager, and the commands are not interchangeable.",
    "why": "The mistakes table says to check the distribution when apt is not found.",
    "source": "OS study notes, sections 5 and 7",
    "example": "JSLinux images vary, so do not assume apt is available there.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-016",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "mcq",
    "prompt": "An editor is waiting for your next keypress. Why can another app use the CPU meanwhile?",
    "options": [
      "The editor is waiting, not runnable, so the scheduler gives CPU time to runnable work",
      "The editor shuts down until you press a key",
      "The OS deletes the editor's process and restarts it later",
      "Waiting processes are moved to the GPU"
    ],
    "answer": "The editor is waiting, not runnable, so the scheduler gives CPU time to runnable work",
    "rule": "The scheduler chooses which runnable thread receives CPU time. A waiting process need not occupy the CPU.",
    "why": "Use the three words from the notes: waiting, runnable, and scheduler.",
    "source": "Prof study notes, W8 p.2",
    "example": "The editor stays a process. It simply is not the one using the CPU during the wait.",
    "diagram": "",
    "pair": "waiting-runnable",
    "priority": "high",
    "id": "w8-mcq-017",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "On Ubuntu, a folder contains Notes.txt and notes.txt. What is most likely true?",
    "options": [
      "They are commonly two different files, because Ubuntu commonly uses case-sensitive lookup",
      "They are always the same file on every system",
      "Ubuntu refuses to store both names",
      "Only Windows treats them as different files"
    ],
    "answer": "They are commonly two different files, because Ubuntu commonly uses case-sensitive lookup",
    "rule": "Ubuntu commonly uses case-sensitive lookup. Windows commonly uses case-insensitive lookup.",
    "why": "Exceptions depend on the filesystem and configuration, so the notes say 'commonly', not 'always'.",
    "source": "Prof study notes, W8 p.3",
    "example": "Typing the wrong case on Ubuntu can miss a file that is actually there.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-018",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "Which tool provides search, source update, and install commands on Windows?",
    "options": [
      "WinGet",
      "apt",
      "ps",
      "cat"
    ],
    "answer": "WinGet",
    "rule": "On Windows, WinGet provides search, source update, and installation commands.",
    "why": "Ubuntu uses apt for those package tasks. ps and top observe processes. cat displays a file.",
    "source": "Prof study notes, W8 p.3",
    "example": "winget search, winget source update, and winget install --id are the Windows examples.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w8-mcq-019",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "What does sudo apt update do?",
    "options": [
      "Refreshes package metadata; it does not install tree",
      "Installs the tree package",
      "Deletes unused packages",
      "Prints the current directory"
    ],
    "answer": "Refreshes package metadata; it does not install tree",
    "rule": "apt update refreshes the package index. apt install is the step that installs.",
    "why": "The sequence is update, then apt show tree, then apt install tree, then tree --version.",
    "source": "Prof study notes, W8 p.3",
    "example": "If you stop after apt update, tree is not installed yet.",
    "diagram": "apt",
    "pair": "apt-update-install",
    "priority": "high",
    "id": "w8-mcq-020",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "A photo app names an existing folder correctly but receives 'permission denied'. Why will retyping the same path not fix it?",
    "options": [
      "The OS is refusing access; a correct location does not grant permission",
      "The path is absolute, so it cannot be read",
      "The scheduler has finished the process",
      "apt update has not been run"
    ],
    "answer": "The OS is refusing access; a correct location does not grant permission",
    "rule": "Path interpretation and permission checking are different OS responsibilities.",
    "why": "The OS checks whether the user may access the folder. Retyping a path that is already correct does not change that decision.",
    "source": "Prof study notes, W8 pp.15 and 17",
    "example": "A missing file, denied access, or a disconnected device can cause different failures.",
    "diagram": "os-layers",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-021",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "You run cp and the terminal prints nothing. What should you conclude?",
    "options": [
      "No message does not mean failure; verify the copy with ls and cat",
      "The copy failed, because cp always prints done",
      "The source file was deleted",
      "You must reinstall cp"
    ],
    "answer": "No message does not mean failure; verify the copy with ls and cat",
    "rule": "No success message from cp does not by itself indicate failure.",
    "why": "Check that the destination exists and that cat shows the expected text.",
    "source": "Prof study notes, W8 p.3",
    "example": "ls both folders, then cat the backup copy.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-022",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "mcq",
    "prompt": "What can multiple CPU cores do that one core cannot, in these notes?",
    "options": [
      "Run threads at the same time",
      "Skip the permission check",
      "Store files without a filesystem",
      "Run programs without an operating system"
    ],
    "answer": "Run threads at the same time",
    "rule": "Multiple cores can run threads at the same time. One core shares time in short turns.",
    "why": "Scheduling on one core is about short turns, not about running every app at the same instant.",
    "source": "Prof study notes, W8 p.2",
    "example": "Task Manager on Windows and ps or top on Ubuntu help you observe activity.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-023",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "mcq",
    "prompt": "A process has its own identifier, address space, and open handles, and at least one what?",
    "options": [
      "Thread",
      "Package manager",
      "Recycle bin",
      "Device driver"
    ],
    "answer": "Thread",
    "rule": "A process is a running instance with its own identifier, address space, open handles, and at least one thread.",
    "why": "The scheduler chooses which runnable thread receives CPU time.",
    "source": "Prof study notes, W8 p.2",
    "example": "Two processes from the same editor each have their own identity.",
    "diagram": "program-process",
    "pair": "program-process",
    "priority": "high",
    "id": "w8-mcq-024",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "When should you use sudo on Ubuntu?",
    "options": [
      "Only when elevated privilege is required",
      "Before every command, to be safe",
      "Never on Ubuntu",
      "Only to list files with ls"
    ],
    "answer": "Only when elevated privilege is required",
    "rule": "Use sudo only when the action needs elevated privilege.",
    "why": "If id -u returns 0, the shell is already root and sudo can be omitted.",
    "source": "Prof study notes, W8 p.3",
    "example": "pwd, ls, cp, and cat in your home directory do not need sudo. Installing with apt often does.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-025",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "Why can an application read a file without knowing the details of every storage device?",
    "options": [
      "The OS and the device driver handle the device on its behalf",
      "Every application contains its own driver for each device",
      "Files are stored inside the application",
      "The scheduler reads the file"
    ],
    "answer": "The OS and the device driver handle the device on its behalf",
    "rule": "An application can request a file operation without knowing every storage device.",
    "why": "The driver communicates with a device on behalf of the operating system.",
    "source": "Prof study notes, W8 p.2",
    "example": "The same app-level read can work across supported hardware.",
    "diagram": "os-layers",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-026",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "Which path is an absolute path?",
    "options": [
      "/home/student/os-lab/notes.txt",
      "notes.txt",
      "backup/notes.txt",
      "~/os-lab/notes.txt"
    ],
    "answer": "/home/student/os-lab/notes.txt",
    "rule": "An absolute path starts from the system root or a Windows drive.",
    "why": "A relative path starts from the current working directory. ~ is your home directory, which the shell expands.",
    "source": "Prof study notes, W8 p.3",
    "example": "C:\\Users\\Student\\notes.txt is a Windows absolute path.",
    "diagram": "",
    "pair": "absolute-relative",
    "priority": "high",
    "id": "w8-mcq-027",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "mcq",
    "prompt": "Which tools help you observe running activity on Ubuntu?",
    "options": [
      "ps and top",
      "apt show and apt install",
      "mkdir and cp",
      "Copy-Item and Remove-Item"
    ],
    "answer": "ps and top",
    "rule": "Ubuntu ps and top, and Windows Task Manager, are the observation tools named in the notes.",
    "why": "apt inspects and installs packages. mkdir and cp change files. Copy-Item is Windows.",
    "source": "Prof study notes, W8 p.2",
    "example": "The class focuses on the effect of scheduling, not on memorizing scheduling algorithms.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w8-mcq-028",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "What does apt show tree do?",
    "options": [
      "Displays information about the tree package",
      "Installs tree",
      "Refreshes all package metadata",
      "Prints a folder tree of your home directory"
    ],
    "answer": "Displays information about the tree package",
    "rule": "apt show displays package information. It is not the install step and not the metadata refresh.",
    "why": "tree --version is the later check that the command launches. tree ~/os-lab prints a folder structure.",
    "source": "OS study notes, section 5",
    "example": "Inspect with apt show before you install.",
    "diagram": "apt",
    "pair": "apt-update-install",
    "priority": "high",
    "id": "w8-mcq-029",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "What does tree --version confirm in the install lab?",
    "options": [
      "The tree command launches",
      "The package metadata was refreshed",
      "You are the root user",
      "The file was copied"
    ],
    "answer": "The tree command launches",
    "rule": "Verification is running the command, not assuming install succeeded.",
    "why": "If the environment says tree is already installed, the verification still works.",
    "source": "OS study notes, section 6",
    "example": "If a new program will not run, confirm apt finished and run command -v tree or tree --version.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-030",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "What does pwd print?",
    "options": [
      "The current directory",
      "The contents of a file",
      "The package index",
      "The process list"
    ],
    "answer": "The current directory",
    "rule": "pwd prints the current working directory. Relative paths start from there.",
    "why": "Before deleting, print the current directory with pwd and list the target with ls.",
    "source": "Prof study notes, W8 p.3",
    "example": "cat displays text. ls -l lists entries and details.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-031",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "What is true of regular rm in this lab?",
    "options": [
      "It does not send the file to a desktop recycle bin",
      "It always moves the file to the Recycle Bin",
      "It only renames the file",
      "It asks twice even without -i"
    ],
    "answer": "It does not send the file to a desktop recycle bin",
    "rule": "Regular rm does not use a desktop recycle bin, so check the target first.",
    "why": "rm -i adds a confirmation. The -i option is why the lab can stop you before the delete.",
    "source": "Prof study notes, W8 p.3",
    "example": "After deletion, ls the backup folder and the source folder to see which file remains.",
    "diagram": "",
    "pair": "cp-rm",
    "priority": "high",
    "id": "w8-mcq-032",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "A missing file, denied permission, and a disconnected device are treated as what?",
    "options": [
      "Different failures that can stop a request before data returns",
      "The same error, always called permission denied",
      "Proof that the path was relative",
      "A reason to skip the driver"
    ],
    "answer": "Different failures that can stop a request before data returns",
    "rule": "The request must succeed at the relevant checks before data can return.",
    "why": "The OS interprets the path, checks access, and uses a driver. Each of those can fail differently.",
    "source": "Prof study notes, W8 p.2",
    "example": "Retyping a correct path fixes a typo, not a permission refusal.",
    "diagram": "file-read",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-033",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "mcq",
    "prompt": "Which state means the scheduler may give the process CPU time?",
    "options": [
      "Runnable",
      "Waiting for the next keypress",
      "Finished",
      "Stored on disk but not started"
    ],
    "answer": "Runnable",
    "rule": "The scheduler chooses which runnable thread receives CPU time.",
    "why": "Waiting for input and finished are not the same as runnable. A program on disk is not yet a process.",
    "source": "OS study notes, section 2",
    "example": "Short turns are shared among runnable work, not among processes that are only waiting.",
    "diagram": "",
    "pair": "waiting-runnable",
    "priority": "high",
    "id": "w8-mcq-034",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "The shell says 'sudo: command not found'. The notes say to check what first?",
    "options": [
      "id -u, because a root shell runs apt without sudo",
      "apt show tree",
      "rm -i",
      "The graphics driver"
    ],
    "answer": "id -u, because a root shell runs apt without sudo",
    "rule": "If the shell is already root, sudo may be missing and should be omitted.",
    "why": "The mistakes table pairs 'sudo: command not found' with checking id -u.",
    "source": "OS study notes, section 7",
    "example": "If id -u prints 0, run apt update and apt install without sudo.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-036",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "Linux, in these notes, is described as what?",
    "options": [
      "Unix-like, not identical to every Unix system",
      "Identical to every Unix system",
      "Unable to use a command line",
      "A Windows package manager"
    ],
    "answer": "Unix-like, not identical to every Unix system",
    "rule": "Linux is Unix-like. File-name case and commands can still vary.",
    "why": "Both Windows and Ubuntu have graphical file managers and command-line shells.",
    "source": "OS study notes, section 3",
    "example": "Do not assume a command from one Unix system exists unchanged on every Linux image.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-037",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "Which Windows command lists files, matching Ubuntu ls?",
    "options": [
      "Get-ChildItem",
      "Copy-Item",
      "Remove-Item",
      "winget install"
    ],
    "answer": "Get-ChildItem",
    "rule": "Get-ChildItem lists files. ls is the Ubuntu list command in the notes.",
    "why": "Copy-Item copies. Remove-Item deletes. winget install installs a package.",
    "source": "OS study notes, section 3",
    "example": "File Explorer is the graphical way to list files on Windows.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-039",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "Who communicates with a device on behalf of the operating system?",
    "options": [
      "A driver",
      "The scheduler",
      "A relative path",
      "apt show"
    ],
    "answer": "A driver",
    "rule": "A driver communicates with a device on behalf of the operating system.",
    "why": "The scheduler chooses CPU time. apt manages packages. A path names a location.",
    "source": "Prof study notes, W8 p.2",
    "example": "In a file read, the filesystem and device driver retrieve the stored data.",
    "diagram": "os-layers",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-040",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "mcq",
    "prompt": "An installed editor that is not open is what?",
    "options": [
      "A program, because stored instructions remain a program when they are not running",
      "A process, because it is installed",
      "A driver",
      "A thread"
    ],
    "answer": "A program, because stored instructions remain a program when they are not running",
    "rule": "A program is stored instructions, even when it is not running.",
    "why": "A process begins when that program is running, with its own identifier and at least one thread.",
    "source": "Prof study notes, W8 p.2",
    "example": "Installing the editor does not by itself create a process.",
    "diagram": "program-process",
    "pair": "program-process",
    "priority": "high",
    "id": "w8-mcq-041",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "Which command displays the text contents of a file on Ubuntu?",
    "options": [
      "cat file",
      "pwd",
      "mkdir -p folder",
      "apt update"
    ],
    "answer": "cat file",
    "rule": "cat displays the text contents. pwd prints the current directory.",
    "why": "After a copy, cat the destination to verify the text, not only that a name exists.",
    "source": "Prof study notes, W8 p.3",
    "example": "ls -l lists entries and details. It does not print the file's text.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-042",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "Which pair is the Windows refresh of package information?",
    "options": [
      "winget source update",
      "winget search only",
      "cp notes.txt backup/",
      "ps"
    ],
    "answer": "winget source update",
    "rule": "winget source update refreshes information. sudo apt update is the Ubuntu refresh.",
    "why": "winget search finds an app. winget install --id installs by package identifier.",
    "source": "OS study notes, section 5",
    "example": "Refresh, then install, then run the installed app to verify.",
    "diagram": "",
    "pair": "apt-update-install",
    "priority": "high",
    "id": "w8-mcq-043",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "order",
    "prompt": "Put the steps of a successful file read in order.",
    "items": [
      "The application asks the OS to open the file",
      "The OS interprets the path and checks read permission",
      "The filesystem and device driver retrieve the stored data",
      "The OS returns the contents to the application"
    ],
    "rule": "Each later step needs the earlier check to succeed.",
    "why": "The app cannot receive the contents until the OS has accepted the path and the permission, and the driver has retrieved the data.",
    "source": "Prof study notes, W8 p.2",
    "example": "If permission is denied, step 4 does not happen, even when the path is correct.",
    "diagram": "file-read",
    "pair": "",
    "priority": "high",
    "id": "w8-order-044",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "order",
    "prompt": "Put the package installation sequence for tree in order.",
    "items": [
      "sudo apt update",
      "apt show tree",
      "sudo apt install tree",
      "tree --version"
    ],
    "rule": "You refresh metadata, inspect the package, install it, then verify the command launches.",
    "why": "apt update does not install. apt show does not install. tree --version is the check that it runs. Omit sudo if id -u is 0.",
    "source": "Prof study notes, W8 p.3",
    "example": "If tree is already installed, tree --version can still succeed.",
    "diagram": "apt",
    "pair": "apt-update-install",
    "priority": "high",
    "id": "w8-order-045",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "order",
    "prompt": "Put the create, copy, and verify steps in order.",
    "items": [
      "mkdir -p the practice directories",
      "Write the source text with printf and redirection",
      "Copy it with cp",
      "Verify the copy with ls and cat"
    ],
    "rule": "The destination copy cannot be checked until the directories, the source file, and the copy exist.",
    "why": "mkdir -p creates parents. printf with > writes notes.txt. cp leaves the source in place. ls and cat verify.",
    "source": "Prof study notes, W8 p.3",
    "example": "A silent cp is not proof. cat the backup file.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-order-046",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "order",
    "prompt": "Put the safe-delete check in order.",
    "items": [
      "pwd, to confirm where you are",
      "ls -l on the target folder, to check the exact file",
      "rm -i on that file, and answer y",
      "ls -l again, to confirm it is gone"
    ],
    "rule": "You confirm the location and the exact target before a delete that does not use a recycle bin.",
    "why": "Regular rm does not use a desktop recycle bin. The interactive option asks before the delete.",
    "source": "Prof study notes, W8 p.3",
    "example": "Afterward, the backup copy is gone and the source file is still there if you named only the copy.",
    "diagram": "",
    "pair": "cp-rm",
    "priority": "high",
    "id": "w8-order-047",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "order",
    "prompt": "Put the path of a file request in order, from the lecture diagram.",
    "items": [
      "The application requests the read",
      "The OS service checks access and coordinates the work",
      "The device driver communicates with the device",
      "The hardware, such as the SSD, is involved and the reply returns to the app"
    ],
    "rule": "The app does not talk to the SSD directly. The OS and then the driver come first.",
    "why": "The reply returns to the app as data or an error.",
    "source": "OS lecture, slide 3",
    "example": "A permission failure is decided in the OS check, before a successful read returns data.",
    "diagram": "os-layers",
    "pair": "",
    "priority": "high",
    "id": "w8-order-048",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "order",
    "prompt": "Put these account and install checks in order.",
    "items": [
      "Run id -u to see if the shell is already root",
      "Refresh package metadata with apt update",
      "Install tree with apt install",
      "Run tree --version"
    ],
    "rule": "You choose sudo or not before the privileged commands, then install, then verify.",
    "why": "If id -u prints 0, omit sudo on update and install. tree --version is still last.",
    "source": "OS study notes, sections 6 and 7",
    "example": "apt show can sit between update and install when you want package information first.",
    "diagram": "apt",
    "pair": "",
    "priority": "high",
    "id": "w8-order-049",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "order",
    "prompt": "A copy failed with 'No such file'. Put a sensible check in the order the notes imply.",
    "items": [
      "Run pwd to see the current directory",
      "Run ls on the source path",
      "Fix the path so the source file exists",
      "Run cp source destination again"
    ],
    "rule": "cp cannot copy a source that the path does not name.",
    "why": "The mistakes table says to run pwd and ls on the source path. The source file must exist.",
    "source": "OS study notes, section 7",
    "example": "sudo does not create a missing source file.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-order-050",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "order",
    "prompt": "Put these ideas in the order the notes use to explain a responsive editor.",
    "items": [
      "The editor is waiting for a keypress",
      "Waiting work need not occupy the CPU",
      "The scheduler selects runnable work",
      "Another application receives a short turn"
    ],
    "rule": "The scheduler only hands out CPU time that a waiting process is not required to hold.",
    "why": "Waiting, runnable, and scheduler are the three words the study notes ask you to use.",
    "source": "Prof study notes, W8 p.2",
    "example": "On one core those turns are sequential. On several cores, threads can run at the same time.",
    "diagram": "",
    "pair": "waiting-runnable",
    "priority": "high",
    "id": "w8-order-051",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "match",
    "prompt": "Match each OS idea to its meaning.",
    "pairs": [
      [
        "Program",
        "Stored instructions, even when it is not running"
      ],
      [
        "Process",
        "A running instance with its own identifier and address space"
      ],
      [
        "Scheduler",
        "Chooses which runnable thread receives CPU time"
      ],
      [
        "Driver",
        "Communicates with a device on behalf of the OS"
      ]
    ],
    "rule": "These four words are not interchangeable.",
    "why": "A program can exist with no process. A process has at least one thread. The scheduler picks runnable work. The driver talks to hardware.",
    "source": "Prof study notes, W8 p.2",
    "example": "Opening the editor twice usually makes two processes from one program.",
    "diagram": "program-process",
    "pair": "program-process",
    "priority": "high",
    "id": "w8-match-052",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "match",
    "prompt": "Match each Ubuntu command to its purpose.",
    "pairs": [
      [
        "pwd",
        "Print the current directory"
      ],
      [
        "ls -l folder",
        "List entries and details"
      ],
      [
        "mkdir -p folder",
        "Create the directory and needed parents"
      ],
      [
        "cat file",
        "Display the text contents"
      ]
    ],
    "rule": "Each command answers a different question: where, what is here, create, or show text.",
    "why": "cp and rm are separate commands. They are not in this set.",
    "source": "Prof study notes, W8 p.3",
    "example": "Use pwd and ls before rm -i.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-match-053",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "match",
    "prompt": "Match each path idea to its meaning.",
    "pairs": [
      [
        "Absolute path",
        "Starts from the system root or a Windows drive"
      ],
      [
        "Relative path",
        "Starts from the current working directory"
      ],
      [
        "~ in Ubuntu",
        "Your home directory"
      ],
      [
        "id -u prints 0",
        "The shell is already root, so sudo can be omitted"
      ]
    ],
    "rule": "Where a path starts is separate from whether you are root.",
    "why": "notes.txt is relative. /home/student/notes.txt is absolute. ~ expands to home.",
    "source": "Prof study notes, W8 p.3",
    "example": "A correct absolute path can still be permission denied.",
    "diagram": "",
    "pair": "absolute-relative",
    "priority": "high",
    "id": "w8-match-054",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "match",
    "prompt": "Match each command to what it does.",
    "pairs": [
      [
        "apt show tree",
        "Displays information about the tree package"
      ],
      [
        "sudo apt install tree",
        "Installs the tree package"
      ],
      [
        "tree --version",
        "Verifies that the tree command launches"
      ],
      [
        "winget search",
        "Finds an app on Windows"
      ]
    ],
    "rule": "Inspect, install, and verify are three different steps. WinGet is the Windows search example.",
    "why": "apt update is the metadata refresh and is not one of these four.",
    "source": "OS study notes, section 5",
    "example": "On Windows, winget install --id installs, and you verify by running the app.",
    "diagram": "apt",
    "pair": "apt-update-install",
    "priority": "high",
    "id": "w8-match-055",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "match",
    "prompt": "Match each Windows command to the Ubuntu command in the notes.",
    "pairs": [
      [
        "Get-ChildItem",
        "ls"
      ],
      [
        "Copy-Item notes.txt backup/",
        "cp notes.txt backup/"
      ],
      [
        "Remove-Item notes.txt",
        "rm -i notes.txt"
      ],
      [
        "Access control lists",
        "Owner, group, and other modes; ACLs may also apply"
      ]
    ],
    "rule": "The action is the same kind of file task. The command and the permission model differ.",
    "why": "Windows commonly uses a backslash. Ubuntu uses a forward slash. Those are not commands.",
    "source": "OS study notes, section 3",
    "example": "Copying leaves the source. Deleting with rm does not use a recycle bin.",
    "diagram": "",
    "pair": "cp-rm",
    "priority": "high",
    "id": "w8-match-056",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "match",
    "prompt": "Match each failure to the check that explains it.",
    "pairs": [
      [
        "Permission denied on a correct path",
        "The access check refused the user"
      ],
      [
        "No such file from cp",
        "The source path does not name an existing file"
      ],
      [
        "apt: command not found",
        "This Linux image may use a different package manager"
      ],
      [
        "A waiting editor still lets another app run",
        "The scheduler can give the CPU to runnable work"
      ]
    ],
    "rule": "Name the failed check. Do not treat every failure as a bad path.",
    "why": "A correct path does not grant permission. A missing apt command is not a file-permission error.",
    "source": "OS study notes, sections 2, 4, and 7",
    "example": "Disconnected hardware is yet another failure, different from a missing file.",
    "diagram": "os-layers",
    "pair": "",
    "priority": "high",
    "id": "w8-match-057",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "match",
    "prompt": "Match each install idea to the system in the notes.",
    "pairs": [
      [
        "sudo apt update",
        "Ubuntu refresh of package metadata"
      ],
      [
        "apt install tree",
        "Ubuntu install of the named package"
      ],
      [
        "winget source update",
        "Windows refresh of package information"
      ],
      [
        "winget install --id",
        "Windows install by package identifier"
      ]
    ],
    "rule": "Refresh and install exist on both systems, with different commands.",
    "why": "Package commands depend on the operating system and the Linux distribution.",
    "source": "OS study notes, section 5",
    "example": "tree --version is the Ubuntu verify step after install.",
    "diagram": "apt",
    "pair": "",
    "priority": "high",
    "id": "w8-match-058",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "match",
    "prompt": "Match each observation to the tool named for it.",
    "pairs": [
      [
        "See activity on Windows",
        "Task Manager"
      ],
      [
        "See activity on Ubuntu",
        "ps or top"
      ],
      [
        "Several apps on one core",
        "Short turns for runnable work"
      ],
      [
        "Threads on different cores",
        "They can run at the same time"
      ]
    ],
    "rule": "Observation tools are not the scheduler. The scheduler is what assigns the turns.",
    "why": "One core does not run every app at the same instant. Multiple cores can.",
    "source": "Prof study notes, W8 p.2",
    "example": "A music player and an editor can both feel responsive on one core.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-match-059",
    "subtopic": "processes"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "mcq",
    "prompt": "Why do programming languages exist, in these notes?",
    "options": [
      "They give people a precise, readable way to express instructions a computer can execute",
      "They replace the need for requirements",
      "Computers understand plain English requirements directly",
      "They are only used to draw diagrams"
    ],
    "answer": "They give people a precise, readable way to express instructions a computer can execute",
    "rule": "A language expresses rules, data operations, and reusable work. Natural language still needs design decisions.",
    "why": "Readable instructions, reusable functions and libraries, consistent rules, and tools for finding mistakes are the reasons on the lecture slide.",
    "source": "Programming languages lecture, slide 3",
    "example": "“Reserve a place if a shift has room” still has to say what happens when the shift is full.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-060",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "mcq",
    "prompt": "In the source-to-app workflow, which step is 'Choose data, rules and an interface'?",
    "options": [
      "Design",
      "Requirements",
      "Run and test",
      "Deliver"
    ],
    "answer": "Design",
    "rule": "Requirements ask what users must be able to do. Design chooses data, rules, and an interface.",
    "why": "Run and test is where a compiler or runtime executes code. Deliver is where users run it.",
    "source": "Programming languages lecture, slide 4",
    "example": "The developer begins with requirements, chooses a design, writes and tests code, then delivers it.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-061",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "mcq",
    "prompt": "A list of shifts or a list of sensor readings is an example of a:",
    "options": [
      "Collection",
      "Condition",
      "Paradigm",
      "Compiler"
    ],
    "answer": "Collection",
    "rule": "A collection stores several related values.",
    "why": "A condition is a true/false test. A paradigm is a way to organize a solution. A compiler is a tool.",
    "source": "Prof study notes, W9 p.4",
    "example": "capacity = 6 is a variable. availableSpots() is a function or method.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-062",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "mcq",
    "prompt": "What is a programming paradigm?",
    "options": [
      "A way to organize a solution",
      "A specific programming language",
      "A testing tool",
      "A type of computer hardware"
    ],
    "answer": "A way to organize a solution",
    "rule": "Identify the paradigm from how the solution is organized, not from the language name alone.",
    "why": "One language can support several paradigms.",
    "source": "Programming languages lecture, slide 6",
    "example": "Do not choose a language only because of a paradigm label.",
    "diagram": "paradigms",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-063",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "mcq",
    "prompt": "Filtering invalid readings and then calculating a summary, by combining functions that transform values, best describes:",
    "options": [
      "Functional",
      "Object-oriented",
      "Procedural",
      "Declarative"
    ],
    "answer": "Functional",
    "rule": "Functional programming combines functions that transform values, often avoiding changes to the original data.",
    "why": "Procedural is a sequence of operations. Declarative states the result, such as a SQL query. Object-oriented uses entities with state and methods.",
    "source": "Programming languages study notes, section 3",
    "example": "The CSV example can be described in more than one paradigm depending on how the code is organized.",
    "diagram": "",
    "pair": "procedural-functional",
    "priority": "high",
    "id": "w9-mcq-064",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "mcq",
    "prompt": "Which statement about paradigms and languages is correct?",
    "options": [
      "One language may support several paradigms",
      "Each language supports exactly one paradigm",
      "Paradigms are only used in Python",
      "A paradigm is a kind of hardware"
    ],
    "answer": "One language may support several paradigms",
    "rule": "Look at the organization of the solution, not the language name alone.",
    "why": "The notes say not to assign a language to an application only because of a paradigm label.",
    "source": "Programming languages lecture, slide 6",
    "example": "A SQL query in a larger Python script does not make the whole solution one paradigm by the language name.",
    "diagram": "paradigms",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-065",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "When choosing a language, what should you start with?",
    "options": [
      "The application's job and where it must run",
      "Whatever paradigm sounds best",
      "The newest language",
      "The language with the shortest name"
    ],
    "answer": "The application's job and where it must run",
    "rule": "Start with the requirement that constrains the environment.",
    "why": "Also ask about inputs and outputs, platform features, libraries, and maintenance.",
    "source": "Prof study notes, W9 p.4",
    "example": "The chain in the notes is requirement, then platform or workflow, then language feature or tool, then choice.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-066",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "Why do the notes recommend JavaScript for browser interaction?",
    "options": [
      "It can respond to events and update the page",
      "It is required for every CSV file",
      "It only runs on Windows",
      "It is the only language that can store data"
    ],
    "answer": "It can respond to events and update the page",
    "rule": "JavaScript is the primary fit when the code must respond to events in the browser and update the page.",
    "why": "HTML provides structure. CSS provides presentation. These are primary fits for the specified apps, not universal rules.",
    "source": "Prof study notes, W9 p.4",
    "example": "A click on Sign Up that immediately changes the count is the browser example.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-067",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "In the browser example, what do HTML and CSS provide?",
    "options": [
      "HTML gives structure; CSS gives presentation",
      "HTML gives styling; CSS gives logic",
      "Both replace JavaScript",
      "Both store the database"
    ],
    "answer": "HTML gives structure; CSS gives presentation",
    "rule": "JavaScript provides the browser behaviour in that example.",
    "why": "A complete application may use several languages.",
    "source": "Prof study notes, W9 p.4",
    "example": "The page structure, the look, and the click behaviour are three different jobs.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-068",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "Why do the notes recommend Python for local CSV processing?",
    "options": [
      "It can read CSV files and a script can repeat the workflow",
      "It is the only language for iPhones",
      "It must run inside a web browser",
      "It does not need testing"
    ],
    "answer": "It can read CSV files and a script can repeat the workflow",
    "rule": "Python is the primary fit for reading CSV files and repeating that local workflow.",
    "why": "The standard library can read CSV data. That is a requirement-based reason, not a universal rule.",
    "source": "Prof study notes, W9 p.4",
    "example": "If the same task became an interactive browser page, the environment would point toward JavaScript instead.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-069",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "How should you treat the language picks JavaScript, Python, C#, and Swift?",
    "options": [
      "As primary fits for the specified apps, not universal rules",
      "As the only legal choices",
      "As random examples with no reason",
      "As choices that ignore the platform"
    ],
    "answer": "As primary fits for the specified apps, not universal rules",
    "rule": "A recommendation must connect the language to where the code runs and what it must do.",
    "why": "The lecture calls them defensible choices, not exclusive answers. A justified alternative can be acceptable.",
    "source": "Prof study notes, W9 p.4",
    "example": "Windows desktop kiosk: C# and the .NET desktop ecosystem. Native iPhone app: Swift and Apple frameworks.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-070",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "What is the invariant for a Shift in the notes?",
    "options": [
      "Volunteer count must not exceed capacity",
      "A shift can have unlimited volunteers",
      "Capacity must always be zero",
      "Every shift must start at 2 PM"
    ],
    "answer": "Volunteer count must not exceed capacity",
    "rule": "The invariant is volunteer count <= capacity.",
    "why": "Shift S24 has capacity 6 and 4 volunteers, so availableSpots() is 2. A further sign-up after it is full must leave the count at 6.",
    "source": "Prof study notes, W9 p.5",
    "example": "In the smaller lecture example, capacity 4 and 3 volunteers means availableSpots() returns 1.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-071",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "For an air-quality analyzer, which detail is unnecessary in the notes?",
    "options": [
      "The sensor casing colour",
      "Sensor ID",
      "Readings",
      "Location"
    ],
    "answer": "The sensor casing colour",
    "rule": "Abstraction keeps the details the task needs and leaves out the rest.",
    "why": "The lecture lists sensor ID, location, and readings as useful, and casing colour as unnecessary here.",
    "source": "Programming languages lecture, slide 9",
    "example": "A volunteer’s favourite music does not matter to shift sign-up. Capacity does.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-072",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "Which is the stronger domain-object candidate for a shift sign-up app?",
    "options": [
      "Shift",
      "Screen",
      "Program",
      "Keyboard"
    ],
    "answer": "Shift",
    "rule": "Prefer a domain object whose state enforces the rule. A screen or button is usually weaker.",
    "why": "Shift has capacity and sign-ups. A screen does not own that invariant.",
    "source": "Prof study notes, W9 p.5",
    "example": "The prof notes call a screen or button a weaker candidate than the Shift.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-073",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "In the CSV demo, which pair are behaviours of the Sensor object?",
    "options": [
      "addReading() and monthlyAverage()",
      "sensorId and location",
      "capacity and volunteers",
      "role and startTime"
    ],
    "answer": "addReading() and monthlyAverage()",
    "rule": "A method uses or changes the object’s state. sensorId and location are attributes.",
    "why": "The check in that demo is to exclude invalid measurements.",
    "source": "Programming languages lecture, slide 14",
    "example": "availableSpots() and addVolunteer() belong to Shift, not to Sensor.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-074",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "What makes a method meaningful in these notes?",
    "options": [
      "It uses or changes the object's own data",
      "It has a long name",
      "It never touches the object's data",
      "It describes a screen"
    ],
    "answer": "It uses or changes the object's own data",
    "rule": "A meaningful method should use or change the object’s state.",
    "why": "availableSpots() uses capacity and the volunteer count. A label that only names a screen does not.",
    "source": "Programming languages study notes, section 6",
    "example": "The activity checklist asks you to confirm each method uses or changes the object's data.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-075",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "Which object did the slides pair with the Windows inventory kiosk?",
    "options": [
      "InventoryItem",
      "Shift",
      "CampusLocation",
      "Sensor"
    ],
    "answer": "InventoryItem",
    "rule": "The Windows kiosk example uses C#, with InventoryItem as the object.",
    "why": "The iPhone campus guide uses Swift, with CampusLocation. The CSV demo uses Sensor. The browser sign-up uses Shift.",
    "source": "Programming languages lecture, slide 15",
    "example": "Platform first, then the language, then the object.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-076",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "In the language-choice chain from the notes, what comes right after the requirement?",
    "options": [
      "Platform or workflow",
      "The language choice",
      "Deployment to a store",
      "A retrospective"
    ],
    "answer": "Platform or workflow",
    "rule": "The chain is requirement, then platform or workflow, then language feature or tool, then choice.",
    "why": "Write that chain in plain English for each recommendation.",
    "source": "Programming languages study notes, section 7",
    "example": "Browser events lead to JavaScript. Local CSV files lead to Python.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-077",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "mcq",
    "prompt": "How do you identify which paradigm a solution uses?",
    "options": [
      "From the organization of the solution",
      "From the language's name alone",
      "From the operating system it runs on",
      "From the number of lines of code"
    ],
    "answer": "From the organization of the solution",
    "rule": "One language can support several paradigms, so the name of the language is not the deciding rule.",
    "why": "A SQL query that asks for a result illustrates declarative programming. A sequence of file-processing functions illustrates procedural programming.",
    "source": "Prof study notes, W9 p.5",
    "example": "A Shift with capacity and availableSpots() illustrates object-oriented organization.",
    "diagram": "paradigms",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-078",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "mcq",
    "prompt": "Which describes the functional paradigm in the professor's notes?",
    "options": [
      "Functions transform values, often avoiding changes to the original data",
      "A sequence of operations and reusable functions",
      "State the wanted result rather than every control step",
      "Entities with related state and methods"
    ],
    "answer": "Functions transform values, often avoiding changes to the original data",
    "rule": "Functional means transforming values, often without changing the original data.",
    "why": "The sequence of operations is procedural. Stating the result is declarative. Entities with state and methods are object-oriented.",
    "source": "Prof study notes, W9 p.5",
    "example": "Filter invalid readings, then calculate a summary, is the functional example in the study notes.",
    "diagram": "",
    "pair": "procedural-functional",
    "priority": "high",
    "id": "w9-mcq-079",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "In the CSV workflow, how are averages kept?",
    "options": [
      "Each sensor-month group is kept separate",
      "All sensors are averaged together for the year",
      "Rejected readings are counted as zero",
      "Only the first reading of each month is used"
    ],
    "answer": "Each sensor-month group is kept separate",
    "rule": "Calculate each sensor’s monthly average from accepted values, and do not mix groups.",
    "why": "Missing or negative readings are rejected. They are not treated as zero.",
    "source": "Prof study notes, W9 p.5",
    "example": "For one sensor, 6, blank, -3, and 18 leave 6 and 18.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-080",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "A sensor's readings are 6, blank, -3, and 18. What monthly average does the CSV workflow save?",
    "options": [
      "12",
      "21",
      "7",
      "5.25"
    ],
    "answer": "12",
    "rule": "Reject missing and negative readings. Average only the accepted values.",
    "why": "6 and 18 remain. Their average is 12. Blank and -3 are not included, and they are not counted as zero.",
    "source": "Prof study notes, W9 p.5",
    "example": "Keep this sensor-month group separate from other sensors.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-081",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "Shift S24 has capacity 6 and 4 volunteers. What does availableSpots() return?",
    "options": [
      "2",
      "4",
      "6",
      "10"
    ],
    "answer": "2",
    "rule": "availableSpots() is capacity minus the volunteer count.",
    "why": "6 - 4 = 2. Two accepted sign-ups would fill it. A further sign-up must leave the count at 6.",
    "source": "Prof study notes, W9 p.5",
    "example": "The lecture’s Friday desk with capacity 3 and 2 volunteers returns 1. Use the numbers in the question.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-082",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "S24 is full at 6 of 6. Another volunteer tries to sign up. What must happen?",
    "options": [
      "The sign-up is rejected and the count stays 6",
      "The count becomes 7",
      "Capacity increases to 7",
      "One existing volunteer is removed"
    ],
    "answer": "The sign-up is rejected and the count stays 6",
    "rule": "The invariant is volunteer count <= capacity. A full shift rejects another sign-up.",
    "why": "Two accepted sign-ups fill S24 from 4 volunteers to 6. The next one does not change the count.",
    "source": "Prof study notes, W9 p.5",
    "example": "In the charger-style wording: rejection leaves the stored count unchanged.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-083",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "mcq",
    "prompt": "A client writes a request in plain English. What is still needed before code?",
    "options": [
      "Design decisions",
      "Nothing; plain English runs directly",
      "Only a new operating system",
      "Only a faster computer"
    ],
    "answer": "Design decisions",
    "rule": "A natural-language request still needs design decisions.",
    "why": "“Let a volunteer reserve a shift” must still specify capacity, available places, and what happens when it is full.",
    "source": "Prof study notes, W9 p.4",
    "example": "The language then expresses those decisions precisely.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-084",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "Which statement about real applications is correct?",
    "options": [
      "A complete application may use several languages",
      "Every application uses exactly one language",
      "HTML provides browser behaviour",
      "CSS stores the data"
    ],
    "answer": "A complete application may use several languages",
    "rule": "A first-year recommendation names the primary language for the specified part.",
    "why": "HTML is structure, CSS is presentation, and JavaScript is browser behaviour in the stated example.",
    "source": "Prof study notes, W9 p.4",
    "example": "Browser, server, and database parts may use different languages.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-085",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "mcq",
    "prompt": "A SQL query that asks for average readings by station is which paradigm?",
    "options": [
      "Declarative",
      "Procedural",
      "Functional",
      "Object-oriented"
    ],
    "answer": "Declarative",
    "rule": "Declarative programming states the wanted result rather than every control step.",
    "why": "A sequence of file-processing functions is the procedural example. A Shift with methods is object-oriented.",
    "source": "Prof study notes, W9 p.5",
    "example": "The query says what result is wanted. It does not list every loop.",
    "diagram": "",
    "pair": "declarative-procedural",
    "priority": "high",
    "id": "w9-mcq-086",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "mcq",
    "prompt": "For a Shift with capacity 3 and 2 volunteers, what does availableSpots() return?",
    "options": [
      "1",
      "2",
      "3",
      "5"
    ],
    "answer": "1",
    "rule": "availableSpots() returns capacity minus volunteers.",
    "why": "The lecture object “Friday registration desk, 2 PM” has capacity 3 and volunteers 2, so the result is 1.",
    "source": "Programming languages lecture, slide 8",
    "example": "Do not reuse the S24 numbers (6 and 4) unless the question gives them.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-087",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "For a shift sign-up app, which detail should be left out because of abstraction?",
    "options": [
      "The volunteer's favourite music",
      "Capacity",
      "The volunteer count",
      "The role of the shift"
    ],
    "answer": "The volunteer's favourite music",
    "rule": "Abstraction keeps details the task needs. Capacity matters to sign-up. Favourite music does not.",
    "why": "The excluded detail might matter in a different application.",
    "source": "Prof study notes, W9 p.5",
    "example": "A screen is also a weaker object candidate than the Shift.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-088",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "mcq",
    "prompt": "Which example is a condition?",
    "options": [
      "If booked is less than capacity, permit the sign-up",
      "capacity = 6",
      "A list of readings",
      "availableSpots()"
    ],
    "answer": "If booked is less than capacity, permit the sign-up",
    "rule": "A condition chooses an action using a true/false test.",
    "why": "A named value is a variable. Several related values are a collection. A named operation is a function or method.",
    "source": "Prof study notes, W9 p.4",
    "example": "A loop repeats an operation for every shift or reading.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-089",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "Which candidate should you prefer when finding objects?",
    "options": [
      "A domain object such as a shift or a sensor",
      "The word screen",
      "The word program",
      "The keyboard"
    ],
    "answer": "A domain object such as a shift or a sensor",
    "rule": "Prefer nouns with meaningful information and actions over implementation words.",
    "why": "The five steps are: find nouns, choose a candidate, list attributes, list methods, state an invariant and create an instance.",
    "source": "Programming languages study notes, section 6",
    "example": "Shift, Volunteer, and Event are nouns. Shift is the candidate that has capacity and sign-ups.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-090",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "Which language is the primary fit for a native iPhone app in the notes?",
    "options": [
      "Swift",
      "C#",
      "Python",
      "JavaScript"
    ],
    "answer": "Swift",
    "rule": "Swift is the primary fit because it uses Apple application frameworks.",
    "why": "C# is the Windows desktop kiosk fit, using the .NET desktop ecosystem. Python is the local CSV fit. JavaScript is the browser fit.",
    "source": "Prof study notes, W9 p.4",
    "example": "These are primary fits for the specified versions of the apps, not universal rules.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-091",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "Which language is the primary fit for a Windows desktop kiosk in the notes?",
    "options": [
      "C#",
      "Swift",
      "JavaScript",
      "SQL"
    ],
    "answer": "C#",
    "rule": "C# is the primary fit because the .NET ecosystem supports Windows desktop interfaces.",
    "why": "Swift is for the native iPhone app. JavaScript is for browser interaction.",
    "source": "Prof study notes, W9 p.4",
    "example": "The lecture object for the Windows kiosk is InventoryItem.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-092",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "mcq",
    "prompt": "A sequence of file-processing functions illustrates which paradigm?",
    "options": [
      "Procedural",
      "Declarative",
      "Functional only when the data is mutated",
      "A hardware driver"
    ],
    "answer": "Procedural",
    "rule": "Procedural programming is a sequence of operations and reusable functions.",
    "why": "The professor’s notes use a sequence of file-processing functions as the procedural example, and a SQL query as the declarative example.",
    "source": "Prof study notes, W9 p.5",
    "example": "If the same job is organized as functions that transform values without changing the original data, that organization is functional.",
    "diagram": "",
    "pair": "declarative-procedural",
    "priority": "high",
    "id": "w9-mcq-093",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "What is an instance?",
    "options": [
      "One concrete object created from a class",
      "The class description itself",
      "A paradigm",
      "A compiler"
    ],
    "answer": "One concrete object created from a class",
    "rule": "A class describes a kind of thing. An object is one concrete instance.",
    "why": "Shift S24, with capacity 6 and 4 volunteers, is one object. The Shift class is the description.",
    "source": "Programming languages study notes, section 5",
    "example": "Friday 2 PM guide shift S12 is the instance in the study-note table, with availableSpots() returning 1 when capacity is 4 and volunteers are 3.",
    "diagram": "",
    "pair": "class-object",
    "priority": "high",
    "id": "w9-mcq-094",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "mcq",
    "prompt": "What do compilers, interpreters, runtimes, and libraries do in the notes?",
    "options": [
      "They help source code become a running application",
      "They replace requirements",
      "They are the four paradigms",
      "They check file permissions"
    ],
    "answer": "They help source code become a running application",
    "rule": "The exact route from source code to a running application depends on the language and platform.",
    "why": "The developer still begins with requirements and a design. The tools do not remove that work.",
    "source": "Prof study notes, W9 p.4",
    "example": "HTML, CSS, and JavaScript are not those tools. They are the browser example’s structure, presentation, and behaviour.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-095",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "order",
    "prompt": "Put the CSV workflow in order.",
    "items": [
      "Read rows with sensor ID, date, and reading",
      "Reject missing or negative readings",
      "Calculate each sensor's monthly average from accepted values",
      "Save the summary"
    ],
    "rule": "You cannot average accepted values until invalid rows are rejected, and you save the summary after that average.",
    "why": "Keep different sensor-month groups separate. Blank and negative readings are not accepted.",
    "source": "Prof study notes, W9 p.5",
    "example": "6, blank, -3, and 18 become 6 and 18, average 12.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-order-096",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "order",
    "prompt": "Shift S24 has capacity 6 and 4 volunteers. Put the events in order.",
    "items": [
      "availableSpots() returns 2",
      "The first new sign-up is accepted and one spot remains",
      "The second new sign-up is accepted and the shift is full",
      "A further sign-up is rejected and the count stays 6"
    ],
    "rule": "Each sign-up depends on spots remaining. After capacity is reached, the invariant blocks another increase.",
    "why": "Two accepted sign-ups fill S24. volunteer count <= capacity means the next sign-up is rejected.",
    "source": "Prof study notes, W9 p.5",
    "example": "6 - 4 = 2 at the start. After two acceptances the count is 6.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-order-097",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "order",
    "prompt": "Put these domain-object steps in order.",
    "items": [
      "Find nouns in the requirements",
      "Choose a candidate with meaningful information and actions",
      "List the attributes an instance must remember",
      "List methods that use or change that information"
    ],
    "rule": "You choose from the nouns before you list fields, and methods come from those fields.",
    "why": "The fifth step, after these four, is to state an invariant and create a concrete instance.",
    "source": "Prof study notes, W9 p.5",
    "example": "Shift is chosen over screen. Capacity is an attribute. availableSpots() is a method.",
    "diagram": "domain",
    "pair": "",
    "priority": "high",
    "id": "w9-order-098",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "order",
    "prompt": "Put the later domain-object steps in order.",
    "items": [
      "Choose a candidate with meaningful information and actions",
      "List the attributes an instance must remember",
      "List methods that use or change that information",
      "State an invariant, then create a concrete instance"
    ],
    "rule": "The invariant is stated after you know the attributes and methods, and the instance shows that rule with real values.",
    "why": "The full method starts one step earlier: find nouns.",
    "source": "Prof study notes, W9 p.5",
    "example": "S24 with capacity 6 and 4 volunteers is a concrete instance. The invariant is volunteer count <= capacity.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-order-099",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "order",
    "prompt": "Put the language-choice chain in order.",
    "items": [
      "Name the requirement",
      "Name the platform or workflow",
      "Name the language feature or tool that meets it",
      "State the language choice"
    ],
    "rule": "The choice is the end of the chain, after the platform and the feature that serves the requirement.",
    "why": "The study notes write it as requirement, then platform or workflow, then language feature or tool, then choice.",
    "source": "Programming languages study notes, section 7",
    "example": "Browser clicks, then JavaScript’s event and page update, then JavaScript.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-order-100",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "order",
    "prompt": "Put the lecture’s source-to-application workflow in order.",
    "items": [
      "Requirements: what users must be able to do",
      "Design: choose data, rules, and an interface",
      "Run and test expected and unexpected inputs",
      "Deliver it where users run it"
    ],
    "rule": "Design chooses the data and rules that testing then checks, and delivery comes after that.",
    "why": "A compiler or runtime executes code in the run-and-test stage. Users run the result in a browser, on a device, or as a local program.",
    "source": "Programming languages lecture, slide 4",
    "example": "Plain English still needs the design stage.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-order-101",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "order",
    "prompt": "Put these recognition steps in the order a careful answer uses.",
    "items": [
      "Read how the solution is organized",
      "Match that organization to one paradigm",
      "Ignore the language name as the only evidence",
      "State the paradigm and the organizing idea"
    ],
    "rule": "The deciding rule is the organization of the solution, because one language can support several paradigms.",
    "why": "Procedural: sequence and functions. Object-oriented: state and methods. Functional: transform values. Declarative: state the result.",
    "source": "Prof study notes, W9 p.5",
    "example": "A SQL query is declarative even if another language runs around it.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-order-102",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "order",
    "prompt": "Put the work for one accepted CSV row group in order.",
    "items": [
      "Separate the rows for one sensor-month",
      "Drop blank and negative readings",
      "Average the accepted readings",
      "Keep that average out of other sensor-month groups"
    ],
    "rule": "The average is only meaningful after the group is isolated and the rejected readings are gone.",
    "why": "The notes say to keep different sensor-month groups separate.",
    "source": "Prof study notes, W9 p.5",
    "example": "6 and 18 average to 12 for that one group.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-order-103",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "match",
    "prompt": "Match each paradigm to its organizing idea.",
    "pairs": [
      [
        "Procedural",
        "A sequence of steps and reusable functions"
      ],
      [
        "Object-oriented",
        "Entities with related state and methods"
      ],
      [
        "Functional",
        "Functions transform values, often without changing the original data"
      ],
      [
        "Declarative",
        "State the wanted result rather than every control step"
      ]
    ],
    "rule": "Match the organizing idea, not a language logo.",
    "why": "SQL asking for a result is declarative. File-processing functions in sequence are procedural. A Shift with methods is object-oriented.",
    "source": "Prof study notes, W9 p.5",
    "example": "One language may still support more than one of these.",
    "diagram": "paradigms",
    "pair": "procedural-functional",
    "priority": "high",
    "id": "w9-match-104",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "match",
    "prompt": "Match each application to the primary language in the notes.",
    "pairs": [
      [
        "Browser interaction",
        "JavaScript"
      ],
      [
        "Local CSV processing",
        "Python"
      ],
      [
        "Windows desktop kiosk",
        "C#"
      ],
      [
        "Native iPhone app",
        "Swift"
      ]
    ],
    "rule": "The language follows where that part of the app runs and which platform features it needs.",
    "why": "JavaScript responds to events and updates the page. Python reads CSV and repeats the workflow. C# uses the .NET desktop ecosystem. Swift uses Apple frameworks.",
    "source": "Prof study notes, W9 p.4",
    "example": "These are primary fits, not universal rules.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-match-105",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "match",
    "prompt": "Match each term to its meaning.",
    "pairs": [
      [
        "Attribute",
        "A piece of stored state, such as capacity"
      ],
      [
        "Method",
        "An action associated with the object, such as addVolunteer()"
      ],
      [
        "Invariant",
        "A rule that should always be true for a valid object"
      ],
      [
        "Instance",
        "One concrete object created from a class"
      ]
    ],
    "rule": "State, behaviour, the rule, and one example are four different ideas.",
    "why": "volunteer count <= capacity is an invariant. S24 is an instance. capacity is an attribute.",
    "source": "Programming languages study notes, section 5",
    "example": "A meaningful method uses or changes the object’s state.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-match-106",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "match",
    "prompt": "Match each item to its role in the web example.",
    "pairs": [
      [
        "HTML",
        "Webpage structure"
      ],
      [
        "CSS",
        "Presentation"
      ],
      [
        "JavaScript",
        "Browser behaviour"
      ],
      [
        "Compilers, interpreters, and runtimes",
        "Tools that help source code become a running application"
      ]
    ],
    "rule": "Structure, presentation, behaviour, and the tools that run code are different.",
    "why": "A complete application may use several languages. The tools’ exact route depends on the language and platform.",
    "source": "Prof study notes, W9 p.4",
    "example": "A click handler that updates the page is the JavaScript part.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-match-107",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "match",
    "prompt": "Match each concept to its example.",
    "pairs": [
      [
        "Variable or data",
        "capacity = 6"
      ],
      [
        "Condition",
        "Choose an action with a true/false test"
      ],
      [
        "Loop",
        "Repeat an operation for every shift or reading"
      ],
      [
        "Function or method",
        "Call availableSpots()"
      ]
    ],
    "rule": "A named value, a test, a repetition, and a named operation are the four ideas.",
    "why": "A collection, such as a list of readings, is the other concept in the same table.",
    "source": "Prof study notes, W9 p.4",
    "example": "An object keeps related state and behaviour for one entity.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-match-108",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "match",
    "prompt": "Match each example to the paradigm it illustrates.",
    "pairs": [
      [
        "A SQL query asking for a result",
        "Declarative"
      ],
      [
        "A sequence of file-processing functions",
        "Procedural"
      ],
      [
        "A Shift entity with capacity and availableSpots()",
        "Object-oriented"
      ],
      [
        "Functions that transform values without changing the original data",
        "Functional"
      ]
    ],
    "rule": "Match the example’s organization to the paradigm definition.",
    "why": "The professor’s notes give these four illustrations together.",
    "source": "Prof study notes, W9 p.5",
    "example": "Do not decide from the programming language’s name alone.",
    "diagram": "",
    "pair": "declarative-procedural",
    "priority": "high",
    "id": "w9-match-109",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "match",
    "prompt": "Match each language to the reason given in the notes.",
    "pairs": [
      [
        "JavaScript",
        "Respond to events and update the page"
      ],
      [
        "Python",
        "Read CSV files and repeat the workflow"
      ],
      [
        "C#",
        "Use the .NET desktop ecosystem"
      ],
      [
        "Swift",
        "Use Apple application frameworks"
      ]
    ],
    "rule": "The reason is the platform requirement, not a slogan.",
    "why": "If the task changes from a local script to a browser page, reconsider the language.",
    "source": "Prof study notes, W9 p.4",
    "example": "HTML and CSS complement JavaScript. They are not the behaviour.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-match-110",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "match",
    "prompt": "Match each Shift fact to its role.",
    "pairs": [
      [
        "capacity",
        "An attribute the sign-up rule needs"
      ],
      [
        "availableSpots()",
        "A method that uses capacity and the volunteer count"
      ],
      [
        "S24 with 4 volunteers",
        "One instance"
      ],
      [
        "volunteer count <= capacity",
        "The invariant"
      ]
    ],
    "rule": "The class describes the fields and operations. S24 is one object.",
    "why": "Favourite music is not an attribute this task needs.",
    "source": "Prof study notes, W9 p.5",
    "example": "availableSpots() on S24 returns 2 when capacity is 6.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-match-111",
    "subtopic": "domain-objects"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "What can happen when testing or release feedback reveals a problem?",
    "options": [
      "The team goes back to clarify requirements, redesign, or retest",
      "Testing is skipped next time",
      "SDLC steps can never repeat",
      "The project must start from zero with no previous learning"
    ],
    "answer": "The team goes back to clarify requirements, redesign, or retest",
    "rule": "Lifecycle activities can overlap and repeat when feedback exposes a missing requirement or a design problem.",
    "why": "Maintenance includes fixes and improvements after release, not only keeping a server on.",
    "source": "Prof study notes, W10 p.6",
    "example": "A pilot can send the team back to a requirement.",
    "diagram": "sdlc",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-112",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "mcq",
    "prompt": "Which is a quality requirement for the laptop-loan app?",
    "options": [
      "Accessible screens and protected student data",
      "Students can see available models",
      "Students can submit a request",
      "Staff can approve a request"
    ],
    "answer": "Accessible screens and protected student data",
    "rule": "A quality requirement constrains accessibility, privacy, responsiveness, or reliability.",
    "why": "Seeing availability, submitting a request, and staff approval are observable behaviour: functional requirements.",
    "source": "Software engineering lecture, slide 4",
    "example": "Both kinds should be verifiable.",
    "diagram": "",
    "pair": "functional-quality",
    "priority": "high",
    "id": "w10-mcq-113",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "Mapping the current spreadsheet workflow, missing data, and constraints belongs to which activity?",
    "options": [
      "Analysis",
      "Design",
      "Testing",
      "Maintenance"
    ],
    "answer": "Analysis",
    "rule": "Analysis asks what data, workflow, and constraints already exist.",
    "why": "Design asks how screens, records, and rules should work together. Do analysis before choosing the new structure.",
    "source": "Prof study notes, W10 p.6",
    "example": "If two spreadsheets disagree, find the authoritative source and the update procedure first.",
    "diagram": "",
    "pair": "analysis-design",
    "priority": "high",
    "id": "w10-mcq-114",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "'When zero laptops remain, the service rejects another request' is an example of a:",
    "options": [
      "Unit test",
      "Integration test",
      "User story",
      "Retrospective"
    ],
    "answer": "Unit test",
    "rule": "The lecture calls that single rejection rule a unit test.",
    "why": "Checking that the form and the stored inventory show the same count is the integration example.",
    "source": "Software engineering lecture, slide 6",
    "example": "A user story is “As a student, I want…”. A retrospective is about teamwork.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-115",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "Checking that the form and the stored inventory show the same visible count is a:",
    "options": [
      "Integration test",
      "Unit test",
      "Sprint Review",
      "Requirement only"
    ],
    "answer": "Integration test",
    "rule": "Integration checks cooperating parts and their combined result.",
    "why": "The unit example on the same slide is the zero-stock rejection by itself.",
    "source": "Software engineering lecture, slide 6",
    "example": "The form plus the inventory is more than one part.",
    "diagram": "",
    "pair": "unit-integration",
    "priority": "high",
    "id": "w10-mcq-116",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "After release, a bug is found. What do the slides say to do?",
    "options": [
      "Record it as a new backlog item and test the correction",
      "Mark the sprint Done anyway",
      "Delete the repository",
      "Ignore it until next year"
    ],
    "answer": "Record it as a new backlog item and test the correction",
    "rule": "Maintenance is correcting and improving the software, then retesting.",
    "why": "The lecture’s trace line is: record a bug as a new backlog item and test the correction.",
    "source": "Software engineering lecture, slide 7",
    "example": "“Maintenance” does not mean merely keeping a server on.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-117",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "What do both Waterfall and Agile still need?",
    "options": [
      "Analysis, design, tests, documentation, and release",
      "Only coding",
      "No testing",
      "No documentation"
    ],
    "answer": "Analysis, design, tests, documentation, and release",
    "rule": "The approaches differ in emphasis. Both still require design, testing, documentation, and release.",
    "why": "Waterfall emphasizes ordered phase deliverables when needs are relatively stable. Agile delivers small usable increments and adapts to feedback.",
    "source": "Prof study notes, W10 p.6",
    "example": "An iteration is a short cycle of planning, building, checking, and learning.",
    "diagram": "",
    "pair": "waterfall-agile",
    "priority": "high",
    "id": "w10-mcq-118",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "mcq",
    "prompt": "Given stock is 0, when the student opens the laptop page, then it shows Unavailable and blocks the request. This is a:",
    "options": [
      "Acceptance criterion",
      "User story",
      "Commit message",
      "Sprint Goal"
    ],
    "answer": "Acceptance criterion",
    "rule": "Acceptance criteria are checkable conditions. Given, When, Then is the shape used in the notes.",
    "why": "A user story is “As a [user], I want [capability] so that [benefit].”",
    "source": "Prof study notes, W10 p.6",
    "example": "The fully booked workshop that rejects another student and keeps the count unchanged is the same kind of criterion.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-119",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "Mid-sprint a stakeholder asks for a new cancellation feature. Who orders this new request?",
    "options": [
      "Product Owner",
      "Scrum Master",
      "The newest developer alone",
      "Whoever opens the pull request"
    ],
    "answer": "Product Owner",
    "rule": "A request to change feature priority or order belongs with the Product Owner.",
    "why": "The Product Owner maximizes product value and orders the Product Backlog.",
    "source": "Prof study notes, W10 p.7",
    "example": "Developers adjust implementation tasks. Delayed reviews as a teamwork issue belong in the Retrospective.",
    "diagram": "scrum",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-120",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "The calendar service the team depends on goes down. Who helps address this impediment?",
    "options": [
      "Scrum Master",
      "Product Owner, by rewriting the code",
      "No one; the sprint is cancelled automatically",
      "The pull-request author, by approving their own pull request"
    ],
    "answer": "Scrum Master",
    "rule": "The Scrum Master helps Scrum work and addresses impediments.",
    "why": "Developers adapt the sprint plan. The Product Owner orders product work. Do not mark the feature Done if its checks fail.",
    "source": "Software engineering study notes, section 8",
    "example": "Make the blocker visible. Protect the Sprint Goal.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-121",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "Which list names the three Scrum artifacts in the lecture?",
    "options": [
      "Product Backlog, Sprint Backlog, and Increment",
      "Sprint Planning, Daily Scrum, and Review",
      "Issues, branches, and pull requests",
      "Requirements, design, and test"
    ],
    "answer": "Product Backlog, Sprint Backlog, and Increment",
    "rule": "Those three are the artifacts. The Definition of Done is the quality state of an Increment.",
    "why": "Planning, the Daily Scrum, and the Review are events. Issues and pull requests are GitHub records.",
    "source": "Software engineering lecture, slide 13",
    "example": "A completed increment must be usable and meet the Definition of Done.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-122",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "What is in the Sprint Backlog?",
    "options": [
      "The Sprint Goal, the selected Product Backlog items, and the delivery plan",
      "Every idea anyone ever had",
      "Only finished work",
      "Only the list of team members"
    ],
    "answer": "The Sprint Goal, the selected Product Backlog items, and the delivery plan",
    "rule": "The Product Backlog is ordered possible product work. The Sprint Backlog is the selected slice plus the goal and the plan.",
    "why": "Developers plan the sprint work. The Product Owner orders the Product Backlog.",
    "source": "Prof study notes, W10 p.7",
    "example": "Stories for the pilot were the availability list and the request form, plus their tasks.",
    "diagram": "",
    "pair": "backlogs",
    "priority": "high",
    "id": "w10-mcq-123",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "mcq",
    "prompt": "When can a board item be marked Done?",
    "options": [
      "Only when its acceptance criteria and the Definition of Done are satisfied",
      "As soon as a branch is created",
      "As soon as a pull request is opened",
      "As soon as the first commit is made"
    ],
    "answer": "Only when its acceptance criteria and the Definition of Done are satisfied",
    "rule": "Opening a pull request does not mean the work is approved or Done.",
    "why": "Merging does not guarantee that every Project card automatically moves to Done. Verify the board.",
    "source": "Prof study notes, W10 p.7",
    "example": "A branch is a separate line of changes. A commit records a change. A pull request proposes combining them.",
    "diagram": "github",
    "pair": "pr-done",
    "priority": "high",
    "id": "w10-mcq-124",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "For the pilot sprint in the lecture, which stories were selected?",
    "options": [
      "See available models, and request a laptop",
      "All five stories",
      "Only the monthly export",
      "Staff approval, email, and export"
    ],
    "answer": "See available models, and request a laptop",
    "rule": "The Sprint Goal was that students can view and submit a laptop request in a pilot.",
    "why": "Staff approval, the email receipt, and the export stayed in the Product Backlog unless capacity allowed them.",
    "source": "Software engineering lecture, slides 15 and 16",
    "example": "The selected items plus the goal and the plan are the Sprint Backlog.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-125",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "mcq",
    "prompt": "In GitHub, what records a backlog item together with its acceptance criteria?",
    "options": [
      "An Issue",
      "A branch",
      "A merge",
      "A README by itself"
    ],
    "answer": "An Issue",
    "rule": "An Issue records the work and the acceptance criteria.",
    "why": "A branch is a separate line of changes. A merge combines changes into the target branch.",
    "source": "Prof study notes, W10 p.7",
    "example": "Link the real Issue from the pull request.",
    "diagram": "github",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-126",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "mcq",
    "prompt": "What does writing “Closes #1” in a pull request do, in these notes?",
    "options": [
      "It links the pull request to that Issue so the Issue can close when the pull request is merged",
      "It deletes the Issue immediately",
      "It closes the repository",
      "It approves the author’s own pull request"
    ],
    "answer": "It links the pull request to that Issue so the Issue can close when the pull request is merged",
    "rule": "A closing keyword can close the linked issue after the merge, under GitHub’s supported conditions.",
    "why": "The pull request author cannot approve their own pull request.",
    "source": "Software engineering study notes, section 7",
    "example": "After the merge, still verify issue closure and the board status.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-127",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "mcq",
    "prompt": "Who can approve a pull request, according to the study notes?",
    "options": [
      "A reviewer other than the pull request author",
      "Only the pull request author",
      "Nobody; pull requests merge with no review",
      "Only the Scrum Master"
    ],
    "answer": "A reviewer other than the pull request author",
    "rule": "The pull request author cannot approve their own pull request.",
    "why": "A reviewer may ask for more work. Address feedback before merging.",
    "source": "Software engineering study notes, section 7",
    "example": "Opening the pull request only proposes the change.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-128",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "What does a Product Owner not decide, in these notes?",
    "options": [
      "Exactly how the developers write the code",
      "The order of the Product Backlog",
      "How to maximize product value",
      "Whether a new feature request is ordered as product work"
    ],
    "answer": "Exactly how the developers write the code",
    "rule": "Developers decide how to build and manage their sprint work.",
    "why": "The Product Owner orders the Product Backlog and is accountable for product value.",
    "source": "Software engineering study notes, section 6",
    "example": "Adjusting implementation tasks belongs with Developers.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-129",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "What is the purpose of the Daily Scrum?",
    "options": [
      "Inspect progress toward the Sprint Goal and adapt the plan",
      "Order the Product Backlog",
      "Inspect teamwork and choose a process improvement",
      "Release the product to all users"
    ],
    "answer": "Inspect progress toward the Sprint Goal and adapt the plan",
    "rule": "The Daily Scrum is about progress toward the Sprint Goal.",
    "why": "The Retrospective inspects teamwork. The Sprint Review inspects the increment with stakeholders.",
    "source": "Prof study notes, W10 p.7",
    "example": "A blocker on inventory data becomes visible, and the plan adapts.",
    "diagram": "scrum",
    "pair": "review-retro",
    "priority": "high",
    "id": "w10-mcq-130",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "What does Waterfall emphasize?",
    "options": [
      "Ordered phase deliverables when needs are relatively stable",
      "Skipping design and testing",
      "No documentation",
      "Small increments with no release work"
    ],
    "answer": "Ordered phase deliverables when needs are relatively stable",
    "rule": "Waterfall emphasizes ordered phases when needs are relatively stable. Agile delivers small usable increments.",
    "why": "Both still require design, testing, documentation, and release.",
    "source": "Prof study notes, W10 p.6",
    "example": "Useful when phase sign-off matters and needs are relatively stable.",
    "diagram": "",
    "pair": "waterfall-agile",
    "priority": "high",
    "id": "w10-mcq-131",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "mcq",
    "prompt": "“Let a student cancel a reservation” is what kind of requirement?",
    "options": [
      "Functional requirement",
      "Quality requirement",
      "Deployment plan",
      "Retrospective note"
    ],
    "answer": "Functional requirement",
    "rule": "A functional requirement describes observable behaviour.",
    "why": "A quality requirement constrains accessibility, privacy, responsiveness, or reliability.",
    "source": "Prof study notes, W10 p.6",
    "example": "Both should be verifiable.",
    "diagram": "",
    "pair": "functional-quality",
    "priority": "high",
    "id": "w10-mcq-132",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "mcq",
    "prompt": "A quality requirement constrains things like:",
    "options": [
      "Accessibility, privacy, responsiveness, or reliability",
      "Which button label is the capability in a user story",
      "The name of a Git branch",
      "The order of Scrum events"
    ],
    "answer": "Accessibility, privacy, responsiveness, or reliability",
    "rule": "Quality requirements are constraints on how well the product must behave, and they should be verifiable.",
    "why": "Observable behaviour, such as cancelling a reservation, is functional.",
    "source": "Prof study notes, W10 p.6",
    "example": "An acceptance check can make a quality requirement verifiable too.",
    "diagram": "",
    "pair": "functional-quality",
    "priority": "high",
    "id": "w10-mcq-133",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "What is the Product Backlog?",
    "options": [
      "Ordered possible product work",
      "The Sprint Goal and the delivery plan only",
      "A list of finished increments",
      "The team’s retrospective notes"
    ],
    "answer": "Ordered possible product work",
    "rule": "The Product Backlog is ordered possible product work.",
    "why": "The Sprint Backlog contains the Sprint Goal, the selected items, and the delivery plan.",
    "source": "Prof study notes, W10 p.7",
    "example": "The Product Owner orders it.",
    "diagram": "",
    "pair": "backlogs",
    "priority": "high",
    "id": "w10-mcq-134",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "Two records disagree about the same data. What should the team do first?",
    "options": [
      "Investigate the authoritative source and the update procedure before choosing a new data structure",
      "Pick a new database immediately",
      "Start coding a fix with no look at the current process",
      "Delete the older record because it is older"
    ],
    "answer": "Investigate the authoritative source and the update procedure before choosing a new data structure",
    "rule": "Analysis comes before selecting a solution.",
    "why": "Analysis discovers what exists and what the system must respect. Design then selects a way to meet those needs.",
    "source": "Prof study notes, W10 p.6",
    "example": "Confirm assumptions with a real user before implementing.",
    "diagram": "",
    "pair": "analysis-design",
    "priority": "high",
    "id": "w10-mcq-135",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "mcq",
    "prompt": "Given a fully booked workshop, when another student tries to register, then the app rejects the request and keeps the count unchanged. This is:",
    "options": [
      "An acceptance criterion",
      "A user story",
      "A deployment step",
      "A retrospective note"
    ],
    "answer": "An acceptance criterion",
    "rule": "Given, When, Then states a checkable condition.",
    "why": "The story would name the user, the capability, and the benefit. This sentence names the condition and the observable result.",
    "source": "Prof study notes, W10 p.6",
    "example": "The count staying unchanged is part of the expected result.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-136",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "What happens in the Sprint Review?",
    "options": [
      "The increment is inspected with stakeholders and future product work is adapted",
      "The team discusses only how they worked together",
      "Developers must write the first line of code",
      "The Product Backlog is deleted"
    ],
    "answer": "The increment is inspected with stakeholders and future product work is adapted",
    "rule": "The Review is about the product. The Retrospective is about teamwork.",
    "why": "Students trying the availability screen and clarifying a confusing label is the loan-app illustration.",
    "source": "Prof study notes, W10 p.7",
    "example": "Choosing an earlier reviewer to reduce delayed reviews belongs in the Retrospective.",
    "diagram": "",
    "pair": "review-retro",
    "priority": "high",
    "id": "w10-mcq-137",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "mcq",
    "prompt": "A developer opens a pull request. What is true?",
    "options": [
      "It proposes combining changes; it does not mean the work is approved or Done",
      "The changes are already merged into main",
      "The work is now Done",
      "The Issue is automatically closed by opening the pull request"
    ],
    "answer": "It proposes combining changes; it does not mean the work is approved or Done",
    "rule": "A pull request is a proposal. Approval and Done are later gates.",
    "why": "Address feedback before merging. Afterwards, verify Issue closure and the board.",
    "source": "Prof study notes, W10 p.7",
    "example": "The author cannot approve their own pull request.",
    "diagram": "github",
    "pair": "pr-done",
    "priority": "high",
    "id": "w10-mcq-138",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "How does Agile deliver work, in the professor’s notes?",
    "options": [
      "In small usable increments that adapt to feedback",
      "In one delivery with no feedback",
      "Without design",
      "Without testing"
    ],
    "answer": "In small usable increments that adapt to feedback",
    "rule": "Agile delivers small usable increments and adapts to feedback.",
    "why": "Waterfall emphasizes ordered phase deliverables when needs are relatively stable. Both still need design, testing, documentation, and release.",
    "source": "Prof study notes, W10 p.6",
    "example": "One loan-app increment can show availability. Another can accept a request.",
    "diagram": "",
    "pair": "waterfall-agile",
    "priority": "high",
    "id": "w10-mcq-139",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "mcq",
    "prompt": "After a merge, what should you still do?",
    "options": [
      "Verify Issue closure and the board status",
      "Assume every Project card moved to Done",
      "Delete the main branch",
      "Open a second pull request that repeats the same change with no reason"
    ],
    "answer": "Verify Issue closure and the board status",
    "rule": "Merging does not guarantee that every Project card automatically moves to Done.",
    "why": "Delete the merged feature branch if that is appropriate. Do not delete main as the cleanup step.",
    "source": "Prof study notes, W10 p.7",
    "example": "Done still requires the acceptance criteria and the Definition of Done.",
    "diagram": "github",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-140",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "mcq",
    "prompt": "Which line follows the user-story pattern?",
    "options": [
      "As a student, I want to see available laptops so I can choose one",
      "Create the database by Friday",
      "Given stock is 0, then the page shows Unavailable",
      "Merge the pull request"
    ],
    "answer": "As a student, I want to see available laptops so I can choose one",
    "rule": "The pattern is “As a [user], I want [capability] so that [benefit].”",
    "why": "“Create the database by Friday” hides the user value. Given/When/Then is an acceptance criterion, not the story pattern.",
    "source": "Software engineering study notes, section 5",
    "example": "Stories invite conversation. Acceptance criteria guide tests.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-141",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "What does maintenance include?",
    "options": [
      "Fixes and improvements after release, then retesting",
      "Only keeping a server switched on",
      "Skipping tests because the software shipped",
      "Deleting the Product Backlog"
    ],
    "answer": "Fixes and improvements after release, then retesting",
    "rule": "Maintenance is caring for the software as needs change, including corrections and improvements.",
    "why": "The study notes say maintenance does not mean merely keeping a server on.",
    "source": "Software engineering study notes, section 2",
    "example": "Record a bug as a new backlog item and test the correction.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-142",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "Scrum is described as what?",
    "options": [
      "One framework for complex product work; Agile is a family of approaches",
      "The only way to write GitHub issues",
      "A replacement for testing",
      "A kind of pull request"
    ],
    "answer": "One framework for complex product work; Agile is a family of approaches",
    "rule": "Agile is the family. Scrum is one framework. GitHub is a tool Scrum does not require.",
    "why": "The three accountabilities are Product Owner, Scrum Master, and Developers.",
    "source": "Software engineering study notes, section 4",
    "example": "A tester or designer can contribute inside a Scrum Team. Job titles do not change the accountabilities.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-143",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "mcq",
    "prompt": "What is a commit?",
    "options": [
      "A recorded change",
      "A proposal to combine branches",
      "The act of combining branches",
      "A separate line of changes"
    ],
    "answer": "A recorded change",
    "rule": "A branch is a separate line of changes. A pull request proposes combining them. A merge combines them.",
    "why": "Creating a commit does not mean the story is Done.",
    "source": "Prof study notes, W10 p.7",
    "example": "Use a descriptive commit message, such as the lecture’s “Show available laptop models.”",
    "diagram": "github",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-144",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "Which question belongs to deployment?",
    "options": [
      "How does a tested version reach users?",
      "How is the planned behaviour built in code?",
      "Who has a difficulty, and what outcome matters?",
      "What fixes are needed after release?"
    ],
    "answer": "How does a tested version reach users?",
    "rule": "Deployment is how a tested version reaches users.",
    "why": "Implementation is building the behaviour. Problem identification names who has the difficulty. Maintenance is the care after release.",
    "source": "Prof study notes, W10 p.6",
    "example": "The loan example releases a small pilot with monitoring and support.",
    "diagram": "sdlc",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-145",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "Where do delayed code reviews, treated as a teamwork problem, belong?",
    "options": [
      "The Retrospective",
      "The Product Backlog order",
      "The Sprint Review’s product demo only",
      "A pull request approval by the author"
    ],
    "answer": "The Retrospective",
    "rule": "The Retrospective inspects teamwork and chooses a process improvement.",
    "why": "The notes’ example is assigning a reviewer earlier to reduce delayed reviews.",
    "source": "Prof study notes, W10 p.7",
    "example": "The Sprint Review would be the place to inspect the increment with stakeholders.",
    "diagram": "",
    "pair": "review-retro",
    "priority": "high",
    "id": "w10-mcq-146",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "mcq",
    "prompt": "Which activity’s main question is “What behaviour and quality does the product need?”",
    "options": [
      "Requirements",
      "Problem identification",
      "Analysis",
      "Implementation"
    ],
    "answer": "Requirements",
    "rule": "Requirements ask what behaviour and quality the product needs.",
    "why": "Problem identification asks who has a difficulty and what outcome matters. Analysis asks what already exists.",
    "source": "Prof study notes, W10 p.6",
    "example": "Functional behaviour and quality constraints are both part of that question.",
    "diagram": "",
    "pair": "functional-quality",
    "priority": "high",
    "id": "w10-mcq-147",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "order",
    "prompt": "Put the first four lifecycle activities in order.",
    "items": [
      "Problem identification",
      "Requirements",
      "Analysis",
      "Design"
    ],
    "rule": "You name the problem and the needed behaviour before you study what exists, and you design after that.",
    "why": "Implementation, testing, deployment, and maintenance follow these four.",
    "source": "Prof study notes, W10 p.6",
    "example": "If records disagree, analysis of the authoritative source comes before a new data structure.",
    "diagram": "sdlc",
    "pair": "analysis-design",
    "priority": "high",
    "id": "w10-order-148",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "order",
    "prompt": "Put the last four lifecycle activities in order.",
    "items": [
      "Implementation",
      "Testing",
      "Deployment",
      "Maintenance"
    ],
    "rule": "You build the planned behaviour, check it, get a tested version to users, then care for it.",
    "why": "Testing asks whether behaviour meets acceptance and quality criteria. Maintenance includes fixes and improvements after release.",
    "source": "Prof study notes, W10 p.6",
    "example": "Feedback can send the team back to an earlier activity.",
    "diagram": "sdlc",
    "pair": "",
    "priority": "high",
    "id": "w10-order-149",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "order",
    "prompt": "Put the Scrum events in sprint order.",
    "items": [
      "Sprint Planning",
      "Daily Scrum",
      "Sprint Review",
      "Retrospective"
    ],
    "rule": "Planning sets the goal and the work. The Daily Scrum inspects progress during the sprint. The Review inspects the increment. The Retrospective improves the process.",
    "why": "The Daily Scrum can happen many times. In the order of the sprint it sits between Planning and the Review.",
    "source": "Prof study notes, W10 p.7",
    "example": "The Review is the product. The Retrospective is teamwork.",
    "diagram": "scrum",
    "pair": "review-retro",
    "priority": "high",
    "id": "w10-order-150",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "order",
    "prompt": "Put these GitHub steps in order.",
    "items": [
      "Create a feature branch from main",
      "Edit and commit",
      "Open a pull request linked to the Issue and request review",
      "Address feedback, then merge"
    ],
    "rule": "The branch has to exist before the commit on it, and the pull request proposes that commit before review and merge.",
    "why": "An Issue that records the work comes before the branch in the full flow. Opening the pull request is not approval or Done.",
    "source": "Prof study notes, W10 p.7",
    "example": "After the merge, verify Issue closure and the board, and delete the merged branch if appropriate.",
    "diagram": "github",
    "pair": "pr-done",
    "priority": "high",
    "id": "w10-order-151",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "order",
    "prompt": "Put the laptop-loan increments in the lecture’s order.",
    "items": [
      "Show which laptop models are available",
      "Allow students to request an available laptop",
      "Add staff confirmation and clearer error messages",
      "Use the pilot feedback to reorder later work"
    ],
    "rule": "Each increment builds on a usable earlier one, and feedback then changes what comes next.",
    "why": "The lecture’s three iterations are availability, then requests, then staff confirmation and clearer errors. Learning from the pilot reorders later work.",
    "source": "Software engineering lecture, slide 10",
    "example": "Each completed increment should be usable and meet the quality standard.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-order-152",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "order",
    "prompt": "Put the board moments in the order work moves.",
    "items": [
      "Todo: selected, not started",
      "In Progress: work has started",
      "In Review: a pull request is waiting for review",
      "Done: acceptance criteria and the Definition of Done are met"
    ],
    "rule": "The board should show the real state. Done is the quality gate, not the moment a branch is created.",
    "why": "Moving a card is not a substitute for testing.",
    "source": "Software engineering study notes, section 7",
    "example": "The lecture moves the availability story to In Progress when coding begins.",
    "diagram": "github",
    "pair": "",
    "priority": "high",
    "id": "w10-order-153",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "order",
    "prompt": "A new request arrives and a dependency fails. Put the responses in the order the notes separate them.",
    "items": [
      "Make the blocker visible",
      "Let the Scrum Master help address the impediment",
      "Let the Product Owner order the new request",
      "Let Developers adjust the plan while protecting the Sprint Goal"
    ],
    "rule": "The impediment, the product order, and the implementation plan are different accountabilities.",
    "why": "Do not mark a feature Done if its checks fail.",
    "source": "Software engineering study notes, section 8",
    "example": "The room-booking scenario uses a down calendar service and a new cancellation request.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-order-154",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "order",
    "prompt": "Put the work of turning a request into something testable in order.",
    "items": [
      "Name the user and the outcome",
      "Write the story: As a user, I want a capability so that a benefit",
      "Write a Given, When, Then acceptance criterion",
      "Check that criterion with a test"
    ],
    "rule": "The criterion makes the story checkable, and the test uses that criterion.",
    "why": "Stories invite conversation. Acceptance criteria guide tests.",
    "source": "Software engineering study notes, section 5",
    "example": "Avoid a story such as “Create the database by Friday” when it hides the user value.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-order-155",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "match",
    "prompt": "Match each GitHub term to its meaning.",
    "pairs": [
      [
        "Branch",
        "A separate line of changes"
      ],
      [
        "Commit",
        "A recorded change"
      ],
      [
        "Pull request",
        "A proposal to combine changes, with review and checks"
      ],
      [
        "Merge",
        "Combine the changes into the target branch"
      ]
    ],
    "rule": "A proposal is not the merge, and none of these words means Done by itself.",
    "why": "Opening a pull request does not approve the work. The author cannot approve their own pull request.",
    "source": "Prof study notes, W10 p.7",
    "example": "Verify the board after the merge.",
    "diagram": "github",
    "pair": "pr-done",
    "priority": "high",
    "id": "w10-match-156",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "match",
    "prompt": "Match each accountability to its responsibility.",
    "pairs": [
      [
        "Product Owner",
        "Maximize product value and order the Product Backlog"
      ],
      [
        "Scrum Master",
        "Help Scrum work and address impediments"
      ],
      [
        "Developers",
        "Plan sprint work and create a usable increment"
      ],
      [
        "Definition of Done",
        "The shared quality state an increment must meet"
      ]
    ],
    "rule": "Value and order, impediments, the increment, and the quality bar are four different ideas.",
    "why": "A job title such as tester does not replace these accountabilities.",
    "source": "Prof study notes, W10 p.7",
    "example": "Mark Done only when acceptance criteria and the Definition of Done are satisfied.",
    "diagram": "scrum",
    "pair": "",
    "priority": "high",
    "id": "w10-match-157",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "match",
    "prompt": "Match each event to its purpose.",
    "pairs": [
      [
        "Sprint Planning",
        "Decide why the sprint matters, what to select, and how to deliver"
      ],
      [
        "Daily Scrum",
        "Inspect progress toward the Sprint Goal and adapt the plan"
      ],
      [
        "Sprint Review",
        "Inspect the increment with stakeholders and adapt future product work"
      ],
      [
        "Retrospective",
        "Inspect teamwork and choose a process improvement"
      ]
    ],
    "rule": "The Review is the product. The Retrospective is how the team works.",
    "why": "Planning produces the Sprint Goal, the selected items, and the plan.",
    "source": "Prof study notes, W10 p.7",
    "example": "Discussing delayed reviews belongs in the Retrospective.",
    "diagram": "scrum",
    "pair": "review-retro",
    "priority": "high",
    "id": "w10-match-158",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "match",
    "prompt": "Match each later lifecycle activity to its main question.",
    "pairs": [
      [
        "Implementation",
        "How is the planned behaviour built in code?"
      ],
      [
        "Testing",
        "Does behaviour meet acceptance and quality criteria?"
      ],
      [
        "Deployment",
        "How does a tested version reach users?"
      ],
      [
        "Maintenance",
        "What fixes and improvements are needed after release?"
      ]
    ],
    "rule": "Build, check, release, and care are four different questions.",
    "why": "The first four activities are problem identification, requirements, analysis, and design.",
    "source": "Prof study notes, W10 p.6",
    "example": "Maintenance is not “only keep the server on.”",
    "diagram": "sdlc",
    "pair": "",
    "priority": "high",
    "id": "w10-match-159",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "match",
    "prompt": "Match each earlier lifecycle activity to its main question.",
    "pairs": [
      [
        "Problem identification",
        "Who has a difficulty, and what outcome matters?"
      ],
      [
        "Requirements",
        "What behaviour and quality does the product need?"
      ],
      [
        "Analysis",
        "What data, workflow, and constraints already exist?"
      ],
      [
        "Design",
        "How should screens, records, and rules work together?"
      ]
    ],
    "rule": "Analysis discovers what exists. Design selects a way to meet the need.",
    "why": "If records disagree, investigate the authoritative source before the new structure.",
    "source": "Prof study notes, W10 p.6",
    "example": "Requirements include both behaviour and quality.",
    "diagram": "",
    "pair": "analysis-design",
    "priority": "high",
    "id": "w10-match-160",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "match",
    "prompt": "Match each situation to where it belongs.",
    "pairs": [
      [
        "A request to change feature priority",
        "Product Owner"
      ],
      [
        "Adjusting implementation tasks",
        "Developers"
      ],
      [
        "Discussing delayed reviews as a teamwork issue",
        "Retrospective"
      ],
      [
        "Inspecting progress toward the Sprint Goal",
        "Daily Scrum"
      ]
    ],
    "rule": "Product order, implementation, teamwork, and sprint progress are different.",
    "why": "The Scrum Master is the accountability for impediments, which is not one of these four prompts.",
    "source": "Prof study notes, W10 p.7",
    "example": "Do not give the priority change to whoever is free to code.",
    "diagram": "scrum",
    "pair": "",
    "priority": "high",
    "id": "w10-match-161",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "match",
    "prompt": "Match each sentence to what it is.",
    "pairs": [
      [
        "As a student, I want to see available laptops so I can choose one",
        "User story"
      ],
      [
        "Given stock is 0, when the page opens, then it shows Unavailable",
        "Acceptance criterion"
      ],
      [
        "Students can submit a request",
        "Functional requirement"
      ],
      [
        "Protected student data",
        "Quality requirement"
      ]
    ],
    "rule": "A story names a user outcome. A criterion is checkable. Behaviour and quality are different requirements.",
    "why": "Quality examples in the notes include accessibility, privacy, responsiveness, and reliability.",
    "source": "Prof study notes, W10 p.6",
    "example": "Both the functional and the quality requirement should be verifiable.",
    "diagram": "",
    "pair": "functional-quality",
    "priority": "high",
    "id": "w10-match-162",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "match",
    "prompt": "Match each board column to the moment it is used.",
    "pairs": [
      [
        "Todo",
        "Work selected but not started"
      ],
      [
        "In Progress",
        "Work has started"
      ],
      [
        "In Review",
        "A pull request is waiting for review"
      ],
      [
        "Done",
        "The Definition of Done is met"
      ]
    ],
    "rule": "The column should match reality. Opening a branch is not Done.",
    "why": "Project statuses are updated by the team. A merge does not universally move every card to Done.",
    "source": "Software engineering study notes, section 7",
    "example": "The lecture moves the availability issue to In Progress when work starts.",
    "diagram": "github",
    "pair": "",
    "priority": "high",
    "id": "w10-match-163",
    "subtopic": "github"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "What happens on a rejected charger request?",
    "options": [
      "A reason is returned; no loan is created and the charger state does not change",
      "A loan is created but marked rejected",
      "The charger is set to On Loan anyway",
      "The battery is reset to 0"
    ],
    "answer": "A reason is returned; no loan is created and the charger state does not change",
    "rule": "A failed request changes no stored state.",
    "why": "Approve only if the charger is Available and the battery is at least 50%. Success creates a loan and marks the charger On Loan.",
    "source": "OOP study notes, section 1",
    "example": "C13 at 20% is rejected. C12 already On Loan is rejected.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-164",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "What is an algorithm?",
    "options": [
      "A finite, ordered set of steps that transforms inputs into an outcome",
      "A programming language",
      "A picture of the screens",
      "A list of bugs"
    ],
    "answer": "A finite, ordered set of steps that transforms inputs into an outcome",
    "rule": "An algorithm is a finite ordered procedure.",
    "why": "Pseudocode describes the logic without committing to one language’s syntax. Source code implements the plan.",
    "source": "Prof study notes, W11 p.8",
    "example": "The charger steps find the charger, check the conditions, and only then change state.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-165",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "What is pseudocode?",
    "options": [
      "A readable plan of the logic that is not bound to one language",
      "Code that the notes say runs by itself",
      "A database table",
      "A passed test"
    ],
    "answer": "A readable plan of the logic that is not bound to one language",
    "rule": "Pseudocode describes the logic without a language’s syntax. It does not run by itself.",
    "why": "Source code is the implementation. A diagram or pseudocode does not run by itself.",
    "source": "OOP study notes, section 2",
    "example": "The plan can say IF both conditions pass THEN approve ELSE reject.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-166",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "Which statement about pseudocode is correct?",
    "options": [
      "It does not run by itself; source code implements it",
      "It runs faster than source code",
      "It is a Python-only feature",
      "It replaces testing"
    ],
    "answer": "It does not run by itself; source code implements it",
    "rule": "Pseudocode is a plan. Source code is what implements that plan in a language.",
    "why": "Testing compares observed behaviour with the requirement.",
    "source": "OOP study notes, section 2",
    "example": "The design may need revision when a test reveals a missing rule.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-167",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "What is the safe order in the charger algorithm?",
    "options": [
      "Check all preconditions before changing stored state",
      "Change the state first, then check",
      "Create the loan, then check the battery",
      "Skip checks when the student is in a hurry"
    ],
    "answer": "Check all preconditions before changing stored state",
    "rule": "No loan or charger change occurs before all checks pass.",
    "why": "Both conditions must hold: Available, and battery at least 50%.",
    "source": "OOP study notes, section 3",
    "example": "A rejection preserves the initial stored state.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-168",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "C13 is Available with 20% battery. What happens?",
    "options": [
      "Reject; no loan and no status change",
      "Approve, because a charger exists",
      "Approve but shorten the loan",
      "Set the status to On Loan only"
    ],
    "answer": "Reject; no loan and no status change",
    "rule": "20% is below 50%, so the battery condition fails.",
    "why": "Failure creates no loan and changes no charger state.",
    "source": "OOP study notes, section 3",
    "example": "C14 at exactly 50% is approved, because “at least” includes 50.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-169",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "C12 has 80% battery but is already On Loan. What happens?",
    "options": [
      "Reject; no new active loan",
      "Approve a second loan because the battery is high",
      "Approve and cancel the first loan",
      "Set the battery to 50%"
    ],
    "answer": "Reject; no new active loan",
    "rule": "Availability fails. One charger cannot have two active loans.",
    "why": "A high battery does not override the On Loan status.",
    "source": "OOP study notes, section 3",
    "example": "The invariant is no charger has more than one active loan.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-170",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "In the charger model, “battery is 80%” is:",
    "options": [
      "A value of an attribute, not a separate object",
      "A separate class called Battery",
      "A method",
      "A test case"
    ],
    "answer": "A value of an attribute, not a separate object",
    "rule": "Battery percentage is an attribute of the charger in this model.",
    "why": "Charger is the class. C12 is an object. batteryPercent is an attribute. isReady() or loanOut() is a method.",
    "source": "OOP study notes, section 4",
    "example": "Start time and due time are also attributes, not domain objects, in this small model.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-171",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "Why is there no separate Student class in the small charger model?",
    "options": [
      "studentId can be stored on the loan unless a requirement needs student state or behaviour",
      "Students are not allowed to borrow chargers",
      "Student is a method name",
      "Every model must avoid people"
    ],
    "answer": "studentId can be stored on the loan unless a requirement needs student state or behaviour",
    "rule": "A separate class is justified when the noun needs its own state or behaviour.",
    "why": "Underline nouns, then keep those with identity, state, lifecycle, or behaviour.",
    "source": "OOP study notes, section 4",
    "example": "Charger and Loan are the domain classes in this example.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-172",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "How do you decide which nouns become classes?",
    "options": [
      "Ask which nouns have identity, state, lifecycle, or behaviour",
      "Make every noun a class",
      "Only verbs become classes",
      "Pick the longest nouns"
    ],
    "answer": "Ask which nouns have identity, state, lifecycle, or behaviour",
    "rule": "Battery percentage and due time stay attributes in this model.",
    "why": "Charger and Loan have records of their own. A student id can be a field.",
    "source": "OOP study notes, section 4",
    "example": "The same noun test is used for Shift and Sensor in the languages notes.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-173",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "Does an underscore at the start of a Python field name enforce privacy?",
    "options": [
      "No. A naming convention alone does not enforce privacy",
      "Yes. It makes the field fully private in every language",
      "Yes, but only inside a loop",
      "It deletes the field"
    ],
    "answer": "No. A naming convention alone does not enforce privacy",
    "rule": "Encapsulation is grouping state with the operations that control it, not a punctuation mark.",
    "why": "Access control differs by language. The notes say an underscore is not, by itself, enforced privacy.",
    "source": "OOP study notes, section 5",
    "example": "loanOut() should check the rules before it changes status.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w11-mcq-174",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "Which relationship is correct for chargers and loans?",
    "options": [
      "One charger can appear in many historical loans, but only one active loan at a time",
      "One charger can have many active loans",
      "A loan holds many chargers at once in this model",
      "Chargers and loans are unrelated"
    ],
    "answer": "One charger can appear in many historical loans, but only one active loan at a time",
    "rule": "History does not justify a second simultaneous loan.",
    "why": "The loan stores the charger id. Create the loan and update the charger together after validation.",
    "source": "OOP lecture, slide 12",
    "example": "The museum guide has the same shape: many past records, at most one active lending record.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-175",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "Which list gives the four parts of a test case?",
    "options": [
      "Initial state, input, expected outcome, and observed outcome",
      "Class, object, method, and attribute",
      "Issue, branch, commit, and merge",
      "Plan, inspect, improve, and release"
    ],
    "answer": "Initial state, input, expected outcome, and observed outcome",
    "rule": "A test case records the start, the input, what you expected, and what you observed.",
    "why": "Write the expected result before you run the test.",
    "source": "Prof study notes, W11 p.9",
    "example": "A defect is a mismatch with the agreed requirement.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-176",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "What is a defect?",
    "options": [
      "Observed behaviour that violates the agreed requirement",
      "Any test that passes",
      "A new feature request",
      "A kind of class"
    ],
    "answer": "Observed behaviour that violates the agreed requirement",
    "rule": "A defect is a mismatch with the agreed requirement, not merely a surprise.",
    "why": "After a repair, repeat the case that exposed the defect. That repeat is a regression test.",
    "source": "OOP study notes, section 6",
    "example": "Passing selected tests is evidence for those cases, not proof of every behaviour.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-177",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "What does testing give you?",
    "options": [
      "Evidence for the cases you exercised, not proof that every behaviour is correct",
      "Proof that all behaviours are correct",
      "A guarantee there are no defects",
      "Nothing, because expected results are optional"
    ],
    "answer": "Evidence for the cases you exercised, not proof that every behaviour is correct",
    "rule": "Testing does not prove every possible behaviour.",
    "why": "Record initial state, input, expected outcome, and observed outcome.",
    "source": "OOP study notes, section 6",
    "example": "A boundary case and an integration case reveal different things.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-178",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "mcq",
    "prompt": "Why does Campus Cart recheck stock at checkout?",
    "options": [
      "Stock can change after an item was added to the cart",
      "Because adding an item already reserved the stock",
      "Because the price is always zero",
      "To skip the Order"
    ],
    "answer": "Stock can change after an item was added to the cart",
    "rule": "Adding an item checks quantity and current stock but does not reserve stock.",
    "why": "An earlier check does not guarantee that checkout can succeed.",
    "source": "OOP study notes, section 7",
    "example": "The stationery request uses the same rule: check quantity, do not reserve, revalidate at completion.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-179",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "mcq",
    "prompt": "Why does an OrderLine store the unit price at purchase time?",
    "options": [
      "So a later catalogue price change does not silently change the old order",
      "Because Product has no price",
      "To reserve stock",
      "So the cart can be deleted"
    ],
    "answer": "So a later catalogue price change does not silently change the old order",
    "rule": "The purchase keeps the historical price. The catalogue keeps the current price.",
    "why": "Three folders at CAD 4 remain CAD 4 each, CAD 12 total, after the catalogue becomes CAD 5.",
    "source": "Prof study notes, W11 p.10",
    "example": "Ask which object owns the present price and which record must keep the earlier price.",
    "diagram": "price",
    "pair": "current-historical",
    "priority": "high",
    "id": "w11-mcq-180",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "mcq",
    "prompt": "In Campus Cart, what is true about Product stock?",
    "options": [
      "It is never negative",
      "It can go negative after a failed checkout",
      "It is reserved when you add to the cart",
      "It is stored only on the cart line"
    ],
    "answer": "It is never negative",
    "rule": "Stock quantity is never negative.",
    "why": "A failed checkout creates no Order and changes no stock.",
    "source": "OOP study notes, section 7",
    "example": "CartLine quantity must be positive.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-181",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "mcq",
    "prompt": "Which is out of scope in the Campus Cart case?",
    "options": [
      "Payment and delivery",
      "Stock checks",
      "Cart line quantities",
      "Creating an Order on success"
    ],
    "answer": "Payment and delivery",
    "rule": "The notes put payment and delivery out of scope.",
    "why": "In scope: product, cart, stock recheck, order, and the price at purchase.",
    "source": "OOP study notes, section 7",
    "example": "Do not invent a payment rule for this case.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-182",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "When should you write a test case’s expected result?",
    "options": [
      "Before running the test",
      "After seeing the observed result",
      "Only if the test fails",
      "Never"
    ],
    "answer": "Before running the test",
    "rule": "Write the expected result before you run the case.",
    "why": "Then record the observed outcome and compare.",
    "source": "Prof study notes, W11 p.9",
    "example": "Changing the expected result to match a surprise hides a defect.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-183",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "Audio guide M8 has many past lending records, and one loan is still active. A second loan is requested. What is true?",
    "options": [
      "A history of valid past use does not justify a second simultaneous loan",
      "Past records allow two active loans",
      "The request is approved whenever the charge is high",
      "The oldest record is deleted to make room"
    ],
    "answer": "A history of valid past use does not justify a second simultaneous loan",
    "rule": "One guide may have many past lending records and at most one active record.",
    "why": "If M8 is already In Use, the same charge does not permit another active lending record.",
    "source": "Prof study notes, W11 p.9",
    "example": "Identify the failed condition before you predict a state change.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-184",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "A museum lending request fails a condition. What changes?",
    "options": [
      "Neither the lending record nor the guide",
      "A lending record is created and marked failed",
      "The guide changes to In Use",
      "The charge is set to 60%"
    ],
    "answer": "Neither the lending record nor the guide",
    "rule": "A failed request changes neither record nor guide.",
    "why": "A rejection should preserve the initial stored state.",
    "source": "Prof study notes, W11 p.8",
    "example": "Success creates a LendingRecord and sets the guide to In Use together.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-185",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "While testing the 60% charge threshold, what should you do with the other conditions?",
    "options": [
      "Keep them valid, so only the threshold decides the result",
      "Make all of them fail at the same time",
      "Ignore availability",
      "Change them randomly"
    ],
    "answer": "Keep them valid, so only the threshold decides the result",
    "rule": "Isolate the condition you are testing.",
    "why": "Compare 59%, 60%, and a clearly sufficient value. Then vary availability separately.",
    "source": "Prof study notes, W11 p.8",
    "example": "59 fails the charge rule. 60 meets “at least 60%” if the guide is available.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-186",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "Which values best test the museum’s 60% threshold?",
    "options": [
      "59%, 60%, and a clearly sufficient value such as 68%",
      "Only 100%",
      "10%, 20%, and 30% only",
      "60% and nothing else"
    ],
    "answer": "59%, 60%, and a clearly sufficient value such as 68%",
    "rule": "Test just below the limit, on the limit, and clearly above it.",
    "why": "The charger case uses the same idea at 50%: 49% rejects, 50% and 80% can approve when the charger is available.",
    "source": "Prof study notes, W11 p.8",
    "example": "Keep availability valid while you test the charge numbers.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-187",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "mcq",
    "prompt": "Adding an item to a stationery request does what to stock?",
    "options": [
      "Checks the available quantity but reserves nothing",
      "Reduces stock immediately",
      "Reserves the stock until completion",
      "Creates a Purchase"
    ],
    "answer": "Checks the available quantity but reserves nothing",
    "rule": "An earlier check does not reserve the items.",
    "why": "Stock can change before completion, so the whole request is checked again.",
    "source": "Prof study notes, W11 p.10",
    "example": "Completion is all-or-nothing.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-188",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "mcq",
    "prompt": "In the stationery system, which object owns the current catalogue price?",
    "options": [
      "SupplyItem",
      "Purchase",
      "PurchaseEntry",
      "RequestEntry"
    ],
    "answer": "SupplyItem",
    "rule": "SupplyItem holds the current price and stock. PurchaseEntry holds the unit price at completion.",
    "why": "The current catalogue can become CAD 5 while a completed purchase still shows CAD 4.",
    "source": "Prof study notes, W11 p.10",
    "example": "RequestEntry holds an item reference and a positive quantity. It is not the historical price.",
    "diagram": "price",
    "pair": "current-historical",
    "priority": "high",
    "id": "w11-mcq-189",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "mcq",
    "prompt": "A purchase recorded 3 folders at CAD 4 each. The catalogue later becomes CAD 5. What does the completed purchase show?",
    "options": [
      "Still CAD 4 per folder, CAD 12 total",
      "CAD 5 per folder, CAD 15 total",
      "CAD 4.50 per folder",
      "The purchase is deleted"
    ],
    "answer": "Still CAD 4 per folder, CAD 12 total",
    "rule": "The purchase keeps the price at completion.",
    "why": "3 times CAD 4 is CAD 12. The later catalogue price does not rewrite that record.",
    "source": "Prof study notes, W11 p.10",
    "example": "The same idea applies to the quantity originally purchased: the historical record keeps it.",
    "diagram": "price",
    "pair": "current-historical",
    "priority": "high",
    "id": "w11-mcq-190",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "Guide M8 is available at 68% charge. The rule needs availability and at least 60%. What happens?",
    "options": [
      "A LendingRecord is created and M8 changes to In Use",
      "Rejected, because 68% is below 60%",
      "Approved, but M8 stays Available",
      "Rejected because M8 might have past records"
    ],
    "answer": "A LendingRecord is created and M8 changes to In Use",
    "rule": "Both conditions hold, so the successful changes are applied together.",
    "why": "68% is above 60%, and the guide is available. Past records do not block a new loan when none is active.",
    "source": "Prof study notes, W11 p.8",
    "example": "If M8 were already In Use, the same 68% would not allow another active record.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-191",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "M8 is already In Use at 68% charge. Another request arrives. What happens?",
    "options": [
      "Rejected; no second active lending record and no change",
      "Approved, because 68% is above 60%",
      "Approved, and the old record is closed automatically",
      "Rejected, and M8 becomes Available"
    ],
    "answer": "Rejected; no second active lending record and no change",
    "rule": "Availability fails. Charge is not the deciding rule in this start state.",
    "why": "Write the start state first: already In Use. Then apply every condition.",
    "source": "Prof study notes, W11 p.8",
    "example": "A rejection preserves the initial stored state.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-192",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "Which statement describes encapsulation in the museum example?",
    "options": [
      "The lending operation enforces availability and charge before it changes status",
      "Any code may set the status with no check",
      "The guide’s sticker colour must be stored",
      "Every class must be in one file"
    ],
    "answer": "The lending operation enforces availability and charge before it changes status",
    "rule": "Encapsulation groups state with the operations that control valid changes.",
    "why": "Abstraction is the separate choice to keep guide id, charge, and status, and to leave out a decorative sticker unless a requirement uses it.",
    "source": "Prof study notes, W11 p.9",
    "example": "The invariant is that one resource cannot have two active lending records.",
    "diagram": "",
    "pair": "encapsulation-abstraction",
    "priority": "high",
    "id": "w11-mcq-193",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "A guide has a decorative sticker. Should this lending model store it?",
    "options": [
      "No, unless a requirement uses it",
      "Yes, every visible detail must be stored",
      "Yes, because it is an invariant",
      "Only as a method called sticker()"
    ],
    "answer": "No, unless a requirement uses it",
    "rule": "Abstraction selects information relevant to the task.",
    "why": "Guide id, charge, and status matter. A sticker does not, unless a requirement uses it.",
    "source": "Prof study notes, W11 p.9",
    "example": "The charger notes omit sticker colour and desk-drawer location for the same reason.",
    "diagram": "",
    "pair": "encapsulation-abstraction",
    "priority": "high",
    "id": "w11-mcq-194",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "mcq",
    "prompt": "At stationery completion, one entry fails the stock check. What happens?",
    "options": [
      "No purchase is recorded and no stock changes",
      "Only the passing entries are purchased",
      "The purchase is recorded without prices",
      "Stock goes negative for the failed entry"
    ],
    "answer": "No purchase is recorded and no stock changes",
    "rule": "Completion is all-or-nothing.",
    "why": "Validate every entry before recording the purchase and reducing stock. If one entry fails, leave all stored stock and purchase records unchanged.",
    "source": "Prof study notes, W11 p.10",
    "example": "Campus Cart checkout uses the same rule: one failed line means no Order and no stock change.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-195",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "C14 is Available with exactly 50% battery. What happens?",
    "options": [
      "Approve, because at least 50% includes 50",
      "Reject, because the boundary never passes",
      "Approve only if a second charger is free",
      "Create a loan but leave the status Available"
    ],
    "answer": "Approve, because at least 50% includes 50",
    "rule": "“At least 50%” includes the boundary value 50.",
    "why": "Below the boundary, 49% or 20%, rejects when you are testing the battery rule.",
    "source": "OOP lecture, slides 14 and 19",
    "example": "The museum boundary is 60, not 50. Read the rule in the question.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-196",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "Which statement about class and object is correct?",
    "options": [
      "Charger is a class; C12 is an object",
      "C12 is the class; Charger is one loan",
      "batteryPercent is a class",
      "loanOut() is an object"
    ],
    "answer": "Charger is a class; C12 is an object",
    "rule": "A class describes a kind of entity. An object is a concrete instance with its own values.",
    "why": "AudioGuide is a class and M8 is an object in the museum example.",
    "source": "OOP lecture, slides 7 and 8",
    "example": "chargePercent is an attribute. canLend() is a method.",
    "diagram": "class-object",
    "pair": "class-object",
    "priority": "high",
    "id": "w11-mcq-197",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "What is encapsulation?",
    "options": [
      "Grouping state with the operations that control valid changes",
      "Leaving out sticker colour",
      "Writing the expected result after the run",
      "A pull request"
    ],
    "answer": "Grouping state with the operations that control valid changes",
    "rule": "Encapsulation keeps the rule next to the state it protects.",
    "why": "Abstraction is the separate idea: include what the task needs and leave out the rest.",
    "source": "Prof study notes, W11 p.9",
    "example": "loanOut() checks availability and battery before status changes.",
    "diagram": "",
    "pair": "encapsulation-abstraction",
    "priority": "high",
    "id": "w11-mcq-198",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "mcq",
    "prompt": "In Campus Cart, what happens to stock when a customer adds an item to the cart?",
    "options": [
      "Nothing is reserved; stock is only checked",
      "Stock is reduced immediately",
      "An Order is created",
      "The price is frozen at that moment"
    ],
    "answer": "Nothing is reserved; stock is only checked",
    "rule": "The cart is an intention until a successful checkout.",
    "why": "Checkout rechecks every line. Only success creates the Order, records the price at purchase, and reduces stock.",
    "source": "OOP study notes, sections 7 and 8",
    "example": "The price frozen on the order is the checkout price, not the moment the item entered the cart.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-199",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "mcq",
    "prompt": "A checkout has three lines and one line fails the stock check. What happens?",
    "options": [
      "No Order is created and no stock changes",
      "The two good lines are ordered",
      "Stock goes negative for the failed line",
      "An Order is created with no prices"
    ],
    "answer": "No Order is created and no stock changes",
    "rule": "Checkout is all-or-nothing.",
    "why": "Verify all lines before making any stock or Order change.",
    "source": "OOP study notes, section 7",
    "example": "The stationery completion rule is the same shape.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-200",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "Which test focuses on one method in isolation?",
    "options": [
      "Unit test",
      "Integration test",
      "Regression test",
      "A Sprint Review"
    ],
    "answer": "Unit test",
    "rule": "A unit test focuses on one method. An integration test checks several cooperating parts.",
    "why": "Charger.isReady() at 49%, 50%, and 80% is the unit example. A loan record and charger status together are the integration example.",
    "source": "OOP lecture, slide 15",
    "example": "A regression test repeats a previously failing case after the repair.",
    "diagram": "",
    "pair": "unit-integration",
    "priority": "high",
    "id": "w11-mcq-201",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "Which test repeats a previously failing case after the repair?",
    "options": [
      "Regression test",
      "A brand-new boundary that was never run",
      "Unit test of an unrelated method only",
      "Integration test that skips the old case"
    ],
    "answer": "Regression test",
    "rule": "Regression repeats the case that exposed the defect, after the fix.",
    "why": "A boundary test uses values at and near a decision limit. That is a different purpose.",
    "source": "Prof study notes, W11 p.9",
    "example": "Passing the new run is evidence for that case, not proof of every behaviour.",
    "diagram": "",
    "pair": "boundary-regression",
    "priority": "high",
    "id": "w11-mcq-202",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "The museum rule says at least 60% and available. An available guide is at 59%. What should you predict?",
    "options": [
      "Reject, and change neither the guide nor the lending records",
      "Approve, because 59 is close to 60",
      "Approve and set the charge to 60",
      "Create a lending record but leave the guide Available"
    ],
    "answer": "Reject, and change neither the guide nor the lending records",
    "rule": "59% fails “at least 60%”. A failed request changes nothing.",
    "why": "60% on an available guide meets the threshold. A high value such as 68% also meets it when the guide is available.",
    "source": "Prof study notes, W11 p.8",
    "example": "Write the start state: available, 59%. The charge condition fails.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-203",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "What is abstraction in the charger model?",
    "options": [
      "Include id, battery, and status; leave out sticker colour if the loan rule does not use it",
      "Store every detail of the desk",
      "Hide the battery so the rule cannot see it",
      "Skip the availability check"
    ],
    "answer": "Include id, battery, and status; leave out sticker colour if the loan rule does not use it",
    "rule": "Abstraction is about relevance, not merely hiding fields.",
    "why": "If a later requirement uses sticker colour, the model can change.",
    "source": "OOP study notes, section 5",
    "example": "Encapsulation is what forces loanOut() to obey the rule.",
    "diagram": "",
    "pair": "encapsulation-abstraction",
    "priority": "high",
    "id": "w11-mcq-204",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "A boundary test of the museum rule should keep which conditions valid while the charge varies?",
    "options": [
      "The other conditions, including availability",
      "None of them",
      "Only the sticker colour",
      "The historical purchase price"
    ],
    "answer": "The other conditions, including availability",
    "rule": "Isolating the threshold means the other required conditions stay valid.",
    "why": "Then vary availability in a separate case.",
    "source": "Prof study notes, W11 p.8",
    "example": "59, 60, and a clearly sufficient value are the charge comparisons.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-205",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "What is the general museum invariant?",
    "options": [
      "One resource cannot have two active lending records",
      "Every guide must stay at 100% charge",
      "A failed request creates a failed LendingRecord",
      "Past loans are deleted when a new one starts"
    ],
    "answer": "One resource cannot have two active lending records",
    "rule": "Evaluate every required condition before committing success.",
    "why": "Many past records are allowed. Two active records are not.",
    "source": "Prof study notes, W11 p.8",
    "example": "The charger invariant is the same idea: at most one active loan.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-206",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "mcq",
    "prompt": "RequestEntry is responsible for what?",
    "options": [
      "One item reference and a positive quantity",
      "The current catalogue price and stock",
      "The unit price at completion",
      "The completed purchase"
    ],
    "answer": "One item reference and a positive quantity",
    "rule": "SupplyItem owns id, description, current price, and stock.",
    "why": "Purchase is the completed request. PurchaseEntry records quantity and unit price at completion.",
    "source": "Prof study notes, W11 p.10",
    "example": "Adding the entry checks quantity and does not reserve stock.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-207",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "order",
    "prompt": "Put the museum lending stages in order.",
    "items": [
      "Locate the guide",
      "Check availability and at least 60% charge",
      "Apply the lending record and the In Use status together",
      "Return the outcome, either success or the rejection reason"
    ],
    "rule": "You need a real guide before you can test it, and you apply both successful changes only after every condition holds.",
    "why": "A failed check stops before the stored state changes.",
    "source": "Prof study notes, W11 p.8",
    "example": "M8 available at 68% passes. M8 already In Use fails even at 68%.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-208",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "order",
    "prompt": "Put the steps of running a recorded test case in order.",
    "items": [
      "Record the initial state and the input",
      "Write the expected outcome",
      "Run the case and record the observed outcome",
      "Compare expected with observed"
    ],
    "rule": "The expected result is written before the run, so the observed result can be compared with a decision you already made.",
    "why": "A mismatch with the agreed requirement is a defect.",
    "source": "Prof study notes, W11 p.9",
    "example": "After a repair, repeat that same case as a regression test.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-209",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "order",
    "prompt": "Put the defect-handling steps in order.",
    "items": [
      "The observed outcome differs from the expected outcome",
      "Record the defect as a mismatch with the agreed requirement",
      "Repair the code",
      "Repeat the same case as a regression test"
    ],
    "rule": "You name the mismatch before the repair, and the old case is what you repeat afterward.",
    "why": "The regression run is evidence about that case, not proof of every behaviour.",
    "source": "Prof study notes, W11 p.9",
    "example": "Do not change the expected result just to match the bug.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-210",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "order",
    "prompt": "Put the stationery request events in order.",
    "items": [
      "Add an item to the request; quantity is checked and nothing is reserved",
      "Stock changes before completion",
      "Revalidate the whole request at completion",
      "Record the purchase and reduce stock together only if every entry passes"
    ],
    "rule": "The first check does not reserve stock, so a later change can make the old check stale.",
    "why": "If one entry fails at completion, no purchase is recorded and no stock changes.",
    "source": "Prof study notes, W11 p.10",
    "example": "Three folders recorded at CAD 4 stay at CAD 4 if the catalogue later becomes CAD 5.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-211",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "order",
    "prompt": "Put the charger algorithm’s checks in order.",
    "items": [
      "Find the charger by id and reject if it is absent",
      "Reject if the student id is invalid or the status is not Available",
      "Reject if batteryPercent is below 50",
      "Create the loan and mark the charger On Loan as one successful operation"
    ],
    "rule": "Every reject happens before stored state changes. The loan and the status change together only after all checks.",
    "why": "The fifth step in the notes is to return confirmation. Due time is start time plus 2 hours.",
    "source": "OOP study notes, section 3",
    "example": "C12 available at 80% approves. C13 at 20% rejects. C14 at 50% approves. C12 already On Loan rejects.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-212",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "order",
    "prompt": "Put a careful boundary test of the museum charge rule in order.",
    "items": [
      "Set the guide Available so availability is not the cause",
      "Try 59% and expect rejection with no state change",
      "Try 60% and expect success if every other condition holds",
      "Try a clearly higher charge, such as 68%, as another success case"
    ],
    "rule": "One condition changes at a time, so you know which rule caused the result.",
    "why": "Then vary availability separately, with the charge kept valid.",
    "source": "Prof study notes, W11 p.8",
    "example": "The charger boundary uses 49, 50, and 80 the same way.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-213",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "order",
    "prompt": "Put the path from a requirement to evidence in order.",
    "items": [
      "A requirement explains the allowed behaviour",
      "A design assigns data and responsibilities",
      "An algorithm orders the steps, and source code implements them",
      "A test compares observed behaviour with the requirement"
    ],
    "rule": "The test is evidence about the requirement. It comes after the behaviour has been specified and implemented.",
    "why": "Pseudocode sits with the algorithm: it describes the logic without a language’s syntax.",
    "source": "Prof study notes, W11 p.8",
    "example": "The museum rule and the charger rule are two different thresholds: 60% and 50%.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-214",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "order",
    "prompt": "Put a successful Campus Cart checkout in order.",
    "items": [
      "The cart holds lines that were checked but not reserved",
      "Checkout checks every line’s stock again",
      "Every line passes",
      "Create the Order with prices at purchase time and reduce stock together"
    ],
    "rule": "The reservation does not happen at add time, so checkout must recheck before any stock change.",
    "why": "If any line fails, stop with no Order and no stock change.",
    "source": "OOP study notes, sections 7 and 8",
    "example": "An old order keeps its purchase price if the catalogue changes later.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-215",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "match",
    "prompt": "Match each museum item to what it is.",
    "pairs": [
      [
        "AudioGuide",
        "A class"
      ],
      [
        "M8",
        "An object"
      ],
      [
        "chargePercent",
        "An attribute"
      ],
      [
        "canLend()",
        "A method"
      ]
    ],
    "rule": "The class is the description. M8 is one guide. Charge is state. canLend() is behaviour.",
    "why": "The charger pair is the same shape: Charger, C12, batteryPercent, loanOut().",
    "source": "Prof study notes, W11 p.9",
    "example": "“Battery is 80%” is a value, not another object.",
    "diagram": "class-object",
    "pair": "class-object",
    "priority": "high",
    "id": "w11-match-216",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "match",
    "prompt": "Match each test to its focus.",
    "pairs": [
      [
        "Unit test",
        "One method in isolation"
      ],
      [
        "Integration test",
        "Several cooperating parts and their combined result"
      ],
      [
        "Boundary test",
        "Values at and near a decision limit"
      ],
      [
        "Regression test",
        "A previously failing case repeated after the repair"
      ]
    ],
    "rule": "Each test answers a different question. Do not use one name for all four.",
    "why": "isReady() alone is unit. The lending record and the guide status together are integration. 59 and 60 are boundary. The repaired case is regression.",
    "source": "Prof study notes, W11 p.9",
    "example": "Write the expected result before the run.",
    "diagram": "tests",
    "pair": "unit-integration",
    "priority": "high",
    "id": "w11-match-217",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "match",
    "prompt": "Match each stationery entity to its responsibility.",
    "pairs": [
      [
        "SupplyItem",
        "Id, description, current price, and stock"
      ],
      [
        "RequestEntry",
        "One item reference and a positive quantity"
      ],
      [
        "Purchase",
        "The successfully completed request"
      ],
      [
        "PurchaseEntry",
        "Quantity and the unit price at completion"
      ]
    ],
    "rule": "Current facts and historical facts live on different records.",
    "why": "The catalogue price can change later. The PurchaseEntry keeps the earlier price.",
    "source": "Prof study notes, W11 p.10",
    "example": "Three folders at CAD 4 stay CAD 12 even when the catalogue becomes CAD 5.",
    "diagram": "price",
    "pair": "current-historical",
    "priority": "high",
    "id": "w11-match-218",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "match",
    "prompt": "Match each idea to the example.",
    "pairs": [
      [
        "Encapsulation",
        "loanOut() checks the rules before it changes status"
      ],
      [
        "Abstraction",
        "Leave out sticker colour when the loan rule does not use it"
      ],
      [
        "Invariant",
        "One charger cannot have two active loans"
      ],
      [
        "Precondition",
        "Available and battery at least 50% before approving"
      ]
    ],
    "rule": "Encapsulation protects a rule. Abstraction chooses relevant detail. An invariant must stay true. A precondition is required before success.",
    "why": "A naming convention such as an underscore is not, by itself, privacy.",
    "source": "OOP study notes, sections 3 and 5",
    "example": "The museum precondition is available and at least 60% charge.",
    "diagram": "",
    "pair": "encapsulation-abstraction",
    "priority": "high",
    "id": "w11-match-219",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "match",
    "prompt": "Match each Campus Cart class to what it holds.",
    "pairs": [
      [
        "Product",
        "SKU, name, current price, and stock that is never negative"
      ],
      [
        "CartLine",
        "A product reference and a positive quantity"
      ],
      [
        "Order",
        "Created only by a successful checkout"
      ],
      [
        "OrderLine",
        "The line with the unit price at purchase time"
      ]
    ],
    "rule": "The cart is not the order. The order keeps the historical price.",
    "why": "Adding to the cart does not reserve stock. Payment and delivery are out of scope.",
    "source": "OOP study notes, sections 7 and 8",
    "example": "One failed line means no Order and no stock change.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-match-220",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "match",
    "prompt": "Match each term to its meaning.",
    "pairs": [
      [
        "Requirement",
        "Explains the allowed behaviour"
      ],
      [
        "Design",
        "Assigns data and responsibilities"
      ],
      [
        "Algorithm",
        "A finite ordered procedure"
      ],
      [
        "Pseudocode",
        "Describes the logic without a language’s syntax"
      ]
    ],
    "rule": "The requirement is what must happen. The design assigns owners. The algorithm orders the steps. Pseudocode writes those steps without language syntax.",
    "why": "Source code implements the plan. A test compares observed behaviour with the requirement.",
    "source": "Prof study notes, W11 p.8",
    "example": "Pseudocode does not run by itself.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-match-221",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "match",
    "prompt": "Match each start state to the result.",
    "pairs": [
      [
        "C12 Available at 80%",
        "Approve, create the loan, mark On Loan"
      ],
      [
        "C13 Available at 20%",
        "Reject; no loan and no status change"
      ],
      [
        "C14 Available at 50%",
        "Approve, because at least 50% includes 50"
      ],
      [
        "C12 already On Loan at 80%",
        "Reject; no second active loan"
      ]
    ],
    "rule": "Read the start state, then apply both conditions.",
    "why": "Battery and availability can fail separately. A rejection changes nothing.",
    "source": "OOP study notes, section 3",
    "example": "Due time on success is two hours after the start.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-match-222",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "match",
    "prompt": "Match each museum case to the test idea.",
    "pairs": [
      [
        "canLend() alone at 59, 60, and 68",
        "Unit test of one method"
      ],
      [
        "Lending record and In Use status agree",
        "Integration test"
      ],
      [
        "Available guide at exactly 60%",
        "Boundary test"
      ],
      [
        "The old failure run again after the fix",
        "Regression test"
      ]
    ],
    "rule": "Say what each test can reveal. One method is not the whole lending operation.",
    "why": "Keep the other conditions valid while you move along the charge boundary.",
    "source": "Prof study notes, W11 pp.8 and 9",
    "example": "A repaired failing test becomes regression evidence when you repeat it.",
    "diagram": "",
    "pair": "boundary-regression",
    "priority": "high",
    "id": "w11-match-223",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "match",
    "prompt": "Match each price fact to the record that owns it.",
    "pairs": [
      [
        "Current catalogue price of CAD 5",
        "SupplyItem"
      ],
      [
        "CAD 4 per folder on the completed purchase",
        "PurchaseEntry"
      ],
      [
        "Positive quantity on a pending request",
        "RequestEntry"
      ],
      [
        "The completed request as a whole",
        "Purchase"
      ]
    ],
    "rule": "The present price and the historical price are not the same field.",
    "why": "3 folders at CAD 4 remain CAD 12 after the catalogue changes.",
    "source": "Prof study notes, W11 p.10",
    "example": "Stock on SupplyItem is rechecked because the request did not reserve it.",
    "diagram": "price",
    "pair": "current-historical",
    "priority": "high",
    "id": "w11-match-224",
    "subtopic": "history-price"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "3D graphics programs let objects be created on which scale?",
    "options": [
      "X, Y, and Z: width, height, and depth",
      "X and Y only",
      "Red, green, and blue only",
      "Frame by frame only"
    ],
    "answer": "X, Y, and Z: width, height, and depth",
    "rule": "3D graphics represents virtual scenes with width, height, and depth.",
    "why": "2D graphics manipulates images in two dimensions.",
    "source": "Computer graphics lecture, slide 3",
    "example": "As 3D entities, objects can be rotated, viewed from all angles, and scaled.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-225",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "What does 2D graphics deal with?",
    "options": [
      "Manipulating two-dimensional images",
      "Producing images of 3D virtual scenes",
      "Network delivery",
      "Sound effects"
    ],
    "answer": "Manipulating two-dimensional images",
    "rule": "2D graphics manipulates images in two dimensions. 3D graphics produces images of three-dimensional virtual scenes.",
    "why": "The two terms are not interchangeable.",
    "source": "Computer graphics lecture, slide 3",
    "example": "A game can still use 3D models even if the screen is flat. Rendering makes the 2D image.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-226",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "What is a vertex?",
    "options": [
      "A point in space with its own 3D position and usually more information",
      "A flat face between points",
      "One frame of an animation",
      "A 2D image wrapped on a surface"
    ],
    "answer": "A point in space with its own 3D position and usually more information",
    "rule": "A vertex has a position in 3D space.",
    "why": "Position, colour, normal, and texture are the attributes the lecture lists for a vertex.",
    "source": "Computer graphics lecture, slide 5",
    "example": "A cube has 8 vertices and 6 faces.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-227",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "In RGBA, what does the A (alpha) channel store?",
    "options": [
      "Transparency",
      "The angle of a joint",
      "Animation speed",
      "Ambient light"
    ],
    "answer": "Transparency",
    "rule": "RGBA is red, green, blue, and alpha for transparency.",
    "why": "The lecture says those values range from 0.0 to 1.0.",
    "source": "Computer graphics lecture, slide 5",
    "example": "A normal is not alpha. A normal describes direction.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-228",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "What does a normal describe?",
    "options": [
      "The direction a surface faces",
      "The x, y, and z location",
      "Transparency",
      "A 2D image on a surface"
    ],
    "answer": "The direction a surface faces",
    "rule": "Position is location. Colour is RGBA. A normal is direction. A texture is a 2D image.",
    "why": "The lecture also says a normal describes the direction the vertex is facing.",
    "source": "Prof study notes, W12 p.11",
    "example": "Do not answer “location” for a normal question.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-229",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "According to the lecture, what is material?",
    "options": [
      "A texture, which uses a colour or an image",
      "The vertices and faces by themselves",
      "The pixels on the screen",
      "The normal only"
    ],
    "answer": "A texture, which uses a colour or an image",
    "rule": "Geometry is built from vertices and faces. Material is a texture, using a colour or an image.",
    "why": "A polygonal mesh describes shape. A texture map can represent the surface.",
    "source": "Computer graphics lecture, slide 6",
    "example": "Rendering later determines pixel colours from the scene, including light and surface.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-230",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "Which step turns a virtual 3D scene into a 2D image by deciding pixel colours?",
    "options": [
      "Rendering",
      "Modeling",
      "Displaying",
      "Storyboarding"
    ],
    "answer": "Rendering",
    "rule": "Rendering projects the scene onto a flat image and determines pixel colours.",
    "why": "Modeling constructs the digital scene. Displaying presents the result or stores the images.",
    "source": "Prof study notes, W12 p.11",
    "example": "A storyboard is an animation plan, not the render.",
    "diagram": "pipeline",
    "pair": "model-render",
    "priority": "high",
    "id": "w12-mcq-231",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "Viewing images in real time in a video game belongs to which step?",
    "options": [
      "Displaying",
      "Modeling",
      "Kinematics",
      "Rasterization alone"
    ],
    "answer": "Displaying",
    "rule": "Displaying presents the result for viewing or stores the generated images.",
    "why": "The lecture says real-time viewing, such as video games, or transfer to permanent storage, such as motion pictures.",
    "source": "Computer graphics lecture, slide 7",
    "example": "Rendering has already produced the image that displaying presents.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-232",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "In modeling, how is an object’s shape represented?",
    "options": [
      "By a polygonal mesh",
      "By a single pixel",
      "By a storyboard",
      "By a sound file"
    ],
    "answer": "By a polygonal mesh",
    "rule": "A polygonal mesh connects vertices into faces.",
    "why": "Shape can come from mathematical equations or procedural models. A texture map can represent the surface.",
    "source": "Computer graphics lecture, slides 9 to 11",
    "example": "A cube’s mesh has 8 vertices and 6 faces.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-233",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "mcq",
    "prompt": "When light rays bounce off a surface, this is called:",
    "options": [
      "Reflection",
      "Refraction",
      "Rasterization",
      "In-betweening"
    ],
    "answer": "Reflection",
    "rule": "Reflection sends light back from a surface. Refraction lets light pass into or through a surface.",
    "why": "Smooth surfaces can produce specular reflection. Diffuse reflection scatters light.",
    "source": "Prof study notes, W12 p.12",
    "example": "Emission is light the object itself gives off. That is not reflection.",
    "diagram": "",
    "pair": "reflection-refraction",
    "priority": "high",
    "id": "w12-mcq-234",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "What is true about the GPU?",
    "options": [
      "It allows fast graphics computations and can also be programmed for non-graphics calculations",
      "It only stores files",
      "It cannot be programmed",
      "It replaces the need for a model"
    ],
    "answer": "It allows fast graphics computations and can also be programmed for non-graphics calculations",
    "rule": "A GPU accelerates graphics calculations and can also perform non-graphics calculations.",
    "why": "The graphics card is attached to the computer’s bus.",
    "source": "Computer graphics lecture, slide 17",
    "example": "The GPU is not the storyboard and not the scheduler from the operating-system week.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w12-mcq-235",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "mcq",
    "prompt": "What are textures?",
    "options": [
      "2D images used in 3D space to make objects look more realistic",
      "The order of the pipeline stages",
      "Sound effects",
      "The laws of physics"
    ],
    "answer": "2D images used in 3D space to make objects look more realistic",
    "rule": "A texture is a 2D image used to decorate a surface.",
    "why": "Textures are applied during fragment processing, and can be wrapped or filtered.",
    "source": "Computer graphics lecture, slide 18",
    "example": "Geometry is the mesh. The texture contributes to surface appearance.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-236",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "In which pipeline stage are textures applied?",
    "options": [
      "Fragment processing",
      "Vertex processing",
      "Output merging",
      "Modeling"
    ],
    "answer": "Fragment processing",
    "rule": "Fragment processing prepares appearance, including texture use.",
    "why": "Vertex processing works on vertices. Rasterization produces fragments. Output merging produces the final screen result.",
    "source": "Prof study notes, W12 p.11",
    "example": "The lecture says textures are applied during fragment processing.",
    "diagram": "pipeline",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-237",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "mcq",
    "prompt": "Which approach applies the laws of physics to determine an object’s position?",
    "options": [
      "Dynamics",
      "Kinematics",
      "Texture filtering",
      "In-betweening"
    ],
    "answer": "Dynamics",
    "rule": "Dynamics uses physical laws. Kinematics uses joints and appendages.",
    "why": "A dropped ball is the dynamics example. A character’s arm pose is the kinematics example.",
    "source": "Prof study notes, W12 p.12",
    "example": "In-betweening fills frames. It is not the physics model.",
    "diagram": "motion",
    "pair": "dynamics-kinematics",
    "priority": "high",
    "id": "w12-mcq-238",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "mcq",
    "prompt": "Avars and motion capture are associated with:",
    "options": [
      "Kinematics",
      "Dynamics",
      "Refraction",
      "Rasterization"
    ],
    "answer": "Kinematics",
    "rule": "The lecture lists avars and motion capture under kinematics.",
    "why": "Kinematics applies characteristics of joints and appendages. Dynamics applies laws of physics.",
    "source": "Computer graphics lecture, slide 21",
    "example": "The professor’s review asks you to distinguish physics-based motion from joints and appendages.",
    "diagram": "",
    "pair": "dynamics-kinematics",
    "priority": "high",
    "id": "w12-mcq-239",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "In the WebGL convention in the source, which way does the y axis point?",
    "options": [
      "Up",
      "Down",
      "Into the screen",
      "Out of the screen"
    ],
    "answer": "Up",
    "rule": "x points right, y points up, and z points out of the screen.",
    "why": "That is the right-hand coordinate system named on the lecture slide.",
    "source": "Prof study notes, W12 p.11",
    "example": "z out of the screen is toward the viewer, not up.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-240",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "Where does the z axis point in that WebGL convention?",
    "options": [
      "Out of the screen",
      "Up",
      "Down",
      "To the left"
    ],
    "answer": "Out of the screen",
    "rule": "z points out of the screen. y points up. x points right.",
    "why": "Do not swap y and z.",
    "source": "Computer graphics lecture, slide 4",
    "example": "WebGL is a JavaScript API for interactive 2D and 3D graphics in a compatible browser, without plug-ins.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-241",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "How many vertices and faces does a cube have in the lecture?",
    "options": [
      "8 vertices and 6 faces",
      "6 vertices and 8 faces",
      "4 vertices and 4 faces",
      "12 vertices and 1 face"
    ],
    "answer": "8 vertices and 6 faces",
    "rule": "A cube has 8 vertices and 6 faces.",
    "why": "Each face in that example is constructed out of 4 vertices. Connecting the points creates the edges.",
    "source": "Computer graphics lecture, slide 6",
    "example": "A face is a plane between vertices.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-242",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "What does a polygonal mesh do?",
    "options": [
      "Connects vertices into faces",
      "Stores only the final pixel colours",
      "Plans the animation",
      "Chooses TCP or UDP"
    ],
    "answer": "Connects vertices into faces",
    "rule": "A polygonal mesh connects vertices into faces. A vertex has a position.",
    "why": "Geometry describes shape. Colour or a texture contributes to appearance.",
    "source": "Prof study notes, W12 p.11",
    "example": "A mountain or a sphere in the lecture is still a mesh of this kind.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-243",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "mcq",
    "prompt": "What is refraction?",
    "options": [
      "Light passing into or through a surface",
      "Light bouncing back from a surface",
      "Constant light everywhere",
      "Light emitted by the object"
    ],
    "answer": "Light passing into or through a surface",
    "rule": "Refraction lets light pass into or through a surface. Reflection sends light back.",
    "why": "Ambient light is constant lighting in the scene. Emissive light is emitted by the object.",
    "source": "Prof study notes, W12 p.12",
    "example": "Specular reflection is the highlight from a smooth surface. Diffuse reflection scatters.",
    "diagram": "",
    "pair": "reflection-refraction",
    "priority": "high",
    "id": "w12-mcq-244",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "mcq",
    "prompt": "Which approach determines the pose of a character’s arm using joints and appendages?",
    "options": [
      "Kinematics",
      "Dynamics",
      "Output merging",
      "Ambient lighting"
    ],
    "answer": "Kinematics",
    "rule": "Kinematics uses joints and appendages. Dynamics uses physical laws.",
    "why": "The arm’s pose is kinematics. A ball the character drops is dynamics.",
    "source": "Prof study notes, W12 p.12",
    "example": "The source associates kinematics with animation variables and motion capture.",
    "diagram": "motion",
    "pair": "dynamics-kinematics",
    "priority": "high",
    "id": "w12-mcq-245",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "What does rasterization produce?",
    "options": [
      "Fragments from the primitives",
      "The storyboard",
      "Vertices from pixels",
      "The final image with no other stage"
    ],
    "answer": "Fragments from the primitives",
    "rule": "Rasterization produces fragments from the primitives.",
    "why": "A fragment is described on the lecture slide as a 3D projection of a pixel. A pixel is a point on the 2D screen grid.",
    "source": "Prof study notes, W12 p.11",
    "example": "Fragment processing comes after rasterization and prepares appearance.",
    "diagram": "pipeline",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-246",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "Which pipeline stage produces the final screen result?",
    "options": [
      "Output merging",
      "Vertex processing",
      "Modeling",
      "Rasterization"
    ],
    "answer": "Output merging",
    "rule": "Output merging produces the final screen result.",
    "why": "The order is vertex processing, rasterization, fragment processing, then output merging.",
    "source": "Prof study notes, W12 p.11",
    "example": "Pixels occupy a 2D grid on the screen.",
    "diagram": "pipeline",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-247",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "mcq",
    "prompt": "A character drops a ball. Which approach uses physical laws to find the ball’s position?",
    "options": [
      "Dynamics",
      "Kinematics",
      "Texture filtering",
      "Rasterization"
    ],
    "answer": "Dynamics",
    "rule": "Dynamics determines how an object falls by using physical laws.",
    "why": "Kinematics would determine a pose from joints and appendages, such as the arm that released the ball.",
    "source": "Prof study notes, W12 p.12",
    "example": "Name the ball as dynamics and the arm pose as kinematics.",
    "diagram": "motion",
    "pair": "dynamics-kinematics",
    "priority": "high",
    "id": "w12-mcq-248",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "mcq",
    "prompt": "What is a storyboard?",
    "options": [
      "The overall sequence plan, a series of sketches summarizing the animation",
      "The final collection of every rendered frame",
      "One key frame",
      "A physics equation"
    ],
    "answer": "The overall sequence plan, a series of sketches summarizing the animation",
    "rule": "A storyboard summarizes the whole animation. It is not the finished set of rendered frames.",
    "why": "A frame is one image. A key frame captures an important specified moment. In-betweening fills the gaps.",
    "source": "Prof study notes, W12 p.12",
    "example": "Plan the storyboard before you fill the gaps.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-249",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "mcq",
    "prompt": "What is in-betweening?",
    "options": [
      "Producing the frames between key frames",
      "Sketching the whole storyboard",
      "Choosing only the key frames",
      "Applying physics to a falling object"
    ],
    "answer": "Producing the frames between key frames",
    "rule": "In-betweening creates the frames between the key moments.",
    "why": "Key frames are the specified moments. The storyboard is the overall plan.",
    "source": "Prof study notes, W12 p.12",
    "example": "If the animator sets a start pose and an end pose and then fills the frames between them, those poses are key frames and the fill is in-betweening.",
    "diagram": "animation",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-250",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "mcq",
    "prompt": "In the Phong model on the lecture slide, diffuse light is described as:",
    "options": [
      "A distant directional light, like the sun",
      "A point of light, like a bulb",
      "Constant light on everything",
      "Light the object emits"
    ],
    "answer": "A distant directional light, like the sun",
    "rule": "Read the Phong list carefully: diffuse, specular, ambient, and emissive are four types on that slide.",
    "why": "On that slide, specular is a point of light like a bulb, ambient is constant light on the whole scene, and emissive is light the object emits.",
    "source": "Computer graphics lecture, slide 19",
    "example": "Diffuse reflection, elsewhere, means scattered reflected light. Do not mix that sentence with the Phong “like the sun” sentence.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-251",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "mcq",
    "prompt": "In the Phong model on the lecture slide, specular light is described as:",
    "options": [
      "A point of light, like a bulb or a flashlight",
      "A distant directional light, like the sun",
      "Constant light applied to everything",
      "A 2D texture"
    ],
    "answer": "A point of light, like a bulb or a flashlight",
    "rule": "The slide’s Phong specular type is a point of light.",
    "why": "The professor’s notes also use specular reflection for the highlight from a smooth surface. That is the reflection wording, not this Phong bullet.",
    "source": "Computer graphics lecture, slide 19",
    "example": "If the question says “smooth surface,” answer with specular reflection, not “light bulb.”",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-252",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "mcq",
    "prompt": "What is ambient light in the professor’s notes?",
    "options": [
      "Constant lighting applied throughout the scene",
      "Light emitted directly by the object",
      "Scattered reflected light",
      "A repeated texture"
    ],
    "answer": "Constant lighting applied throughout the scene",
    "rule": "Ambient light is constant through the scene. Emissive light is emitted by the object.",
    "why": "Those two are easy to swap. The object’s own glow is emissive.",
    "source": "Prof study notes, W12 p.12",
    "example": "Texture wrapping repeats an image. That is not a light type.",
    "diagram": "",
    "pair": "ambient-emissive",
    "priority": "high",
    "id": "w12-mcq-253",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "mcq",
    "prompt": "What is emissive light?",
    "options": [
      "Light emitted directly by the object",
      "Constant light applied throughout the scene",
      "Light that only bounces off a smooth surface",
      "A minified texture"
    ],
    "answer": "Light emitted directly by the object",
    "rule": "Emissive light comes from the object. Ambient light is the constant scene light.",
    "why": "Reflection and refraction describe light meeting a surface, not light the object emits.",
    "source": "Prof study notes, W12 p.12",
    "example": "The Phong slide uses the same emissive wording: light emitted directly by the object.",
    "diagram": "",
    "pair": "ambient-emissive",
    "priority": "high",
    "id": "w12-mcq-254",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "mcq",
    "prompt": "What does texture wrapping do?",
    "options": [
      "Repeats a 2D image around the object",
      "Minifies or magnifies when the texture resolution differs from the display",
      "Produces key frames",
      "Merges fragments into pixels"
    ],
    "answer": "Repeats a 2D image around the object",
    "rule": "Wrapping repeats the image. Filtering handles a difference in resolution.",
    "why": "Filtering is minification or magnification.",
    "source": "Prof study notes, W12 p.11",
    "example": "Both happen around fragment processing, but they are different operations.",
    "diagram": "",
    "pair": "wrap-filter",
    "priority": "high",
    "id": "w12-mcq-255",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "mcq",
    "prompt": "What does texture filtering do?",
    "options": [
      "Handles minification or magnification when the texture resolution differs from the displayed size",
      "Repeats the image around the object",
      "Builds the polygonal mesh",
      "Writes the storyboard"
    ],
    "answer": "Handles minification or magnification when the texture resolution differs from the displayed size",
    "rule": "Filtering handles a resolution difference. Wrapping repeats the image.",
    "why": "The lecture says the texture is minified or magnified when its resolution differs from the displayed fragment.",
    "source": "Computer graphics lecture, slide 18",
    "example": "Do not answer “repeat” for a filtering question.",
    "diagram": "",
    "pair": "wrap-filter",
    "priority": "high",
    "id": "w12-mcq-256",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "What is WebGL, in the lecture?",
    "options": [
      "A JavaScript API for interactive 2D and 3D graphics in a compatible browser, without plug-ins",
      "A package manager",
      "A game-design document",
      "A kind of key frame"
    ],
    "answer": "A JavaScript API for interactive 2D and 3D graphics in a compatible browser, without plug-ins",
    "rule": "WebGL is the API named for the coordinate system in this lecture.",
    "why": "It uses the right-hand system: x right, y up, z out of the screen.",
    "source": "Computer graphics lecture, slide 4",
    "example": "It is not a modeling file format and not a storyboard.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w12-mcq-257",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "What is a pixel, in the lecture’s pipeline definitions?",
    "options": [
      "A point on the screen arranged in the 2D grid",
      "An input primitive",
      "A 3D projection of a pixel",
      "A key frame"
    ],
    "answer": "A point on the screen arranged in the 2D grid",
    "rule": "A pixel is a point on the 2D screen grid.",
    "why": "A primitive is an input to the pipeline. A fragment is described as a 3D projection of a pixel.",
    "source": "Computer graphics lecture, slide 16",
    "example": "Output merging is what produces the final screen result.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-258",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "What is a fragment, in the lecture’s definition?",
    "options": [
      "A 3D projection of a pixel",
      "A point already on the 2D screen grid",
      "The storyboard",
      "The GPU itself"
    ],
    "answer": "A 3D projection of a pixel",
    "rule": "The lecture defines a fragment as a 3D projection of a pixel.",
    "why": "Rasterization produces fragments from primitives. Fragment processing then prepares their appearance.",
    "source": "Computer graphics lecture, slide 16",
    "example": "Pixels are the screen points after the pipeline’s later stage.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-259",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "mcq",
    "prompt": "An animator sets a character’s start pose and end pose, then fills the frames between them. What are the two names?",
    "options": [
      "The poses are key frames; filling the gaps is in-betweening",
      "The poses are the storyboard; filling the gaps is dynamics",
      "The poses are fragments; filling the gaps is filtering",
      "The poses are pixels; filling the gaps is refraction"
    ],
    "answer": "The poses are key frames; filling the gaps is in-betweening",
    "rule": "Key frames capture specified moments. In-betweening produces the frames between them.",
    "why": "The storyboard is the overall plan, made before those frames are filled.",
    "source": "Prof study notes, W12 p.12",
    "example": "If the character also drops a ball, the ball’s fall is dynamics.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-260",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "mcq",
    "prompt": "Smooth surfaces can produce which kind of reflection?",
    "options": [
      "Specular reflection",
      "Diffuse reflection only",
      "Refraction",
      "Emissive light"
    ],
    "answer": "Specular reflection",
    "rule": "Specular reflection is the reflection from a smooth surface. Diffuse reflection scatters light.",
    "why": "Refraction is light passing into or through a surface, not a bounce.",
    "source": "Prof study notes, W12 p.12",
    "example": "The bright highlight on the lecture’s reflected-light pictures is the specular idea.",
    "diagram": "",
    "pair": "specular-diffuse",
    "priority": "high",
    "id": "w12-mcq-261",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "order",
    "prompt": "Put the four rendering pipeline stages in order.",
    "items": [
      "Vertex processing",
      "Rasterization",
      "Fragment processing",
      "Output merging"
    ],
    "rule": "Vertices are processed before they become fragments, appearance is prepared before the final merge, and the screen result is last.",
    "why": "Vertex processing works on vertices. Rasterization produces fragments. Fragment processing prepares appearance, including texture. Output merging produces the screen result.",
    "source": "Prof study notes, W12 p.11",
    "example": "The progression of data is vertices, primitives, fragments, processed fragments, and pixels.",
    "diagram": "pipeline",
    "pair": "",
    "priority": "high",
    "id": "w12-order-262",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "order",
    "prompt": "Put the animation planning steps in order.",
    "items": [
      "Sketch a storyboard summarizing the whole animation",
      "Set key frames at selected times",
      "Produce the in-between frames",
      "View the resulting sequence of frames as animation"
    ],
    "rule": "The overall plan comes first. Key moments are set before the gaps are filled. Viewing the sequence is last.",
    "why": "A storyboard is not the final collection of rendered frames.",
    "source": "Prof study notes, W12 p.12",
    "example": "A mechanical arm placing a parcel still uses this plan. The arm’s joint positions are kinematics, which is a different question.",
    "diagram": "animation",
    "pair": "",
    "priority": "high",
    "id": "w12-order-263",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "order",
    "prompt": "Put these in the order they appear as the pipeline progresses.",
    "items": [
      "Vertices",
      "Primitives",
      "Processed fragments",
      "Pixels"
    ],
    "rule": "The source progression is vertices, primitives, fragments, processed fragments, and pixels.",
    "why": "This four-item list skips the fragment step that sits between primitives and processed fragments. Vertex processing leads to primitives. Fragment processing leads to processed fragments. Output merging leads to pixels.",
    "source": "Prof study notes, W12 p.11",
    "example": "Textures are used while fragments are processed, before the pixels are final.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-order-264",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "order",
    "prompt": "Put modeling, rendering, and display in the order the lecture uses, with the pixel decision in its place.",
    "items": [
      "Modeling constructs the digital scene",
      "Rendering projects that scene and determines pixel colours",
      "The result is a 2D image of the 3D scene",
      "Displaying presents it for viewing or stores the images"
    ],
    "rule": "You cannot render a scene that has not been modeled, and displaying presents the rendered result.",
    "why": "Rendering is the conversion from the virtual 3D scene to the 2D image.",
    "source": "Prof study notes, W12 p.11",
    "example": "Real-time viewing in a game is displaying. Motion-picture storage is also displaying.",
    "diagram": "",
    "pair": "model-render",
    "priority": "high",
    "id": "w12-order-265",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "order",
    "prompt": "Put the texture decisions in the order a fragment is prepared.",
    "items": [
      "The mesh has already supplied the surface",
      "Fragment processing prepares appearance",
      "Texture wrapping can repeat the image on that surface",
      "Texture filtering can minify or magnify when resolutions differ"
    ],
    "rule": "Wrapping and filtering adjust a texture while appearance is prepared. They are not a substitute for the mesh.",
    "why": "The lecture applies textures during fragment processing.",
    "source": "Computer graphics lecture, slide 18",
    "example": "Wrapping repeats. Filtering resizes. They can both be needed.",
    "diagram": "",
    "pair": "wrap-filter",
    "priority": "high",
    "id": "w12-order-266",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "order",
    "prompt": "An arm places a parcel, then the parcel is released. Put the ideas in the order you would explain them.",
    "items": [
      "A storyboard summarizes the whole action",
      "Key frames fix the arm’s important poses",
      "In-betweening fills the frames between those poses",
      "Dynamics, not the key-frame fill, uses physics if you must find where a dropped parcel falls"
    ],
    "rule": "Planning frames is separate from the physical law that moves a falling object.",
    "why": "Kinematics would be the joint-and-appendage method for the arm’s pose. Dynamics is the physics for the fall.",
    "source": "Prof study notes, W12 p.12",
    "example": "Do not call the in-between frames a physics simulation.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-order-267",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "order",
    "prompt": "Put the cube facts in the order the lecture builds them.",
    "items": [
      "A vertex is a point with a 3D position",
      "A face is a plane between vertices",
      "The cube uses 8 vertices and 6 faces",
      "The mesh is the shape; a texture is the material"
    ],
    "rule": "Points come before faces, the cube counts those parts, and material is separate from the mesh.",
    "why": "Each of those 6 faces is built from 4 vertices in the lecture’s example.",
    "source": "Computer graphics lecture, slides 5 and 6",
    "example": "RGBA colour on a vertex is not the same thing as the mesh.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-order-268",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "order",
    "prompt": "Put one primitive’s trip through the four stages in order.",
    "items": [
      "Vertex processing works on the model’s vertices",
      "Rasterization produces fragments from the primitives",
      "Fragment processing prepares appearance, including texture",
      "Output merging produces the final screen result"
    ],
    "rule": "Each stage consumes the previous stage’s result.",
    "why": "This is the same four-stage order as the study notes.",
    "source": "Prof study notes, W12 p.11",
    "example": "The GPU can accelerate this work and can also do non-graphics calculations.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-order-269",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "match",
    "prompt": "Match each motion or texture term to its meaning.",
    "pairs": [
      [
        "Dynamics",
        "Position from the laws of physics"
      ],
      [
        "Kinematics",
        "Position from joints and appendages"
      ],
      [
        "Texture wrapping",
        "Repeat a 2D image around an object"
      ],
      [
        "Texture filtering",
        "Handle minification or magnification of the texture"
      ]
    ],
    "rule": "Motion method and texture method are different pairs. Do not cross them.",
    "why": "A dropped ball is dynamics. An arm pose is kinematics. Wrapping repeats. Filtering resizes.",
    "source": "Prof study notes, W12 pp.11–12",
    "example": "Avars and motion capture sit with kinematics on the lecture slide.",
    "diagram": "motion",
    "pair": "dynamics-kinematics",
    "priority": "high",
    "id": "w12-match-270",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "match",
    "prompt": "Match each stage to what the lecture diagram associates with it.",
    "pairs": [
      [
        "Vertex processing",
        "Primitives"
      ],
      [
        "Rasterization",
        "Fragments"
      ],
      [
        "Fragment processing",
        "Processed fragments"
      ],
      [
        "Output merging",
        "Pixels on the 2D screen"
      ]
    ],
    "rule": "Follow the arrows: vertices to primitives, then fragments, then processed fragments, then pixels.",
    "why": "Textures are applied in fragment processing.",
    "source": "Computer graphics lecture, slide 16",
    "example": "A pixel is a point on the 2D grid.",
    "diagram": "pipeline",
    "pair": "",
    "priority": "high",
    "id": "w12-match-271",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "match",
    "prompt": "Match each light term from the professor’s notes to its meaning.",
    "pairs": [
      [
        "Ambient light",
        "Constant lighting applied throughout the scene"
      ],
      [
        "Emissive light",
        "Light emitted directly by the object"
      ],
      [
        "Specular reflection",
        "Reflection from a smooth surface"
      ],
      [
        "Diffuse reflection",
        "Reflected light that is scattered"
      ]
    ],
    "rule": "Ambient is the scene. Emissive is the object. Specular is smooth. Diffuse is scattered.",
    "why": "Refraction is light passing through, and it is not one of these four.",
    "source": "Prof study notes, W12 p.12",
    "example": "The Phong slide uses a different list for “diffuse” and “specular” as light types. Read which list the question names.",
    "diagram": "",
    "pair": "specular-diffuse",
    "priority": "high",
    "id": "w12-match-272",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "match",
    "prompt": "Match modeling, rendering, displaying, and the GPU to their meanings.",
    "pairs": [
      [
        "Modeling",
        "Constructs the digital scene"
      ],
      [
        "Rendering",
        "Projects the scene onto a flat image and sets pixel colours"
      ],
      [
        "Displaying",
        "Presents the result or stores the images"
      ],
      [
        "GPU",
        "Accelerates graphics calculations and can do non-graphics work"
      ]
    ],
    "rule": "Build the scene, make the image, present or store it. The GPU speeds the graphics work.",
    "why": "Rendering is the step that turns the 3D scene into a 2D image.",
    "source": "Prof study notes, W12 p.11",
    "example": "Real-time game viewing is displaying.",
    "diagram": "",
    "pair": "model-render",
    "priority": "high",
    "id": "w12-match-273",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "match",
    "prompt": "Match each vertex attribute to its description.",
    "pairs": [
      [
        "Position",
        "Where it is in 3D space, as x, y, and z"
      ],
      [
        "Colour",
        "An RGBA value"
      ],
      [
        "Normal",
        "The direction the vertex is facing"
      ],
      [
        "Texture",
        "A 2D image used to decorate the surface"
      ]
    ],
    "rule": "Location, colour, direction, and the decorative image are four different attributes.",
    "why": "Alpha inside RGBA is transparency. Values on the lecture slide range from 0.0 to 1.0.",
    "source": "Computer graphics lecture, slide 5",
    "example": "The mesh is made by connecting vertices into faces.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-match-274",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "match",
    "prompt": "Match each animation term to its meaning.",
    "pairs": [
      [
        "Storyboard",
        "Sketches that summarize the whole animation"
      ],
      [
        "Frame",
        "One image in the sequence"
      ],
      [
        "Key frame",
        "A frame at a specified important moment"
      ],
      [
        "In-betweening",
        "Producing the frames that fill the gaps"
      ]
    ],
    "rule": "The plan, one image, a chosen moment, and the fill are different.",
    "why": "The storyboard is not the final collection of all rendered frames.",
    "source": "Prof study notes, W12 p.12",
    "example": "Viewing the finished sequence comes after the in-between frames exist.",
    "diagram": "animation",
    "pair": "",
    "priority": "high",
    "id": "w12-match-275",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "match",
    "prompt": "Match each Phong lighting type on the lecture slide to its example.",
    "pairs": [
      [
        "Diffuse",
        "A distant directional light, like the sun"
      ],
      [
        "Specular",
        "A point of light, like a bulb or a flashlight"
      ],
      [
        "Ambient",
        "Constant light applied to everything in the scene"
      ],
      [
        "Emissive",
        "Light emitted directly by the object"
      ]
    ],
    "rule": "Use the Phong slide’s examples, not the reflection-wording pair.",
    "why": "Specular reflection in the professor’s notes means a smooth-surface highlight. This match uses the Phong type list.",
    "source": "Computer graphics lecture, slide 19",
    "example": "Ambient and emissive are still “scene” versus “the object.”",
    "diagram": "",
    "pair": "ambient-emissive",
    "priority": "high",
    "id": "w12-match-276",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "match",
    "prompt": "Match each pipeline word to the lecture’s definition.",
    "pairs": [
      [
        "Primitive",
        "An input to the pipeline"
      ],
      [
        "Fragment",
        "A 3D projection of a pixel"
      ],
      [
        "Pixel",
        "A point on the screen in the 2D grid"
      ],
      [
        "Graphics card",
        "Attached to the computer’s bus, with a GPU that speeds graphics work"
      ]
    ],
    "rule": "Primitive, fragment, and pixel are three different pipeline words.",
    "why": "The GPU can also be programmed for non-graphics calculations.",
    "source": "Computer graphics lecture, slides 16 and 17",
    "example": "Rasterization is the stage that produces fragments.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-match-277",
    "subtopic": "pipeline"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "What is the process of making a game called?",
    "options": [
      "Game development",
      "Game rendering",
      "The Game Design Document",
      "Game networking"
    ],
    "answer": "Game development",
    "rule": "The process of making a game is called game development.",
    "why": "It starts with an idea, then design, then implementation.",
    "source": "Game development lecture, slide 3",
    "example": "The design is described in a Game Design Document.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-278",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "Which of these is not listed as Game Design Document content?",
    "options": [
      "The company’s tax records",
      "The storyline",
      "Level design",
      "Sound effects"
    ],
    "answer": "The company’s tax records",
    "rule": "The document describes the game: story, gameplay, levels, interface, animation, effects, sound, and cut scenes.",
    "why": "The lecture also names weapons, the type of GUI animation, special effects, and dramatic cut scenes.",
    "source": "Game development lecture, slide 4",
    "example": "It is a shared description of what to build, not a billing file.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-279",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "Which skill is listed as fundamental?",
    "options": [
      "A solid understanding of mathematics and physics",
      "Accounting",
      "Public speaking",
      "Network cabling certification"
    ],
    "answer": "A solid understanding of mathematics and physics",
    "rule": "The source emphasizes mathematics and physics, 2D image editing, and programming in at least one language.",
    "why": "The lecture prefers C++ or C, and names Photoshop as a 2D image editor.",
    "source": "Game development lecture, slide 5",
    "example": "Those are preparation. They are not a substitute for the design document.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-280",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "Which languages does the lecture prefer for this work?",
    "options": [
      "C++ or C",
      "HTML or CSS only",
      "SQL only",
      "Swift only"
    ],
    "answer": "C++ or C",
    "rule": "The lecture says the ability to program in at least one language, preferably C++ or C.",
    "why": "Swift is the iPhone fit from the languages week. It is not the preference on this slide.",
    "source": "Game development lecture, slide 5",
    "example": "Building an engine from scratch in the notes uses a language such as C++ and an IDE such as Visual Studio.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-281",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "Which software is the lecture’s example of 2D image editing?",
    "options": [
      "Photoshop",
      "Unreal Engine",
      "Ogre3D",
      "Visual Studio"
    ],
    "answer": "Photoshop",
    "rule": "2D image editing is a fundamental skill. Photoshop is the example.",
    "why": "Unreal and Unity are engines. Ogre3D is a free engine. Visual Studio is the IDE in the from-scratch path.",
    "source": "Game development lecture, slide 5",
    "example": "Image editing is not the same job as rendering the 3D scene.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w13-mcq-282",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "What is a game engine?",
    "options": [
      "Software used to develop games",
      "A design document",
      "A graphics card",
      "A kind of controller"
    ],
    "answer": "Software used to develop games",
    "rule": "A game engine is software used to develop games.",
    "why": "It contains cooperating components. The lecture’s example name is Unity, among others.",
    "source": "Game development lecture, slide 6",
    "example": "You can use a ready-made engine or build one from scratch.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-283",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "In the C++ tutorial on the lecture slides, what kind of game was built?",
    "options": [
      "A console game with standard C++ libraries and no graphics",
      "A 3D shooter in Unreal",
      "A browser game in JavaScript",
      "A native Swift iPhone game"
    ],
    "answer": "A console game with standard C++ libraries and no graphics",
    "rule": "The slide says standard C++ libraries were used to build a game on a console screen, with no graphics.",
    "why": "The later Unreal tutorial is a different slide: it shows the engine and adding an object.",
    "source": "Game development lecture, slide 9",
    "example": "High-quality graphics are why the lecture says you then need a graphics and animation engine.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-284",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "What are the two graphics libraries named as most popular?",
    "options": [
      "OpenGL and DirectX (Direct3D)",
      "Unity and Unreal",
      "TCP and UDP",
      "Photoshop and Visual Studio"
    ],
    "answer": "OpenGL and DirectX (Direct3D)",
    "rule": "OpenGL and Direct3D are the graphics APIs in the notes.",
    "why": "They render geometry from viewpoints. Unity and Unreal are engines. TCP and UDP are networking protocols.",
    "source": "Game development lecture, slide 11",
    "example": "A polygon is transformed into triangles before hardware rendering.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-285",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "What are the building blocks of every 3D polygon rendering in this lecture?",
    "options": [
      "Triangles",
      "Circles",
      "Pixels only, with no triangles",
      "Storyboard frames"
    ],
    "answer": "Triangles",
    "rule": "Triangles are the building blocks. A polygon is converted into triangles for hardware rendering.",
    "why": "All perspective transformations in that description are performed on the triangles.",
    "source": "Game development lecture, slide 11",
    "example": "Complex scenes can contain many triangles. Scene-management structures organize that work.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-286",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "How do 2D and 3D games show their worlds, in the lecture?",
    "options": [
      "2D uses sequential pictures; 3D uses triangles rendered with a transformation, shown as pixels",
      "2D uses triangles; 3D uses only sequential pictures",
      "Both use only text",
      "Both are defined as sound files"
    ],
    "answer": "2D uses sequential pictures; 3D uses triangles rendered with a transformation, shown as pixels",
    "rule": "2D animation in this lecture is sequential pictures. 3D models are triangles rendered from viewpoints.",
    "why": "Transformations place the view. The image appears as pixels.",
    "source": "Game development lecture, slide 12",
    "example": "Do not swap the 2D and 3D methods.",
    "diagram": "",
    "pair": "2d-3d",
    "priority": "high",
    "id": "w13-mcq-287",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "Which protocol is connection-oriented and sends data reliably and in order?",
    "options": [
      "TCP",
      "UDP",
      "DirectX",
      "A storyboard"
    ],
    "answer": "TCP",
    "rule": "TCP is connection-oriented, reliable, and ordered.",
    "why": "UDP is connectionless and does not guarantee arrival or order.",
    "source": "Prof study notes, W13 p.14",
    "example": "The lecture’s slower-paced examples for reliable ordered messages are games such as Ludo and chess.",
    "diagram": "tcpudp",
    "pair": "tcp-udp",
    "priority": "high",
    "id": "w13-mcq-288",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "mcq",
    "prompt": "Path planning belongs to which game AI area?",
    "options": [
      "Steering",
      "Locomotion",
      "Decision making",
      "Rendering"
    ],
    "answer": "Steering",
    "rule": "Steering is how the agent moves from one point to another, including a route or a movement pattern.",
    "why": "Locomotion is the physical motion: walk, run, jump, or climb. Decision making chooses the action.",
    "source": "Prof study notes, W13 p.14",
    "example": "A poor route with the right action is a steering problem.",
    "diagram": "ai",
    "pair": "steer-decide",
    "priority": "high",
    "id": "w13-mcq-289",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "mcq",
    "prompt": "Which is listed as a decision-making technique?",
    "options": [
      "Genetic algorithms",
      "Texture wrapping",
      "Motion capture",
      "Output merging"
    ],
    "answer": "Genetic algorithms",
    "rule": "Decision making may use neural networks, genetic algorithms, or rule-based AI.",
    "why": "The source does not require implementing those techniques in code. Know their role.",
    "source": "Game development lecture, slide 14",
    "example": "Motion capture belongs with kinematics in the graphics week, not with this decision list.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-290",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "The Unreal tutorial on the later lecture slide shows how to:",
    "options": [
      "Use Unreal Engine and add an object",
      "Install apt packages",
      "Create a GitHub issue",
      "Write the console game with no graphics"
    ],
    "answer": "Use Unreal Engine and add an object",
    "rule": "That slide is the Unreal tutorial, separate from the C++ console example.",
    "why": "Unreal is listed with Unity as a commercial engine.",
    "source": "Game development lecture, slide 15",
    "example": "Irrlicht and Ogre3D are the free-engine examples.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-291",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "A fast-paced game whose state changes rapidly favours which protocol in the notes?",
    "options": [
      "UDP",
      "TCP",
      "Neither; the notes ban both",
      "Only a graphics API"
    ],
    "answer": "UDP",
    "rule": "UDP is the fit when frequently changing state favours speed.",
    "why": "TCP is the fit for slower-paced play where reliable ordered messages matter. A game need not use only one protocol.",
    "source": "Prof study notes, W13 p.14",
    "example": "UDP does not guarantee arrival or order.",
    "diagram": "tcpudp",
    "pair": "tcp-udp",
    "priority": "high",
    "id": "w13-mcq-292",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "Which of these belongs in a Game Design Document?",
    "options": [
      "Cut scenes",
      "Operating-system driver source",
      "Payroll records",
      "Server billing invoices"
    ],
    "answer": "Cut scenes",
    "rule": "The document includes story, gameplay, levels, interface, animation, effects, sound, and cut scenes.",
    "why": "It is a shared description of what to build.",
    "source": "Prof study notes, W13 p.13",
    "example": "Weapons, GUI animation, and special effects are on the lecture list too.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-293",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "In polygon rendering, polygons are converted into what before hardware rendering?",
    "options": [
      "Triangles",
      "Key frames",
      "TCP segments as the geometry",
      "Storyboard panels"
    ],
    "answer": "Triangles",
    "rule": "Polygons are converted into triangles for hardware rendering.",
    "why": "Transformations place the view, and the image appears as pixels.",
    "source": "Prof study notes, W13 p.13",
    "example": "OpenGL and Direct3D are the APIs named for this work.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-294",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "Which statement about UDP is true in the notes?",
    "options": [
      "It does not guarantee arrival or order",
      "It guarantees successful delivery",
      "It is connection-oriented",
      "Every game must use only UDP"
    ],
    "answer": "It does not guarantee arrival or order",
    "rule": "UDP is connectionless and does not guarantee arrival or order.",
    "why": "The examples do not mean every game must use only one protocol, and UDP does not guarantee delivery.",
    "source": "Prof study notes, W13 p.14",
    "example": "The lecture also calls UDP fast, and lists a maximum buffer of 4096 bytes as a disadvantage.",
    "diagram": "tcpudp",
    "pair": "tcp-udp",
    "priority": "high",
    "id": "w13-mcq-295",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "mcq",
    "prompt": "An agent chooses the wrong action but follows its route correctly. Which responsibility needs work?",
    "options": [
      "Decision making",
      "Steering",
      "Locomotion",
      "Audio"
    ],
    "answer": "Decision making",
    "rule": "Choosing the action is decision making. Following the route is steering and locomotion.",
    "why": "If the action is right but the route is poor, the responsibility that changes is steering.",
    "source": "Prof study notes, W13 p.14",
    "example": "Seeking cover is the decision. The path around an obstacle is steering. The run is locomotion.",
    "diagram": "ai",
    "pair": "steer-decide",
    "priority": "high",
    "id": "w13-mcq-296",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "mcq",
    "prompt": "An agent picks a suitable action but takes a poor route. Which responsibility needs work?",
    "options": [
      "Steering",
      "Decision making",
      "Audio",
      "Memory management"
    ],
    "answer": "Steering",
    "rule": "Steering is how the agent gets from one point to another.",
    "why": "The action was already right, so decision making is not the failed part. A poor running animation would be locomotion.",
    "source": "Prof study notes, W13 p.14",
    "example": "Path planning and pattern-based movement are steering examples.",
    "diagram": "ai",
    "pair": "locomotion-steering",
    "priority": "high",
    "id": "w13-mcq-297",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "What do scene-management data structures do?",
    "options": [
      "Organize rendering work as scenes full of triangles become complex",
      "Choose the agent’s action",
      "Guarantee UDP delivery",
      "Replace the audio component"
    ],
    "answer": "Organize rendering work as scenes full of triangles become complex",
    "rule": "Scene management keeps a complex scene efficient. It is not one of the three AI roles.",
    "why": "The lecture says thousands of triangles can bring the frame rate down, so those structures are for efficiency.",
    "source": "Prof study notes, W13 p.13",
    "example": "Rendering still generates the visual scene. Scene management organizes that work.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-298",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "What is the main purpose of the Game Design Document?",
    "options": [
      "A shared description of what to build",
      "The engine’s source code",
      "A network trace",
      "A test log of one defect"
    ],
    "answer": "A shared description of what to build",
    "rule": "The document describes the intended game so people share one description of what to build.",
    "why": "It includes story, gameplay, levels, interface, animation, effects, sound, and cut scenes.",
    "source": "Prof study notes, W13 p.13",
    "example": "Implementation comes after that design, using a ready-made engine or one built from scratch.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-299",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "How do 2D games commonly animate characters in these notes?",
    "options": [
      "With sequential pictures",
      "With TCP packets as the pictures",
      "With memory-management charts",
      "With the Game Design Document as the animation"
    ],
    "answer": "With sequential pictures",
    "rule": "2D games can animate characters with sequential pictures.",
    "why": "3D games construct models with triangles and render them from viewpoints.",
    "source": "Prof study notes, W13 p.13",
    "example": "Sequential pictures are not triangles.",
    "diagram": "",
    "pair": "2d-3d",
    "priority": "high",
    "id": "w13-mcq-300",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "Which preparation does the source emphasize?",
    "options": [
      "Mathematics and physics, 2D image editing, and programming in at least one language",
      "Only one engine’s menus",
      "Only a networking certificate",
      "Only drawing, with no programming"
    ],
    "answer": "Mathematics and physics, 2D image editing, and programming in at least one language",
    "rule": "Those three are the preparation the professor’s notes emphasize.",
    "why": "The lecture adds “preferably C++ or C” and Photoshop as the image-editing example.",
    "source": "Prof study notes, W13 p.13",
    "example": "You can still choose a ready-made engine afterward.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-301",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "Which component handles player input?",
    "options": [
      "User controls",
      "Audio",
      "Memory management",
      "The Game Design Document"
    ],
    "answer": "User controls",
    "rule": "User controls handle player input.",
    "why": "Audio handles sounds. Memory management manages the memory the game uses. The design document is not an engine component.",
    "source": "Prof study notes, W13 p.13",
    "example": "Match the task: input, motion, drawing, sound, online play, action choice, or memory.",
    "diagram": "engine",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-302",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "Which component manages the memory the game uses?",
    "options": [
      "Memory management",
      "User controls",
      "Audio",
      "Steering"
    ],
    "answer": "Memory management",
    "rule": "Memory management is one of the seven engine components.",
    "why": "Do not drop it when you list the engine. Steering is an AI responsibility, not this component’s name.",
    "source": "Prof study notes, W13 p.13",
    "example": "The seven are user controls, mathematics and physics, rendering, audio, networking, artificial intelligence, and memory management.",
    "diagram": "engine",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-303",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "Why does the lecture say a network engine is needed?",
    "options": [
      "So multiple players can meet in the same online session",
      "So a console game with no graphics can compile",
      "So Photoshop can edit a texture",
      "So the design document can be printed"
    ],
    "answer": "So multiple players can meet in the same online session",
    "rule": "Networking supports players in a shared online session.",
    "why": "High-quality graphics need a graphics and animation engine. Falling objects need mathematics and physics.",
    "source": "Game development lecture, slide 10",
    "example": "TCP and UDP are the protocol choices inside that networking discussion.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-304",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "mcq",
    "prompt": "Walk, run, jump, and climb are examples of:",
    "options": [
      "Locomotion",
      "Steering",
      "Decision making",
      "Scene management"
    ],
    "answer": "Locomotion",
    "rule": "Locomotion is how the character performs the physical motion.",
    "why": "Steering plans the route. Decision making chooses the action. Scene management keeps complex rendering efficient.",
    "source": "Prof study notes, W13 p.14",
    "example": "Performing the run, after a route exists, is locomotion.",
    "diagram": "ai",
    "pair": "locomotion-steering",
    "priority": "high",
    "id": "w13-mcq-305",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "mcq",
    "prompt": "Neural networks, genetic algorithms, and rule-based AI are used for:",
    "options": [
      "Decision making",
      "Locomotion only",
      "Texture filtering",
      "Package installation"
    ],
    "answer": "Decision making",
    "rule": "Those three are the decision-making techniques named in the source.",
    "why": "You are not asked to implement them. Know that they help choose an action.",
    "source": "Game development lecture, slide 14",
    "example": "A rule that selects “seek cover” is decision making even before any route exists.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-306",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "The lecture lists which UDP disadvantage about buffer size?",
    "options": [
      "A maximum buffer size of 4096 bytes",
      "A larger buffer than TCP",
      "No buffer, because delivery is guaranteed",
      "A buffer that replaces triangles"
    ],
    "answer": "A maximum buffer size of 4096 bytes",
    "rule": "The slide lists UDP as not reliable and gives a maximum buffer size of 4096 bytes.",
    "why": "TCP’s disadvantage on that slide is that it is not as fast as UDP in most cases. TCP’s advantage is reliable delivery and a large buffer.",
    "source": "Game development lecture, slide 13",
    "example": "Fast-paced shooters and races are the UDP examples. Chess and Ludo are the TCP examples.",
    "diagram": "tcpudp",
    "pair": "tcp-udp",
    "priority": "high",
    "id": "w13-mcq-307",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "Which pair are the free engine examples?",
    "options": [
      "Irrlicht and Ogre3D",
      "Unreal and Unity",
      "OpenGL and Direct3D",
      "TCP and UDP"
    ],
    "answer": "Irrlicht and Ogre3D",
    "rule": "Irrlicht and Ogre3D are the free engines on the slide. Unreal and Unity are the commercial examples.",
    "why": "OpenGL and Direct3D are graphics APIs, not the engine examples. TCP and UDP are protocols.",
    "source": "Game development lecture, slide 8",
    "example": "A free engine is downloaded and used at no cost. A commercial engine may require a license fee.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w13-mcq-308",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "Which pair are the commercial engine examples?",
    "options": [
      "Unreal Engine and Unity",
      "Irrlicht and Ogre3D",
      "OpenGL and Direct3D",
      "Photoshop and Visual Studio"
    ],
    "answer": "Unreal Engine and Unity",
    "rule": "Unreal and Unity are the commercial examples. Irrlicht and Ogre3D are free.",
    "why": "A commercial path on the methods slide is to download the engine and pay a license fee.",
    "source": "Game development lecture, slide 8",
    "example": "You can also build an engine from scratch with C++ and an IDE such as Visual Studio.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w13-mcq-309",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "mcq",
    "prompt": "Choosing an unsuitable destination, taking a poor route, and missing sound are three failures of:",
    "options": [
      "Decision making, steering, and audio",
      "One single component that covers all three",
      "Only the rendering pipeline",
      "Only TCP"
    ],
    "answer": "Decision making, steering, and audio",
    "rule": "The destination is the decision. The route is steering. Missing sound is the audio engine.",
    "why": "One component cannot stand for all three, because they solve different problems.",
    "source": "Prof study notes, W13 pp.16–17",
    "example": "An unrealistic fall would point at mathematics and physics, which is a fourth symptom in the matching set.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-310",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "Falling objects are the job of which engine component?",
    "options": [
      "Mathematics and physics",
      "Audio",
      "User controls",
      "Memory management"
    ],
    "answer": "Mathematics and physics",
    "rule": "Mathematics and physics implement motion and falling objects.",
    "why": "Rendering generates the visual scene. It does not, by itself, decide the fall.",
    "source": "Prof study notes, W13 p.13",
    "example": "Dynamics, from the graphics week, is the related idea of using physical laws.",
    "diagram": "engine",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-311",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "What does the lecture say about perspective transformations?",
    "options": [
      "They are performed on the triangles through the graphics APIs",
      "They are performed on the Game Design Document",
      "They replace UDP",
      "They are a kind of retrospective"
    ],
    "answer": "They are performed on the triangles through the graphics APIs",
    "rule": "The graphics library renders triangles from a point of view, with perspective.",
    "why": "A polygon becomes triangles before that hardware rendering.",
    "source": "Game development lecture, slide 11",
    "example": "The resulting image is pixels on the screen.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-312",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "High-quality graphics and animation, in the lecture, require you to:",
    "options": [
      "Use or build a graphics and animation engine",
      "Avoid all engines",
      "Use only the console C++ example",
      "Store the art in a pull request"
    ],
    "answer": "Use or build a graphics and animation engine",
    "rule": "The console C++ example had no graphics. High-quality graphics need an engine.",
    "why": "Online multiplayer needs a network engine. Falling objects need mathematics and physics.",
    "source": "Game development lecture, slide 10",
    "example": "Scene-management structures are the efficiency tool when triangle counts get large.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-313",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "order",
    "prompt": "Put the game-development route in the order the answer key uses.",
    "items": [
      "Build the preparation: mathematics and physics, 2D image editing, and programming",
      "Start with a game idea",
      "Design it in a Game Design Document",
      "Implement it with a ready-made engine or one built from scratch"
    ],
    "rule": "Preparation comes first in that ordering, then the idea, then the shared design, then the build.",
    "why": "The professor’s notes also say development starts with an idea, followed by design and implementation. The vetted four-step order places the skill preparation before the idea.",
    "source": "Prof study notes, W13 p.13",
    "example": "The design document includes story, gameplay, levels, interface, animation, effects, sound, and cut scenes.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-order-314",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "order",
    "prompt": "Put the polygon-to-screen workflow in order.",
    "items": [
      "Build the model from polygons",
      "Convert the polygons into triangles for hardware rendering",
      "Apply transformations to place the view",
      "The image appears as pixels"
    ],
    "rule": "Hardware rendering uses triangles, the view is placed by transformations, and pixels are the result.",
    "why": "OpenGL and Direct3D are the APIs that support rendering from viewpoints.",
    "source": "Prof study notes, W13 p.13",
    "example": "2D games, by contrast, can animate with sequential pictures.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-order-315",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "order",
    "prompt": "An agent reaches cover. Put the work in order.",
    "items": [
      "The agent selects seek cover as its action",
      "The agent plans a route around the obstacle",
      "The agent performs the running movement along the route",
      "The agent arrives at cover"
    ],
    "rule": "The action is chosen before the route, and the run follows the route.",
    "why": "Decision making, then steering, then locomotion.",
    "source": "Prof study notes, W13 p.14",
    "example": "A wrong action with a correct route is still a decision-making problem.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-order-316",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "order",
    "prompt": "Put these engine needs in the order the lecture argues for them.",
    "items": [
      "A console prototype can exist with standard libraries and no graphics",
      "High-quality graphics need a graphics and animation engine",
      "Shared online play needs a network engine",
      "A complex triangle scene needs scene-management structures for efficiency"
    ],
    "rule": "Each need appears when the game asks for something the previous setup does not provide.",
    "why": "Mathematics and physics are the component for falling objects, alongside these needs.",
    "source": "Game development lecture, slides 9 and 10",
    "example": "Memory management is still one of the seven components even though it is not this sequence.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-order-317",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "order",
    "prompt": "Put a 3D model’s appearance on screen in order.",
    "items": [
      "Triangles form the 3D model",
      "A viewpoint is chosen",
      "A matrix transformation renders that view",
      "The result is shown as pixels"
    ],
    "rule": "The model exists before a view of it can be rendered, and pixels are the result.",
    "why": "The lecture contrasts this with 2D sequential pictures.",
    "source": "Game development lecture, slide 12",
    "example": "Polygons were converted into those triangles first.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-order-318",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "order",
    "prompt": "Put the diagnosis of three symptoms in the order the notes tell the story.",
    "items": [
      "The character chooses an unsuitable destination",
      "The character then takes a poor route",
      "The running motion itself may still be a separate question",
      "Missing sound is yet another component, the audio engine"
    ],
    "rule": "Choice, route, body movement, and sound are four different responsibilities.",
    "why": "Decision making, steering, locomotion, and audio do not collapse into one component.",
    "source": "Prof study notes, W13 pp.14 and 16",
    "example": "An unrealistic fall would be mathematics and physics instead of audio.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-order-319",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "order",
    "prompt": "Put the ways of obtaining an engine in the order the methods slide groups them.",
    "items": [
      "Decide to use a ready-made engine or to build one",
      "A free ready-made engine is downloaded at no cost",
      "A commercial ready-made engine may require a license fee",
      "Building from scratch uses a language such as C++ and an IDE such as Visual Studio"
    ],
    "rule": "The first fork is ready-made versus scratch. Free and commercial are the two ready-made paths.",
    "why": "Unity and Unreal are commercial examples. Irrlicht and Ogre3D are free examples.",
    "source": "Game development lecture, slide 7",
    "example": "The engine you obtain still has the seven components to account for.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-order-320",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "order",
    "prompt": "Put the protocol choice in the order a careful answer uses.",
    "items": [
      "Name what the game needs: reliable ordered messages, or speed for rapid state",
      "If reliable ordered messages matter, TCP fits the notes’ slower-paced examples",
      "If rapidly changing state favours speed, UDP fits",
      "Remember UDP does not guarantee arrival or order, and a game need not use only one protocol"
    ],
    "rule": "The requirement decides the protocol. The guarantee is part of the answer, not an afterthought.",
    "why": "Chess and Ludo illustrate TCP. Fast-paced shooters and races illustrate UDP.",
    "source": "Prof study notes, W13 p.14",
    "example": "Do not say UDP guarantees delivery.",
    "diagram": "tcpudp",
    "pair": "tcp-udp",
    "priority": "high",
    "id": "w13-order-321",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "match",
    "prompt": "Match each responsibility to its job.",
    "pairs": [
      [
        "Locomotion",
        "Walk, run, jump, or climb"
      ],
      [
        "Steering",
        "Move from one point to another, such as planning a route"
      ],
      [
        "Decision making",
        "Choose an action using rules or another AI technique"
      ],
      [
        "Scene management",
        "Keep a complex scene efficient"
      ]
    ],
    "rule": "Body movement, route, chosen action, and rendering efficiency are four different jobs.",
    "why": "Neural networks, genetic algorithms, and rule-based AI belong to decision making.",
    "source": "Prof study notes, W13 p.14",
    "example": "Seek cover, plan around an obstacle, then run.",
    "diagram": "ai",
    "pair": "steer-decide",
    "priority": "high",
    "id": "w13-match-322",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "match",
    "prompt": "Match each engine component to the need it serves.",
    "pairs": [
      [
        "User controls",
        "Handle player input"
      ],
      [
        "Audio",
        "Handle sounds and sound effects"
      ],
      [
        "Networking",
        "Support players in a shared online session"
      ],
      [
        "Memory management",
        "Manage the memory used by the game"
      ]
    ],
    "rule": "Input, sound, online play, and memory are four of the seven components.",
    "why": "The other three are mathematics and physics, rendering, and artificial intelligence.",
    "source": "Prof study notes, W13 p.13",
    "example": "Missing sound is the audio component, not steering.",
    "diagram": "engine",
    "pair": "",
    "priority": "high",
    "id": "w13-match-323",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "match",
    "prompt": "Match each symptom to the responsibility.",
    "pairs": [
      [
        "Chooses an unsuitable destination",
        "Decision making"
      ],
      [
        "Takes a poor route",
        "Steering"
      ],
      [
        "Sound is missing",
        "Audio"
      ],
      [
        "A falling object moves unrealistically",
        "Mathematics and physics"
      ]
    ],
    "rule": "Four symptoms, four different parts. One component does not cover the others.",
    "why": "The practice response in the professor’s notes uses decision making, steering, and audio for the first three.",
    "source": "Prof study notes, W13 pp.16–17",
    "example": "Locomotion would be the right name if the run itself looked wrong while the route was fine.",
    "diagram": "ai",
    "pair": "",
    "priority": "high",
    "id": "w13-match-324",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "match",
    "prompt": "Match each term to its description.",
    "pairs": [
      [
        "TCP",
        "Connection-oriented, reliable, and ordered"
      ],
      [
        "UDP",
        "Connectionless, with no guarantee of arrival or order"
      ],
      [
        "OpenGL and Direct3D",
        "Graphics APIs for rendering geometry from viewpoints"
      ],
      [
        "Game Design Document",
        "A shared description of what to build"
      ]
    ],
    "rule": "Two protocols, the graphics APIs, and the design document are different.",
    "why": "UDP favouring speed does not mean it guarantees delivery.",
    "source": "Prof study notes, W13 pp.13–14",
    "example": "Triangles are what those graphics APIs render after polygons are converted.",
    "diagram": "tcpudp",
    "pair": "tcp-udp",
    "priority": "high",
    "id": "w13-match-325",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "match",
    "prompt": "Match each engine to the description on the lecture slides.",
    "pairs": [
      [
        "Unreal Engine",
        "A commercial engine, and the later tutorial for adding an object"
      ],
      [
        "Unity",
        "A commercial engine named beside Unreal"
      ],
      [
        "Irrlicht",
        "A free engine example"
      ],
      [
        "Ogre3D",
        "The other free engine example"
      ]
    ],
    "rule": "Unreal and Unity are the commercial pair. Irrlicht and Ogre3D are the free pair.",
    "why": "A free engine is downloaded at no cost. A commercial engine may require a license fee. OpenGL is a graphics API, not one of these four.",
    "source": "Game development lecture, slide 8",
    "example": "A third path is to write the engine from scratch.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-match-326",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "match",
    "prompt": "Match each need to what solves it.",
    "pairs": [
      [
        "High-quality graphics and animation",
        "A graphics and animation engine"
      ],
      [
        "Several players in one online session",
        "A network engine"
      ],
      [
        "Motion and objects falling",
        "Mathematics and physics"
      ],
      [
        "Thousands of triangles slowing the frame rate",
        "Scene-management data structures"
      ]
    ],
    "rule": "Drawing, online play, physical motion, and efficiency are different needs.",
    "why": "The lecture states each of these needs on the “why engines” slide.",
    "source": "Game development lecture, slide 10",
    "example": "Memory management is a component too, but it is not the fix named for the triangle-count problem.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-match-327",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "match",
    "prompt": "Match each statement to TCP or UDP as the lecture’s table states it.",
    "pairs": [
      [
        "Reliable, with a large buffer",
        "TCP: reliable and ordered"
      ],
      [
        "Fast, and not reliable",
        "UDP: connectionless and not reliable"
      ],
      [
        "Better fit for chess or Ludo in the notes",
        "TCP: the slower-paced examples"
      ],
      [
        "The slide’s maximum buffer of 4096 bytes",
        "UDP: the buffer size the slide states"
      ]
    ],
    "rule": "Reliability and the large buffer go with TCP. Speed, no reliability guarantee, and the 4096-byte note go with UDP.",
    "why": "TCP is not as fast as UDP in most cases, on that slide.",
    "source": "Game development lecture, slide 13",
    "example": "Fast-paced shooters and races are the UDP game examples.",
    "diagram": "",
    "pair": "tcp-udp",
    "priority": "high",
    "id": "w13-match-328",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "match",
    "prompt": "Match each AI question to the role that answers it.",
    "pairs": [
      [
        "How does the body walk, run, jump, or climb?",
        "Locomotion"
      ],
      [
        "How does the agent move from one point to another?",
        "Steering"
      ],
      [
        "Which action should the agent choose?",
        "Decision making"
      ],
      [
        "Which techniques does the source name for that choice?",
        "Neural networks, genetic algorithms, and rule-based AI"
      ]
    ],
    "rule": "The three roles ask different questions. The technique list belongs to decision making.",
    "why": "You do not have to implement the techniques. Know their role.",
    "source": "Prof study notes, W13 p.14",
    "example": "A correct action with a poor route is steering, not a new decision technique.",
    "diagram": "ai",
    "pair": "locomotion-steering",
    "priority": "high",
    "id": "w13-match-329",
    "subtopic": "game-ai"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "In class the operating system was called the government of the computer. What does that picture decide?",
    "options": [
      "Applications reach hardware only by going through the OS",
      "Each application talks to the SSD directly",
      "The scheduler installs packages",
      "A driver chooses which thread is runnable"
    ],
    "answer": "Applications reach hardware only by going through the OS",
    "rule": "The OS is the only layer that communicates with the hardware. Everything passes through it.",
    "why": "Word prepares a page. The OS assigns the printer. The printer does not take orders from Word.",
    "source": "Lecture Nov 4",
    "example": "A Python program talks to Python, Python talks to the OS, and the OS talks to the hardware.",
    "diagram": "os-layers",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-n001",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "Which order of layers matches the Nov 4 explanation?",
    "options": [
      "Hardware, then the operating system, then languages and applications",
      "Applications, then hardware, then the OS",
      "Drivers, then the scheduler, then apt",
      "The command line, then the GPU, then the file"
    ],
    "answer": "Hardware, then the operating system, then languages and applications",
    "rule": "Hardware is the first layer. The OS sits on it. Languages and applications sit above the OS.",
    "why": "Windows, Linux, and macOS were the operating-system examples. Python, Java, and C# were language examples. Word, Excel, and WhatsApp were application examples.",
    "source": "Lecture Nov 4",
    "example": "The printer is hardware. The printer driver is software the OS uses.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-n002",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "Microsoft Word is asked to print a page. Who actually sends the job to the printer?",
    "options": [
      "The operating system, after Word has prepared the page",
      "Word, because it owns the document",
      "The scheduler, because printing uses CPU turns",
      "apt, because printing is a package"
    ],
    "answer": "The operating system, after Word has prepared the page",
    "rule": "The application prepares the work. The OS assigns the hardware resource.",
    "why": "Word does not know how to drive the printer. It asks the OS.",
    "source": "Lecture Nov 4",
    "example": "The same split is the file read: the app asks, the OS checks, the driver retrieves.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-n003",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "A printer from HP is plugged in. What is the printer driver, in that lecture?",
    "options": [
      "Software, supplied for that printer, that the OS uses to talk to the device",
      "The paper tray",
      "A runnable thread",
      "The Windows dir command"
    ],
    "answer": "Software, supplied for that printer, that the OS uses to talk to the device",
    "rule": "A driver is software that communicates with a device on behalf of the OS.",
    "why": "Without that software the OS cannot give the device its instructions.",
    "source": "Lecture Nov 4",
    "example": "The study notes use the same word for the driver in a file read.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-n004",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "The CPU and the printer were both called what, when the OS was described as assigning them?",
    "options": [
      "Resources the OS controls: who may use them, and for how long",
      "Packages",
      "Relative paths",
      "Paradigms"
    ],
    "answer": "Resources the OS controls: who may use them, and for how long",
    "rule": "A resource is something applications need and cannot take for themselves.",
    "why": "The scheduler is how CPU time is handed out. A driver is how a device is reached.",
    "source": "Lecture Nov 4",
    "example": "An editor waiting for a keypress is not holding the CPU the whole time.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-n005",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "On the Windows command line in the Nov 4 demo, what does dir do?",
    "options": [
      "Lists the files in the current place",
      "Deletes a file after asking",
      "Installs a package",
      "Clears the screen"
    ],
    "answer": "Lists the files in the current place",
    "rule": "dir is the Windows command-line list. The graphical list is a window of icons.",
    "why": "cls clears that command screen. It does not list files.",
    "source": "Lecture Nov 4",
    "example": "The study-note pair for listing is Get-ChildItem on Windows and ls on Ubuntu.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-n006",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "What did cls do in the Windows command-line demonstration?",
    "options": [
      "Cleared the command screen",
      "Copied a file",
      "Printed the current directory",
      "Installed tree"
    ],
    "answer": "Cleared the command screen",
    "rule": "cls is a screen command, not a file or package command.",
    "why": "dir lists names. pwd, on Ubuntu, prints the current directory.",
    "source": "Lecture Nov 4",
    "example": "Do not treat cls as rm.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-n007",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "A window on the desktop and the command line are, in that lecture, two what?",
    "options": [
      "Interfaces to the operating system",
      "Device drivers",
      "Package managers",
      "Schedulers"
    ],
    "answer": "Interfaces to the operating system",
    "rule": "You can ask the OS through a window or by typing a command. The OS is still the layer that acts.",
    "why": "Opening Word opens one window for that program. dir is a typed command that lists files.",
    "source": "Lecture Nov 4",
    "example": "Linux in the same class is the command-line interface for the file tasks.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-n008",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "The Linux practice in that class was described as an activity with what stake?",
    "options": [
      "A bonus of 0.25% of the final grade, open, without LockDown Browser",
      "The whole Test 2 mark",
      "A closed-book quiz worth 20 points",
      "The graphics pipeline quiz"
    ],
    "answer": "A bonus of 0.25% of the final grade, open, without LockDown Browser",
    "rule": "He separated that activity from the closed tests. Its job was to learn the commands.",
    "why": "The activity name he gave is w8c1activity. Test 2 itself is a different sitting.",
    "source": "Lecture Nov 4",
    "example": "His advice was to try the commands once before looking up the answer.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w8-mcq-n009",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "He told the class to review the Linux commands by doing which first attempt?",
    "options": [
      "Answer once without searching, then check, and use a tool only to understand the command",
      "Ask for the letter of the answer before reading the command",
      "Skip pwd and go straight to rm",
      "Install every package before listing the directory"
    ],
    "answer": "Answer once without searching, then check, and use a tool only to understand the command",
    "rule": "The point of the activity is to know what the command does.",
    "why": "Searching for the answer first hides whether you can choose pwd, ls, cp, or rm.",
    "source": "Lecture Nov 4",
    "example": "The deciding rule is still the command’s job: list, copy, show text, or delete.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w8-mcq-n010",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "A program written in Python wants to use the disk. Which chain did he draw?",
    "options": [
      "The program, then Python, then the operating system, then the hardware",
      "The program straight to the hardware",
      "apt, then the scheduler, then the file name",
      "The driver, then the relative path, then Python"
    ],
    "answer": "The program, then Python, then the operating system, then the hardware",
    "rule": "The language runtime does not replace the OS. It still asks the OS for the hardware.",
    "why": "That is why an application can read a file without knowing the SSD model.",
    "source": "Lecture Nov 4",
    "example": "The study notes put the same idea in four file-read steps.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-n011",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "mcq",
    "prompt": "He said several programs can be open, each in its own window. What is each running program?",
    "options": [
      "Its own process, even though one OS is scheduling them",
      "One shared process for every window",
      "A package",
      "A path"
    ],
    "answer": "Its own process, even though one OS is scheduling them",
    "rule": "A process is one running instance. The OS is what shares the CPU among them.",
    "why": "Word and the slideshow were two programs on the screen at once in the demo.",
    "source": "Lecture Nov 4",
    "example": "Starting the same editor twice usually makes two processes.",
    "diagram": "program-process",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-n012",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "He walked a Windows path as C:, then folders, then notes.txt. That path is:",
    "options": [
      "Absolute, because it starts at the drive",
      "Relative, because it names a file",
      "A package name",
      "A process id"
    ],
    "answer": "Absolute, because it starts at the drive",
    "rule": "An absolute path starts at the system root or a Windows drive.",
    "why": "notes.txt by itself, with no drive or root, is relative to the current directory.",
    "source": "Lecture Nov 4",
    "example": "Ubuntu’s absolute example in the notes is /home/student/os-lab/notes.txt.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-n013",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "In the terminal demo he used cat while already inside the folder. What was cat for?",
    "options": [
      "To show the text stored in the named file",
      "To create the parent folders",
      "To refresh package metadata",
      "To ask before deleting"
    ],
    "answer": "To show the text stored in the named file",
    "rule": "cat displays the text. Being in the folder only changes whether a relative name is enough.",
    "why": "If the shell is not in that folder, the relative name can miss the file. pwd shows where you are.",
    "source": "Lecture Nov 4",
    "example": "After cp, cat the destination. Silence from cp is not proof.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-n014",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "He asked how a file request reaches a device. The order he pointed at on the slide was:",
    "options": [
      "Application, then OS service, then device driver, then the device",
      "Device, then the application, then apt",
      "Scheduler, then the home directory, then cat",
      "Package metadata, then the printer, then the path"
    ],
    "answer": "Application, then OS service, then device driver, then the device",
    "rule": "The app does not cross to the device by itself.",
    "why": "The reply comes back to the app as data or as an error.",
    "source": "Lecture Nov 4",
    "example": "Permission denied is decided in the OS check, before a successful read returns.",
    "diagram": "os-layers",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-n015",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "Other distributions may use apk or dnf. Why does that matter for the Ubuntu lab commands?",
    "options": [
      "apt commands are not interchangeable with another distribution’s package manager",
      "apk is a safer name for apt update",
      "dnf is how Ubuntu checks read permission",
      "You must run both apt and apk on every install"
    ],
    "answer": "apt commands are not interchangeable with another distribution’s package manager",
    "rule": "The package command depends on the distribution.",
    "why": "apt: command not found means you may not be on Ubuntu’s package manager.",
    "source": "OS study notes, section 5",
    "example": "tree --version is still the Ubuntu check after apt install tree.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w8-mcq-n016",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "Before rm, the notes tell you to print the directory and list the target. Why is the list step required?",
    "options": [
      "So you see the exact file name that will be deleted, with no recycle bin to undo it",
      "Because ls installs the file",
      "Because pwd changes the permission bits",
      "Because rm only works on absolute paths"
    ],
    "answer": "So you see the exact file name that will be deleted, with no recycle bin to undo it",
    "rule": "Regular rm does not use a desktop recycle bin.",
    "why": "rm -i then asks you to type y. The source file stays if you named only the copy.",
    "source": "Prof study notes, W8 p.3",
    "example": "A correct folder name does not mean you have named the right file inside it.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-n017",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "mcq",
    "prompt": "A music player and an editor share one CPU core and both stay responsive. Which explanation matches the notes?",
    "options": [
      "Runnable work gets short turns from the scheduler",
      "Both processes run at the same instant on that one core",
      "The waiting editor is moved to the GPU",
      "The OS closes one of them"
    ],
    "answer": "Runnable work gets short turns from the scheduler",
    "rule": "One core does not run every app at the same instant. It shares short turns.",
    "why": "Several cores can run threads at the same time. That is a different machine.",
    "source": "Prof study notes, W8 p.2",
    "example": "If the editor is waiting for a key, it need not hold the CPU.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-n018",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "The file is missing, the user is denied, or the device is unplugged. Why are these not one error?",
    "options": [
      "Each one fails a different check, so the read stops for a different reason",
      "The scheduler treats them as the same permission denial",
      "apt update fixes all three",
      "A relative path causes all three"
    ],
    "answer": "Each one fails a different check, so the read stops for a different reason",
    "rule": "Data returns only after the relevant checks succeed.",
    "why": "Retyping a path that is already correct does not change a permission decision.",
    "source": "Prof study notes, W8 p.2",
    "example": "Name the failed check before you choose a fix.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-n019",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "apt update has finished and tree is not on the machine yet. Which command actually installs it?",
    "options": [
      "sudo apt install tree",
      "apt show tree",
      "tree --version",
      "sudo apt update again"
    ],
    "answer": "sudo apt install tree",
    "rule": "update refreshes metadata. show displays information. install installs. --version verifies.",
    "why": "Omit sudo only when id -u prints 0.",
    "source": "Prof study notes, W8 p.3",
    "example": "Stopping after apt update leaves tree uninstalled.",
    "diagram": "apt",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-n020",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "cp prints nothing and you need to know whether the backup exists. What do you run?",
    "options": [
      "ls on both folders and cat on the destination",
      "rm -i on the source",
      "apt show tree",
      "id -u"
    ],
    "answer": "ls on both folders and cat on the destination",
    "rule": "No message from cp is not proof of success or of failure.",
    "why": "The source must still be there. cp does not remove it.",
    "source": "Prof study notes, W8 p.3",
    "example": "A second cp can overwrite the destination, so look before you repeat it.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-n021",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "order",
    "prompt": "Put the printer story from the lecture in order.",
    "items": [
      "Word prepares the page to be printed",
      "Word asks the operating system",
      "The OS assigns the printer and uses the driver",
      "The printer receives the instructions from the OS"
    ],
    "rule": "The application cannot skip the OS and drive the printer.",
    "why": "He used this story to show that every hardware request passes through the OS.",
    "source": "Lecture Nov 4",
    "example": "A missing driver stops the OS from talking to that printer.",
    "diagram": "os-layers",
    "pair": "",
    "priority": "high",
    "id": "w8-order-n022",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "order",
    "prompt": "Put the software stack he drew, from the bottom, in order.",
    "items": [
      "Hardware, such as the disk or a printer",
      "The operating system",
      "A language runtime such as Python, if the program needs one",
      "The application the person is using"
    ],
    "rule": "Each upper layer asks the one under it. Only the OS talks to the hardware.",
    "why": "Word is an application. Python is a language layer. Windows or Linux is the OS.",
    "source": "Lecture Nov 4",
    "example": "The file-read steps are the same stack, written as a request.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-order-n023",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "order",
    "prompt": "You are not root. Put the tree install in the order the notes require.",
    "items": [
      "Run id -u and see that it is not 0",
      "sudo apt update",
      "sudo apt install tree",
      "tree --version"
    ],
    "rule": "You learn whether sudo is required before the privileged commands, and you verify last.",
    "why": "apt show can sit between update and install when you want the package description.",
    "source": "Prof study notes, W8 p.3",
    "example": "If id -u is 0, drop sudo and keep the same order of update, install, version.",
    "diagram": "apt",
    "pair": "",
    "priority": "high",
    "id": "w8-order-n024",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "order",
    "prompt": "Put a careful copy in order.",
    "items": [
      "pwd, so you know the current directory",
      "ls, so you see the source file",
      "cp source destination",
      "ls and cat on the destination"
    ],
    "rule": "You cannot copy a source you have not found, and you cannot trust a silent cp.",
    "why": "Relative names are resolved from the directory pwd prints.",
    "source": "OS study notes, section 6",
    "example": "Then rm -i only the copy, if that is the task.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-order-n025",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "order",
    "prompt": "One core, two programs. Put the scheduling story in order.",
    "items": [
      "Both programs have been started, so each is a process",
      "A process that is waiting does not have to hold the CPU",
      "The scheduler picks a runnable thread",
      "That thread gets a short turn, then another runnable thread can run"
    ],
    "rule": "The scheduler only hands out time that a waiting process is not required to keep.",
    "why": "Multiple cores are the case where threads run at the same time.",
    "source": "Prof study notes, W8 p.2",
    "example": "Task Manager or ps and top let you see the processes. They are not the scheduler.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-order-n026",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "match",
    "prompt": "Match each lecture example to the layer it belongs to.",
    "pairs": [
      [
        "The printer hardware",
        "The device the OS assigns"
      ],
      [
        "The HP printer driver",
        "Software the OS uses to talk to that device"
      ],
      [
        "Microsoft Word",
        "An application that prepares the page"
      ],
      [
        "Windows or Linux",
        "The operating system everything passes through"
      ]
    ],
    "rule": "Hardware, driver, application, and OS are four different layers.",
    "why": "Word does not print by itself. The driver is not the printer.",
    "source": "Lecture Nov 4",
    "example": "Python would sit as a language layer between a Python program and the OS.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-match-n027",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "match",
    "prompt": "Match each command from the lecture and the notes to its job.",
    "pairs": [
      [
        "dir",
        "List files from the Windows command line"
      ],
      [
        "cls",
        "Clear the Windows command screen"
      ],
      [
        "ls",
        "List files on Ubuntu"
      ],
      [
        "cat",
        "Show the text in a file"
      ]
    ],
    "rule": "Listing, clearing the screen, and showing text are different jobs.",
    "why": "cp copies and leaves the source. rm deletes. Neither is in this set.",
    "source": "Lecture Nov 4",
    "example": "Get-ChildItem is the other Windows list command in the study notes.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-match-n028",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "match",
    "prompt": "Match each word to the decision it controls.",
    "pairs": [
      [
        "Program",
        "Stored instructions, including an editor that is not open"
      ],
      [
        "Process",
        "One running instance, with its own id and at least one thread"
      ],
      [
        "Waiting",
        "Does not have to occupy the CPU"
      ],
      [
        "Scheduler",
        "Chooses which runnable thread gets the next turn"
      ]
    ],
    "rule": "Stored, running, waiting, and choosing the turn are four different ideas.",
    "why": "A driver is not in this set. A driver talks to a device.",
    "source": "Prof study notes, W8 p.2",
    "example": "Two launches of one editor are usually two processes.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-match-n029",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "match",
    "prompt": "Match each apt step to what it does not do.",
    "pairs": [
      [
        "apt update",
        "Refreshes metadata and does not install tree"
      ],
      [
        "apt show tree",
        "Displays package information and does not install tree"
      ],
      [
        "apt install tree",
        "Installs tree and is not the version check"
      ],
      [
        "tree --version",
        "Checks that the command launches and is not the install"
      ]
    ],
    "rule": "Refresh, inspect, install, and verify are four gates.",
    "why": "sudo is omitted only when id -u is 0. That does not change this order.",
    "source": "Prof study notes, W8 p.3",
    "example": "WinGet’s refresh is winget source update, not apt update.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-match-n030",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "match",
    "prompt": "Match the failure to the check that failed.",
    "pairs": [
      [
        "permission denied on a path that is already correct",
        "The access check refused the user"
      ],
      [
        "cp says No such file",
        "The source path does not name an existing file"
      ],
      [
        "the device is disconnected",
        "The driver cannot retrieve the data from that hardware"
      ],
      [
        "an editor is waiting for a key",
        "The scheduler may give the CPU to runnable work"
      ]
    ],
    "rule": "Do not repair a permission refusal by retyping a correct path.",
    "why": "A missing apt command is a different problem: the distribution may not use apt.",
    "source": "Prof study notes, W8 p.2",
    "example": "Write the failed check, then the result. Data returns only after the checks pass.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-match-n031",
    "subtopic": "os-services"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "mcq",
    "prompt": "He contrasted a procedural solution with an object-oriented one using the volunteer rows. What was the procedural picture?",
    "options": [
      "A volunteer is a row, and a separate function reads that row",
      "A Shift object holds the row and the functions together",
      "A SQL query states the average without the steps",
      "The original readings are changed in place"
    ],
    "answer": "A volunteer is a row, and a separate function reads that row",
    "rule": "Procedural work keeps the steps and the data in separate blocks.",
    "why": "The object-oriented picture puts the data and the operations on one Shift.",
    "source": "Lecture Nov 11",
    "example": "A calculator add() that is not attached to the numbers is the same procedural idea.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-n032",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "mcq",
    "prompt": "He said Java and C# are examples of languages that support objects, and that Python supports both procedures and objects. What must you still use to name the paradigm?",
    "options": [
      "How this solution is organized, not the language name alone",
      "The operating system",
      "The file extension",
      "Whether the program uses apt"
    ],
    "answer": "How this solution is organized, not the language name alone",
    "rule": "One language can hold more than one paradigm.",
    "why": "SQL was his declarative example because you state the result and not the control steps.",
    "source": "Lecture Nov 11",
    "example": "Filtering readings without changing the original list was the functional example.",
    "diagram": "paradigms",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-n033",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "What two factors did he say to use first when choosing a language?",
    "options": [
      "The job of the application, and where that code must run",
      "The paradigm label, and the number of lines",
      "The package manager, and the GPU",
      "The author’s favourite language, and the font"
    ],
    "answer": "The job of the application, and where that code must run",
    "rule": "He called those the two factors. Everything else follows them.",
    "why": "A browser page that must react to a click points to JavaScript. A local CSV script points to Python.",
    "source": "Lecture Nov 11",
    "example": "The Nov 13 class repeated the same pair: language choice, and finding the objects.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-n034",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "The Nov 13 class used one application for the whole explanation. What was it?",
    "options": [
      "A campus-event sign-up app where a student volunteers for a shift",
      "A laptop-loan desk",
      "A museum audio guide",
      "A console Snake game"
    ],
    "answer": "A campus-event sign-up app where a student volunteers for a shift",
    "rule": "He said every lecture is tied to one application, so the words have a meaning.",
    "why": "A shift in that app is a scheduled work period, such as Saturday welcome desk from 10 to 11.",
    "source": "Lecture Nov 13",
    "example": "The laptop loan is the software-engineering application. Do not mix them.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-n035",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "In that sign-up app, what is the human goal, as he separated it from the program rule?",
    "options": [
      "A student wants to reserve a place if the shift has room",
      "The program checks capacity before it adds a volunteer",
      "The page is written in HTML",
      "The average of the readings is 12"
    ],
    "answer": "A student wants to reserve a place if the shift has room",
    "rule": "The human goal is the user’s aim. The program rule is how the computer enforces it.",
    "why": "The critical program rule is to check capacity before adding the volunteer.",
    "source": "Lecture Nov 13",
    "example": "availableSpots() is the method that uses capacity and the current count.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-n036",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "He said vehicle is a class. When is a car an object rather than still a class?",
    "options": [
      "When it is one specific car, such as one plate, not merely a model name",
      "When it has four wheels",
      "When the word car is shorter than vehicle",
      "When it is stored in a CSV file"
    ],
    "answer": "When it is one specific car, such as one plate, not merely a model name",
    "rule": "A class is a kind. An object is one real instance.",
    "why": "He said Mazda CX-5 is still a class, because many cars share that model. El Sayed is one instance of professor.",
    "source": "Lecture Nov 11",
    "example": "Shift is the class. S24 with capacity 6 and 4 volunteers is one object.",
    "diagram": "class-object",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-n037",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "He described himself as a professor object. Which pair matches his split of data and behaviour?",
    "options": [
      "Name, degree, and college are data; teach and research are behaviours",
      "Teach is data; the college name is a method",
      "Both lists are paradigms",
      "Both lists are package commands"
    ],
    "answer": "Name, degree, and college are data; teach and research are behaviours",
    "rule": "An object keeps state and behaviour together.",
    "why": "A method is meaningful when it uses or changes that state.",
    "source": "Lecture Nov 11",
    "example": "On a Shift, capacity is state and addVolunteer() is behaviour.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-n038",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "mcq",
    "prompt": "He said a SQL query does not make you write how the database finds the rows. Which paradigm is that?",
    "options": [
      "Declarative",
      "Procedural",
      "A device driver",
      "A sprint"
    ],
    "answer": "Declarative",
    "rule": "Declarative code states the result. Procedural code writes the control steps.",
    "why": "His procedural example was a sequence of functions, such as add, kept apart from the data.",
    "source": "Lecture Nov 11",
    "example": "The study notes use a SQL average-by-station query as the same idea.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-n039",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "A browser must update the open places as soon as the student clicks Sign Up. Why JavaScript, in his words?",
    "options": [
      "The browser understands JavaScript and can respond to the click",
      "JavaScript is the only language that can store a number",
      "JavaScript is required for every CSV file",
      "JavaScript is the Windows desktop language"
    ],
    "answer": "The browser understands JavaScript and can respond to the click",
    "rule": "Where the code runs decides the language.",
    "why": "HTML is the structure of that page. CSS is the presentation. They do not handle the click.",
    "source": "Lecture Nov 11",
    "example": "If the same task became a local CSV summary, he switched the recommendation to Python.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-n040",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "He tied C# to which job?",
    "options": [
      "A Windows desktop program, such as a local inventory screen",
      "A native iPhone app",
      "A SQL report that only states the result",
      "Reading a file permission"
    ],
    "answer": "A Windows desktop program, such as a local inventory screen",
    "rule": "C# was the fit for a Windows-only desktop inventory because of where it runs.",
    "why": "Swift was the native iPhone fit. JavaScript was the browser fit.",
    "source": "Lecture Nov 11",
    "example": "These are fits for the stated job, not a rule that no other language could be justified.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-n041",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "Saturday welcome desk, 10 to 11, is used as what in the sign-up explanation?",
    "options": [
      "One shift: a scheduled block of work with a role, a time, and places",
      "A class named Desk",
      "A paradigm",
      "A quality requirement"
    ],
    "answer": "One shift: a scheduled block of work with a role, a time, and places",
    "rule": "The shift is the domain object. The screen that lists shifts is a weaker candidate.",
    "why": "The app records the student and updates the open places only when the rule allows it.",
    "source": "Lecture Nov 13",
    "example": "Capacity and the volunteer count are the state that availableSpots() uses.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-n042",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "mcq",
    "prompt": "He said a program is instructions for the computer. Why does a sentence like “reserve a place if there is room” still need design?",
    "options": [
      "The sentence does not yet say how capacity is checked or what happens when the shift is full",
      "Plain English runs as the program",
      "The operating system chooses the language",
      "A paradigm replaces the requirement"
    ],
    "answer": "The sentence does not yet say how capacity is checked or what happens when the shift is full",
    "rule": "A natural-language request still needs design decisions.",
    "why": "The program rule he wanted was: check capacity before adding the volunteer.",
    "source": "Lecture Nov 13",
    "example": "The study notes use the same warning on page 4.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-n043",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "mcq",
    "prompt": "Functional programming, as he defined it beside the other three, does what with the readings?",
    "options": [
      "Transforms the collection, for example by filtering and averaging, without changing the original list",
      "Stores volunteers as rows and calls a separate function",
      "States a SQL result and hides the steps",
      "Puts capacity and addVolunteer on one object"
    ],
    "answer": "Transforms the collection, for example by filtering and averaging, without changing the original list",
    "rule": "Functional work transforms values and often leaves the original data unchanged.",
    "why": "That is different from a procedural script that walks the rows and writes into them.",
    "source": "Lecture Nov 11",
    "example": "The CSV notes reject blank and negative readings before the average. That filter is the same idea.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-n044",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "Shift S12 in the study-note table has capacity 4 and 3 volunteers. What must availableSpots() return, and what happens to a fifth volunteer?",
    "options": [
      "1 spot remains, and a fifth volunteer is rejected",
      "4 spots remain",
      "The capacity becomes 5",
      "The fifth volunteer is stored and the count becomes 5"
    ],
    "answer": "1 spot remains, and a fifth volunteer is rejected",
    "rule": "availableSpots() is capacity minus volunteers. The invariant is volunteer count <= capacity.",
    "why": "S24 is the other example: capacity 6 and 4 volunteers returns 2. Use the numbers in the question.",
    "source": "Programming languages study notes, section 5",
    "example": "Once four are booked, the next sign-up does not increase the count.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-n045",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "Two sensors each have their own accepted readings for March. Why must the averages stay apart?",
    "options": [
      "Each sensor-month group is its own average",
      "The notes average every sensor in the file into one number",
      "Blank cells count as zero across sensors",
      "Negative readings are kept so the groups match"
    ],
    "answer": "Each sensor-month group is its own average",
    "rule": "Keep different sensor-month groups separate.",
    "why": "Inside one group, drop missing and negative readings, then average what remains.",
    "source": "Prof study notes, W9 p.5",
    "example": "6 and 18 in one group average to 12. They are not mixed with another sensor.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-n046",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "He said to link every concept to the application used in that class. For the languages week, which mistake does that prevent?",
    "options": [
      "Explaining a Shift rule with the laptop-loan story, or a loan rule with the sign-up story",
      "Using JavaScript in a browser",
      "Writing an invariant",
      "Reading the study notes"
    ],
    "answer": "Explaining a Shift rule with the laptop-loan story, or a loan rule with the sign-up story",
    "rule": "The sign-up app is the languages example. The equipment loan is the software-engineering example.",
    "why": "The charger and the museum guide are the object-oriented examples.",
    "source": "Lecture Nov 20",
    "example": "His study tip was: understand the application first, because every term refers to it.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w9-mcq-n047",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "Abstraction, which he told the class to pay attention to, drops which detail from the sign-up model?",
    "options": [
      "A volunteer’s favourite music",
      "The shift’s capacity",
      "The volunteer count",
      "availableSpots()"
    ],
    "answer": "A volunteer’s favourite music",
    "rule": "Keep the details the task uses. Capacity matters. Favourite music does not.",
    "why": "A screen or a button is a weaker object than the Shift that enforces the count.",
    "source": "Prof study notes, W9 p.5",
    "example": "The air-quality task drops the sensor casing colour for the same reason.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-n048",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "mcq",
    "prompt": "Requirements, in the languages lecture, were defined as which question?",
    "options": [
      "What must users be able to do?",
      "Which package manager is installed?",
      "How long is a sprint?",
      "Which protocol is faster?"
    ],
    "answer": "What must users be able to do?",
    "rule": "The requirement is the user’s observable ability. Design then chooses data, rules, and an interface.",
    "why": "For the sign-up app, the user must see the shift and sign up when there is room.",
    "source": "Lecture Nov 13",
    "example": "The study-note chain after the requirement is platform or workflow, then the language feature, then the choice.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-n049",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "mcq",
    "prompt": "A small Python script reads two numbers and calls a separate add function. He classified that organization as:",
    "options": [
      "Procedural, because the behaviour is not attached to the data",
      "Declarative, because Python is not SQL",
      "Functional, because the original numbers must change",
      "Object-oriented, because Python can also use objects"
    ],
    "answer": "Procedural, because the behaviour is not attached to the data",
    "rule": "Name the paradigm from this solution, not from the language’s other abilities.",
    "why": "The same calculator could be rebuilt as an object. That would be a different organization.",
    "source": "Lecture Nov 11",
    "example": "SQL stating the result without the steps would be declarative.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-n050",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "The five-step object method ends by stating an invariant and creating an instance. For the sign-up Shift, the invariant is:",
    "options": [
      "Volunteer count <= capacity",
      "Every shift starts at 10",
      "availableSpots() is always 2",
      "A screen is the domain object"
    ],
    "answer": "Volunteer count <= capacity",
    "rule": "The invariant is the rule a valid object must keep.",
    "why": "S24 starts at 4 volunteers and capacity 6. Two more sign-ups fill it. The next one leaves the count at 6.",
    "source": "Prof study notes, W9 p.5",
    "example": "Find the nouns, choose the Shift, list attributes, list methods, then this rule and one instance.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-n051",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "order",
    "prompt": "Put his language-choice steps in order.",
    "items": [
      "Name the application’s job",
      "Name where that code must run",
      "Match the platform to a language feature",
      "State the language, as a fit for that job rather than a universal rule"
    ],
    "rule": "The language is the last step, after the job and the place.",
    "why": "He said those two factors come first. The study notes write the same chain.",
    "source": "Lecture Nov 11",
    "example": "Browser click feedback ends at JavaScript. A local CSV file ends at Python.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-order-n052",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "order",
    "prompt": "A student clicks Sign Up on a shift that has one place left. Put the program’s work in order.",
    "items": [
      "Read the shift’s capacity and volunteer count",
      "Check that the count is still below capacity",
      "Accept the volunteer and increase the count",
      "Show the new number of open places"
    ],
    "rule": "The check has to happen before the count changes, or a full shift would grow.",
    "why": "If the check fails, the count stays where it was.",
    "source": "Lecture Nov 13",
    "example": "S24 at 6 of 6 rejects the next person and stays at 6.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-order-n053",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "order",
    "prompt": "Put these organizations in the order he introduced them in that paradigms stretch.",
    "items": [
      "Procedural: steps and functions kept apart from the data",
      "Object-oriented: state and behaviour on one entity",
      "Functional: transform values and leave the original list",
      "Declarative: state the result, as in SQL"
    ],
    "rule": "He built the four pictures one after another so they would not collapse into the language name.",
    "why": "Python can be used in more than one of these ways. The organization of the solution decides.",
    "source": "Lecture Nov 11",
    "example": "A Shift with availableSpots() is the object-oriented picture.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-order-n054",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "order",
    "prompt": "Put the CSV work for one sensor-month in order.",
    "items": [
      "Take only that sensor’s rows for that month",
      "Drop blank and negative readings",
      "Average the accepted readings",
      "Save that average without mixing in another sensor"
    ],
    "rule": "The average is meaningless until the group is isolated and the rejected readings are gone.",
    "why": "6, blank, -3, and 18 leave 6 and 18, whose average is 12.",
    "source": "Prof study notes, W9 p.5",
    "example": "Do not count the rejected readings as zero.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-order-n055",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "order",
    "prompt": "Put the path from a volunteer’s sentence to a running sign-up rule in order.",
    "items": [
      "Hear the human goal: reserve a place if the shift has room",
      "Write the program rule: check capacity before adding",
      "Choose the language from where the page runs",
      "Test a full shift and confirm the count does not grow"
    ],
    "rule": "The sentence is not yet the rule, and the rule is not yet proved.",
    "why": "Design sits between the requirement and the code.",
    "source": "Lecture Nov 13",
    "example": "JavaScript is the browser fit for the click. The invariant is still volunteer count <= capacity.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-order-n056",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "match",
    "prompt": "Match each of his classroom pictures to the paradigm.",
    "pairs": [
      [
        "A volunteer stored as a row, read by a separate function",
        "Procedural"
      ],
      [
        "A Shift that stores capacity and offers addVolunteer()",
        "Object-oriented"
      ],
      [
        "Filter and average without changing the original list",
        "Functional"
      ],
      [
        "A SQL query that states the result and not the control steps",
        "Declarative"
      ]
    ],
    "rule": "Match the picture, not the programming language’s name.",
    "why": "Java, C#, and Python can support objects. SQL was the declarative example.",
    "source": "Lecture Nov 11",
    "example": "The study notes use the same four organizing ideas.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-match-n057",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "match",
    "prompt": "Match the job he named to the language he recommended.",
    "pairs": [
      [
        "A browser page that updates as soon as the student clicks",
        "JavaScript"
      ],
      [
        "A local script that reads CSV rows and writes a summary",
        "Python"
      ],
      [
        "A Windows desktop inventory screen",
        "C#"
      ],
      [
        "A native iPhone app",
        "Swift"
      ]
    ],
    "rule": "The place the code runs is the deciding factor.",
    "why": "HTML and CSS sit beside JavaScript. They are not the behaviour.",
    "source": "Lecture Nov 11",
    "example": "He called these fits for the stated job, not exclusive laws.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-match-n058",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "match",
    "prompt": "Match each sign-up idea to its role.",
    "pairs": [
      [
        "Saturday welcome desk from 10 to 11",
        "One shift instance"
      ],
      [
        "Capacity and the volunteer count",
        "State the object must remember"
      ],
      [
        "availableSpots() and addVolunteer()",
        "Behaviours that use that state"
      ],
      [
        "Volunteer count <= capacity",
        "The invariant"
      ]
    ],
    "rule": "The example, the fields, the methods, and the rule are different.",
    "why": "Favourite music is not state this app needs.",
    "source": "Lecture Nov 13",
    "example": "A full shift rejects the next sign-up and leaves the count unchanged.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-match-n059",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "match",
    "prompt": "Match the term to the question he used.",
    "pairs": [
      [
        "Requirement",
        "What must the user be able to do?"
      ],
      [
        "Human goal",
        "Reserve a place if the shift has room"
      ],
      [
        "Program rule",
        "Check capacity before adding a volunteer"
      ],
      [
        "Design",
        "Choose the data, the rules, and the interface"
      ]
    ],
    "rule": "The user’s sentence, the computer’s check, and the design are three steps.",
    "why": "A paradigm is not the requirement.",
    "source": "Lecture Nov 13",
    "example": "The study notes put testing after the code, comparing expected and observed results.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-match-n060",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "match",
    "prompt": "Match the example to class or object, as he drew it.",
    "pairs": [
      [
        "Professor",
        "A class: a kind of person"
      ],
      [
        "El Sayed, with a name and a college",
        "One object of that class"
      ],
      [
        "Vehicle",
        "A class"
      ],
      [
        "One car with a specific plate",
        "One object, not the model name"
      ]
    ],
    "rule": "A model name such as Mazda CX-5 is still a class until you point at one car.",
    "why": "Shift is a class. S24 is an object.",
    "source": "Lecture Nov 11",
    "example": "Tariq was his other example of one professor instance.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-match-n061",
    "subtopic": "domain-objects"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "He defined software engineering, at the start of the Nov 20 class, as:",
    "options": [
      "A process for producing software: steps, and the techniques used to do them",
      "Only the code in one file",
      "The operating system",
      "A game engine"
    ],
    "answer": "A process for producing software: steps, and the techniques used to do them",
    "rule": "The process is how the software is built, not only the finished file.",
    "why": "The application for that process is the campus equipment-loan app.",
    "source": "Lecture Nov 20",
    "example": "The eight steps still run from the problem through maintenance.",
    "diagram": "sdlc",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n062",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "He described a sprint, from industry practice in that lecture, as:",
    "options": [
      "A fixed period of about two weeks with a chosen objective",
      "The whole life of the product",
      "A pull request",
      "A test case"
    ],
    "answer": "A fixed period of about two weeks with a chosen objective",
    "rule": "A sprint is timeboxed. In that lecture he gave two weeks as the practical company length.",
    "why": "The study notes define a sprint as a timeboxed period that aims at a usable increment. They do not replace the two-week example he gave in class.",
    "source": "Lecture Nov 20",
    "example": "The pilot sprint’s objective was that students can view and request a laptop.",
    "diagram": "scrum",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n063",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "mcq",
    "prompt": "Who are the two user groups he named for the laptop-loan app?",
    "options": [
      "Students who request a laptop, and staff who confirm availability",
      "Only the Product Owner",
      "Only the Scrum Master",
      "Printers and drivers"
    ],
    "answer": "Students who request a laptop, and staff who confirm availability",
    "rule": "Start by naming who has the problem and who uses the result.",
    "why": "The problem is that students cannot tell which laptops are free for a short loan.",
    "source": "Lecture Nov 20",
    "example": "A functional requirement is the observable behaviour, such as seeing availability. Staff confirmation is another behaviour.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n064",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "He said the Product Owner is the person who:",
    "options": [
      "Knows the application, meets the users, and gathers the requirements",
      "Writes every line of code alone",
      "Approves their own pull request",
      "Runs apt update"
    ],
    "answer": "Knows the application, meets the users, and gathers the requirements",
    "rule": "The Product Owner is accountable for value and for the order of the Product Backlog.",
    "why": "Developers decide how to build. The Scrum Master helps the team and the impediments.",
    "source": "Lecture Nov 20",
    "example": "A new feature’s priority is a Product Owner decision.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n065",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "He told the class to link every concept to the application. Which application is the software-engineering one?",
    "options": [
      "The campus equipment-loan app",
      "The volunteer shift sign-up",
      "The museum audio guide",
      "The Snake console game"
    ],
    "answer": "The campus equipment-loan app",
    "rule": "If the story is about laptops, stock, and a loan desk, you are in this week.",
    "why": "The sign-up Shift belongs to the languages week.",
    "source": "Lecture Nov 20",
    "example": "Problem: students cannot see which laptops are available.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n066",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "He summarized the lifecycle on Nov 20 as which sequence?",
    "options": [
      "Problem, requirements, analysis, design, build, test, deploy, maintain",
      "Commit, pull request, merge, retro",
      "Vertex, raster, fragment, output",
      "Idea, design document, triangles, UDP"
    ],
    "answer": "Problem, requirements, analysis, design, build, test, deploy, maintain",
    "rule": "Those are the eight activities. They can overlap and repeat.",
    "why": "Build is implementation. Maintain includes the fixes after release.",
    "source": "Lecture Nov 20",
    "example": "Feedback can send the team back to an earlier activity.",
    "diagram": "sdlc",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n067",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "mcq",
    "prompt": "A student at home wants a laptop and might waste a trip if the cupboard is empty. Which requirement does that force?",
    "options": [
      "The student can see current availability before requesting",
      "The sprint must last two weeks",
      "The pull request author approves it",
      "The price is kept at CAD 4"
    ],
    "answer": "The student can see current availability before requesting",
    "rule": "That is observable behaviour, so it is a functional requirement.",
    "why": "Protected data and accessible screens are quality requirements for the same app.",
    "source": "Lecture Nov 20",
    "example": "Given stock is zero, the page shows Unavailable and blocks the request. That is the acceptance criterion.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n068",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "He said the team meets during the two weeks and may discover a laptop was already taken. That meeting is closest to:",
    "options": [
      "The Daily Scrum: inspect progress and adapt the plan",
      "The Retrospective only",
      "Merging to main",
      "A unit test of one method"
    ],
    "answer": "The Daily Scrum: inspect progress and adapt the plan",
    "rule": "The Daily Scrum looks at progress toward the Sprint Goal.",
    "why": "The Review inspects the increment with stakeholders. The Retrospective inspects teamwork.",
    "source": "Lecture Nov 20",
    "example": "A blocker should become visible. Do not mark the feature Done if the checks fail.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n069",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "mcq",
    "prompt": "On Nov 25 he said GitHub’s importance for software development had become 99%, and that a GitHub account was required. What is still true about a pull request?",
    "options": [
      "Opening it proposes the change. It is not approval and it is not Done",
      "Opening it merges the branch and closes every board card",
      "The author approves it",
      "It replaces the Definition of Done"
    ],
    "answer": "Opening it proposes the change. It is not approval and it is not Done",
    "rule": "A pull request is a proposal. Done still needs the acceptance criteria and the Definition of Done.",
    "why": "He stressed that the account and the tool matter. The study notes still separate the proposal from the merge.",
    "source": "Lecture Nov 25",
    "example": "After the merge, verify the Issue and the board. The author cannot approve their own pull request.",
    "diagram": "github",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n070",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "The Product Backlog, in his Nov 20 wording, is:",
    "options": [
      "The ordered list of work still to do for the product",
      "The two-week plan plus the Sprint Goal only",
      "The merged code",
      "The test log"
    ],
    "answer": "The ordered list of work still to do for the product",
    "rule": "He glossed backlog as the list to do. The Product Owner orders it.",
    "why": "The Sprint Backlog is the goal, the selected items, and the plan for this sprint.",
    "source": "Lecture Nov 20",
    "example": "Staff approval can stay on the Product Backlog while the pilot sprint does availability and requests.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n071",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "Analysis, before a new record design, has to answer which question when two spreadsheets disagree?",
    "options": [
      "Which source is authoritative, and how it is updated",
      "Which branch name to use",
      "Which protocol is faster",
      "Which key frame to draw"
    ],
    "answer": "Which source is authoritative, and how it is updated",
    "rule": "Analysis discovers what already exists. Design chooses a structure after that.",
    "why": "Do not pick the new database first.",
    "source": "Prof study notes, W10 p.6",
    "example": "Then design a device record and a request record.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n072",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "mcq",
    "prompt": "“As a student, I want to see available laptops so I can choose one.” What is missing if someone writes only “Create the database by Friday”?",
    "options": [
      "The user and the benefit. That line hides the value",
      "The sprint length",
      "The driver",
      "The alpha channel"
    ],
    "answer": "The user and the benefit. That line hides the value",
    "rule": "A user story follows As a user, I want a capability, so that a benefit.",
    "why": "Given, When, Then is the acceptance criterion, not the story pattern.",
    "source": "Software engineering study notes, section 5",
    "example": "The criterion for zero stock is: the page shows Unavailable and the request is blocked.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n073",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "mcq",
    "prompt": "A board card moves to Done when the pull request opens. What did the notes require instead?",
    "options": [
      "Acceptance criteria and the Definition of Done, checked after review",
      "Any commit",
      "A branch name",
      "The Sprint Review being skipped"
    ],
    "answer": "Acceptance criteria and the Definition of Done, checked after review",
    "rule": "The board should show the real state. Opening a pull request is In Review, not Done.",
    "why": "Merging does not automatically move every Project card.",
    "source": "Prof study notes, W10 p.7",
    "example": "Verify Issue closure and the board after the merge.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n074",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "A stakeholder adds automated cancellation mid-sprint, and a calendar service goes down. Who does which job?",
    "options": [
      "The Product Owner orders the new request. The Scrum Master helps with the impediment. Developers adapt the plan",
      "The Scrum Master orders the backlog",
      "Developers cancel the sprint by themselves",
      "The pull request author approves both"
    ],
    "answer": "The Product Owner orders the new request. The Scrum Master helps with the impediment. Developers adapt the plan",
    "rule": "Value and order, impediments, and the sprint plan are three accountabilities.",
    "why": "Do not mark the new feature Done if its checks fail.",
    "source": "Software engineering study notes, section 8",
    "example": "Make the blocker visible.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n075",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "Waterfall, as the notes contrast it with Agile, is the better emphasis when:",
    "options": [
      "Needs are relatively stable and ordered phase deliverables matter",
      "The team wants no design and no tests",
      "Every day must change the requirements",
      "There is no release"
    ],
    "answer": "Needs are relatively stable and ordered phase deliverables matter",
    "rule": "Agile delivers small usable increments and adapts to feedback.",
    "why": "Both still need analysis, design, tests, documentation, and release.",
    "source": "Prof study notes, W10 p.6",
    "example": "The loan app can show availability in one increment and requests in the next. That is the Agile picture.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n076",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "mcq",
    "prompt": "Given a fully booked workshop, when another student tries to register, then the count stays unchanged. This sentence is:",
    "options": [
      "An acceptance criterion",
      "A user story",
      "A commit message",
      "A driver"
    ],
    "answer": "An acceptance criterion",
    "rule": "Given, When, Then is a checkable condition.",
    "why": "The story would name the user, the capability, and the benefit.",
    "source": "Prof study notes, W10 p.6",
    "example": "The same shape is used for zero laptop stock.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n077",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "mcq",
    "prompt": "“Closes #1” in a pull request, in the study notes, means:",
    "options": [
      "The linked Issue can close when the pull request is merged into the default branch",
      "The Issue is deleted the moment the pull request opens",
      "The repository is closed",
      "The author has approved the pull request"
    ],
    "answer": "The linked Issue can close when the pull request is merged into the default branch",
    "rule": "The keyword links the code to the work. The close happens after the merge, under GitHub’s conditions.",
    "why": "You still verify the board. A merge does not move every card by itself.",
    "source": "Software engineering study notes, section 7",
    "example": "The author cannot approve their own pull request.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n078",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "He said not to focus on a company-wide quarterly planning event. The course focus is:",
    "options": [
      "One team: Product Owner, Scrum Master, and Developers",
      "Only the GitHub bill",
      "The graphics pipeline",
      "The printer driver"
    ],
    "answer": "One team: Product Owner, Scrum Master, and Developers",
    "rule": "He set aside a larger planning ceremony and kept the overview to one development team.",
    "why": "The three accountabilities stay the same whether or not the team uses GitHub.",
    "source": "Lecture Nov 20",
    "example": "GitHub is a tool. Scrum does not require it. The notes still teach the flow.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n079",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "Maintenance, after the loan app is in the pilot, includes:",
    "options": [
      "Fixing defects and improving the software, then retesting",
      "Only keeping a server switched on",
      "Deleting the Product Backlog",
      "Skipping the acceptance checks"
    ],
    "answer": "Fixing defects and improving the software, then retesting",
    "rule": "Maintenance is care after release, not merely uptime.",
    "why": "Record a bug as a new backlog item and test the correction.",
    "source": "Software engineering study notes, section 2",
    "example": "The lecture’s last step was: ask the users what still fails, then maintain.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n080",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "mcq",
    "prompt": "Quality, for the loan app, is illustrated by which constraint?",
    "options": [
      "Accessible screens and protected student data",
      "A student can submit a request",
      "Staff can approve a request",
      "The sprint is two weeks"
    ],
    "answer": "Accessible screens and protected student data",
    "rule": "Quality constrains accessibility, privacy, responsiveness, or reliability.",
    "why": "Seeing stock and submitting a request are functional.",
    "source": "Prof study notes, W10 p.6",
    "example": "Both kinds need a check you can perform.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n081",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "order",
    "prompt": "Put the loan-app story he told in order.",
    "items": [
      "Students cannot tell which laptops are free",
      "Write the requirement that availability is visible before a request",
      "Build a small pilot that shows availability and accepts a request",
      "Maintain it when users report what still fails"
    ],
    "rule": "The problem comes before the requirement, and the pilot comes before the care.",
    "why": "Analysis and design sit between the requirement and the build. This four-step slice keeps his narrative.",
    "source": "Lecture Nov 20",
    "example": "Staff confirmation can be a later increment.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-order-n082",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "order",
    "prompt": "Put one sprint, as he described the two-week rhythm, in order.",
    "items": [
      "Choose the sprint objective, such as view and request a laptop",
      "Do the selected work during the sprint",
      "Inspect the increment with the people who will use it",
      "Look at how the team worked and pick one improvement"
    ],
    "rule": "The objective comes first. The product inspection comes before the process improvement.",
    "why": "The Daily Scrum happens during the work. The Review is the increment. The Retrospective is the teamwork.",
    "source": "Lecture Nov 20",
    "example": "The study notes name those events Sprint Planning, Sprint Review, and Retrospective.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-order-n083",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "order",
    "prompt": "Put a GitHub change in the order the notes insist on, including the gate after the merge.",
    "items": [
      "An Issue records the work and the acceptance criteria",
      "A feature branch is created from main, then the change is committed",
      "A pull request proposes the change and a reviewer who is not the author checks it",
      "After the merge, verify the Issue and the board before calling it Done"
    ],
    "rule": "The proposal is not the merge, and the merge is not automatically Done.",
    "why": "He told the class the tool matters. The notes still keep the quality gate.",
    "source": "Prof study notes, W10 p.7",
    "example": "Delete the merged feature branch if that cleanup is appropriate. Do not delete main.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-order-n084",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "order",
    "prompt": "Put a story through to a test.",
    "items": [
      "Name the student and the benefit of seeing a free laptop",
      "Write the story in the As a / I want / so that shape",
      "Write Given stock is zero, When the page opens, Then the request is blocked",
      "Run that criterion as a test before calling the work Done"
    ],
    "rule": "The criterion makes the story checkable. Done uses that check.",
    "why": "“Create the database by Friday” skips the user.",
    "source": "Software engineering study notes, section 5",
    "example": "A quality requirement, such as an accessible screen, needs its own check.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-order-n085",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "order",
    "prompt": "A new request and a down dependency arrive together. Put the responses in order of accountability, as the notes separate them.",
    "items": [
      "Make the blocker visible",
      "The Scrum Master helps address the impediment",
      "The Product Owner orders the new request on the Product Backlog",
      "Developers adapt the sprint plan and protect the Sprint Goal"
    ],
    "rule": "The impediment, the product order, and the implementation plan are different jobs.",
    "why": "Do not mark the feature Done while its checks fail.",
    "source": "Software engineering study notes, section 8",
    "example": "The room-booking scenario uses the same split.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-order-n086",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "order",
    "prompt": "Put analysis and design in the only order the notes allow when the records disagree.",
    "items": [
      "Find who has the problem",
      "Write what behaviour and quality are required",
      "Find the authoritative source and the update procedure",
      "Then design the records and the screens"
    ],
    "rule": "Design selects a structure after analysis knows what must be respected.",
    "why": "Implementation comes after that design.",
    "source": "Prof study notes, W10 p.6",
    "example": "Confirm the design with a real user before coding.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-order-n087",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "match",
    "prompt": "Match the person to the job he assigned in the Nov 20 summary.",
    "pairs": [
      [
        "Product Owner",
        "Orders the Product Backlog and is accountable for value"
      ],
      [
        "Scrum Master",
        "Helps the team use Scrum and addresses impediments"
      ],
      [
        "Developers",
        "Plan the sprint work and create a usable increment"
      ],
      [
        "Sprint",
        "A fixed period, about two weeks in his industry example, with one objective"
      ]
    ],
    "rule": "The three accountabilities are not the sprint itself.",
    "why": "A tester’s job title does not replace these accountabilities.",
    "source": "Lecture Nov 20",
    "example": "Done still means the acceptance criteria and the Definition of Done.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-match-n088",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "match",
    "prompt": "Match each loan-app sentence to what it is.",
    "pairs": [
      [
        "Students cannot tell which laptops are free",
        "The problem"
      ],
      [
        "A student can see availability before requesting",
        "A functional requirement"
      ],
      [
        "Accessible screens and protected student data",
        "A quality requirement"
      ],
      [
        "Given stock is 0, the page shows Unavailable and blocks the request",
        "An acceptance criterion"
      ]
    ],
    "rule": "The problem, the behaviour, the quality constraint, and the check are different.",
    "why": "A user story would add the so-that benefit.",
    "source": "Prof study notes, W10 p.6",
    "example": "Both the functional and the quality requirement should be verifiable.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-match-n089",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "match",
    "prompt": "Match the GitHub moment to the board column.",
    "pairs": [
      [
        "Selected, not started",
        "Todo"
      ],
      [
        "Coding has started",
        "In Progress"
      ],
      [
        "A pull request is waiting for review",
        "In Review"
      ],
      [
        "Acceptance criteria and the Definition of Done are met",
        "Done"
      ]
    ],
    "rule": "The column follows the real state.",
    "why": "Opening the pull request is not Done. The author cannot approve it.",
    "source": "Software engineering study notes, section 7",
    "example": "After the merge, look at the board. It may not have moved by itself.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-match-n090",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "match",
    "prompt": "Match the loan-app increment to its place in the lecture’s sequence.",
    "pairs": [
      [
        "Show which models are free",
        "The first usable slice"
      ],
      [
        "Let a student request an available laptop",
        "The next slice"
      ],
      [
        "Add staff confirmation and clearer errors",
        "A later slice"
      ],
      [
        "Use the pilot feedback to reorder later work",
        "What the team does with what it learned"
      ]
    ],
    "rule": "Each slice should be usable. Feedback then changes what is next.",
    "why": "Waterfall would instead emphasize finishing ordered phases when needs are stable.",
    "source": "Software engineering lecture, slide 10",
    "example": "Both approaches still need design, tests, documentation, and release.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-match-n091",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "match",
    "prompt": "Match the event to the question it answers.",
    "pairs": [
      [
        "Sprint Planning",
        "Why this sprint matters, what is selected, and how to deliver it"
      ],
      [
        "Daily Scrum",
        "Are we moving toward the Sprint Goal, and does the plan change?"
      ],
      [
        "Sprint Review",
        "What do stakeholders see in the increment?"
      ],
      [
        "Retrospective",
        "What teamwork change will we try next?"
      ]
    ],
    "rule": "The Review is the product. The Retrospective is how the team worked.",
    "why": "Delayed reviews, as a teamwork problem, belong in the Retrospective.",
    "source": "Prof study notes, W10 p.7",
    "example": "Planning produces the Sprint Goal, the selected items, and the plan.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-match-n092",
    "subtopic": "scrum"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "He defined object-oriented programming as organizing a design around:",
    "options": [
      "Kinds of things that have state and behaviour",
      "One long procedure with no data",
      "Only the screens",
      "Package metadata"
    ],
    "answer": "Kinds of things that have state and behaviour",
    "rule": "The application is broken into objects. Each object has state and behaviour.",
    "why": "A class is the kind. An object is one real instance.",
    "source": "Lecture Nov 27",
    "example": "Charger is the class. C12 at 80% and Available is the object.",
    "diagram": "class-object",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n093",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "He said a class is not El Sayed, and a charger class is not charger number one. What is the class?",
    "options": [
      "The reusable definition of the attributes and the behaviours",
      "One specific charger",
      "The test result",
      "The price at purchase"
    ],
    "answer": "The reusable definition of the attributes and the behaviours",
    "rule": "The class is the kind. The object is one example of that kind.",
    "why": "Professor is a class. El Sayed is an object. Charger is a class. C12 is an object.",
    "source": "Lecture Nov 27",
    "example": "He said the difference between class and object was very important.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n094",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "A loan, in that lecture, can represent something that is not a physical charger. What was his point?",
    "options": [
      "An object can be a record of a process, such as a loan, as well as a physical thing",
      "Only physical devices can be objects",
      "A loan is a paradigm",
      "A loan is the operating system"
    ],
    "answer": "An object can be a record of a process, such as a loan, as well as a physical thing",
    "rule": "The loan class has its own id, the student id, the charger id, and the due time.",
    "why": "The charger class has id, battery, and status. They are different kinds.",
    "source": "Lecture Nov 27",
    "example": "Dave was his example of one student object. A loan object points at a student and a charger.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n095",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "Responsibility, as he assigned it to the charger, means:",
    "options": [
      "The charger object checks whether it is ready to be loaned",
      "Any code may set the status",
      "The screen stores the battery",
      "The price is historical"
    ],
    "answer": "The charger object checks whether it is ready to be loaned",
    "rule": "Give the object the behaviour that protects its own state.",
    "why": "loanOut() or isReady() checks Available and the battery before the status changes.",
    "source": "Lecture Nov 27",
    "example": "That grouping is encapsulation. Leaving out the sticker is abstraction.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n096",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "He said a defect exists when:",
    "options": [
      "The observed result violates the requirement",
      "The code looks uneven",
      "A test has not been written",
      "The class name is long"
    ],
    "answer": "The observed result violates the requirement",
    "rule": "The test does not ask whether the code looks elegant. It asks whether the outcome matches the requirement.",
    "why": "Write the expected result before you run the test.",
    "source": "Lecture Nov 27",
    "example": "After the repair, repeat that same case. That repeat is the regression test.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n097",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "C12 is Available at 80%. C13 is Available at 20%. C14 is Available at 50%. C12 is already On Loan at 80%. Which one fails only because of availability?",
    "options": [
      "C12 already On Loan at 80%",
      "C13 at 20%",
      "C14 at 50%",
      "C12 Available at 80%"
    ],
    "answer": "C12 already On Loan at 80%",
    "rule": "Read the start state. A high battery does not override On Loan.",
    "why": "C13 fails the 50% battery rule. C14 passes because at least 50% includes 50. Available C12 at 80% passes.",
    "source": "OOP study notes, section 3",
    "example": "A rejection changes no loan and no charger status.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n098",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "The museum rule is at least 60% and available. Which start state fails the charge rule and must change nothing?",
    "options": [
      "Available at 59%",
      "Available at 60%",
      "Available at 68%",
      "A guide that is In Use is a different failed condition"
    ],
    "answer": "Available at 59%",
    "rule": "59% is below at least 60%. A failed request changes neither the guide nor the lending record.",
    "why": "60% passes the threshold when the other conditions hold. Already In Use fails availability even at 68%.",
    "source": "Prof study notes, W11 p.8",
    "example": "Test 59, 60, and a clearly higher value, with availability held valid, then vary availability separately.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n099",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "mcq",
    "prompt": "Three folders were bought at CAD 4. The catalogue is now CAD 5. What does the completed purchase still show, and why?",
    "options": [
      "CAD 4 each, CAD 12 total, because the purchase keeps the price at completion",
      "CAD 5 each, because the catalogue is the purchase",
      "The purchase is deleted",
      "CAD 4.50"
    ],
    "answer": "CAD 4 each, CAD 12 total, because the purchase keeps the price at completion",
    "rule": "SupplyItem holds the current price. PurchaseEntry holds the unit price at completion.",
    "why": "3 times 4 is 12. The later catalogue price does not rewrite the purchase.",
    "source": "Prof study notes, W11 p.10",
    "example": "The same split is the OrderLine price in Campus Cart.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n100",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "mcq",
    "prompt": "A stationery request checked the quantity when the item was added. Before completion the stock falls. What must happen?",
    "options": [
      "Check the whole request again. One failure means no purchase and no stock change",
      "Keep the first check and reduce stock anyway",
      "Create a purchase for the lines that still pass",
      "Let stock go negative"
    ],
    "answer": "Check the whole request again. One failure means no purchase and no stock change",
    "rule": "Adding the item does not reserve stock. Completion is all-or-nothing.",
    "why": "Campus Cart uses the same rule at checkout.",
    "source": "Prof study notes, W11 p.10",
    "example": "An earlier check does not guarantee the later operation.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n101",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "He told the class the W11 exercise answers live in the study notes. What case do those notes use for the quiz?",
    "options": [
      "Campus Cart: cart lines do not reserve stock, and a failed checkout changes nothing",
      "The museum guide at 60%",
      "The Snake game",
      "The apt install sequence"
    ],
    "answer": "Campus Cart: cart lines do not reserve stock, and a failed checkout changes nothing",
    "rule": "The charger loan is the teaching example. Campus Cart is the separate quiz case in the notes.",
    "why": "Payment and delivery are out of scope in that case.",
    "source": "Lecture Nov 27",
    "example": "OrderLine stores the unit price at purchase so a later catalogue change does not change the old order.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n102",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "An underscore at the start of a Python field was discussed as privacy. What did the notes decide?",
    "options": [
      "A naming convention alone does not enforce privacy",
      "The underscore makes the field private in every language",
      "The underscore deletes the field",
      "The underscore is an invariant"
    ],
    "answer": "A naming convention alone does not enforce privacy",
    "rule": "Encapsulation is the operation that checks the rule, not a punctuation mark.",
    "why": "loanOut() must check availability and charge before it changes status.",
    "source": "OOP study notes, section 5",
    "example": "Abstraction is the separate choice to omit the sticker unless a requirement uses it.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w11-mcq-n103",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "A unit test of canLend() and an integration test of the lending record plus the guide status differ because:",
    "options": [
      "The unit test can pass while the two stored updates still disagree",
      "They are the same test",
      "The integration test ignores the requirement",
      "The unit test proves every future case"
    ],
    "answer": "The unit test can pass while the two stored updates still disagree",
    "rule": "Unit is one method. Integration is the cooperating parts.",
    "why": "Passing either test is evidence for that case, not proof of every behaviour.",
    "source": "Prof study notes, W11 p.9",
    "example": "A boundary test moves 59, 60, and a high value. A regression test repeats the old failure after the fix.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n104",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "Both conditions must hold for the charger. Which pair is the pass rule?",
    "options": [
      "Status Available and battery at least 50%",
      "Battery at least 50% even when the status is On Loan",
      "Any existing charger id",
      "A battery of 20% if the student is known"
    ],
    "answer": "Status Available and battery at least 50%",
    "rule": "Check every condition before you change stored state.",
    "why": "Success creates a loan due two hours later and marks the charger On Loan.",
    "source": "OOP study notes, section 1",
    "example": "The museum pass rule is different: Available and at least 60% charge.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n105",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "He said objects collaborate. In the charger model, what does the loan store so the two objects stay connected?",
    "options": [
      "The charger id, on the loan",
      "The charger’s sticker colour",
      "The catalogue price",
      "A second active loan"
    ],
    "answer": "The charger id, on the loan",
    "rule": "The loan refers to the charger. It does not become the charger.",
    "why": "One charger may have many past loans and at most one active loan.",
    "source": "Lecture Nov 27",
    "example": "Create the loan and mark the charger together, only after every check passes.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n106",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "Write the expected result after you see the program’s output. What does that habit hide?",
    "options": [
      "A defect, because the expected result has been changed to match the bug",
      "Nothing, because observed results are the requirement",
      "The class diagram",
      "The sprint goal"
    ],
    "answer": "A defect, because the expected result has been changed to match the bug",
    "rule": "Write the expected result before the run.",
    "why": "A defect is a mismatch with the agreed requirement.",
    "source": "Prof study notes, W11 p.9",
    "example": "Then compare. If they differ, repair, and repeat that case.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n107",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "mcq",
    "prompt": "Product stock in Campus Cart is never negative. A checkout fails one line. What are stock and the Order allowed to do?",
    "options": [
      "Neither changes",
      "Stock goes negative for that line",
      "An Order is created for the other lines",
      "The cart reserves the failed line"
    ],
    "answer": "Neither changes",
    "rule": "Checkout is all-or-nothing.",
    "why": "Adding to the cart checked stock and reserved nothing, which is why checkout must check again.",
    "source": "OOP study notes, section 7",
    "example": "A successful checkout records the price at that moment and reduces stock together.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n108",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "Pseudocode for the charger rule does not run. What has to exist before a test can observe a result?",
    "options": [
      "Source code that implements the plan",
      "Another copy of the pseudocode",
      "A pull request",
      "A storyboard"
    ],
    "answer": "Source code that implements the plan",
    "rule": "Pseudocode describes the logic without one language’s syntax. It does not run by itself.",
    "why": "The algorithm is the finite ordered procedure. The requirement is the allowed behaviour.",
    "source": "OOP study notes, section 2",
    "example": "The safe order is: all checks, then the loan and the status change together.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n109",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "M8 has many past lending records and none of them is active. Charge is 68% and the guide is available. What do the past records decide?",
    "options": [
      "Nothing about this request. Past use does not block a new loan when none is active",
      "The request is rejected because history exists",
      "Two active loans are allowed",
      "The charge is ignored"
    ],
    "answer": "Nothing about this request. Past use does not block a new loan when none is active",
    "rule": "The invariant is one active lending record, not zero history.",
    "why": "If one record is already active, the same 68% is not enough.",
    "source": "Prof study notes, W11 p.9",
    "example": "Success creates the LendingRecord and sets In Use together.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n110",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "Keep availability valid and move the museum charge through 59, 60, and 68. What kind of test is that?",
    "options": [
      "A boundary test of the 60% rule",
      "An integration test of the audio hardware",
      "A regression test of a storyboard",
      "A unit test of the purchase price"
    ],
    "answer": "A boundary test of the 60% rule",
    "rule": "A boundary test uses values at and near the decision limit, with the other conditions held still.",
    "why": "Then vary availability in a separate case.",
    "source": "Prof study notes, W11 p.8",
    "example": "The charger boundary is 49, 50, and 80, not 59 and 60.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n111",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "Dave is one student. A class named Student would be justified only when:",
    "options": [
      "A requirement needs student state or behaviour beyond an id stored on the loan",
      "Every noun in the sentence becomes a class",
      "The battery is 80%",
      "The price changes"
    ],
    "answer": "A requirement needs student state or behaviour beyond an id stored on the loan",
    "rule": "Underline nouns, then keep those with identity, state, lifecycle, or behaviour.",
    "why": "In the small charger model the student id can live on the loan.",
    "source": "OOP study notes, section 4",
    "example": "Battery percentage is an attribute, not its own object, in that model.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n112",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "order",
    "prompt": "Put a successful museum loan in order.",
    "items": [
      "Locate guide M8 and record that it is Available at 68%",
      "Check available and at least 60%",
      "Create the LendingRecord and set In Use together",
      "Return success"
    ],
    "rule": "Both changes happen only after every condition holds.",
    "why": "A failed check returns the reason and leaves the stored state as it was.",
    "source": "Prof study notes, W11 p.8",
    "example": "Already In Use at 68% stops at the check.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-n113",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "order",
    "prompt": "Put a defect through to regression evidence.",
    "items": [
      "Write the expected result before the run",
      "Observe a result that breaks the requirement",
      "Repair the code",
      "Repeat that same case"
    ],
    "rule": "The expected result is fixed first, so the mismatch is real.",
    "why": "The repeat is the regression test. It is evidence for that case only.",
    "source": "Prof study notes, W11 p.9",
    "example": "He defined a defect as an observed result that violates the requirement.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-n114",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "order",
    "prompt": "Put a stationery purchase that must keep CAD 4 in order.",
    "items": [
      "Add the folders. Quantity is checked and nothing is reserved",
      "The catalogue price is still the current price on SupplyItem",
      "Completion rechecks every line and, if all pass, records CAD 4 and reduces stock together",
      "A later catalogue price of CAD 5 leaves the purchase at CAD 4"
    ],
    "rule": "The historical price is written at completion, not updated from the catalogue afterward.",
    "why": "If any line fails at completion, no purchase and no stock change.",
    "source": "Prof study notes, W11 p.10",
    "example": "3 times CAD 4 is CAD 12.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-n115",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "order",
    "prompt": "Put the charger checks in the safe order.",
    "items": [
      "Find the charger or reject",
      "Reject unless the student id is valid and the status is Available",
      "Reject unless the battery is at least 50%",
      "Create the two-hour loan and mark On Loan as one success"
    ],
    "rule": "No stored change happens before the last step.",
    "why": "C14 at exactly 50% passes the battery check. C13 at 20% does not.",
    "source": "OOP study notes, section 3",
    "example": "Return the confirmation only after that combined update.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-n116",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "order",
    "prompt": "Put his class-and-object explanation in order.",
    "items": [
      "Name the kind, such as Charger or Professor",
      "List the state and the behaviour that every one of that kind has",
      "Create one instance, such as C12 or El Sayed, with its own values",
      "Give that instance the behaviour that protects its own state"
    ],
    "rule": "The kind comes before the example, and the behaviour stays with the state.",
    "why": "Mazda CX-5 is still a kind. One plate is an instance.",
    "source": "Lecture Nov 27",
    "example": "The loan is a second kind, connected by the charger id.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-n117",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "order",
    "prompt": "Put the museum tests in an order that isolates one rule at a time.",
    "items": [
      "Hold the guide Available",
      "Try 59% and expect no change",
      "Try 60% and a higher charge as successes",
      "Then make the guide In Use and expect a reject even at a high charge"
    ],
    "rule": "Change one condition at a time or you will not know which rule failed.",
    "why": "59, 60, and a high value are the boundary set. The In Use case is the availability case.",
    "source": "Prof study notes, W11 p.8",
    "example": "An integration test then checks that the record and the status change together.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-n118",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "match",
    "prompt": "Match his example to class or object.",
    "pairs": [
      [
        "Charger",
        "The charger kind, a class"
      ],
      [
        "C12 at 80% and Available",
        "One charger, an object"
      ],
      [
        "Professor",
        "The professor kind, a class"
      ],
      [
        "El Sayed",
        "One professor, an object"
      ]
    ],
    "rule": "The kind and the one real instance are different.",
    "why": "batteryPercent is an attribute of the charger, not a second object in the small model.",
    "source": "Lecture Nov 27",
    "example": "Dave was one student object in the same explanation.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-match-n119",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "match",
    "prompt": "Match the test to the question it can answer.",
    "pairs": [
      [
        "isReady() or canLend() alone",
        "Does this one method apply the rule?"
      ],
      [
        "Loan record and charger status together",
        "Do the cooperating updates agree?"
      ],
      [
        "49, 50, and 80, or 59, 60, and 68",
        "What happens at the decision limit?"
      ],
      [
        "The old failure, run again after the repair",
        "Does that defect stay fixed?"
      ]
    ],
    "rule": "Unit, integration, boundary, and regression answer different questions.",
    "why": "None of them proves every possible behaviour.",
    "source": "Prof study notes, W11 p.9",
    "example": "Use 50% for the charger and 60% for the museum. Do not swap the thresholds.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-match-n120",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "match",
    "prompt": "Match the price fact to the record.",
    "pairs": [
      [
        "Current catalogue price",
        "SupplyItem"
      ],
      [
        "CAD 4 stored when the folders were bought",
        "PurchaseEntry"
      ],
      [
        "A pending line that did not reserve stock",
        "RequestEntry"
      ],
      [
        "The completed request as a whole",
        "Purchase"
      ]
    ],
    "rule": "The current price and the historical price are not the same field.",
    "why": "Campus Cart uses Product and OrderLine for the same split.",
    "source": "Prof study notes, W11 p.10",
    "example": "One failed line at completion blocks the whole purchase.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-match-n121",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "match",
    "prompt": "Match the start state to the result.",
    "pairs": [
      [
        "Available charger at 49%",
        "Reject, no loan, status unchanged"
      ],
      [
        "Available charger at 50%",
        "Approve, because at least 50% includes 50"
      ],
      [
        "Available guide at 59%",
        "Reject, no lending record, status unchanged"
      ],
      [
        "Available guide at 60% with every other condition valid",
        "Approve"
      ]
    ],
    "rule": "Read the threshold in the question before you apply it.",
    "why": "On Loan or In Use fails even when the charge is high.",
    "source": "Prof study notes, W11 pp.8–9",
    "example": "Success updates the record and the status together.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-match-n122",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "match",
    "prompt": "Match the idea to the charger example.",
    "pairs": [
      [
        "Encapsulation",
        "loanOut() checks the rules before it changes status"
      ],
      [
        "Abstraction",
        "Omit the sticker unless a requirement uses it"
      ],
      [
        "Invariant",
        "At most one active loan"
      ],
      [
        "Pseudocode",
        "The plan, written without one language’s syntax, which does not run by itself"
      ]
    ],
    "rule": "Protecting the rule, choosing the relevant details, the rule that must stay true, and the plan are different.",
    "why": "An underscore is not encapsulation.",
    "source": "OOP study notes, sections 2 and 5",
    "example": "The museum invariant is one active lending record.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-match-n123",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "match",
    "prompt": "Match the Campus Cart event to the stored result.",
    "pairs": [
      [
        "Add a line while stock is sufficient",
        "Stock is checked and not reserved"
      ],
      [
        "Stock falls before checkout",
        "The cart does not protect the earlier check"
      ],
      [
        "One line fails at checkout",
        "No Order, and no stock change"
      ],
      [
        "Checkout succeeds and the catalogue later changes",
        "The OrderLine keeps the purchase price"
      ]
    ],
    "rule": "The cart is an intention until a successful checkout.",
    "why": "Payment and delivery are out of scope.",
    "source": "OOP study notes, sections 7 and 8",
    "example": "The stationery request uses the same all-or-nothing completion.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-match-n124",
    "subtopic": "testing"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "He told the class to pay attention at the point that explains rendering. Rendering, in the notes, is:",
    "options": [
      "Projecting the 3D scene to a flat image and deciding pixel colours",
      "Building the mesh only",
      "The storyboard",
      "The physics of a falling ball"
    ],
    "answer": "Projecting the 3D scene to a flat image and deciding pixel colours",
    "rule": "Modeling constructs the scene. Displaying presents the image or stores it.",
    "why": "He flagged rendering because the pipeline’s job is that conversion.",
    "source": "Lecture Dec 4",
    "example": "The four stages are vertex processing, rasterization, fragment processing, and output merging.",
    "diagram": "pipeline",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-n125",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "WebGL, in the lecture, points x, y, and z which way?",
    "options": [
      "x right, y up, z out of the screen",
      "x up, y right, z into the screen",
      "x into the screen, y down, z left",
      "There is no z axis"
    ],
    "answer": "x right, y up, z out of the screen",
    "rule": "That is the right-hand system on the slide.",
    "why": "Do not swap y and z. Up is y. Toward the viewer is z.",
    "source": "Prof study notes, W12 p.11",
    "example": "A vertex position is an x, y, z triple in that system.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-n126",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "A cube in the lecture has how many vertices and faces?",
    "options": [
      "8 vertices and 6 faces",
      "6 vertices and 8 faces",
      "4 vertices and 4 faces",
      "1 vertex and 6 faces"
    ],
    "answer": "8 vertices and 6 faces",
    "rule": "A vertex is a point. A face is a plane between vertices.",
    "why": "Each of those faces is built from 4 vertices in the slide’s example.",
    "source": "Computer graphics lecture, slide 6",
    "example": "The mesh is the shape. A texture is the material.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-n127",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "Rasterization produces fragments. The lecture defines a fragment as:",
    "options": [
      "A 3D projection of a pixel",
      "A point already on the 2D screen grid",
      "A key frame",
      "A joint angle"
    ],
    "answer": "A 3D projection of a pixel",
    "rule": "A pixel is the point on the 2D grid. A fragment is not yet that screen point.",
    "why": "Fragment processing then prepares appearance, including texture.",
    "source": "Computer graphics lecture, slide 16",
    "example": "Output merging produces the final screen result.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-n128",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "mcq",
    "prompt": "Smooth-surface reflection and a Phong “point of light like a bulb” both use the word specular. Which question decides the answer?",
    "options": [
      "Whether the question is about the bounce off a smooth surface, or about the Phong light type",
      "They are always the same choice",
      "Specular always means the sun",
      "Specular means refraction"
    ],
    "answer": "Whether the question is about the bounce off a smooth surface, or about the Phong light type",
    "rule": "In the notes, specular reflection is the smooth-surface highlight. On the Phong slide, specular is a point of light like a bulb.",
    "why": "Diffuse reflection scatters. Phong diffuse is a distant light like the sun.",
    "source": "Prof study notes, W12 p.12",
    "example": "Read the wording of the question before you pick.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-n129",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "mcq",
    "prompt": "A character’s arm is posed with joints, and the parcel it releases then falls. Which approach does which motion?",
    "options": [
      "Kinematics for the arm, dynamics for the fall",
      "Dynamics for the arm, kinematics for the fall",
      "Both are in-betweening",
      "Both are texture filtering"
    ],
    "answer": "Kinematics for the arm, dynamics for the fall",
    "rule": "Kinematics uses joints and appendages. Dynamics uses physical laws.",
    "why": "Avars and motion capture sit with kinematics on the slide.",
    "source": "Prof study notes, W12 p.12",
    "example": "The frames between the arm’s key poses are in-betweening, which is not the physics.",
    "diagram": "motion",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-n130",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "mcq",
    "prompt": "The storyboard is easy to confuse with the finished frames. The notes say a storyboard is:",
    "options": [
      "Sketches that summarize the whole animation, not the final rendered frames",
      "Every pixel of the finished film",
      "One key frame",
      "The GPU"
    ],
    "answer": "Sketches that summarize the whole animation, not the final rendered frames",
    "rule": "Key frames fix selected moments. In-betweening fills the gaps. Viewing the sequence comes last.",
    "why": "Plan the storyboard before you fill the gaps.",
    "source": "Prof study notes, W12 p.12",
    "example": "A frame is one image in that sequence.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-n131",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "mcq",
    "prompt": "Texture wrapping and texture filtering are both used while a fragment is prepared. Which is which?",
    "options": [
      "Wrapping repeats the image. Filtering minifies or magnifies when the resolutions differ",
      "Filtering repeats the image. Wrapping changes the resolution",
      "Both are physics",
      "Both are key frames"
    ],
    "answer": "Wrapping repeats the image. Filtering minifies or magnifies when the resolutions differ",
    "rule": "They solve different texture problems.",
    "why": "Textures are applied in fragment processing.",
    "source": "Prof study notes, W12 p.11",
    "example": "The mesh is the shape. The texture is the surface image.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-n132",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "mcq",
    "prompt": "Ambient light and emissive light are easy to swap. The notes assign them as:",
    "options": [
      "Ambient is constant light in the scene. Emissive is light the object itself emits",
      "Emissive is the constant scene light. Ambient is the object’s glow",
      "Both are refraction",
      "Both are vertices"
    ],
    "answer": "Ambient is constant light in the scene. Emissive is light the object itself emits",
    "rule": "The scene’s constant light is not the object’s own glow.",
    "why": "The Phong slide uses the same pair of meanings.",
    "source": "Prof study notes, W12 p.12",
    "example": "Reflection bounces. Refraction passes into or through the surface.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-n133",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "The GPU, on the lecture slide, can be programmed for work that is not graphics. It still also:",
    "options": [
      "Speeds the graphics calculations. The graphics card is on the computer’s bus",
      "Replaces the model",
      "Is the storyboard",
      "Schedules CPU threads"
    ],
    "answer": "Speeds the graphics calculations. The graphics card is on the computer’s bus",
    "rule": "The GPU accelerates graphics and can do non-graphics work.",
    "why": "It is not the operating-system scheduler.",
    "source": "Computer graphics lecture, slide 17",
    "example": "Rendering still means turning the scene into pixel colours.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w12-mcq-n134",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "RGBA values on the vertex slide run from 0.0 to 1.0. Alpha stores:",
    "options": [
      "Transparency",
      "The joint angle",
      "The frame number",
      "Ambient light"
    ],
    "answer": "Transparency",
    "rule": "R, G, and B are the colour channels. A is transparency.",
    "why": "A normal is direction, not alpha.",
    "source": "Computer graphics lecture, slide 5",
    "example": "A texture is a 2D image on the surface, separate from the RGBA colour.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-n135",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "Vertex processing, rasterization, fragment processing, output merging. What does the third stage add that the first does not?",
    "options": [
      "Appearance, including texture",
      "The original vertices",
      "The storyboard",
      "The physical law for a fall"
    ],
    "answer": "Appearance, including texture",
    "rule": "Fragment processing prepares appearance. Vertex processing works on vertices.",
    "why": "Rasterization, between them, produces fragments from primitives.",
    "source": "Prof study notes, W12 p.11",
    "example": "Output merging then produces the pixels.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-n136",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "mcq",
    "prompt": "An animator sets a start pose and an end pose and then fills the frames between them. Name the two jobs.",
    "options": [
      "The poses are key frames. The fill is in-betweening",
      "The poses are the storyboard. The fill is dynamics",
      "The poses are fragments. The fill is filtering",
      "The poses are pixels. The fill is refraction"
    ],
    "answer": "The poses are key frames. The fill is in-betweening",
    "rule": "A key frame is a specified moment. In-betweening produces the frames between those moments.",
    "why": "The storyboard is the plan of the whole sequence, made before that fill.",
    "source": "Prof study notes, W12 p.12",
    "example": "If the character drops a ball, the ball’s path is dynamics.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-n137",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "2D graphics and 3D graphics, on the first graphics slides, differ as:",
    "options": [
      "2D manipulates flat images. 3D represents width, height, and depth",
      "2D always uses triangles. 3D never does",
      "They are the same pipeline stage",
      "2D is dynamics and 3D is kinematics"
    ],
    "answer": "2D manipulates flat images. 3D represents width, height, and depth",
    "rule": "A 3D object can be rotated and seen from different angles. Rendering still makes a flat image.",
    "why": "The game lecture uses sequential pictures for 2D games and triangles for 3D games.",
    "source": "Computer graphics lecture, slide 3",
    "example": "A vertex is a point in the 3D space.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-n138",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "mcq",
    "prompt": "Light passes into the surface instead of bouncing off it. The notes call that:",
    "options": [
      "Refraction",
      "Specular reflection",
      "Diffuse reflection",
      "In-betweening"
    ],
    "answer": "Refraction",
    "rule": "Reflection sends light back. Refraction lets it pass into or through.",
    "why": "Smooth reflection is specular. Scattered reflection is diffuse.",
    "source": "Prof study notes, W12 p.12",
    "example": "Emissive light is light the object emits, which is neither bounce nor pass-through.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-n139",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "Displaying, as distinct from rendering, includes:",
    "options": [
      "Showing the image in real time, as in a game, or storing it, as in a motion picture",
      "Building the mesh",
      "Writing the storyboard",
      "Choosing TCP"
    ],
    "answer": "Showing the image in real time, as in a game, or storing it, as in a motion picture",
    "rule": "Rendering has already decided the pixel colours. Displaying presents or stores that result.",
    "why": "Modeling is the earlier construction of the scene.",
    "source": "Computer graphics lecture, slide 7",
    "example": "A GPU can speed the calculations that rendering needs.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-n140",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "Position, colour, normal, and texture are four attributes of a vertex. The normal is:",
    "options": [
      "The direction the vertex or surface faces",
      "The x, y, z location",
      "Transparency",
      "A 2D image"
    ],
    "answer": "The direction the vertex or surface faces",
    "rule": "Position is location. Colour is RGBA. Texture is the decorative image.",
    "why": "Do not answer “location” when the question says normal.",
    "source": "Prof study notes, W12 p.11",
    "example": "The mesh connects vertices into faces. Material is the texture.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-n141",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "mcq",
    "prompt": "Kinematics on the slide is listed with avars and motion capture. Those belong with:",
    "options": [
      "Joints and appendages, not with the laws used for a falling object",
      "Dynamics",
      "Output merging",
      "Refraction"
    ],
    "answer": "Joints and appendages, not with the laws used for a falling object",
    "rule": "Dynamics applies physical laws. Kinematics applies joints and appendages.",
    "why": "Motion capture is not a decision-making technique from the game week.",
    "source": "Computer graphics lecture, slide 21",
    "example": "A dropped ball is the dynamics example.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-n142",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "order",
    "prompt": "Put one triangle through the four stages.",
    "items": [
      "Vertex processing works on the vertices",
      "Rasterization produces fragments from the primitives",
      "Fragment processing prepares colour and texture",
      "Output merging produces the pixels"
    ],
    "rule": "Each stage needs the previous stage’s result.",
    "why": "The data progression is vertices, primitives, fragments, processed fragments, pixels.",
    "source": "Prof study notes, W12 p.11",
    "example": "Textures are applied in the fragment stage, not in modeling.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-order-n143",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "order",
    "prompt": "Put the animation plan in order.",
    "items": [
      "Sketch the storyboard of the whole action",
      "Set key frames at the important times",
      "Produce the in-between frames",
      "View the sequence"
    ],
    "rule": "The plan comes before the gaps are filled.",
    "why": "The storyboard is not the finished set of rendered frames.",
    "source": "Prof study notes, W12 p.12",
    "example": "Joint positions of an arm are a kinematics question, asked separately.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-order-n144",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "order",
    "prompt": "Put the appearance work in the order the pipeline forces.",
    "items": [
      "The mesh already describes the shape",
      "Fragment processing starts on the fragments",
      "Wrapping may repeat the texture",
      "Filtering may resize it when the resolutions differ"
    ],
    "rule": "Wrapping and filtering adjust a texture. They do not build the mesh.",
    "why": "Both can be needed. They are not substitutes.",
    "source": "Computer graphics lecture, slide 18",
    "example": "Output merging still comes after this appearance work.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-order-n145",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "order",
    "prompt": "Put the cube’s construction in the lecture’s order.",
    "items": [
      "A vertex is a point with a position",
      "A face is a plane between vertices",
      "The cube uses 8 vertices and 6 faces",
      "A texture can cover that shape as material"
    ],
    "rule": "Points come before faces, and material is not the mesh.",
    "why": "Each face in the example uses 4 vertices.",
    "source": "Computer graphics lecture, slides 5 and 6",
    "example": "RGBA on a vertex is colour, including alpha for transparency.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-order-n146",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "order",
    "prompt": "An arm places a parcel and lets go. Put the explanations in order.",
    "items": [
      "The storyboard summarizes the action",
      "Key frames fix the arm’s poses",
      "In-betweening fills the frames between those poses",
      "Dynamics, using physical laws, places the parcel after it is released"
    ],
    "rule": "Frame planning and the physics of the fall are different jobs.",
    "why": "Kinematics would be the joint method for the arm, if the question asks how the pose is found.",
    "source": "Prof study notes, W12 p.12",
    "example": "Do not call the in-between frames a physics simulation.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-order-n147",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "match",
    "prompt": "Match the stage to its product.",
    "pairs": [
      [
        "Vertex processing",
        "Primitives from the vertices"
      ],
      [
        "Rasterization",
        "Fragments"
      ],
      [
        "Fragment processing",
        "Processed fragments, including texture"
      ],
      [
        "Output merging",
        "Pixels on the screen"
      ]
    ],
    "rule": "Follow the arrows on the pipeline diagram.",
    "why": "A pixel is a point on the 2D grid. A fragment is a 3D projection of a pixel.",
    "source": "Computer graphics lecture, slide 16",
    "example": "Modeling is not one of these four stages. Modeling builds the scene earlier.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-match-n148",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "match",
    "prompt": "Match the motion word to the example.",
    "pairs": [
      [
        "Dynamics",
        "Where a released parcel falls"
      ],
      [
        "Kinematics",
        "How the arm’s joints make a pose"
      ],
      [
        "Key frame",
        "A pose the animator specified"
      ],
      [
        "In-betweening",
        "The frames filled in between those poses"
      ]
    ],
    "rule": "Physics, joints, a chosen moment, and the fill are different.",
    "why": "Avars and motion capture belong with kinematics.",
    "source": "Prof study notes, W12 p.12",
    "example": "The storyboard is the plan of the whole sequence.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-match-n149",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "match",
    "prompt": "Match the light word in the study notes to its meaning.",
    "pairs": [
      [
        "Reflection",
        "Light bounces off the surface"
      ],
      [
        "Refraction",
        "Light passes into or through the surface"
      ],
      [
        "Ambient",
        "Constant light through the scene"
      ],
      [
        "Emissive",
        "Light the object emits"
      ]
    ],
    "rule": "Bounce, pass-through, scene light, and the object’s own light are four meanings.",
    "why": "Specular and diffuse are kinds of reflection, not this set.",
    "source": "Prof study notes, W12 p.12",
    "example": "The Phong slide uses diffuse for a distant light like the sun and specular for a bulb. Read which list the question names.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-match-n150",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "match",
    "prompt": "Match the vertex attribute to what it stores.",
    "pairs": [
      [
        "Position",
        "x, y, and z"
      ],
      [
        "Colour",
        "RGBA, with alpha for transparency"
      ],
      [
        "Normal",
        "Direction"
      ],
      [
        "Texture",
        "A 2D image on the surface"
      ]
    ],
    "rule": "Location, colour, direction, and the image are different attributes.",
    "why": "The cube’s 8 vertices each can carry these.",
    "source": "Computer graphics lecture, slide 5",
    "example": "Values for the colour channels on that slide run from 0.0 to 1.0.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-match-n151",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "match",
    "prompt": "Match the image step to its job.",
    "pairs": [
      [
        "Modeling",
        "Construct the digital scene"
      ],
      [
        "Rendering",
        "Decide the pixel colours of the flat image"
      ],
      [
        "Displaying",
        "Show that image in real time or store it"
      ],
      [
        "GPU",
        "Speed the graphics calculations, and it can do other calculations too"
      ]
    ],
    "rule": "Build, colour the image, present or store, and the processor are different.",
    "why": "Rendering is the step he told the class to watch.",
    "source": "Prof study notes, W12 p.11",
    "example": "A storyboard is an animation plan, not rendering.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-match-n152",
    "subtopic": "pipeline"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "On Dec 9 he said there are no further quizzes and Test 2 is the remaining assessment. What did he still say to study for the games week?",
    "options": [
      "The game-engine slide, which he called the most important slide in that lecture",
      "Only the research-project dataset",
      "Cloud scaling",
      "The Windows dir command"
    ],
    "answer": "The game-engine slide, which he called the most important slide in that lecture",
    "rule": "He repeated on Dec 11 that the engine slide is the one to remember.",
    "why": "The two ways on that slide are a ready-made engine, such as Unity, or a game built from scratch.",
    "source": "Lecture Dec 11",
    "example": "Graphics plus game development are the 30% he told the class to give extra time, because there had been no quiz on that material.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-n153",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "The Snake demo was built from scratch in C++ on a console. How was the snake’s head shown?",
    "options": [
      "The letter O",
      "A 3D mesh",
      "A PNG of a snake",
      "A triangle strip"
    ],
    "answer": "The letter O",
    "rule": "The fruit was the letter F. The boundary was a hash character.",
    "why": "Position was x and y for the snake and fruitX and fruitY for the fruit.",
    "source": "Lecture Dec 11",
    "example": "He used the letters because a console can print a character at a coordinate. A high-quality game would need a real image.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-n154",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "He split the from-scratch Snake program into modules. Which set matches what he named?",
    "options": [
      "A main loop, setup, draw, logic, and input",
      "Only a Game Design Document",
      "apt update and apt install",
      "Sprint Planning and the Retrospective"
    ],
    "answer": "A main loop, setup, draw, logic, and input",
    "rule": "Main keeps looping: read input, update, draw.",
    "why": "He compared the split to a car: electrical parts in one place, the engine in another, so a problem can be found.",
    "source": "Lecture Dec 9",
    "example": "After the snake eats the fruit, a new fruit is placed at a random position.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-n155",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "Why did he say a letter-O snake is not enough for a high-quality game?",
    "options": [
      "A real game needs images, colour, and motion the console letters do not provide",
      "Letters cannot store an x and a y",
      "C++ cannot loop",
      "UDP forbids letters"
    ],
    "answer": "A real game needs images, colour, and motion the console letters do not provide",
    "rule": "High-quality graphics and animation are a reason to use or build an engine.",
    "why": "The console program was also local. An online game needs networking as well.",
    "source": "Lecture Dec 11",
    "example": "Mathematics and physics for falling and collisions are a third reason he gave for an engine.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-n156",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "He said a game engine is more than a library. What extra does the engine do?",
    "options": [
      "You build inside it, and it can run and publish the game",
      "It only stores one function you call",
      "It replaces the Game Design Document",
      "It is the letter O"
    ],
    "answer": "You build inside it, and it can run and publish the game",
    "rule": "A library is called from your program. The engine is the environment the game is built in, and it also exposes many functions.",
    "why": "OpenGL and Direct3D are graphics libraries used for the rendering, not the whole engine.",
    "source": "Lecture Dec 11",
    "example": "Unity and Unreal were the ready-made examples. Irrlicht and Ogre3D are the free examples on the slide.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-n157",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "He gave a minimum frame rate for animation that still looks acceptable. What was the number?",
    "options": [
      "About 48 frames per second",
      "4 frames per second",
      "1 frame for the whole game",
      "110 frames, because that is the test total"
    ],
    "answer": "About 48 frames per second",
    "rule": "Many triangles, redrawn that often, need a powerful machine. That is why scene management matters.",
    "why": "He tied the mountain example to triangles joined in different ways.",
    "source": "Lecture Dec 11",
    "example": "A polygon, a shape with many sides, is converted into triangles before the hardware renders it.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w13-mcq-n158",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "His Amazon story was about TCP and UDP. Which mapping did he use?",
    "options": [
      "TCP is like waiting for a signature. UDP is like leaving the package and moving on",
      "UDP waits for the signature. TCP never checks",
      "Both always take a photo",
      "Neither is a protocol"
    ],
    "answer": "TCP is like waiting for a signature. UDP is like leaving the package and moving on",
    "rule": "TCP checks delivery and is reliable and ordered, and slower. UDP does not check every delivery, so it is faster and does not guarantee arrival or order.",
    "why": "He said you cannot call one protocol better in general. It depends on the game.",
    "source": "Lecture Dec 11",
    "example": "Chess and Ludo fit TCP. Fast shooters and races fit UDP.",
    "diagram": "tcpudp",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-n159",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "A protocol, in that networking explanation, is:",
    "options": [
      "A set of rules for how the programs communicate",
      "A triangle",
      "A Game Design Document",
      "A sprint"
    ],
    "answer": "A set of rules for how the programs communicate",
    "rule": "TCP and UDP are two sets of rules. The game uses them so players can exchange state.",
    "why": "An API is a different idea: calling a function that already exists in a library.",
    "source": "Lecture Dec 11",
    "example": "The notes still say a game need not use only one protocol, and UDP does not guarantee delivery.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-n160",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "mcq",
    "prompt": "He listed locomotion as how to walk, run, jump, and climb, and he also called that physical motion. Steering is:",
    "options": [
      "How the agent moves from one point to another",
      "The choice of which action to take",
      "The audio mix",
      "The frame rate"
    ],
    "answer": "How the agent moves from one point to another",
    "rule": "Decision making chooses the action. Locomotion performs the body movement. Steering is the route.",
    "why": "Neural networks, genetic algorithms, and rules are decision-making techniques. You are not asked to code them.",
    "source": "Lecture Dec 11",
    "example": "Seek cover, then plan around an obstacle, then run: decision, steering, locomotion.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-n161",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "On Dec 11 he read the Test 2 weights and said graphics and game development together are 30%. Why give that 30% extra time?",
    "options": [
      "There had been no quiz on the game material, unlike the earlier weeks",
      "Those weeks are the only weeks on the test",
      "Cloud is included in the 30%",
      "The 30% is only the Snake letters"
    ],
    "answer": "There had been no quiz on the game material, unlike the earlier weeks",
    "rule": "He wanted the class to plan study time from the percentages.",
    "why": "The study notes fix the shares at 16.25, 16.25, 17.5, 20, 15, and 15. His spoken 16, 16, 17, 20, 15, 15 are the same plan rounded.",
    "source": "Lecture Dec 11",
    "example": "Test 2 is weeks 8 to 13, the same format as the earlier test: multiple choice, ordering, and matching.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-n162",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "The Game Design Document is the shared description of the game. Which list matches the notes?",
    "options": [
      "Story, gameplay, levels, interface, animation, effects, sound, and cut scenes",
      "Only the source code of the engine",
      "TCP settings and nothing else",
      "The sprint board"
    ],
    "answer": "Story, gameplay, levels, interface, animation, effects, sound, and cut scenes",
    "rule": "The document says what to build before the engine work.",
    "why": "The lecture also names weapons and dramatic cut scenes.",
    "source": "Prof study notes, W13 p.13",
    "example": "Tax records and payroll are not in that document.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-n163",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "2D games and 3D games, on the game slides, show their worlds as:",
    "options": [
      "2D uses sequential pictures. 3D uses triangles, a transformation, and pixels",
      "2D uses triangles. 3D uses only letters",
      "Both use UDP as the picture",
      "Both are storyboards"
    ],
    "answer": "2D uses sequential pictures. 3D uses triangles, a transformation, and pixels",
    "rule": "Do not swap the two methods.",
    "why": "Polygons are converted into triangles before hardware rendering.",
    "source": "Game development lecture, slide 12",
    "example": "The Snake demo is a console picture made of characters, which is why he called it basic.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-n164",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "Scene-management structures are needed when:",
    "options": [
      "Thousands of triangles would otherwise drop the frame rate",
      "The player presses a key",
      "The design document is printed",
      "A chess move is sent with TCP"
    ],
    "answer": "Thousands of triangles would otherwise drop the frame rate",
    "rule": "Scene management organizes rendering. It is not one of the three AI roles.",
    "why": "He wanted on the order of 48 frames per second so the motion still reads as animation.",
    "source": "Lecture Dec 11",
    "example": "Memory management is a separate engine component: it manages the memory the game uses.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-n165",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "mcq",
    "prompt": "The character picks a bad destination, follows that route correctly, and the sound is missing. Three different fixes are:",
    "options": [
      "Decision making, steering is fine, and audio",
      "One component for all three",
      "Only UDP",
      "Only the storyboard"
    ],
    "answer": "Decision making, steering is fine, and audio",
    "rule": "The wrong action is decision making. A correct route means steering did its job. Missing sound is audio.",
    "why": "A poor route with the right action would be steering instead.",
    "source": "Prof study notes, W13 p.14",
    "example": "An unrealistic fall points at mathematics and physics, not at audio.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-n166",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "The slide lists a UDP maximum buffer of 4096 bytes and says TCP is not as fast as UDP in most cases. What is still the deciding rule?",
    "options": [
      "Pick the protocol from the game’s need for reliability or for speed",
      "Always pick the larger buffer",
      "Always pick UDP",
      "The buffer size chooses the AI role"
    ],
    "answer": "Pick the protocol from the game’s need for reliability or for speed",
    "rule": "TCP is reliable and ordered. UDP does not guarantee arrival or order.",
    "why": "Chess and Ludo are the slower reliable examples. Shooters and races are the fast examples.",
    "source": "Game development lecture, slide 13",
    "example": "A game is not required to use only one of them.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w13-mcq-n167",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "Preparation he emphasized before the engines is:",
    "options": [
      "Mathematics and physics, 2D image editing such as Photoshop, and programming, preferably C++ or C",
      "Only one engine’s menu",
      "Only a networking certificate",
      "Only drawing"
    ],
    "answer": "Mathematics and physics, 2D image editing such as Photoshop, and programming, preferably C++ or C",
    "rule": "Those are skills. The design document and the engine choice come with the game itself.",
    "why": "The from-scratch path in the lecture uses C++ and an IDE such as Visual Studio.",
    "source": "Game development lecture, slide 5",
    "example": "The Snake video was that from-scratch path, with no graphics engine.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-n168",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "User controls, mathematics and physics, rendering, audio, networking, artificial intelligence, and memory management are:",
    "options": [
      "The seven engine components",
      "The seven Scrum events",
      "The seven pipeline stages",
      "The seven paradigms"
    ],
    "answer": "The seven engine components",
    "rule": "Match the need to the component: input, falling, the picture, sound, online play, action choice, or memory.",
    "why": "Missing sound is audio. A bad route is not audio.",
    "source": "Prof study notes, W13 p.13",
    "example": "He said not to forget memory management when you list them.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-n169",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "mcq",
    "prompt": "Genetic algorithms appear in the AI slide as:",
    "options": [
      "A decision-making technique, not a locomotion method",
      "A way to walk",
      "A network protocol",
      "A texture filter"
    ],
    "answer": "A decision-making technique, not a locomotion method",
    "rule": "The three decision techniques are neural networks, genetic algorithms, and rule-based AI.",
    "why": "You need to know their role. You are not asked to implement them.",
    "source": "Game development lecture, slide 14",
    "example": "Locomotion is walk, run, jump, and climb.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-n170",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "An API, as he defined it while talking about graphics libraries, is:",
    "options": [
      "A way to call a function that already exists in a library",
      "The Game Design Document",
      "The letter F for fruit",
      "A sprint objective"
    ],
    "answer": "A way to call a function that already exists in a library",
    "rule": "OpenGL and Direct3D are the two graphics libraries he named.",
    "why": "You call them instead of writing every render function from scratch.",
    "source": "Lecture Dec 11",
    "example": "The engine is more than those libraries, because you also build and run the game inside it.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w13-mcq-n171",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "order",
    "prompt": "Put the from-scratch Snake loop in the order he described.",
    "items": [
      "Set the initial values",
      "Read the input and update x and y for the direction",
      "Apply the logic, including eating the fruit and placing a new one",
      "Draw the screen, then loop"
    ],
    "rule": "Setup comes before the repeating input, logic, and draw.",
    "why": "The head is O, the fruit is F, and the boundary is a hash. Those are what draw shows.",
    "source": "Lecture Dec 11",
    "example": "A high-quality version replaces the letters with images and needs an engine.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-order-n172",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "order",
    "prompt": "Put his protocol choice in order.",
    "items": [
      "Name whether the game needs reliable ordered messages or speed",
      "If the messages must be trusted, TCP fits the slower games such as chess",
      "If the state changes rapidly, UDP fits",
      "Remember UDP does not guarantee arrival, and a game may use more than one protocol"
    ],
    "rule": "The game’s need comes before the protocol name.",
    "why": "The Amazon signature was his picture of TCP. Leaving the package was UDP.",
    "source": "Lecture Dec 11",
    "example": "Do not say UDP guarantees delivery.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-order-n173",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "order",
    "prompt": "The agent gets to cover. Put the work in order.",
    "items": [
      "Choose seek cover",
      "Plan a route around the obstacle",
      "Run along that route",
      "Arrive"
    ],
    "rule": "The action, the route, and the body movement are decision, steering, and locomotion.",
    "why": "A wrong destination with a correct run is still a decision-making problem.",
    "source": "Prof study notes, W13 p.14",
    "example": "Missing sound would be a fourth, separate, audio problem.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-order-n174",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "order",
    "prompt": "Put the reasons he gave for an engine in the order he argued them.",
    "items": [
      "A console prototype can be letters on a local machine",
      "High-quality images and motion need a graphics and animation engine",
      "Online play needs networking the local program does not have",
      "Falling and collisions need mathematics and physics you would otherwise write yourself"
    ],
    "rule": "Each reason appears when the letter-O game cannot do the next job.",
    "why": "Many triangles and a frame rate around 48 per second are why the work gets heavy.",
    "source": "Lecture Dec 11",
    "example": "The design document still says what game you are building.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-order-n175",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "order",
    "prompt": "Put a 3D model on screen in the lecture’s order.",
    "items": [
      "Build the shape as polygons",
      "Convert the polygons into triangles",
      "Render them from a viewpoint with a transformation",
      "Show the result as pixels"
    ],
    "rule": "The hardware path uses triangles, then the view, then pixels.",
    "why": "2D games, by contrast, can use sequential pictures.",
    "source": "Prof study notes, W13 p.13",
    "example": "OpenGL and Direct3D are the APIs for that rendering.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-order-n176",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "match",
    "prompt": "Match the Snake symbol to what it stood for.",
    "pairs": [
      [
        "The letter O",
        "The snake’s head"
      ],
      [
        "The letter F",
        "The fruit"
      ],
      [
        "A hash character",
        "The boundary"
      ],
      [
        "x and y",
        "The snake’s position"
      ]
    ],
    "rule": "The console game stored characters and coordinates, not a mesh.",
    "why": "fruitX and fruitY are the fruit’s position, a different pair of variables.",
    "source": "Lecture Dec 11",
    "example": "After the fruit is eaten, a new one is placed at random.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-match-n177",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "match",
    "prompt": "Match the networking idea to TCP or UDP as he taught it.",
    "pairs": [
      [
        "Wait for a signature before you leave",
        "His picture of TCP"
      ],
      [
        "Leave the package and move on",
        "His picture of UDP"
      ],
      [
        "Chess or Ludo",
        "The slower game that fits reliable ordered delivery"
      ],
      [
        "A shooter or a race",
        "The fast game whose state changes constantly"
      ]
    ],
    "rule": "Reliability and speed are the tradeoff. Neither protocol wins every game.",
    "why": "UDP does not guarantee arrival or order.",
    "source": "Lecture Dec 11",
    "example": "The slide’s 4096-byte note is a UDP limit, not a reason to ignore the game’s need.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-match-n178",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "match",
    "prompt": "Match the question to the AI role.",
    "pairs": [
      [
        "Walk, run, jump, or climb",
        "Locomotion"
      ],
      [
        "Which route avoids the obstacle?",
        "Steering"
      ],
      [
        "Seek cover or do something else?",
        "Decision making"
      ],
      [
        "Neural networks, genetic algorithms, or rules",
        "Techniques used for that decision"
      ]
    ],
    "rule": "The three roles ask different questions. The technique list belongs to decision making.",
    "why": "You do not have to implement the techniques.",
    "source": "Lecture Dec 11",
    "example": "Scene management is not an AI role. It keeps a heavy render efficient.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-match-n179",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "match",
    "prompt": "Match the need to the component.",
    "pairs": [
      [
        "The player presses a key",
        "User controls"
      ],
      [
        "A crate falls",
        "Mathematics and physics"
      ],
      [
        "The picture of the scene",
        "Rendering"
      ],
      [
        "The memory the game is using",
        "Memory management"
      ]
    ],
    "rule": "Input, falling, the picture, and memory are four of the seven components.",
    "why": "Audio, networking, and artificial intelligence are the other three.",
    "source": "Prof study notes, W13 p.13",
    "example": "A missing sound is audio, not memory management.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-match-n180",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "match",
    "prompt": "Match the build path to the example.",
    "pairs": [
      [
        "Console Snake in C++",
        "From scratch, with modules for input, logic, and draw"
      ],
      [
        "Unity or Unreal",
        "A commercial ready-made engine"
      ],
      [
        "Irrlicht or Ogre3D",
        "A free ready-made engine"
      ],
      [
        "The Game Design Document",
        "The shared description of story, play, levels, and cut scenes, written before the build"
      ]
    ],
    "rule": "From scratch, a paid engine, a free engine, and the design document are four different things.",
    "why": "The engine slide is the one he called most important.",
    "source": "Lecture Dec 11",
    "example": "High-quality graphics are why the letter-O game is not the last step.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-match-n181",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "mcq",
    "prompt": "Finished, waiting, and runnable are three process states in the OS notes. Which one can receive CPU time?",
    "options": [
      "Runnable",
      "Waiting for the next keypress",
      "Finished",
      "Stored on disk and not started"
    ],
    "answer": "Runnable",
    "rule": "The scheduler chooses among runnable threads.",
    "why": "A finished process is done. A waiting process need not occupy the CPU.",
    "source": "OS study notes, section 2",
    "example": "Short turns are shared among runnable work.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-n182",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "Ubuntu commonly treats Notes.txt and notes.txt as two files. Windows commonly does not. What limit do the notes put on that rule?",
    "options": [
      "It is the common case, and a filesystem or configuration can differ",
      "It is true on every disk with no exception",
      "Windows is the case-sensitive one",
      "Neither system stores names"
    ],
    "answer": "It is the common case, and a filesystem or configuration can differ",
    "rule": "The notes say commonly, and they allow exceptions.",
    "why": "Typing the wrong case on Ubuntu can miss a file that is there.",
    "source": "Prof study notes, W8 p.3",
    "example": "Do not treat the common case as a promise about every disk.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-n183",
    "subtopic": "paths"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "mcq",
    "prompt": "Compilers, interpreters, runtimes, and libraries, in the study notes, are:",
    "options": [
      "Tools that help source code become a running application",
      "The four paradigms",
      "The four Scrum events",
      "File permissions"
    ],
    "answer": "Tools that help source code become a running application",
    "rule": "The exact route depends on the language and the platform.",
    "why": "They do not remove the need for a requirement and a design.",
    "source": "Prof study notes, W9 p.4",
    "example": "HTML, CSS, and JavaScript are the browser page’s structure, presentation, and behaviour, not those tools.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-n184",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "mcq",
    "prompt": "A branch, a commit, and a merge are three records. Which one combines the change into the target branch?",
    "options": [
      "The merge",
      "The branch",
      "The commit",
      "The Issue"
    ],
    "answer": "The merge",
    "rule": "A branch is a separate line of changes. A commit records a change. A merge combines them.",
    "why": "A pull request only proposes the combination.",
    "source": "Prof study notes, W10 p.7",
    "example": "Done is still a separate gate after the merge.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n185",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "The three Scrum artifacts named on the lecture slide are:",
    "options": [
      "Product Backlog, Sprint Backlog, and Increment",
      "Issues, branches, and pull requests",
      "Planning, Daily Scrum, and Review",
      "Requirements, design, and test"
    ],
    "answer": "Product Backlog, Sprint Backlog, and Increment",
    "rule": "Those three are the artifacts. The Definition of Done is the quality bar for the Increment.",
    "why": "The events are Planning, the Daily Scrum, the Review, and the Retrospective.",
    "source": "Software engineering lecture, slide 13",
    "example": "A completed increment must be usable.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-n186",
    "subtopic": "scrum"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "One charger, many past loans, one active loan. Which sentence matches the notes?",
    "options": [
      "History is allowed. A second active loan is not",
      "History deletes the charger",
      "Many active loans are allowed if the battery is high",
      "The loan stores the sticker colour"
    ],
    "answer": "History is allowed. A second active loan is not",
    "rule": "The invariant is at most one active loan.",
    "why": "The museum guide uses the same shape for lending records.",
    "source": "OOP lecture, slide 12",
    "example": "Create the new loan and the status change together, only after the checks pass.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n187",
    "subtopic": "oop-model"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "A primitive, a fragment, and a pixel are three pipeline words. Which is the input to the pipeline?",
    "options": [
      "The primitive",
      "The fragment",
      "The pixel",
      "The storyboard"
    ],
    "answer": "The primitive",
    "rule": "A primitive is an input. A fragment is a 3D projection of a pixel. A pixel is a point on the 2D grid.",
    "why": "Rasterization turns primitives into fragments.",
    "source": "Computer graphics lecture, slide 16",
    "example": "Output merging is what produces the pixels.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-n188",
    "subtopic": "pipeline"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "Free and commercial engines on the lecture slide are:",
    "options": [
      "Irrlicht and Ogre3D are free. Unreal and Unity are commercial",
      "All four are free",
      "OpenGL and Direct3D are the free engines",
      "TCP is commercial and UDP is free"
    ],
    "answer": "Irrlicht and Ogre3D are free. Unreal and Unity are commercial",
    "rule": "A free engine is downloaded at no cost. A commercial engine may need a license fee.",
    "why": "OpenGL and Direct3D are graphics APIs, not those engines.",
    "source": "Game development lecture, slide 8",
    "example": "A third path is to write the engine from scratch.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-n189",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "order",
    "prompt": "Put the safe delete of only the backup copy in order.",
    "items": [
      "pwd, to confirm the directory",
      "ls -l on the backup folder",
      "rm -i on that backup file and answer y",
      "ls again, and confirm the source file is still there"
    ],
    "rule": "You name the exact file before a delete that has no recycle bin.",
    "why": "The source stays because you did not name it.",
    "source": "Prof study notes, W8 p.3",
    "example": "Check both folders at the end.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-order-n190",
    "subtopic": "paths"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "order",
    "prompt": "Put the five-step object method’s last four steps in order.",
    "items": [
      "Choose the noun that has information and actions",
      "List the attributes",
      "List the methods that use those attributes",
      "State the invariant and write one instance"
    ],
    "rule": "You cannot list methods before you know the state they use.",
    "why": "The first step, before these four, is to find the nouns.",
    "source": "Prof study notes, W9 p.5",
    "example": "For the sign-up app the noun is Shift, not the screen.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-order-n191",
    "subtopic": "domain-objects"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "order",
    "prompt": "Put the review gate in order.",
    "items": [
      "Open the pull request from the feature branch into main",
      "Link the Issue and request a review from someone who is not the author",
      "Address the feedback",
      "Merge only when the checks and the Definition of Done are met"
    ],
    "rule": "The author cannot approve their own pull request, and feedback comes before the merge.",
    "why": "Opening the pull request is the proposal, not Done.",
    "source": "Prof study notes, W10 p.7",
    "example": "Then verify the board.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-order-n192",
    "subtopic": "github"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "order",
    "prompt": "Put a failed Campus Cart checkout in order.",
    "items": [
      "The cart holds lines that were checked and not reserved",
      "Checkout checks every line again",
      "One line fails the stock check",
      "No Order is created and no stock changes"
    ],
    "rule": "The failure stops the whole checkout. Passing lines are not ordered by themselves.",
    "why": "Stock is never allowed to go negative.",
    "source": "OOP study notes, section 7",
    "example": "A later success would store the price at that later moment.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-n193",
    "subtopic": "history-price"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "order",
    "prompt": "Put a falling ball and a posed arm in the order you would explain them.",
    "items": [
      "Name the arm’s start and end poses as key frames",
      "Name the filled frames as in-betweening",
      "Name the arm’s joint method as kinematics",
      "Name the ball’s fall, under physical laws, as dynamics"
    ],
    "rule": "Frame names come from the animation plan. The motion methods are a separate pair.",
    "why": "Do not call the in-between frames dynamics.",
    "source": "Prof study notes, W12 p.12",
    "example": "Avars and motion capture stay with kinematics.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-order-n194",
    "subtopic": "light"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "order",
    "prompt": "Put the seven-component check in the order a requirement arrives.",
    "items": [
      "Read the need: input, motion, picture, sound, online play, a choice, or memory",
      "Match that need to one engine component",
      "Refuse to let one component stand for a different need",
      "Keep memory management on the list even when the question is about graphics"
    ],
    "rule": "The component follows the task. Memory management is still one of the seven.",
    "why": "Missing sound is audio. A bad route is steering, which is an AI role, not audio.",
    "source": "Prof study notes, W13 p.13",
    "example": "The engine slide is the one he called most important.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-order-n195",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "match",
    "prompt": "Match the path fact to its meaning.",
    "pairs": [
      [
        "Starts at C: or at /",
        "An absolute path"
      ],
      [
        "Starts from the directory pwd prints",
        "A relative path"
      ],
      [
        "The ~ in an Ubuntu path",
        "The home directory"
      ],
      [
        "id -u prints 0",
        "Already root, so sudo can be omitted"
      ]
    ],
    "rule": "Where a path starts is separate from whether the shell is root.",
    "why": "A correct absolute path can still be permission denied.",
    "source": "Prof study notes, W8 p.3",
    "example": "notes.txt alone is relative.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-match-n196",
    "subtopic": "paths"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "match",
    "prompt": "Match the failed condition to the start state.",
    "pairs": [
      [
        "Battery 20% and Available",
        "The charger battery rule fails"
      ],
      [
        "Battery 80% and already On Loan",
        "The charger availability rule fails"
      ],
      [
        "Charge 59% and available",
        "The museum charge rule fails"
      ],
      [
        "Charge 68% and already In Use",
        "The museum availability rule fails"
      ]
    ],
    "rule": "Name the failed condition before you predict a state change.",
    "why": "In every one of these four, nothing stored should change.",
    "source": "Prof study notes, W11 pp.8–9",
    "example": "50% and 60% are the two thresholds. At least includes the boundary.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-match-n197",
    "subtopic": "trace-rules"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "match",
    "prompt": "Match the Phong type on the lecture slide to its example.",
    "pairs": [
      [
        "Diffuse",
        "A distant light, like the sun"
      ],
      [
        "Specular",
        "A point of light, like a bulb"
      ],
      [
        "Ambient",
        "Constant light on the whole scene"
      ],
      [
        "Emissive",
        "Light the object emits"
      ]
    ],
    "rule": "Use the Phong list, not the reflection wording, when the question says Phong.",
    "why": "Specular reflection in the notes is the smooth-surface highlight. That is a different sentence.",
    "source": "Computer graphics lecture, slide 19",
    "example": "Refraction is light passing through, and it is not on this list.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-match-n198",
    "subtopic": "light"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "match",
    "prompt": "Match the symptom to the part that needs work.",
    "pairs": [
      [
        "Chooses an unsuitable destination",
        "Decision making"
      ],
      [
        "Takes a poor route after a correct choice",
        "Steering"
      ],
      [
        "The run itself looks wrong",
        "Locomotion"
      ],
      [
        "The fall looks physically wrong",
        "Mathematics and physics"
      ]
    ],
    "rule": "Four symptoms, four parts.",
    "why": "Audio would be the answer if the sound were missing instead.",
    "source": "Prof study notes, W13 pp.14 and 16",
    "example": "One component does not cover the other three.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-match-n199",
    "subtopic": "game-ai"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "The study notes say testing gives evidence for the cases you ran. What does that evidence not do?",
    "options": [
      "It does not prove every possible behaviour",
      "It replaces the requirement",
      "It creates the loan by itself",
      "It moves a board card to Done"
    ],
    "answer": "It does not prove every possible behaviour",
    "rule": "A passing test supports the case you exercised.",
    "why": "A defect is still a mismatch with the agreed requirement, even after other tests pass.",
    "source": "Prof study notes, W11 p.9",
    "example": "Write the expected result first, then compare it with what you observe.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-n200",
    "subtopic": "testing"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "You run cp a second time onto the same destination. What can happen, and what should you do first?",
    "options": [
      "The destination can be overwritten, so inspect it before the second copy",
      "The source file is removed",
      "cp refuses to run twice",
      "The second copy always creates a new name"
    ],
    "answer": "The destination can be overwritten, so inspect it before the second copy",
    "rule": "A repeat copy can replace the file that is already at the destination.",
    "why": "ls the destination before you copy again. cat confirms the text.",
    "source": "OS study notes, section 6",
    "example": "The first cp leaves the source in place. The risk is the destination, not the source.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b001",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "The lab says tree is already installed. What still shows that the command works?",
    "options": [
      "tree --version",
      "sudo apt update by itself",
      "pwd",
      "rm -i"
    ],
    "answer": "tree --version",
    "rule": "Verification is launching the command. An already-installed package can still be verified.",
    "why": "apt update only refreshes metadata. It does not prove tree runs.",
    "source": "OS study notes, section 6",
    "example": "The same idea is sqlite3 --version, but the install sequence the notes drill is tree.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b002",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "printf sent through > into notes.txt a second time. What happens to the file?",
    "options": [
      "The file is overwritten with the new text",
      "The new line is always appended",
      "The file is deleted",
      "The source is copied to backup"
    ],
    "answer": "The file is overwritten with the new text",
    "rule": "The greater-than redirection creates the file or overwrites it.",
    "why": "cat is what you use afterwards to see the text that is there now.",
    "source": "OS study notes, section 6",
    "example": "mkdir -p is unrelated. It only creates folders.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b003",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "Which access model does the notes table give for Ubuntu, as distinct from Windows ACLs?",
    "options": [
      "Owner, group, and other modes, and ACLs may also apply",
      "Only Windows-style ACLs",
      "No permissions at all",
      "The scheduler’s time slices"
    ],
    "answer": "Owner, group, and other modes, and ACLs may also apply",
    "rule": "Windows is listed as typically ACLs. Ubuntu is owner, group, and other, and ACLs may also apply.",
    "why": "A correct path still fails if that access check says no.",
    "source": "OS study notes, section 3",
    "example": "Permission denied is the access check, not a wrong path.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b004",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "Besides scheduling the CPU and checking access, which other service do the notes give the OS?",
    "options": [
      "Allocating memory",
      "Writing user stories",
      "Choosing a programming paradigm",
      "Rendering pixels"
    ],
    "answer": "Allocating memory",
    "rule": "OS services include starting processes, scheduling CPU work, allocating memory, organizing files, checking access, and using drivers.",
    "why": "Rendering pixels is the graphics pipeline. User stories are software engineering.",
    "source": "Prof study notes, W8 p.2",
    "example": "An application can ask for a file without knowing each storage device.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b005",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "Which pair of home locations matches the notes?",
    "options": [
      "Windows C:\\Users\\Student\\ and Ubuntu /home/student/",
      "Both use /home/student/",
      "Both use C:\\Users\\Student\\",
      "Ubuntu uses a backslash home path"
    ],
    "answer": "Windows C:\\Users\\Student\\ and Ubuntu /home/student/",
    "rule": "The home path and the separator both differ.",
    "why": "The tilde on Ubuntu expands to that home directory.",
    "source": "OS study notes, section 3",
    "example": "An absolute Windows path starts at the drive. An absolute Ubuntu path starts at /.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b006",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "You are already inside the folder that holds notes.txt and you run cat notes.txt. What does the folder change?",
    "options": [
      "Only that a short relative name is enough. cat still displays the text",
      "cat now deletes the file",
      "cat becomes ls",
      "The file becomes absolute automatically"
    ],
    "answer": "Only that a short relative name is enough. cat still displays the text",
    "rule": "cat displays text. The current directory only affects how a relative path is read.",
    "why": "If you are in the wrong directory, the same short name can miss the file. pwd shows where you are.",
    "source": "Lecture Nov 4",
    "example": "After a copy, cat the destination even when cp printed nothing.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b007",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "mcq",
    "prompt": "A process is finished. What does the scheduler do with it?",
    "options": [
      "It does not give that process CPU time",
      "It keeps giving it short turns",
      "It moves it to the GPU",
      "It turns the program back into a package"
    ],
    "answer": "It does not give that process CPU time",
    "rule": "The scheduler chooses a runnable thread. Finished is not runnable.",
    "why": "Waiting is also not runnable, but the process still exists until it is finished.",
    "source": "OS study notes, section 2",
    "example": "A program on disk that was never started is not a process at all.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b008",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "Who decides whether the user may read the file, and who fetches the bytes from the device?",
    "options": [
      "The OS checks permission. The filesystem and driver retrieve the data",
      "The driver decides permission. The scheduler fetches the bytes",
      "apt checks permission. cat fetches the bytes",
      "The application does both, with no OS"
    ],
    "answer": "The OS checks permission. The filesystem and driver retrieve the data",
    "rule": "Those are steps 2 and 3 of a successful file read.",
    "why": "Step 1 is the application asking. Step 4 is the OS returning the contents.",
    "source": "Prof study notes, W8 p.2",
    "example": "If permission fails, step 3 does not run for that request.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b009",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "On Windows, which command refreshes package information, and which one installs by identifier?",
    "options": [
      "winget source update refreshes. winget install --id installs",
      "winget search installs. dir refreshes",
      "apt update refreshes Windows. apt install installs Windows apps",
      "cls refreshes. dir installs"
    ],
    "answer": "winget source update refreshes. winget install --id installs",
    "rule": "WinGet is the Windows package tool in the notes. apt is Ubuntu.",
    "why": "winget search finds an application. It does not install it.",
    "source": "OS study notes, section 5",
    "example": "On Ubuntu the matching pair is apt update and apt install.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b010",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "id -u prints 0, so you are root. What is wrong with also typing sudo on the same apt command?",
    "options": [
      "The notes say not to use both the root form and sudo. Omit sudo",
      "You must type sudo twice",
      "apt will not run for root",
      "sudo changes a relative path into an absolute path"
    ],
    "answer": "The notes say not to use both the root form and sudo. Omit sudo",
    "rule": "If the shell is already root, sudo is unnecessary.",
    "why": "Use sudo only when the account is not root and the command needs privilege.",
    "source": "Prof study notes, W8 p.3",
    "example": "tree --version is unchanged either way. It does not need the privilege choice.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b011",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "cp is written as cp source destination. Which file is named first?",
    "options": [
      "The file you are copying from",
      "The folder you are copying into",
      "The file you want to delete",
      "The package to install"
    ],
    "answer": "The file you are copying from",
    "rule": "cp takes the source and then the destination.",
    "why": "The source remains. The destination receives the copy.",
    "source": "OS study notes, section 6",
    "example": "Swap them and you copy the wrong way.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b012",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "The notes say the class does not ask you to memorize scheduling algorithm names. What do they ask instead?",
    "options": [
      "The effect: waiting work need not hold the CPU, and runnable work gets turns",
      "The name of every algorithm",
      "How to write a driver in C",
      "How a GPU shades a fragment"
    ],
    "answer": "The effect: waiting work need not hold the CPU, and runnable work gets turns",
    "rule": "The tested idea is the effect of scheduling, not a list of algorithm names.",
    "why": "One core uses short turns. Several cores can run threads at the same time.",
    "source": "OS study notes, section 2",
    "example": "Task Manager, ps, and top let you observe that effect.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b013",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "Linux is described as Unix-like. What follows for commands?",
    "options": [
      "A command from one Unix system is not guaranteed on every Linux image",
      "Every Unix command exists unchanged on Ubuntu",
      "Ubuntu cannot use a shell",
      "apt is the package manager of every Unix"
    ],
    "answer": "A command from one Unix system is not guaranteed on every Linux image",
    "rule": "Linux is Unix-like, not identical to every Unix system.",
    "why": "If apt is missing, the image may use another package manager.",
    "source": "OS study notes, section 3",
    "example": "Case sensitivity can also vary by filesystem.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b014",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "command -v tree fails and tree --version fails after an install attempt. What do the notes say to confirm first?",
    "options": [
      "That apt install actually finished",
      "That the webcam is on",
      "That the file was deleted",
      "That you are in a graphics lecture"
    ],
    "answer": "That apt install actually finished",
    "rule": "A new program that will not run means confirm the install finished, then command -v or --version.",
    "why": "pwd will not install the missing command.",
    "source": "OS study notes, section 7",
    "example": "If the package was already present, --version can still succeed.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b015",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "He compared publishing unreviewed software to a news reader given a microphone with no check. What was the software point?",
    "options": [
      "Work is reviewed before it is published to users",
      "Every commit is immediately the live system",
      "The OS reviews pull requests",
      "A driver approves its own change"
    ],
    "answer": "Work is reviewed before it is published to users",
    "rule": "He said a developer’s work is not published straight to users. People review it first.",
    "why": "In the GitHub notes, that review is the pull request, and the author does not approve their own request.",
    "source": "Lecture Nov 20",
    "example": "The Sheridan grades example was the same idea: a form is reviewed before students rely on it.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b016",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "mcq",
    "prompt": "Two cores are available. How does that differ from one core, in the notes?",
    "options": [
      "Threads can run at the same time on different cores",
      "Both cores are required before any process can start",
      "One core is faster because it skips permissions",
      "Cores replace the driver"
    ],
    "answer": "Threads can run at the same time on different cores",
    "rule": "One core shares short turns. Multiple cores can run threads together.",
    "why": "The scheduler still chooses runnable work. Waiting work still need not occupy a core.",
    "source": "Prof study notes, W8 p.2",
    "example": "ps and top show the activity. They do not create the cores.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b017",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "A path uses backslashes and starts with C:. Which system’s usual form is that?",
    "options": [
      "Windows",
      "Ubuntu",
      "Both always",
      "Neither"
    ],
    "answer": "Windows",
    "rule": "Windows commonly uses backslashes and a drive. Ubuntu uses forward slashes from the root.",
    "why": "Copy-Item is the Windows copy. cp is the Ubuntu copy.",
    "source": "Prof study notes, W8 p.3",
    "example": "The file name’s case is a separate rule: Windows is commonly insensitive, Ubuntu commonly sensitive.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b018",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "The reply from a file request comes back to the application as:",
    "options": [
      "The contents, or an error",
      "Always the contents",
      "A new process id only",
      "A package receipt"
    ],
    "answer": "The contents, or an error",
    "rule": "The OS returns data only after the checks. Otherwise the application gets an error.",
    "why": "Permission denied, a missing file, and a disconnected device are different errors.",
    "source": "Prof study notes, W8 p.2",
    "example": "Retyping a correct path does not turn a permission error into data.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b019",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "apt show tree is run before apt install tree. What does show give you that install does not?",
    "options": [
      "Information about the package, without installing it",
      "Proof the command already launches",
      "A copy of notes.txt",
      "Root access"
    ],
    "answer": "Information about the package, without installing it",
    "rule": "show displays package information. install is the later step that installs.",
    "why": "update, before show, only refreshes the index.",
    "source": "Prof study notes, W8 p.3",
    "example": "tree --version is later still, and it checks the command, not the description.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b020",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "rm -i asks a question. What do you type to go ahead, and what does not happen?",
    "options": [
      "Type y. The file is not sent to a desktop recycle bin",
      "Type y. The file moves to the recycle bin",
      "Type n. The file is installed",
      "Type sudo. The file is copied"
    ],
    "answer": "Type y. The file is not sent to a desktop recycle bin",
    "rule": "The -i option asks before the delete. Regular rm has no recycle bin.",
    "why": "If you name only the backup, the source file remains.",
    "source": "OS study notes, section 6",
    "example": "ls after the delete shows whether the named file is gone.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b021",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "order",
    "prompt": "A destination already has a file and you are about to copy again. Put the safe steps in order.",
    "items": [
      "ls the destination and see the file that is already there",
      "Decide you still want to replace it",
      "cp the source onto that destination",
      "cat the destination and read the text that is there now"
    ],
    "rule": "A second copy can overwrite, so you look before you replace.",
    "why": "cp does not ask the way rm -i asks.",
    "source": "OS study notes, section 6",
    "example": "The source file is still in its original place after the copy.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-order-b022",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "order",
    "prompt": "tree is already on the machine. Put a sensible check in order.",
    "items": [
      "Do not assume the earlier install failed",
      "Run tree --version",
      "See that the command launches",
      "Then use tree on a folder if you want the structure"
    ],
    "rule": "Verification is the launch, even when apt says the package is already installed.",
    "why": "apt update is not required to prove an existing command runs.",
    "source": "OS study notes, section 6",
    "example": "command -v tree is the other check named in the mistakes table.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-order-b023",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "order",
    "prompt": "Put the OS services in the order the notes list them for a running machine.",
    "items": [
      "Start the process",
      "Schedule CPU work and allocate memory",
      "Organize the file and check access",
      "Use a driver to reach the device"
    ],
    "rule": "The process exists before it can be scheduled, and access is checked before the driver is asked for the data.",
    "why": "These are services, not a single command.",
    "source": "Prof study notes, W8 p.2",
    "example": "The four file-read steps are the file case of this same stack.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-order-b024",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "order",
    "prompt": "Put Windows and Ubuntu copy-and-check side by side as one sequence.",
    "items": [
      "On Windows, Copy-Item notes.txt into backup",
      "On Ubuntu, cp notes.txt into backup",
      "Leave the source file where it was",
      "List and read the destination before you trust the copy"
    ],
    "rule": "The command name changes. The rule does not: source stays, and you verify.",
    "why": "Remove-Item and rm -i are the delete pair, not this sequence.",
    "source": "OS study notes, section 3",
    "example": "A silent cp is still not proof.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-order-b025",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "order",
    "prompt": "A process ends. Put the states in the order the notes use to describe one run.",
    "items": [
      "The program is only stored instructions",
      "Starting it creates a process",
      "The process may be runnable or waiting",
      "When it is finished, the scheduler no longer gives it the CPU"
    ],
    "rule": "A program is not a process until it runs, and finished is not runnable.",
    "why": "Waiting, while it still runs, also need not hold the CPU.",
    "source": "OS study notes, section 2",
    "example": "Starting the editor twice usually makes two processes, each of which can later finish.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-order-b026",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "order",
    "prompt": "You are not sure whether to type sudo. Put the decision in order.",
    "items": [
      "Run id -u",
      "If it prints 0, you are root and you omit sudo",
      "If it does not print 0, use sudo only on the command that needs privilege",
      "Do not type both forms of the same apt command"
    ],
    "rule": "The account decides sudo. You do not stack sudo on top of root.",
    "why": "pwd, ls, cp, and cat in your home directory are the commands that usually do not need it.",
    "source": "Prof study notes, W8 p.3",
    "example": "apt install is a command that often does need it when you are not root.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-order-b027",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "match",
    "prompt": "Match the access idea to the system in the notes.",
    "pairs": [
      [
        "Typically ACLs",
        "Windows"
      ],
      [
        "Owner, group, and other modes",
        "Ubuntu"
      ],
      [
        "Backslash in paths",
        "Windows paths"
      ],
      [
        "Forward slash in paths",
        "Ubuntu paths"
      ]
    ],
    "rule": "The permission model and the slash are both system differences.",
    "why": "Case is a third difference: Windows commonly insensitive, Ubuntu commonly sensitive.",
    "source": "OS study notes, section 3",
    "example": "A correct path is still subject to the access model.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-match-b028",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "match",
    "prompt": "Match the Windows tool action to the command.",
    "pairs": [
      [
        "Find an application",
        "winget search"
      ],
      [
        "Refresh package information",
        "winget source update"
      ],
      [
        "Install by package identifier",
        "winget install --id"
      ],
      [
        "See files in a command window",
        "dir"
      ]
    ],
    "rule": "Search, refresh, and install are three package steps. dir is the file list.",
    "why": "apt is not the Windows tool.",
    "source": "Lecture Nov 4",
    "example": "cls clears the Windows command screen. It is not one of these four.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-match-b029",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "match",
    "prompt": "Match the OS service to the example.",
    "pairs": [
      [
        "Allocate memory",
        "Give the process its address space"
      ],
      [
        "Schedule CPU work",
        "Choose a runnable thread for a short turn"
      ],
      [
        "Check access",
        "Allow or refuse a read of notes.txt"
      ],
      [
        "Use a driver",
        "Talk to the disk or the printer"
      ]
    ],
    "rule": "Memory, CPU, permission, and the device are four services.",
    "why": "apt is a package tool, not this list.",
    "source": "Prof study notes, W8 p.2",
    "example": "The file-read steps use the access check and then the driver.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-match-b030",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "match",
    "prompt": "Match the risky moment to the check.",
    "pairs": [
      [
        "About to run cp again onto the same name",
        "Look at the destination first, because it can be overwritten"
      ],
      [
        "cp printed nothing",
        "ls and cat the destination"
      ],
      [
        "About to delete",
        "pwd and ls the exact file, then rm -i"
      ],
      [
        "> used on an existing notes.txt",
        "The new text replaces what was in the file"
      ]
    ],
    "rule": "Overwrite, silence, delete, and redirection are four different risks.",
    "why": "None of them is fixed by apt update.",
    "source": "OS study notes, section 6",
    "example": "The source of a copy stays. The destination is what changes.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-match-b031",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "match",
    "prompt": "Match the state to what the scheduler may do.",
    "pairs": [
      [
        "Runnable",
        "It may receive a turn"
      ],
      [
        "Waiting for a key",
        "It need not occupy the CPU"
      ],
      [
        "Finished",
        "It is not given more CPU time"
      ],
      [
        "Program on disk, not started",
        "There is no process to schedule yet"
      ]
    ],
    "rule": "Only runnable work is in line for the CPU.",
    "why": "Two starts of one program are two processes, each with its own state.",
    "source": "OS study notes, section 2",
    "example": "On one core those turns are short and sequential.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-match-b032",
    "subtopic": "processes"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "mcq",
    "prompt": "He said not to compare waterfall and Agile as if one were simply better, using a truck and a sedan. The languages week has the same kind of warning about paradigms. What is it?",
    "options": [
      "Do not pick a language only because of a paradigm label",
      "Each language has exactly one paradigm",
      "SQL is procedural",
      "A paradigm is a kind of hardware"
    ],
    "answer": "Do not pick a language only because of a paradigm label",
    "rule": "Look at how the solution is organized, and at where the code must run.",
    "why": "Python can be procedural or object-oriented. The label alone does not choose it.",
    "source": "Programming languages study notes, section 3",
    "example": "JavaScript for a browser is a platform reason, not a paradigm reason.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b033",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "The lecture’s Friday registration desk has capacity 3 and 2 volunteers. What does availableSpots() return?",
    "options": [
      "1",
      "2",
      "3",
      "5"
    ],
    "answer": "1",
    "rule": "availableSpots() is capacity minus the volunteer count.",
    "why": "S24 is a different object: capacity 6 and 4 volunteers returns 2. Use the numbers you are given.",
    "source": "Programming languages lecture, slide 8",
    "example": "The invariant is still that the count cannot pass capacity.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b034",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "He said a browser page that needs an immediate response to a click points naturally to JavaScript. What did he say the browser itself understands?",
    "options": [
      "JavaScript",
      "The C# desktop libraries",
      "SwiftUI only",
      "apt"
    ],
    "answer": "JavaScript",
    "rule": "The code has to run where the click happens.",
    "why": "HTML structures that page. CSS presents it. Neither one is the click behaviour.",
    "source": "Lecture Nov 11",
    "example": "A local CSV summary does not need that browser, so he recommended Python instead.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b035",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "A screen that lists shifts, and the Shift that refuses a sign-up when it is full. Which one should own the rule?",
    "options": [
      "The Shift",
      "The screen",
      "The keyboard",
      "The package manager"
    ],
    "answer": "The Shift",
    "rule": "Prefer the domain object whose state enforces the rule.",
    "why": "A screen or a button is usually the weaker candidate.",
    "source": "Prof study notes, W9 p.5",
    "example": "Capacity and the volunteer count live on the Shift. availableSpots() uses them.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b036",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "mcq",
    "prompt": "He built a tiny calculator as separate functions, add and subtract, with the numbers kept apart from those functions. That organization is:",
    "options": [
      "Procedural",
      "Declarative",
      "A driver",
      "A sprint"
    ],
    "answer": "Procedural",
    "rule": "Procedural code is a sequence of functions, and the behaviour is not attached to the data.",
    "why": "The same calculator could be one object. That would be a different organization.",
    "source": "Lecture Nov 11",
    "example": "SQL stating the result without those steps would be declarative.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b037",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "mcq",
    "prompt": "The notes’ small table uses capacity = 4 and booked = 3. The condition for a sign-up is:",
    "options": [
      "Permit it when booked is less than capacity",
      "Permit it when booked equals capacity",
      "Always permit it",
      "Permit it only when booked is negative"
    ],
    "answer": "Permit it when booked is less than capacity",
    "rule": "A condition is a true/false test that chooses an action.",
    "why": "availableSpots() would return 1 in that table. A further person past capacity is rejected.",
    "source": "Programming languages study notes, section 2",
    "example": "A loop would be the tool if you had to check every shift in a list.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b038",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "Sensor methods in the CSV demo are addReading() and monthlyAverage(). What must monthlyAverage() not do?",
    "options": [
      "Mix this sensor’s month with another sensor’s month",
      "Use the sensor’s own accepted readings",
      "Reject a negative reading",
      "Return a number"
    ],
    "answer": "Mix this sensor’s month with another sensor’s month",
    "rule": "Keep sensor-month groups separate.",
    "why": "Missing and negative readings are rejected before the average.",
    "source": "Prof study notes, W9 p.5",
    "example": "6 and 18 average to 12 for that one group only.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b039",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "The iPhone campus guide in the lecture uses Swift and which object?",
    "options": [
      "CampusLocation",
      "InventoryItem",
      "Shift",
      "Sensor"
    ],
    "answer": "CampusLocation",
    "rule": "The object follows the application. Swift is the native iPhone fit.",
    "why": "InventoryItem is the Windows kiosk object. Sensor is the CSV object. Shift is the browser sign-up object.",
    "source": "Programming languages lecture, slide 15",
    "example": "A web version of the same guide could justify a different language.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b040",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "mcq",
    "prompt": "He said most object-oriented languages also support procedures. What do you report if the question shows a sequence of file functions?",
    "options": [
      "Procedural, because that solution is a sequence of functions",
      "Object-oriented, because the language can do objects",
      "Declarative, because files are data",
      "Functional, because the files are mutated"
    ],
    "answer": "Procedural, because that solution is a sequence of functions",
    "rule": "Name the paradigm from the organization in front of you.",
    "why": "A Shift with capacity and availableSpots() would be the object-oriented organization.",
    "source": "Lecture Nov 11",
    "example": "A SQL query that only states the result would be declarative.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b041",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "The notes say a meaningful method uses or changes the object’s state. Which Shift method fails that test?",
    "options": [
      "A method that only prints the word screen and never reads capacity or the count",
      "availableSpots()",
      "addVolunteer() when there is room",
      "A method that rejects a sign-up at capacity"
    ],
    "answer": "A method that only prints the word screen and never reads capacity or the count",
    "rule": "A meaningful method uses or changes the object’s own data.",
    "why": "availableSpots() uses capacity and the count. addVolunteer() changes the count when the rule allows it.",
    "source": "Programming languages study notes, section 6",
    "example": "The screen is not the domain object.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b042",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "Requirements in the languages lecture ask what users must be able to do. Design then asks what?",
    "options": [
      "Which data, rules, and interface will do that",
      "Which apt command to run",
      "Which scrum event to hold",
      "Which polygon to draw"
    ],
    "answer": "Which data, rules, and interface will do that",
    "rule": "Design chooses the data, the rules, and the interface. It is not the requirement and not the test.",
    "why": "Run and test comes after that, with expected and unexpected inputs.",
    "source": "Programming languages lecture, slide 4",
    "example": "For the sign-up page, the rule is the capacity check.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b043",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "mcq",
    "prompt": "A list of shifts is a collection. Checking every shift in that list is:",
    "options": [
      "A loop",
      "A paradigm name",
      "A compiler",
      "An absolute path"
    ],
    "answer": "A loop",
    "rule": "A loop repeats work over several items.",
    "why": "A condition is one true/false test. A function is one named operation.",
    "source": "Prof study notes, W9 p.4",
    "example": "availableSpots() is the named operation. It is not the loop.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b044",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "Abstraction in the air-quality analyzer keeps sensor id, location, and readings. It drops:",
    "options": [
      "The casing colour",
      "The sensor id",
      "The readings",
      "The month used for the average"
    ],
    "answer": "The casing colour",
    "rule": "Keep what the task uses. The casing colour is not used to accept a reading or to average a month.",
    "why": "Favourite music is the detail dropped from the sign-up model, for the same reason.",
    "source": "Programming languages lecture, slide 9",
    "example": "If a later requirement used the colour, the model could change.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b045",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "He said the first step is the application’s job and where it must run. A Windows-only inventory kiosk therefore points to:",
    "options": [
      "C# and the .NET desktop tools",
      "Swift",
      "A SQL query with no application",
      "JavaScript, because every app is a browser"
    ],
    "answer": "C# and the .NET desktop tools",
    "rule": "Where it runs is the constraint. This one runs as a Windows desktop program.",
    "why": "The object in that demo is InventoryItem.",
    "source": "Lecture Nov 11",
    "example": "The same inventory as a native iPhone app would be reconsidered as Swift.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b046",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "mcq",
    "prompt": "Functional style in the notes filters invalid readings and then calculates a summary. What does it avoid?",
    "options": [
      "Changing the original data",
      "Using more than one function",
      "Stating a result",
      "Naming a sensor"
    ],
    "answer": "Changing the original data",
    "rule": "Functional functions transform values and often leave the original data alone.",
    "why": "Procedural file functions are the sequence that may walk and update as it goes.",
    "source": "Prof study notes, W9 p.5",
    "example": "The CSV workflow still rejects blank and negative values before the average. That filter is the functional picture.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b047",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "S24 has capacity 6 and 4 volunteers. One sign-up is accepted. Before any further sign-up, availableSpots() is:",
    "options": [
      "1",
      "2",
      "4",
      "6"
    ],
    "answer": "1",
    "rule": "It started at 2. One accepted sign-up uses one spot.",
    "why": "A second accepted sign-up fills it. The one after that is rejected and the count stays 6.",
    "source": "Prof study notes, W9 p.5",
    "example": "Do not answer 2 unless no new sign-up has been accepted yet.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b048",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "mcq",
    "prompt": "Tools such as a compiler, an interpreter, a runtime, and libraries do not remove which earlier step?",
    "options": [
      "Design decisions that the plain-language request still needs",
      "The need for a computer",
      "The file read",
      "The sprint review"
    ],
    "answer": "Design decisions that the plain-language request still needs",
    "rule": "A natural-language request still needs design.",
    "why": "The tools help source code become a running application. They do not choose capacity for you.",
    "source": "Prof study notes, W9 p.4",
    "example": "“Reserve a place if there is room” still has to say what happens when the shift is full.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b049",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "A complete application may use several languages. The first-year recommendation still names:",
    "options": [
      "The primary language for the specified part",
      "Every language the company owns",
      "Only SQL",
      "Only the paradigm"
    ],
    "answer": "The primary language for the specified part",
    "rule": "Browser, server, and database parts can differ. The question is about the part you were given.",
    "why": "HTML and CSS complement JavaScript in the browser part. They are not a second behaviour language in that example.",
    "source": "Prof study notes, W9 p.4",
    "example": "If the part changes from a local script to a browser page, reconsider the language.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b050",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "Find nouns, choose one, list attributes, list methods, state an invariant, create an instance. Which noun fails the choose step for the sign-up app?",
    "options": [
      "Screen",
      "Shift",
      "Volunteer",
      "Event"
    ],
    "answer": "Screen",
    "rule": "Choose the noun that has meaningful information and actions.",
    "why": "Shift has capacity and sign-ups. Screen does not own the invariant.",
    "source": "Prof study notes, W9 p.5",
    "example": "Volunteer and Event can be nouns. The candidate that enforces the count is still the Shift.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b051",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "mcq",
    "prompt": "A SQL query asks for the average reading by station and does not list the loops. He called SQL:",
    "options": [
      "Declarative",
      "A device driver",
      "Procedural only",
      "The operating system"
    ],
    "answer": "Declarative",
    "rule": "Declarative code states the wanted result rather than every control step.",
    "why": "He also said you do not write how the database will find the rows.",
    "source": "Lecture Nov 11",
    "example": "The study notes use the same SQL example.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b052",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "order",
    "prompt": "S24 starts at capacity 6 and 4 volunteers. Put the next events in order.",
    "items": [
      "availableSpots() is 2",
      "One sign-up is accepted and one spot remains",
      "A second sign-up is accepted and the shift is full",
      "Another sign-up is rejected and the count stays 6"
    ],
    "rule": "Each acceptance spends one remaining spot. The invariant stops the count at capacity.",
    "why": "This is the same S24 story, told from the first remaining spots through the rejection.",
    "source": "Prof study notes, W9 p.5",
    "example": "6 minus 4 is 2 before those two sign-ups.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-order-b053",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "order",
    "prompt": "The task changes from a local CSV summary to a browser page that updates on a click. Put the reconsideration in order.",
    "items": [
      "Name the new place the code must run",
      "See that the browser must respond to the click",
      "Change the primary language fit from Python to JavaScript",
      "Keep HTML as structure and CSS as presentation beside that JavaScript"
    ],
    "rule": "The place changed, so the language fit changes. The page languages stay in their jobs.",
    "why": "Python remains a fit for the local file part if that part still exists.",
    "source": "Lecture Nov 11",
    "example": "These fits are for the specified part, not a ban on using more than one language.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-order-b054",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "order",
    "prompt": "Put the decision of a paradigm in order.",
    "items": [
      "Read how this solution is organized",
      "Ignore the language name as the only evidence",
      "Match the organization to procedural, object-oriented, functional, or declarative",
      "State that organizing idea"
    ],
    "rule": "The organization decides, because one language can support several paradigms.",
    "why": "A sequence of file functions is procedural. A Shift with methods is object-oriented.",
    "source": "Prof study notes, W9 p.5",
    "example": "SQL that only states the result is declarative.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-order-b055",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "order",
    "prompt": "Put abstraction and the rule in order for the sign-up object.",
    "items": [
      "Keep capacity and the volunteer count",
      "Drop favourite music",
      "Put availableSpots() and addVolunteer() on that state",
      "Reject a sign-up that would pass capacity"
    ],
    "rule": "The fields you keep are the ones the methods and the invariant use.",
    "why": "The screen is not where the rule lives.",
    "source": "Prof study notes, W9 p.5",
    "example": "The same drop-what-you-do-not-use step removes casing colour from the sensor.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-order-b056",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "order",
    "prompt": "Put one sign-up check in order, using the notes’ condition.",
    "items": [
      "Read booked and capacity",
      "Test whether booked is less than capacity",
      "If it is, permit the sign-up",
      "If it is not, leave the count unchanged"
    ],
    "rule": "The true/false test chooses the action. A failed test does not change the count.",
    "why": "capacity = 4 and booked = 3 permits one more. booked = 4 does not.",
    "source": "Programming languages study notes, section 2",
    "example": "A loop is only needed when many shifts must be checked.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-order-b057",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "order",
    "prompt": "Put the CSV reject-and-average rule in order for the readings 6, blank, -3, and 18.",
    "items": [
      "Start with those four readings",
      "Drop the blank and the -3",
      "Average 6 and 18",
      "Save 12 for that sensor-month only"
    ],
    "rule": "Rejected readings are not zeros, and they are not part of the average.",
    "why": "Another sensor’s month is a different group.",
    "source": "Prof study notes, W9 p.5",
    "example": "6 and 18 average to 12.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-order-b058",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "match",
    "prompt": "Match the notes’ example to the concept.",
    "pairs": [
      [
        "capacity = 4",
        "A variable"
      ],
      [
        "If booked is less than capacity, permit the sign-up",
        "A condition"
      ],
      [
        "Check every shift in a list",
        "A loop"
      ],
      [
        "A list of those shifts",
        "A collection"
      ]
    ],
    "rule": "A named value, a test, a repetition, and a group of values are four concepts.",
    "why": "availableSpots() would be the function or method, not this set.",
    "source": "Programming languages study notes, section 2",
    "example": "The ideas stay the same when the syntax changes.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-match-b059",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "match",
    "prompt": "Match the demo object to the application.",
    "pairs": [
      [
        "Shift",
        "The browser sign-up"
      ],
      [
        "Sensor",
        "The CSV report"
      ],
      [
        "InventoryItem",
        "The Windows inventory kiosk"
      ],
      [
        "CampusLocation",
        "The native iPhone guide"
      ]
    ],
    "rule": "The object is the thing in that application, not the language’s name.",
    "why": "The languages are JavaScript, Python, C#, and Swift in that same order.",
    "source": "Programming languages lecture, slides 13 to 15",
    "example": "A screen is not the object for the sign-up app.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-match-b060",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "match",
    "prompt": "Match the warning to the choice it blocks.",
    "pairs": [
      [
        "Picking Python only because someone called it object-oriented",
        "A paradigm label is not a reason by itself"
      ],
      [
        "Calling a sequence of file functions object-oriented because Python can do objects",
        "The organization in front of you decides"
      ],
      [
        "Using JavaScript for a local CSV script with no browser",
        "The place the code runs was ignored"
      ],
      [
        "Treating SQL as a list of loops",
        "Declarative code states the result"
      ]
    ],
    "rule": "Label, organization, platform, and the SQL shape are four different mistakes.",
    "why": "A justified alternative language can still be acceptable when it meets the same requirement.",
    "source": "Lecture Nov 11",
    "example": "The two factors he named first are the job and where it must run.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-match-b061",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "match",
    "prompt": "Match the sign-up number to the result.",
    "pairs": [
      [
        "Capacity 3 and 2 volunteers",
        "availableSpots() returns 1"
      ],
      [
        "Capacity 4 and 3 volunteers",
        "availableSpots() also returns 1, from a different pair"
      ],
      [
        "Capacity 6 and 4 volunteers",
        "availableSpots() returns 2"
      ],
      [
        "Capacity 6 and 6 volunteers",
        "The next sign-up is rejected and the count stays 6"
      ]
    ],
    "rule": "Subtract. Then apply the invariant when the shift is full.",
    "why": "Two different objects can both return 1. Read the numbers.",
    "source": "Prof study notes, W9 p.5",
    "example": "Favourite music is not one of the numbers.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-match-b062",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "match",
    "prompt": "Match the browser job to the language that does it in the example.",
    "pairs": [
      [
        "Page structure",
        "HTML"
      ],
      [
        "Presentation",
        "CSS"
      ],
      [
        "Click and update",
        "JavaScript"
      ],
      [
        "Turning source into a running program",
        "A compiler, interpreter, or runtime"
      ]
    ],
    "rule": "Structure, look, behaviour, and the tool that runs code are different.",
    "why": "A complete application may still use more languages in other parts.",
    "source": "Prof study notes, W9 p.4",
    "example": "Python is the fit when the part is a local CSV script instead.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-match-b063",
    "subtopic": "lang-choice"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "He said waterfall means you build the functions, the forms, and the database, then publish once. When did he say to use that?",
    "options": [
      "When you already have the information and you can wait until everything is finished",
      "When you know almost nothing and must ship a slice this week",
      "When you want to skip design and tests",
      "When the author approves their own pull request"
    ],
    "answer": "When you already have the information and you can wait until everything is finished",
    "rule": "Waterfall publishes once, after the whole build, and only when you can wait.",
    "why": "Agile is the other case: you do not have all the information, so you finish a usable part.",
    "source": "Lecture Nov 20",
    "example": "Both still need requirements, design, tests, and release. The difference is whether that cycle covers everything at once or one part at a time.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b064",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "He compared Agile and waterfall to a truck and a sedan. What was the point?",
    "options": [
      "They have different uses, so one is not simply better",
      "The truck is always the right process",
      "Agile has no requirements",
      "Waterfall has no release"
    ],
    "answer": "They have different uses, so one is not simply better",
    "rule": "He said not to compare them as if they did the same job.",
    "why": "Use waterfall when the information is known and you can wait. Use Agile when you must learn from a usable part.",
    "source": "Lecture Nov 20",
    "example": "The notes still say both need design, tests, documentation, and release.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b065",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "In his Agile picture of the loan app, the first sprint only lets a student see stock. The next sprint adds the request. What is that pattern called in the same talk?",
    "options": [
      "Iterative delivery",
      "A single waterfall release",
      "A pull request",
      "A regression test"
    ],
    "answer": "Iterative delivery",
    "rule": "Each iteration finishes a usable part, then the next part is chosen.",
    "why": "Iteration 1 is availability. Iteration 2 is the request. Iteration 3 is staff confirmation.",
    "source": "Lecture Nov 20",
    "example": "He said you apply requirements, design, test, and release to each part, not only once at the end.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b066",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "mcq",
    "prompt": "He said a branch lets you try a new version of a feature while keeping the current one. What can you do after the merge if you change your mind?",
    "options": [
      "Return to the older version, because the history was kept",
      "The old version is deleted and cannot be restored",
      "The branch becomes the operating system",
      "The Product Owner must reinstall apt"
    ],
    "answer": "Return to the older version, because the history was kept",
    "rule": "A branch isolates the new work so the current feature stays until you merge.",
    "why": "He said GitHub keeps the versions, which is why you can go back.",
    "source": "Lecture Nov 25",
    "example": "The merge itself is still not Done until the acceptance criteria and the Definition of Done are met.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b067",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "mcq",
    "prompt": "In that GitHub talk, merge means:",
    "options": [
      "Adding the reviewed change to production",
      "Opening a discussion",
      "Writing the Issue",
      "Skipping review"
    ],
    "answer": "Adding the reviewed change to production",
    "rule": "The pull request is the discussion, the test, and the review. The merge comes after that.",
    "why": "He also said GitHub is a tool and not a formal Scrum requirement.",
    "source": "Lecture Nov 25",
    "example": "The notes add that merging does not by itself move every Project card to Done.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b068",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "mcq",
    "prompt": "He said GitHub is a tool that maps the steps, not a Scrum rule. What does that leave in place?",
    "options": [
      "The Product Owner, the Scrum Master, and the Developers, whether or not the team uses GitHub",
      "Scrum only exists inside GitHub",
      "A pull request replaces the Sprint Review",
      "The Definition of Done is optional if you use Issues"
    ],
    "answer": "The Product Owner, the Scrum Master, and the Developers, whether or not the team uses GitHub",
    "rule": "The tool can show the work. It does not replace the accountabilities.",
    "why": "Done is still the acceptance criteria and the Definition of Done.",
    "source": "Lecture Nov 25",
    "example": "The study notes say the same: Scrum does not require GitHub.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b069",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "mcq",
    "prompt": "A loan-desk student cannot see stock before travelling to campus. He called that the problem. The first behaviour the app must show is:",
    "options": [
      "Whether a laptop is available",
      "The retrospective notes",
      "The printer driver",
      "The vertex normal"
    ],
    "answer": "Whether a laptop is available",
    "rule": "The problem names who is stuck. The functional requirement names what they can then see or do.",
    "why": "Staff confirmation can be a later increment.",
    "source": "Lecture Nov 20",
    "example": "Given stock is zero, the page shows Unavailable and blocks the request.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b070",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "He described the Product Owner as the person who meets users and gathers what the application must do. Developers then:",
    "options": [
      "Decide how to build the selected work",
      "Order the whole Product Backlog",
      "Approve their own pull request",
      "Skip the Sprint Goal"
    ],
    "answer": "Decide how to build the selected work",
    "rule": "The Product Owner orders value. Developers plan the sprint and build the increment.",
    "why": "The Scrum Master helps the team and the impediments.",
    "source": "Lecture Nov 20",
    "example": "A change in feature priority goes back to the Product Owner.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b071",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "He said at least two people should review a form before students rely on it. In the GitHub notes, who may not be the one who approves the pull request?",
    "options": [
      "The author of that pull request",
      "A reviewer who did not write it",
      "The person running the tests",
      "The Product Owner, when they are not the author"
    ],
    "answer": "The author of that pull request",
    "rule": "The author cannot approve their own pull request.",
    "why": "The review he described in class is that second look before publication.",
    "source": "Software engineering study notes, section 7",
    "example": "Opening the pull request only starts that review. It is not the merge.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b072",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "mcq",
    "prompt": "“Create the database by Friday” hides the user. Which replacement matches the story pattern?",
    "options": [
      "As a student, I want to see available laptops so I can choose one",
      "As a database, I want a table",
      "Given stock is zero, when the page opens, then it shows Unavailable",
      "Merge the branch"
    ],
    "answer": "As a student, I want to see available laptops so I can choose one",
    "rule": "The pattern is user, capability, and benefit.",
    "why": "The Given/When/Then line is the acceptance criterion, not the story.",
    "source": "Software engineering study notes, section 5",
    "example": "Stories invite conversation. The criterion guides the test.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b073",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "The Sprint Backlog, unlike the Product Backlog, contains:",
    "options": [
      "The Sprint Goal, the selected items, and the plan for this sprint",
      "Every idea anyone has ever had",
      "Only finished work",
      "Only the merge commit"
    ],
    "answer": "The Sprint Goal, the selected items, and the plan for this sprint",
    "rule": "The Product Backlog is the ordered list of possible work. The Sprint Backlog is the slice for this sprint.",
    "why": "In the pilot, that slice was seeing models and requesting a laptop.",
    "source": "Prof study notes, W10 p.7",
    "example": "Staff approval can stay on the Product Backlog until a later sprint.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b074",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "Two inventory spreadsheets disagree. He and the notes both say to do what before designing a new record?",
    "options": [
      "Find the authoritative source and how it is updated",
      "Pick a new database immediately",
      "Open a pull request",
      "Delete the older file because it is older"
    ],
    "answer": "Find the authoritative source and how it is updated",
    "rule": "Analysis discovers what exists. Design selects a structure after that.",
    "why": "Confirm the design with a user before you implement it.",
    "source": "Prof study notes, W10 p.6",
    "example": "Implementation is the build that follows the design.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b075",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "mcq",
    "prompt": "Accessible screens are a quality requirement. Seeing the laptop stock is:",
    "options": [
      "A functional requirement",
      "Also only a quality requirement",
      "A retrospective",
      "A commit"
    ],
    "answer": "A functional requirement",
    "rule": "Functional requirements are observable behaviour. Quality requirements constrain how well, such as accessibility or privacy.",
    "why": "Both need a check.",
    "source": "Prof study notes, W10 p.6",
    "example": "Protected student data is the other quality example on the loan slide.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b076",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "The Daily Scrum, in the notes, inspects progress toward the Sprint Goal. A confusing label found by a student trying the screen belongs in:",
    "options": [
      "The Sprint Review",
      "The Daily Scrum only",
      "The commit message",
      "apt update"
    ],
    "answer": "The Sprint Review",
    "rule": "The Review inspects the increment with stakeholders. The Retrospective inspects teamwork.",
    "why": "Choosing an earlier reviewer to reduce delayed reviews is the Retrospective example.",
    "source": "Prof study notes, W10 p.7",
    "example": "The Daily Scrum would surface a blocker during the sprint, then the plan adapts.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b077",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "mcq",
    "prompt": "A card sits in In Review. What is true of the work?",
    "options": [
      "A pull request is waiting. It is not Done",
      "The Definition of Done is already met",
      "The branch was never created",
      "The Issue was deleted"
    ],
    "answer": "A pull request is waiting. It is not Done",
    "rule": "In Review means the proposal is open. Done means the acceptance criteria and the Definition of Done are met.",
    "why": "Todo is selected and not started. In Progress means coding has started.",
    "source": "Software engineering study notes, section 7",
    "example": "After the merge, look at the board. It may not have moved.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b078",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "Maintenance of the loan app, after the pilot, is:",
    "options": [
      "Fixing what users still hit, and retesting the correction",
      "Only leaving the server on",
      "Deleting the backlog",
      "Skipping the acceptance test because it shipped"
    ],
    "answer": "Fixing what users still hit, and retesting the correction",
    "rule": "Maintenance is care after release, including fixes and improvements.",
    "why": "Record the bug as a backlog item and test the correction.",
    "source": "Software engineering study notes, section 2",
    "example": "He ended the lifecycle story by asking users what still fails.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b079",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "A calendar service the team needs goes down in the sprint. Who helps with that impediment?",
    "options": [
      "The Scrum Master",
      "The Product Owner, by rewriting the code",
      "The pull request author, by self-approval",
      "Nobody, because the sprint is cancelled automatically"
    ],
    "answer": "The Scrum Master",
    "rule": "The Scrum Master helps Scrum work and addresses impediments.",
    "why": "Developers adapt the plan. The Product Owner orders a new product request.",
    "source": "Prof study notes, W10 p.7",
    "example": "Make the blocker visible. Do not call the feature Done while checks fail.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b080",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "mcq",
    "prompt": "Given a fully booked workshop, when another student registers, then the count is unchanged. Why is the unchanged count part of the criterion?",
    "options": [
      "A rejection must not pretend the booking grew",
      "The count is a quality requirement about colour",
      "The sentence is a commit",
      "The sentence is a paradigm"
    ],
    "answer": "A rejection must not pretend the booking grew",
    "rule": "The criterion states the observable result, including what must not change.",
    "why": "The story would still be the user’s wish to register. This sentence is the check.",
    "source": "Prof study notes, W10 p.6",
    "example": "The zero-stock laptop page is the same shape: show Unavailable and block the request.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b081",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "mcq",
    "prompt": "“Closes #1” does not close the Issue when the pull request is opened. When can it close?",
    "options": [
      "When the pull request is merged into the default branch, under GitHub’s conditions",
      "The moment the branch is created",
      "When the author comments",
      "Never"
    ],
    "answer": "When the pull request is merged into the default branch, under GitHub’s conditions",
    "rule": "The keyword links the work. The close follows the merge.",
    "why": "You still check the board yourself.",
    "source": "Software engineering study notes, section 7",
    "example": "The author still cannot approve that pull request.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b082",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "He said both approaches need requirements, design, tests, and release. The choice is whether you:",
    "options": [
      "Do that cycle once for the whole application, or once for each usable part",
      "Skip tests in Agile",
      "Skip release in waterfall",
      "Replace design with a branch name"
    ],
    "answer": "Do that cycle once for the whole application, or once for each usable part",
    "rule": "Waterfall holds the release until the whole build. Agile repeats the cycle on each increment.",
    "why": "The loan increments are availability, then request, then staff confirmation.",
    "source": "Lecture Nov 20",
    "example": "The notes add documentation to the list both approaches still need.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b083",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "The Increment must be usable and meet the Definition of Done. A branch that exists is:",
    "options": [
      "Not enough to call the Increment Done",
      "The Increment",
      "The Product Backlog",
      "The Retrospective"
    ],
    "answer": "Not enough to call the Increment Done",
    "rule": "Done needs the acceptance criteria and the Definition of Done.",
    "why": "A commit is a recorded change. It is also not Done by itself.",
    "source": "Prof study notes, W10 p.7",
    "example": "The pilot is Done when the checks pass, the review is complete, and the pilot works.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b084",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "order",
    "prompt": "Put his waterfall-versus-Agile choice in order.",
    "items": [
      "Ask whether you already know enough and can wait",
      "If yes, build the whole application and publish once",
      "If no, pick one usable part",
      "Apply requirements, design, test, and release to that part, then take the next part"
    ],
    "rule": "The information you have chooses the shape. The cycle itself does not disappear.",
    "why": "He used the loan app: show stock first, then the request, then staff confirmation.",
    "source": "Lecture Nov 20",
    "example": "The truck and the sedan were his picture of different uses, not of a winner.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-order-b085",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "order",
    "prompt": "Put the branch story he told in order.",
    "items": [
      "Keep the current feature as it is",
      "Create a branch for the new version",
      "Review and test that branch in a pull request",
      "Merge it, and keep the history so you can return to the older version"
    ],
    "rule": "The branch exists so the current feature is not edited in place.",
    "why": "The pull request is the review before the merge. The merge adds it to production.",
    "source": "Lecture Nov 25",
    "example": "Done is still checked after that merge.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-order-b086",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "order",
    "prompt": "Put one loan sprint’s accountability in order.",
    "items": [
      "The Product Owner sets the order: students must see stock",
      "Planning selects that work and how to build it",
      "Developers build the increment",
      "The Review shows it to the people who will use it"
    ],
    "rule": "Value and order come before the build. The Review looks at the result.",
    "why": "The Retrospective, after that, would look at how the team worked.",
    "source": "Lecture Nov 20",
    "example": "A down dependency during the build is the Scrum Master’s impediment, not a reason to skip the Review.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-order-b087",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "order",
    "prompt": "Put a zero-stock rule through to Done.",
    "items": [
      "Write the functional need: the student sees availability",
      "Write Given stock is 0, When the page opens, Then the request is blocked",
      "Test that criterion",
      "Call it Done only when that check and the Definition of Done pass"
    ],
    "rule": "The criterion is the check. Done uses the check.",
    "why": "A branch is not the criterion.",
    "source": "Prof study notes, W10 p.6",
    "example": "Accessible screens would be a separate quality check.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-order-b088",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "order",
    "prompt": "Put the board next to the GitHub action.",
    "items": [
      "Create the Issue and leave it in Todo",
      "Start coding and move it to In Progress",
      "Open the pull request and move it to In Review",
      "Merge and move it to Done only after the Definition of Done is met"
    ],
    "rule": "The column follows the real gate, not the hope that a merge moves every card.",
    "why": "The author cannot approve the pull request while it sits in In Review.",
    "source": "Software engineering study notes, section 7",
    "example": "Verify the board after the merge.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-order-b089",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "order",
    "prompt": "Records disagree. Put the response in order.",
    "items": [
      "Name the problem the users actually have",
      "Write the behaviour and the quality bar",
      "Find which existing record is authoritative",
      "Design the new records only after that"
    ],
    "rule": "Design is a choice made after analysis.",
    "why": "Implementation comes after the design, not before the authoritative source is known.",
    "source": "Prof study notes, W10 p.6",
    "example": "Then test the design against the acceptance criterion.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-order-b090",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "match",
    "prompt": "Match his picture to the approach.",
    "pairs": [
      [
        "Build every function, then publish once",
        "Waterfall, when you can wait"
      ],
      [
        "Finish “student can see stock” in one sprint",
        "Agile, one usable part"
      ],
      [
        "A truck and a sedan",
        "Different jobs, not a single winner"
      ],
      [
        "Requirements, design, test, and release on every part",
        "What both approaches still do"
      ]
    ],
    "rule": "The pictures are the whole release, one slice, the comparison, and the shared cycle.",
    "why": "A pull request is not one of these four.",
    "source": "Lecture Nov 20",
    "example": "The notes add documentation to the shared cycle.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-match-b091",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "match",
    "prompt": "Match the GitHub word to his definition.",
    "pairs": [
      [
        "Branch",
        "A separate line so the current feature stays while you try a new one"
      ],
      [
        "Pull request",
        "The discussion, test, and review before a merge"
      ],
      [
        "Merge",
        "Adding the change to production"
      ],
      [
        "History after the merge",
        "Why you can return to the older version"
      ]
    ],
    "rule": "Isolation, review, production, and the kept history are four different ideas.",
    "why": "GitHub remains a tool. It is not a Scrum role.",
    "source": "Lecture Nov 25",
    "example": "Done is the acceptance criteria plus the Definition of Done, after the merge.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-match-b092",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "match",
    "prompt": "Match the loan moment to the event.",
    "pairs": [
      [
        "Choose “students can view and request” as this sprint’s aim",
        "Sprint Planning"
      ],
      [
        "A missing inventory feed shows up during the sprint",
        "Daily Scrum"
      ],
      [
        "A student tries the screen and finds a confusing label",
        "Sprint Review"
      ],
      [
        "The team decides to ask for review earlier next time",
        "Retrospective"
      ]
    ],
    "rule": "Aim, blocker, product, and teamwork are four events.",
    "why": "The Product Owner would order a brand-new feature. That is not one of these four moments.",
    "source": "Prof study notes, W10 p.7",
    "example": "The Increment still has to meet the Definition of Done.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-match-b093",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "match",
    "prompt": "Match the loan sentence to its type.",
    "pairs": [
      [
        "Students cannot tell which laptops are free",
        "Problem"
      ],
      [
        "A student can request an available laptop",
        "Functional requirement"
      ],
      [
        "Student data stays protected",
        "Quality requirement"
      ],
      [
        "As a student, I want to see available laptops so I can choose one",
        "User story"
      ]
    ],
    "rule": "The stuck user, the behaviour, the constraint, and the story pattern are different.",
    "why": "Given/When/Then would be the acceptance criterion.",
    "source": "Prof study notes, W10 p.6",
    "example": "Both the behaviour and the quality constraint need a check.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-match-b094",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "match",
    "prompt": "Match the mistake to the rule it breaks.",
    "pairs": [
      [
        "The author approves the pull request",
        "The author cannot approve their own pull request"
      ],
      [
        "The card moves to Done when the pull request opens",
        "Done waits for the acceptance criteria and the Definition of Done"
      ],
      [
        "The Issue closes when the branch is created",
        "A closing keyword acts when the pull request is merged"
      ],
      [
        "Every Project card jumps to Done on merge",
        "You still verify the board"
      ]
    ],
    "rule": "Self-approval, early Done, early close, and a magic board are four different mistakes.",
    "why": "A branch is still just a separate line of changes.",
    "source": "Software engineering study notes, section 7",
    "example": "Review happens before the merge.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-match-b095",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "match",
    "prompt": "Match the increment to what the user can do.",
    "pairs": [
      [
        "Iteration 1",
        "See which laptop models are available"
      ],
      [
        "Iteration 2",
        "Request an available laptop"
      ],
      [
        "Iteration 3",
        "Staff confirm, and errors are clearer"
      ],
      [
        "After the pilot",
        "Feedback reorders the later work"
      ]
    ],
    "rule": "Each increment is usable. Feedback then changes what is next.",
    "why": "Waterfall would hold the release until the whole set was finished, if the information was already known.",
    "source": "Lecture Nov 20",
    "example": "Maintenance fixes what that feedback finds, and the fix is retested.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-match-b096",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "match",
    "prompt": "Match the accountability to the loan decision.",
    "pairs": [
      [
        "Which request is next",
        "Product Owner"
      ],
      [
        "The calendar service is down",
        "Scrum Master"
      ],
      [
        "How the form is built",
        "Developers"
      ],
      [
        "Whether the increment is usable",
        "Definition of Done"
      ]
    ],
    "rule": "Order, impediment, implementation, and the quality bar are different.",
    "why": "A job title such as tester does not replace the accountability.",
    "source": "Prof study notes, W10 p.7",
    "example": "The Sprint Backlog holds the goal, the selected items, and the plan.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-match-b097",
    "subtopic": "scrum"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "An available charger is at 49%. What is the result, and what must not change?",
    "options": [
      "Reject. No loan, and the status stays Available",
      "Approve, because 49 is close to 50",
      "Approve and set the battery to 50",
      "Create a loan and leave the status Available"
    ],
    "answer": "Reject. No loan, and the status stays Available",
    "rule": "At least 50% does not include 49.",
    "why": "50% on an available charger approves. 20% rejects. Already On Loan rejects even at 80%.",
    "source": "OOP study notes, section 6",
    "example": "Write that expected result before you run the test.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b098",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "An available guide is at 60%, and every other condition is valid. The museum rule says at least 60%. What happens?",
    "options": [
      "Approve. Create the LendingRecord and set In Use together",
      "Reject, because 60 is only the boundary",
      "Approve, but leave the guide Available",
      "Reject, because past loans might exist"
    ],
    "answer": "Approve. Create the LendingRecord and set In Use together",
    "rule": "At least 60% includes 60 when the guide is available.",
    "why": "59% rejects and changes nothing. Already In Use rejects even when the charge is high.",
    "source": "Prof study notes, W11 p.8",
    "example": "Keep the other conditions valid while you test this one number.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b099",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "mcq",
    "prompt": "The cart checked stock when the line was added. Before checkout, someone else buys the last item. Checkout must:",
    "options": [
      "Fail the whole cart if that line now fails, with no Order and no stock change",
      "Trust the earlier check",
      "Order the other lines",
      "Let stock go negative"
    ],
    "answer": "Fail the whole cart if that line now fails, with no Order and no stock change",
    "rule": "Adding a line does not reserve stock. Checkout is all-or-nothing.",
    "why": "The stationery request uses the same rule at completion.",
    "source": "OOP study notes, section 7",
    "example": "A successful checkout would store the price at that later moment.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b100",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "He said a loan can be an object even though it is not a physical charger. What is the loan’s job?",
    "options": [
      "A record of the borrowing, with its own id, the student, the charger, and the due time",
      "A second copy of the charger class",
      "The battery percentage",
      "The catalogue price"
    ],
    "answer": "A record of the borrowing, with its own id, the student, the charger, and the due time",
    "rule": "An object can be a process record, not only a physical thing.",
    "why": "The loan stores the charger id so the two objects stay connected.",
    "source": "Lecture Nov 27",
    "example": "One charger can have many past loans and at most one active loan.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b101",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "You change the expected result so it matches the bug you just saw. What have you hidden?",
    "options": [
      "The defect",
      "The class name",
      "The sprint goal",
      "The storyboard"
    ],
    "answer": "The defect",
    "rule": "A defect is a mismatch with the requirement. Moving the expected result erases the mismatch.",
    "why": "Write the expected result before the run.",
    "source": "Prof study notes, W11 p.9",
    "example": "After a real repair, repeat the original case. That is the regression test.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b102",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "loanOut() changes the status without checking Available or the battery. Which idea failed?",
    "options": [
      "Encapsulation",
      "Abstraction of the sticker",
      "The sprint review",
      "Texture filtering"
    ],
    "answer": "Encapsulation",
    "rule": "Encapsulation keeps the rule with the state it protects.",
    "why": "Abstraction is the separate choice to omit the sticker unless a requirement uses it.",
    "source": "Prof study notes, W11 p.9",
    "example": "An underscore in a Python name does not enforce that check.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b103",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "M8 is In Use at 90%. A second lending request arrives. Which condition fails?",
    "options": [
      "Availability. The charge does not matter while a loan is active",
      "The charge, because 90% is too high",
      "The past history, which must be deleted",
      "The price"
    ],
    "answer": "Availability. The charge does not matter while a loan is active",
    "rule": "One guide cannot have two active lending records.",
    "why": "A rejection changes neither the record nor the guide.",
    "source": "Prof study notes, W11 p.8",
    "example": "If no loan is active and the guide is available at 90%, the charge rule passes.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b104",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "mcq",
    "prompt": "SupplyItem shows CAD 5. The purchase of three folders still shows CAD 4. Which record is allowed to change when the catalogue changes?",
    "options": [
      "SupplyItem, the current price. Not the PurchaseEntry",
      "The PurchaseEntry, so the old total becomes 15",
      "Both, always",
      "Neither, so the catalogue cannot change either"
    ],
    "answer": "SupplyItem, the current price. Not the PurchaseEntry",
    "rule": "The current price and the historical price are different facts.",
    "why": "3 times CAD 4 stays CAD 12.",
    "source": "Prof study notes, W11 p.10",
    "example": "OrderLine in Campus Cart is the same historical snapshot.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b105",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "A unit test of isReady() passes at 80%, but the loan record is created while the charger stays Available. Which further test is required?",
    "options": [
      "An integration test that the record and the status change together",
      "Another unit test of the same method only",
      "A storyboard",
      "A package install"
    ],
    "answer": "An integration test that the record and the status change together",
    "rule": "Unit is one method. Integration is the cooperating parts.",
    "why": "The unit test cannot see that the two updates disagree.",
    "source": "Prof study notes, W11 p.9",
    "example": "Passing either test is evidence for that case, not for every case.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b106",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "Pseudocode says: if Available and battery at least 50%, approve. The program has not been written. What can a test observe?",
    "options": [
      "Nothing yet. Pseudocode does not run. Source code has to implement it",
      "The pseudocode’s own output",
      "A passing regression test",
      "The board moving to Done"
    ],
    "answer": "Nothing yet. Pseudocode does not run. Source code has to implement it",
    "rule": "Pseudocode is a plan without one language’s syntax.",
    "why": "The algorithm is the ordered procedure. The requirement is the allowed behaviour.",
    "source": "OOP study notes, section 2",
    "example": "The safe order in that plan is every check, then one combined update.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b107",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "C14 is Available at exactly 50%. Why is the loan approved?",
    "options": [
      "At least 50% includes the boundary 50",
      "50% is below the rule",
      "The status does not matter",
      "The loan is two hours only when the battery is 80%"
    ],
    "answer": "At least 50% includes the boundary 50",
    "rule": "The word at least includes the boundary value.",
    "why": "49% does not. The museum boundary is 60, not 50.",
    "source": "OOP lecture, slides 14 and 19",
    "example": "Success still creates the loan and marks the charger On Loan together.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b108",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "mcq",
    "prompt": "RequestEntry holds a product reference and a positive quantity. It does not hold:",
    "options": [
      "The unit price at completion. That belongs on PurchaseEntry",
      "The quantity",
      "The reference to the item",
      "A positive number"
    ],
    "answer": "The unit price at completion. That belongs on PurchaseEntry",
    "rule": "The pending line is not the historical price.",
    "why": "SupplyItem holds the current price and the stock.",
    "source": "Prof study notes, W11 p.10",
    "example": "Adding the entry checks quantity and does not reserve stock.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b109",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "You hold the guide Available and try 59, then 60, then 80. Then you set it In Use at 80. Why is the last case separate?",
    "options": [
      "So you know the failure is availability, not the charge",
      "Because 80% is not a real charge",
      "Because integration tests cannot use 80%",
      "Because the first three already proved every rule"
    ],
    "answer": "So you know the failure is availability, not the charge",
    "rule": "Change one condition at a time.",
    "why": "59, 60, and a high value are the charge boundary. In Use is the other condition.",
    "source": "Prof study notes, W11 p.8",
    "example": "A failed case changes nothing stored.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b110",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "Dave is one student object. A Student class is extra unless:",
    "options": [
      "A requirement needs student state or behaviour beyond an id on the loan",
      "Every noun becomes a class",
      "The battery is above 50%",
      "The catalogue price changes"
    ],
    "answer": "A requirement needs student state or behaviour beyond an id on the loan",
    "rule": "Keep nouns that have identity, state, lifecycle, or behaviour.",
    "why": "In the small model the student id can live on the loan.",
    "source": "OOP study notes, section 4",
    "example": "Battery percentage is an attribute of the charger, not its own object.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b111",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "Both the charger rule and the museum rule reject by leaving stored state alone. What is different?",
    "options": [
      "The threshold: 50% for the charger, 60% for the guide",
      "The charger allows two active loans",
      "The museum changes the guide even on failure",
      "There is no difference, including the numbers"
    ],
    "answer": "The threshold: 50% for the charger, 60% for the guide",
    "rule": "Do not reuse 50 when the question is the museum, or 60 when the question is the charger.",
    "why": "Both still require availability, and both apply the success updates together.",
    "source": "Prof study notes, W11 pp.8–9",
    "example": "Past loans do not by themselves block a new one if none is active.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b112",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "The notes say a passing set of tests is not proof of every behaviour. What is it?",
    "options": [
      "Evidence for the cases you actually ran",
      "A guarantee there is no defect",
      "The Definition of Done for every future sprint",
      "A replacement for the requirement"
    ],
    "answer": "Evidence for the cases you actually ran",
    "rule": "Testing does not prove the cases you did not run.",
    "why": "A defect remains a mismatch with the requirement.",
    "source": "Prof study notes, W11 p.9",
    "example": "Repeat the old failure after a fix if you want regression evidence.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b113",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "Objects collaborate. The loan does not become the charger. How do they stay connected?",
    "options": [
      "The loan stores the charger id",
      "They share one class",
      "The sticker colour links them",
      "The catalogue price links them"
    ],
    "answer": "The loan stores the charger id",
    "rule": "The loan refers to the charger. It is a different object.",
    "why": "Create the loan and update the charger together only after the checks.",
    "source": "Lecture Nov 27",
    "example": "Many historical loans can store that id. Only one of them may be active.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b114",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "mcq",
    "prompt": "Payment and delivery are out of scope in Campus Cart. A question that asks how the order is shipped should be answered:",
    "options": [
      "That decision is outside this case",
      "By reducing stock twice",
      "By reserving stock at add-to-cart",
      "By changing the old OrderLine price"
    ],
    "answer": "That decision is outside this case",
    "rule": "The notes put payment and delivery out of scope.",
    "why": "In scope: the recheck, the all-or-nothing checkout, and the price snapshot.",
    "source": "OOP study notes, section 7",
    "example": "Do not invent a shipping rule for this case.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b115",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "C12 is Available at 80% and the loan is approved. The due time is:",
    "options": [
      "Two hours after the start",
      "Thirty minutes",
      "The next day, always",
      "Unchanged, because approval does not create a loan"
    ],
    "answer": "Two hours after the start",
    "rule": "A successful charger loan lasts two hours and marks the charger On Loan.",
    "why": "A rejection does not create that due time, because it does not create the loan.",
    "source": "OOP study notes, section 3",
    "example": "The museum success creates a LendingRecord instead. Do not mix the two results.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b116",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "canLend() is a method. M8 is an object. AudioGuide is a class. chargePercent is:",
    "options": [
      "An attribute",
      "A second class",
      "A test level",
      "A paradigm"
    ],
    "answer": "An attribute",
    "rule": "Attributes store state. Methods are the behaviour.",
    "why": "The phrase “charge is 68%” is a value of that attribute, not another object.",
    "source": "Prof study notes, W11 p.9",
    "example": "Charger, C12, batteryPercent, and loanOut() are the same four roles.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b117",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "A decorative sticker is on the guide. The lending rule never mentions it. Abstraction says:",
    "options": [
      "Leave it out, unless a later requirement uses it",
      "Store every visible detail",
      "Store it as the invariant",
      "Store it instead of the charge"
    ],
    "answer": "Leave it out, unless a later requirement uses it",
    "rule": "Abstraction keeps what the task uses.",
    "why": "Encapsulation is what forces the lending operation to check charge and availability.",
    "source": "Prof study notes, W11 p.9",
    "example": "The charger notes omit desk-drawer location for the same reason.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b118",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "order",
    "prompt": "Put an available guide at 59% through the rule.",
    "items": [
      "Record the start: Available, 59%",
      "Check at least 60% and see that it fails",
      "Do not create a LendingRecord",
      "Leave the guide Available"
    ],
    "rule": "A failed condition stops before any stored change.",
    "why": "60% with the same availability would pass and then update both.",
    "source": "Prof study notes, W11 p.8",
    "example": "In Use would be a different failed condition even at a high charge.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-b119",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "order",
    "prompt": "Put the CAD 4 purchase in order.",
    "items": [
      "The folders are added. Stock is checked and not reserved",
      "Completion checks every line",
      "All lines pass, so the purchase records CAD 4 and stock falls together",
      "The catalogue later becomes CAD 5 and the purchase still shows CAD 4"
    ],
    "rule": "The historical price is written at completion and is not rewritten by the catalogue.",
    "why": "One failed line would have stopped the purchase and the stock change.",
    "source": "Prof study notes, W11 p.10",
    "example": "3 times 4 is 12.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-b120",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "order",
    "prompt": "Put the evidence in order.",
    "items": [
      "Write what should happen before you run anything",
      "Run the case and record what did happen",
      "If they differ, call it a defect against the requirement",
      "After the repair, run that same case again"
    ],
    "rule": "The expected result comes first, or the defect is not visible.",
    "why": "The rerun is regression evidence for that case only.",
    "source": "Prof study notes, W11 p.9",
    "example": "He said a defect is an observed result that violates the requirement.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-b121",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "order",
    "prompt": "Put a charger and a loan being created in the safe order.",
    "items": [
      "Find charger C12",
      "See that it is Available and at least 50%",
      "Create the loan that stores C12’s id",
      "Mark C12 On Loan as part of that same success"
    ],
    "rule": "The loan and the status change together, and only after the checks.",
    "why": "If the battery were 20%, you would stop before either change.",
    "source": "OOP study notes, section 3",
    "example": "The loan is its own object. It is connected by the charger id.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-b122",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "order",
    "prompt": "Put the four test kinds next to one museum rule.",
    "items": [
      "Call canLend() alone",
      "Try 59, 60, and a high charge while the guide stays available",
      "Check that a success writes the LendingRecord and In Use together",
      "After a bug fix, run the case that used to fail"
    ],
    "rule": "That order is unit, boundary, integration, then regression.",
    "why": "Each one answers a different question.",
    "source": "Prof study notes, W11 p.9",
    "example": "None of them proves every other input.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-b123",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "order",
    "prompt": "Put a failed stationery completion in order.",
    "items": [
      "The request has several lines. Nothing was reserved",
      "Completion checks every line",
      "One line fails",
      "No purchase is recorded and no stock changes"
    ],
    "rule": "One failure rolls back the whole completion.",
    "why": "The lines that would have passed are not purchased on their own.",
    "source": "Prof study notes, W11 p.10",
    "example": "Campus Cart checkout is the same all-or-nothing rule.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-b124",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "order",
    "prompt": "Put his class-versus-object steps in order.",
    "items": [
      "Name the kind, such as Charger",
      "List the state and behaviour every charger has",
      "Make one instance, such as C12 at 80% and Available",
      "Let that instance’s method enforce the rule"
    ],
    "rule": "The kind comes before the example, and the method stays with the state.",
    "why": "Professor is a kind. El Sayed is one instance. The same split.",
    "source": "Lecture Nov 27",
    "example": "A model name such as Mazda CX-5 is still a kind until you point at one car.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-b125",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "match",
    "prompt": "Match the number to the rule that uses it.",
    "pairs": [
      [
        "49%",
        "Below the charger threshold, so reject"
      ],
      [
        "50%",
        "The charger boundary, so approve if Available"
      ],
      [
        "59%",
        "Below the museum threshold, so reject"
      ],
      [
        "60%",
        "The museum boundary, so approve if available and the other conditions hold"
      ]
    ],
    "rule": "Read which object the question names before you use the number.",
    "why": "On Loan or In Use fails even at a high number.",
    "source": "Prof study notes, W11 pp.8–9",
    "example": "A rejection changes nothing stored.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-match-b126",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "match",
    "prompt": "Match the Campus Cart moment to the stored result.",
    "pairs": [
      [
        "Add a line while stock is enough",
        "Checked, not reserved"
      ],
      [
        "Stock drops before checkout",
        "The earlier check is stale"
      ],
      [
        "One line fails checkout",
        "No Order and no stock change"
      ],
      [
        "Checkout works, then the catalogue price changes",
        "The OrderLine keeps the old price"
      ]
    ],
    "rule": "The cart is an intention until success.",
    "why": "Payment and delivery are out of scope.",
    "source": "OOP study notes, sections 7 and 8",
    "example": "The stationery PurchaseEntry is the same kind of snapshot.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-match-b127",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "match",
    "prompt": "Match the word to the charger piece.",
    "pairs": [
      [
        "Charger",
        "The class"
      ],
      [
        "C12",
        "The object"
      ],
      [
        "batteryPercent",
        "The attribute"
      ],
      [
        "loanOut()",
        "The method that must check before it changes status"
      ]
    ],
    "rule": "Kind, instance, state, and behaviour are four roles.",
    "why": "The loan is a second class, not a field of the charger.",
    "source": "Prof study notes, W11 p.9",
    "example": "AudioGuide, M8, chargePercent, and canLend() are the museum version of the same four.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-match-b128",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "match",
    "prompt": "Match the mistake to what it breaks.",
    "pairs": [
      [
        "Expected result written after you see the bug",
        "You can no longer see the defect"
      ],
      [
        "Only isReady() is tested, then the status is wrong",
        "You needed an integration test"
      ],
      [
        "49% is treated as a pass",
        "At least 50% does not include 49"
      ],
      [
        "The old failure is never run again",
        "You have no regression evidence"
      ]
    ],
    "rule": "The expected result, the scope of the test, the boundary, and the rerun are four different checks.",
    "why": "A passing test is still only evidence for that case.",
    "source": "Prof study notes, W11 p.9",
    "example": "He said the test asks whether the outcome matches the requirement, not whether the code looks elegant.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-match-b129",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "match",
    "prompt": "Match the success to the pair of changes.",
    "pairs": [
      [
        "Charger approved",
        "A loan exists and the status is On Loan"
      ],
      [
        "Charger rejected",
        "No loan, and the status is unchanged"
      ],
      [
        "Guide approved",
        "A LendingRecord exists and the status is In Use"
      ],
      [
        "Guide rejected",
        "No LendingRecord, and the guide is unchanged"
      ]
    ],
    "rule": "Success updates the record and the status together. Failure updates neither.",
    "why": "The due time on a charger loan is two hours. That is not the museum result.",
    "source": "Prof study notes, W11 pp.8–9",
    "example": "Do not approve on charge alone when the item is already out.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-match-b130",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "match",
    "prompt": "Match the idea to the example he wanted.",
    "pairs": [
      [
        "Encapsulation",
        "The operation checks the rule before the status changes"
      ],
      [
        "Abstraction",
        "The sticker is omitted"
      ],
      [
        "Invariant",
        "One active loan"
      ],
      [
        "Collaboration",
        "The loan stores the charger id"
      ]
    ],
    "rule": "Protecting state, dropping detail, the rule that stays true, and the link between objects are different.",
    "why": "Pseudocode is the plan that does not run.",
    "source": "Lecture Nov 27",
    "example": "A class is the kind. C12 is the instance.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-match-b131",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "match",
    "prompt": "Match the stationery piece to what it stores.",
    "pairs": [
      [
        "SupplyItem",
        "Current price and stock"
      ],
      [
        "RequestEntry",
        "Item reference and a positive quantity, with nothing reserved"
      ],
      [
        "Purchase",
        "The completed request"
      ],
      [
        "PurchaseEntry",
        "Quantity and the unit price at completion"
      ]
    ],
    "rule": "Current facts and historical facts are on different records.",
    "why": "CAD 5 can appear on SupplyItem while CAD 4 remains on PurchaseEntry.",
    "source": "Prof study notes, W11 p.10",
    "example": "One failed line at completion blocks every stock change.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-match-b132",
    "subtopic": "history-price"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "He put the origin of the WebGL axes at:",
    "options": [
      "x = 0, y = 0, and z = 0",
      "x = 1, y = 1, and z = 1",
      "The top-left pixel only",
      "A key frame"
    ],
    "answer": "x = 0, y = 0, and z = 0",
    "rule": "The directions are then x to the right, y up, and z as depth out of the screen.",
    "why": "A vertex position is measured from that origin.",
    "source": "Lecture Dec 4",
    "example": "Do not swap y and z.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-b133",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "He described a vertex as the intersection of edges, and a face as:",
    "options": [
      "A plane made from four vertices on the cube",
      "A single pixel",
      "A storyboard panel",
      "A joint in a skeleton"
    ],
    "answer": "A plane made from four vertices on the cube",
    "rule": "The cube has 8 vertices and 6 faces. Each of those faces uses 4 vertices.",
    "why": "Geometry is the vertices and the faces. Material is the texture.",
    "source": "Lecture Dec 4",
    "example": "On his diagram, vertices 4, 5, 0, and 1 were the front face, and 7, 4, 5, and 6 were the top.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-b134",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "He said the material, such as metal or wood, is represented by:",
    "options": [
      "A texture, using a colour or an image",
      "The vertex count alone",
      "The storyboard",
      "The physical law of a fall"
    ],
    "answer": "A texture, using a colour or an image",
    "rule": "Geometry is the vertex and the face. Material is the texture.",
    "why": "The notes say a texture is a 2D image used to decorate a surface.",
    "source": "Lecture Dec 4",
    "example": "Wrapping repeats that image. Filtering resizes it.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-b135",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "A normal, as he pointed around the cube, is a direction such as up or toward the front. It is not:",
    "options": [
      "The x, y, z location",
      "The way the face points",
      "An attribute of the vertex",
      "Used to tell faces apart"
    ],
    "answer": "The x, y, z location",
    "rule": "Position is the location. The normal is the direction.",
    "why": "Colour is RGBA. Texture is the image.",
    "source": "Lecture Dec 4",
    "example": "Alpha inside RGBA is transparency, not the normal.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-b136",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "Rasterization converts the 3D description into fragments. Those fragments are not yet:",
    "options": [
      "Pixels on the 2D screen",
      "Related to the primitives",
      "Inputs to fragment processing",
      "Part of the pipeline"
    ],
    "answer": "Pixels on the 2D screen",
    "rule": "A fragment is a 3D projection of a pixel. The pixel is the screen point after output merging.",
    "why": "Fragment processing prepares appearance, including texture, before that merge.",
    "source": "Prof study notes, W12 p.11",
    "example": "Vertex processing is the stage before rasterization.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-b137",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "mcq",
    "prompt": "The question says “Phong” and “like the sun.” Which light type is that on the slide?",
    "options": [
      "Diffuse",
      "Specular as a smooth-surface bounce",
      "Refraction",
      "A key frame"
    ],
    "answer": "Diffuse",
    "rule": "On the Phong slide, diffuse is a distant light like the sun, and specular is a point like a bulb.",
    "why": "If the question instead says the bounce off a smooth surface, that notes wording is specular reflection.",
    "source": "Computer graphics lecture, slide 19",
    "example": "Ambient is constant scene light. Emissive is light the object emits.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-b138",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "mcq",
    "prompt": "Key frames fix the arm’s poses. The parcel then falls. Which name belongs to the fall?",
    "options": [
      "Dynamics",
      "In-betweening",
      "The storyboard",
      "Texture wrapping"
    ],
    "answer": "Dynamics",
    "rule": "Dynamics uses physical laws. In-betweening only fills frames between key poses.",
    "why": "Kinematics would name how the arm’s joints made the pose.",
    "source": "Prof study notes, W12 p.12",
    "example": "Avars and motion capture stay with kinematics.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-b139",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "mcq",
    "prompt": "A texture is the right size on the model and too large on screen. Which operation adjusts it?",
    "options": [
      "Filtering",
      "Wrapping",
      "A storyboard",
      "A scheduler"
    ],
    "answer": "Filtering",
    "rule": "Filtering minifies or magnifies when the resolutions differ.",
    "why": "Wrapping repeats the image. It does not fix the size.",
    "source": "Prof study notes, W12 p.11",
    "example": "Both happen while fragments are processed.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-b140",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "Modeling has built the scene. Rendering has coloured the pixels. Displaying then:",
    "options": [
      "Shows the image in real time or stores it",
      "Builds the mesh again",
      "Writes the key frames",
      "Chooses TCP"
    ],
    "answer": "Shows the image in real time or stores it",
    "rule": "Displaying presents or stores the rendered result.",
    "why": "A game viewing the image is the real-time case. A motion picture file is the stored case.",
    "source": "Computer graphics lecture, slide 7",
    "example": "He told the class to watch the explanation of rendering, which is the colouring step before this.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-b141",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "RGBA channels run from 0.0 to 1.0. If alpha is 0, the notes’ meaning is:",
    "options": [
      "Fully transparent",
      "Fully to the right on x",
      "A finished animation",
      "A specular bulb"
    ],
    "answer": "Fully transparent",
    "rule": "Alpha is transparency. The range on the slide is 0.0 to 1.0.",
    "why": "R, G, and B are the colour channels, not directions.",
    "source": "Computer graphics lecture, slide 5",
    "example": "The normal is a different attribute.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-b142",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "mcq",
    "prompt": "The storyboard is finished as sketches. No key frames exist yet. What is still missing before in-betweening?",
    "options": [
      "The selected moments the in-between frames must connect",
      "The GPU",
      "The package install",
      "The Product Backlog"
    ],
    "answer": "The selected moments the in-between frames must connect",
    "rule": "Key frames come after the storyboard and before the fill.",
    "why": "The storyboard is the plan, not the final rendered frames.",
    "source": "Prof study notes, W12 p.12",
    "example": "Viewing the sequence is the last of the four animation steps.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-b143",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "mcq",
    "prompt": "Light goes into the surface instead of bouncing. The notes call that refraction. A smooth bounce is:",
    "options": [
      "Specular reflection",
      "Refraction as well",
      "Emissive light",
      "Rasterization"
    ],
    "answer": "Specular reflection",
    "rule": "Reflection bounces. Specular is the smooth case. Diffuse scatters.",
    "why": "Refraction passes through. It is not a bounce.",
    "source": "Prof study notes, W12 p.12",
    "example": "Do not use the Phong “bulb” meaning unless the question says Phong.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-b144",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "The four stages in order are vertex processing, rasterization, fragment processing, output merging. Texture is used in:",
    "options": [
      "Fragment processing",
      "Vertex processing",
      "Modeling, before any stage",
      "The storyboard"
    ],
    "answer": "Fragment processing",
    "rule": "Fragment processing prepares appearance, including texture.",
    "why": "Vertex processing works on vertices. Output merging produces pixels.",
    "source": "Prof study notes, W12 p.11",
    "example": "Wrapping and filtering are the two texture adjustments in that stage.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-b145",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "On his cube diagram, vertices 7, 4, 5, and 6 were one face and vertices 4, 5, 0, and 1 were another. What do four vertices define?",
    "options": [
      "A face, and the normal says which way that face points",
      "A pixel",
      "A key frame",
      "A protocol"
    ],
    "answer": "A face, and the normal says which way that face points",
    "rule": "Four vertices make one face of the cube. The normal is that face’s direction.",
    "why": "The cube still has 8 vertices and 6 faces altogether.",
    "source": "Lecture Dec 4",
    "example": "Geometry is those vertices and faces. The wood or metal look is the texture.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w12-mcq-b146",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "mcq",
    "prompt": "Kinematics is selected for a character’s arm. Which extra terms did the slide put with it?",
    "options": [
      "Avars and motion capture",
      "The laws used for a falling ball",
      "TCP and UDP",
      "apt and sudo"
    ],
    "answer": "Avars and motion capture",
    "rule": "Kinematics uses joints and appendages. The slide lists avars and motion capture there.",
    "why": "A falling ball is dynamics.",
    "source": "Computer graphics lecture, slide 21",
    "example": "In-betweening is neither of those motion methods.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-b147",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "The GPU can run calculations that are not graphics. The graphics card that holds it is:",
    "options": [
      "Attached to the computer’s bus",
      "The storyboard",
      "A Scrum artifact",
      "The file permission check"
    ],
    "answer": "Attached to the computer’s bus",
    "rule": "The GPU speeds graphics work and can do other calculations.",
    "why": "It does not replace modeling or the need to render.",
    "source": "Computer graphics lecture, slide 17",
    "example": "Scheduling CPU threads is the operating system, not the GPU.",
    "diagram": "",
    "pair": "",
    "priority": "medium",
    "id": "w12-mcq-b148",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "mcq",
    "prompt": "Ambient light is constant through the scene. A glowing object that is the light source is:",
    "options": [
      "Emissive",
      "Ambient as well",
      "A fragment",
      "A relative path"
    ],
    "answer": "Emissive",
    "rule": "Emissive light is emitted by the object. Ambient light is the constant scene light.",
    "why": "They are easy to swap, so read which one the question names.",
    "source": "Prof study notes, W12 p.12",
    "example": "The Phong slide uses the same pair.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-b149",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "2D graphics manipulates flat images. 3D graphics adds:",
    "options": [
      "Depth, so the object has width, height, and depth",
      "A requirement that there is no rendering",
      "Only sound",
      "A ban on vertices"
    ],
    "answer": "Depth, so the object has width, height, and depth",
    "rule": "A 3D object can be turned and seen from other angles.",
    "why": "Rendering still turns that scene into a flat image.",
    "source": "Computer graphics lecture, slide 3",
    "example": "The game week uses sequential pictures for 2D games and triangles for 3D games.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-b150",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "order",
    "prompt": "Put his cube explanation in order.",
    "items": [
      "Start from the origin at 0, 0, 0",
      "Place vertices as intersections of edges",
      "Group four vertices into a face",
      "Give that face a normal for its direction, and a texture for its material"
    ],
    "rule": "The origin comes first, then points, then faces, then direction and material.",
    "why": "The cube has 8 vertices and 6 faces.",
    "source": "Lecture Dec 4",
    "example": "x is right, y is up, and z is the depth.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-order-b151",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "order",
    "prompt": "Put a textured cube through the pipeline.",
    "items": [
      "Vertex processing works on the eight vertices",
      "Rasterization makes fragments",
      "Fragment processing applies the texture",
      "Output merging writes the pixels"
    ],
    "rule": "Texture waits for fragment processing. Pixels wait for the merge.",
    "why": "A primitive is the input. A fragment is not yet a pixel.",
    "source": "Prof study notes, W12 p.11",
    "example": "Wrapping or filtering can happen in that texture step.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-order-b152",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "order",
    "prompt": "An arm moves, then a ball drops. Put the names in order.",
    "items": [
      "Sketch the storyboard",
      "Set the arm’s key frames",
      "Fill the in-between frames",
      "Use dynamics for the ball’s fall"
    ],
    "rule": "The animation plan is finished as frames before the separate physics question.",
    "why": "Kinematics would be the name if the question asked how the joints posed the arm.",
    "source": "Prof study notes, W12 p.12",
    "example": "Viewing the frame sequence is part of the plan, not the physics.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-order-b153",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "order",
    "prompt": "Put the light words in the order a surface is explained in the notes.",
    "items": [
      "Light hits the surface",
      "If it bounces, call it reflection",
      "If the bounce is smooth, call it specular. If it scatters, call it diffuse",
      "If it passes into the surface, call it refraction instead"
    ],
    "rule": "Reflection and refraction are the first split. Specular and diffuse split the bounce.",
    "why": "Ambient and emissive are scene light and object light, not this surface split.",
    "source": "Prof study notes, W12 p.12",
    "example": "The Phong list is a different wording. Use it when the question says Phong.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-order-b154",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "order",
    "prompt": "Put modeling, rendering, and displaying in order, with the pixel decision in its place.",
    "items": [
      "Modeling constructs the scene",
      "Rendering decides the pixel colours",
      "The result is a 2D image of the 3D scene",
      "Displaying shows it live or stores it"
    ],
    "rule": "You cannot display a picture rendering has not made.",
    "why": "He told the class to pay attention to the rendering explanation.",
    "source": "Prof study notes, W12 p.11",
    "example": "A game is the live case. A motion picture file is the stored case.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-order-b155",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "order",
    "prompt": "Put the four vertex attributes in the order the lecture named them.",
    "items": [
      "Position, the x, y, and z",
      "Colour, the RGBA value",
      "Normal, the direction",
      "Texture, the image on the surface"
    ],
    "rule": "He listed position, then colour, then the direction, then the texture.",
    "why": "Alpha is inside the colour. It is not the normal.",
    "source": "Lecture Dec 4",
    "example": "Four vertices with those attributes can define one face.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-order-b156",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "match",
    "prompt": "Match the cube fact to the number or role.",
    "pairs": [
      [
        "Vertices on the cube",
        "8"
      ],
      [
        "Faces on the cube",
        "6"
      ],
      [
        "Vertices that define one of those faces",
        "4"
      ],
      [
        "Origin of the axes",
        "x, y, and z are all 0"
      ]
    ],
    "rule": "The counts and the origin are four different facts.",
    "why": "A normal is a direction, not a count.",
    "source": "Lecture Dec 4",
    "example": "Material is a texture, not another count.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-match-b157",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "match",
    "prompt": "Match the pipeline word to the definition.",
    "pairs": [
      [
        "Primitive",
        "An input to the pipeline"
      ],
      [
        "Fragment",
        "A 3D projection of a pixel"
      ],
      [
        "Pixel",
        "A point on the 2D grid"
      ],
      [
        "Output merging",
        "The stage that produces those pixels"
      ]
    ],
    "rule": "Input, projection, screen point, and the last stage are different.",
    "why": "Rasterization is the stage that produces fragments.",
    "source": "Computer graphics lecture, slide 16",
    "example": "Texture is applied before the merge, in fragment processing.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-match-b158",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "match",
    "prompt": "Match the phrase to the term in the notes.",
    "pairs": [
      [
        "Bounces off",
        "Reflection"
      ],
      [
        "Smooth bounce",
        "Specular reflection"
      ],
      [
        "Scattered bounce",
        "Diffuse reflection"
      ],
      [
        "Passes into the surface",
        "Refraction"
      ]
    ],
    "rule": "Read bounce versus pass-through first, then what kind of bounce.",
    "why": "Ambient and emissive are not bounces.",
    "source": "Prof study notes, W12 p.12",
    "example": "Phong diffuse means a distant light like the sun. That is a different list.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-match-b159",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "match",
    "prompt": "Match the job to the name.",
    "pairs": [
      [
        "Sketches of the whole animation",
        "Storyboard"
      ],
      [
        "One chosen moment",
        "Key frame"
      ],
      [
        "Frames filled between those moments",
        "In-betweening"
      ],
      [
        "Where a dropped ball goes",
        "Dynamics"
      ]
    ],
    "rule": "Plan, moment, fill, and physics are different.",
    "why": "Kinematics would be the arm’s joints, not the ball.",
    "source": "Prof study notes, W12 p.12",
    "example": "The storyboard is not the final set of rendered frames.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-match-b160",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "match",
    "prompt": "Match the attribute to what he said it is not.",
    "pairs": [
      [
        "Position",
        "Not the direction"
      ],
      [
        "Normal",
        "Not the x, y, z location"
      ],
      [
        "Alpha",
        "Not a joint angle"
      ],
      [
        "Texture",
        "Not the mesh itself"
      ]
    ],
    "rule": "Location, direction, transparency, and the image are easy to swap.",
    "why": "The mesh is vertices and faces. The texture is the material.",
    "source": "Lecture Dec 4",
    "example": "RGBA values on the slide run from 0.0 to 1.0.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-match-b161",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "match",
    "prompt": "Match the step to what it does not do.",
    "pairs": [
      [
        "Modeling",
        "Does not yet decide the final pixel colours"
      ],
      [
        "Rendering",
        "Does not stop at the mesh"
      ],
      [
        "Displaying",
        "Does not build the geometry"
      ],
      [
        "The GPU",
        "Does not replace the need to model and render"
      ]
    ],
    "rule": "Build, colour, present, and accelerate are different.",
    "why": "A storyboard is an animation plan, not one of these.",
    "source": "Prof study notes, W12 p.11",
    "example": "He flagged rendering as the step that turns the scene into an image.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-match-b162",
    "subtopic": "pipeline"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "The console Snake used the letter O for the head and F for the fruit. He said a high-quality game replaces those with:",
    "options": [
      "Images, such as a snake and a piece of fruit you can see",
      "More letters",
      "A pull request",
      "An apt package"
    ],
    "answer": "Images, such as a snake and a piece of fruit you can see",
    "rule": "Letters were enough only because a console can print a character at x and y.",
    "why": "High-quality graphics and animation are a reason to use an engine.",
    "source": "Lecture Dec 11",
    "example": "The boundary in that demo was a hash character. Position was x, y and fruitX, fruitY.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-b163",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "He compared modules in the Snake program to parts of a car. Why split main, input, logic, and draw?",
    "options": [
      "So each job can be found in its own place",
      "So the game has no loop",
      "So UDP is unnecessary",
      "So the design document can be skipped"
    ],
    "answer": "So each job can be found in its own place",
    "rule": "Separation puts each responsibility in its own module.",
    "why": "Main keeps looping. Input reads the direction. Logic updates. Draw shows the screen.",
    "source": "Lecture Dec 9",
    "example": "After the fruit is eaten, logic places a new one at random.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-b164",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "He said you cannot call TCP or UDP better in general. What chooses?",
    "options": [
      "Whether this game needs trusted delivery or speed",
      "Whichever has the larger buffer always",
      "The Game Design Document’s font",
      "The number of triangles"
    ],
    "answer": "Whether this game needs trusted delivery or speed",
    "rule": "TCP is reliable and ordered, and slower. UDP does not guarantee arrival or order, and favours speed.",
    "why": "Chess and Ludo fit TCP. Shooters and races fit UDP.",
    "source": "Lecture Dec 11",
    "example": "His Amazon picture was a signature for TCP and leaving the package for UDP.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-b165",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "A local console program is not online. He gave that as a reason to add:",
    "options": [
      "A network engine, if players must share a session",
      "A second copy of the letter O",
      "A retrospective",
      "A vertex normal"
    ],
    "answer": "A network engine, if players must share a session",
    "rule": "The Snake program ran on one machine. Online play needs networking.",
    "why": "Mathematics and physics are the reason for falling and collisions, which is a different need.",
    "source": "Lecture Dec 11",
    "example": "The seven components still include memory management.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-b166",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "He wanted about 48 frames each second so the motion still reads as animation. Many triangles then need:",
    "options": [
      "Scene-management structures, so the render stays efficient",
      "A slower frame rate on purpose",
      "TCP for every triangle",
      "The letter F"
    ],
    "answer": "Scene-management structures, so the render stays efficient",
    "rule": "Scene management organizes a heavy render. It is not an AI role.",
    "why": "Polygons become triangles before that render.",
    "source": "Lecture Dec 11",
    "example": "OpenGL and Direct3D are the graphics APIs used to draw those triangles.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-b167",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "mcq",
    "prompt": "He used AI for a score or a winner as well as for movement. Choosing the winner is:",
    "options": [
      "Decision making",
      "Locomotion",
      "Steering",
      "Rendering"
    ],
    "answer": "Decision making",
    "rule": "Decision making chooses the action or the game decision.",
    "why": "Neural networks, genetic algorithms, and rules are the techniques for that choice.",
    "source": "Lecture Dec 11",
    "example": "Walk, run, jump, and climb are locomotion. The route is steering.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-b168",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "He said a game engine is an environment you build inside, and a library is something your program calls. Which is the engine?",
    "options": [
      "The place where you also run and publish the game",
      "Only one function you call",
      "The design document",
      "The console letter O"
    ],
    "answer": "The place where you also run and publish the game",
    "rule": "The engine exposes functions, and it is also where the game runs.",
    "why": "OpenGL and Direct3D are libraries for drawing, not the whole engine.",
    "source": "Lecture Dec 11",
    "example": "Unity and Unreal are commercial engines. Irrlicht and Ogre3D are free engines.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-b169",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "A polygon is any shape with many sides. Before the hardware draws it, the lecture says it becomes:",
    "options": [
      "Triangles",
      "A storyboard",
      "A TCP packet",
      "A sprint"
    ],
    "answer": "Triangles",
    "rule": "Triangles are the building blocks. A polygon is converted into them.",
    "why": "The image then appears as pixels.",
    "source": "Prof study notes, W13 p.13",
    "example": "2D games can use sequential pictures instead of that triangle path.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-b170",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "The Game Design Document is written so the team shares one description. It includes cut scenes. It does not include:",
    "options": [
      "The company’s tax records",
      "The story",
      "The level design",
      "The sound"
    ],
    "answer": "The company’s tax records",
    "rule": "The document describes the game: story, play, levels, interface, animation, effects, sound, and cut scenes.",
    "why": "Weapons and dramatic cut scenes are on the lecture list too.",
    "source": "Prof study notes, W13 p.13",
    "example": "Implementation comes after that description.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-b171",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "mcq",
    "prompt": "The route is correct and the choice was correct, but the run animation is wrong. Which role failed?",
    "options": [
      "Locomotion",
      "Steering",
      "Decision making",
      "Audio"
    ],
    "answer": "Locomotion",
    "rule": "Locomotion is how the body moves: walk, run, jump, climb.",
    "why": "Steering would be a bad route. Decision making would be a bad action.",
    "source": "Prof study notes, W13 p.14",
    "example": "A wrong fall, physically, would be mathematics and physics instead.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-b172",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "UDP does not check every delivery, which is why he called it fast. What does it not promise?",
    "options": [
      "That the data arrives, or arrives in order",
      "That it can be used in a game",
      "That it is connectionless",
      "That a race can prefer it"
    ],
    "answer": "That the data arrives, or arrives in order",
    "rule": "UDP is connectionless and does not guarantee arrival or order.",
    "why": "TCP does check, and is slower. A game may use more than one protocol.",
    "source": "Lecture Dec 11",
    "example": "The slide also lists a 4096-byte maximum buffer on UDP.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-b173",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "He told the class to give graphics and game development extra study time because together they are about 30%. The study notes split that 30% as:",
    "options": [
      "15% graphics and 15% game development",
      "30% graphics and 0% games",
      "20% graphics and 10% games",
      "The whole test"
    ],
    "answer": "15% graphics and 15% game development",
    "rule": "He rounded the spoken weights. The notes use 15% and 15%.",
    "why": "OOP is the largest single share, at 20%. There had been quizzes on the earlier weeks, which is why he flagged this 30%.",
    "source": "Lecture Dec 11",
    "example": "Test 2 is still weeks 8 to 13 only.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-b174",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "Memory management is easy to leave off the engine list. The notes include it so that:",
    "options": [
      "The memory the game uses has an owner",
      "Input has two owners",
      "Audio can be skipped",
      "Triangles are optional"
    ],
    "answer": "The memory the game uses has an owner",
    "rule": "It is one of the seven components.",
    "why": "The other six are user controls, mathematics and physics, rendering, audio, networking, and artificial intelligence.",
    "source": "Prof study notes, W13 p.13",
    "example": "Scene management is the efficiency tool for many triangles. It is not a substitute for this component.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-b175",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "2D games animate with sequential pictures. 3D games:",
    "options": [
      "Build models from triangles and render them from a viewpoint",
      "Also use only sequential pictures",
      "Cannot show pixels",
      "Use the letter O as the only model"
    ],
    "answer": "Build models from triangles and render them from a viewpoint",
    "rule": "A transformation places the view. The result is pixels.",
    "why": "The Snake demo was neither of those. It was characters on a console.",
    "source": "Game development lecture, slide 12",
    "example": "OpenGL and Direct3D are the APIs for the 3D path.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-b176",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "mcq",
    "prompt": "Path planning is listed with steering, not with decision making. A character who picks the right cover but walks through the wall failed:",
    "options": [
      "Steering",
      "Decision making",
      "The design document",
      "Rendering only"
    ],
    "answer": "Steering",
    "rule": "Steering is how the agent gets from one point to another.",
    "why": "The choice of cover was already correct, so decision making did its job.",
    "source": "Prof study notes, W13 p.14",
    "example": "If the running motion itself is wrong, that is locomotion.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-b177",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "From scratch, in the lecture, uses C++ and an IDE such as Visual Studio. A free downloaded engine is a different path. Which pair is the free one?",
    "options": [
      "Irrlicht and Ogre3D",
      "Unreal and Unity",
      "OpenGL and Direct3D",
      "TCP and UDP"
    ],
    "answer": "Irrlicht and Ogre3D",
    "rule": "Unreal and Unity are the commercial examples.",
    "why": "OpenGL and Direct3D are graphics APIs. TCP and UDP are protocols.",
    "source": "Game development lecture, slide 8",
    "example": "The Snake video was the from-scratch path, not a free engine.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-b178",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "An API, in his graphics explanation, is how you call an existing function. You would call OpenGL or Direct3D instead of:",
    "options": [
      "Writing every render function yourself",
      "Writing the Game Design Document",
      "Choosing a sprint length",
      "Naming the snake with the letter O"
    ],
    "answer": "Writing every render function yourself",
    "rule": "The API is the call into the library.",
    "why": "The engine is more than that library, because you build and run the game inside it.",
    "source": "Lecture Dec 11",
    "example": "Triangles are what those libraries render.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-b179",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "mcq",
    "prompt": "Rule-based AI is grouped with neural networks and genetic algorithms. All three are:",
    "options": [
      "Ways to choose an action, not ways to walk",
      "Locomotion methods",
      "Network protocols",
      "Pipeline stages"
    ],
    "answer": "Ways to choose an action, not ways to walk",
    "rule": "They are decision-making techniques.",
    "why": "You are not asked to implement them. Know which question they answer.",
    "source": "Game development lecture, slide 14",
    "example": "Walking is locomotion.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-b180",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "order",
    "prompt": "Put the Snake from-scratch loop in order.",
    "items": [
      "Set up the starting values",
      "Read input and change x and y",
      "Run the logic, including a new random fruit after one is eaten",
      "Draw O, F, and the hash boundary, then loop"
    ],
    "rule": "Setup happens before the repeating input, logic, and draw.",
    "why": "O is the head, F is the fruit, and the hash is the boundary.",
    "source": "Lecture Dec 11",
    "example": "A high-quality game replaces those characters with images.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-order-b181",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "order",
    "prompt": "Put his protocol decision in order.",
    "items": [
      "Ask whether this game needs trusted, ordered messages or speed",
      "If it needs trust, choose TCP",
      "If the state changes constantly, choose UDP",
      "Do not claim UDP guarantees arrival, and do not claim every game uses only one"
    ],
    "rule": "The need comes before the name.",
    "why": "Chess fits TCP. A race fits UDP.",
    "source": "Lecture Dec 11",
    "example": "The signature-versus-leaving-the-package story is the same choice.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-order-b182",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "order",
    "prompt": "The agent wants cover, the path is bad, and the run looks wrong. Put the diagnosis in order.",
    "items": [
      "The choice of cover is decision making",
      "The bad path is steering",
      "The bad run is locomotion",
      "If the sound were also missing, that would be audio, a fourth component"
    ],
    "rule": "Decide which symptom you were given before you name the part.",
    "why": "One component does not stand for the others.",
    "source": "Prof study notes, W13 p.14",
    "example": "A physically wrong fall would be mathematics and physics instead of audio.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-order-b183",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "order",
    "prompt": "Put the reasons for an engine after the console demo.",
    "items": [
      "The console game is local and made of letters",
      "Images and motion need a graphics and animation engine",
      "Shared online play needs networking",
      "Falls and collisions need mathematics and physics you would otherwise write"
    ],
    "rule": "Each limitation of the letter game is a reason for a component.",
    "why": "Many triangles at about 48 frames a second are why the render gets heavy.",
    "source": "Lecture Dec 11",
    "example": "The design document still says what the game is.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-order-b184",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "order",
    "prompt": "Put a 3D character on screen.",
    "items": [
      "Describe the shape as polygons",
      "Convert the polygons into triangles",
      "Render the triangles from a viewpoint",
      "Show pixels"
    ],
    "rule": "The hardware path uses triangles, then the view, then pixels.",
    "why": "A 2D character could instead be sequential pictures.",
    "source": "Prof study notes, W13 p.13",
    "example": "OpenGL or Direct3D is the API for that render.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-order-b185",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "order",
    "prompt": "Put the build choices in the order the methods slide groups them.",
    "items": [
      "Decide between a ready-made engine and writing one",
      "A free ready-made engine is downloaded at no cost",
      "A commercial ready-made engine may need a license",
      "Writing one uses a language such as C++ and an IDE such as Visual Studio"
    ],
    "rule": "The first fork is ready-made or from scratch. Free and commercial are the two ready-made paths.",
    "why": "Unity and Unreal are commercial. Irrlicht and Ogre3D are free.",
    "source": "Game development lecture, slide 7",
    "example": "The seven components still have to be accounted for either way.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-order-b186",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "match",
    "prompt": "Match the Snake piece to its job.",
    "pairs": [
      [
        "Letter O",
        "Head"
      ],
      [
        "Letter F",
        "Fruit"
      ],
      [
        "Hash character",
        "Boundary"
      ],
      [
        "fruitX and fruitY",
        "Where the fruit is"
      ]
    ],
    "rule": "Two characters, the wall, and the fruit’s coordinates are different.",
    "why": "x and y without the fruit prefix are the snake’s position.",
    "source": "Lecture Dec 11",
    "example": "Eating the fruit is logic. Drawing the letters is draw.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-match-b187",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "match",
    "prompt": "Match the need to the choice.",
    "pairs": [
      [
        "A chess move must arrive in order",
        "TCP"
      ],
      [
        "A race position changes every moment",
        "UDP"
      ],
      [
        "A shape with many sides must be drawn",
        "Convert it to triangles"
      ],
      [
        "Players share one online session",
        "Networking"
      ]
    ],
    "rule": "Reliable play, fast play, geometry, and online play are four needs.",
    "why": "UDP does not guarantee the chess move. TCP is the slow careful one.",
    "source": "Lecture Dec 11",
    "example": "Scene management is what keeps a huge triangle count efficient.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-match-b188",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "match",
    "prompt": "Match the technique to the role that uses it.",
    "pairs": [
      [
        "Neural networks",
        "Decision making"
      ],
      [
        "Genetic algorithms",
        "Decision making, alongside neural networks"
      ],
      [
        "Rule-based AI",
        "Decision making, alongside the other two"
      ],
      [
        "Path planning",
        "Steering"
      ]
    ],
    "rule": "Three techniques choose an action. Path planning is the route.",
    "why": "You do not implement the techniques. You place them.",
    "source": "Game development lecture, slide 14",
    "example": "Walk and run are locomotion, not this list.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-match-b189",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "match",
    "prompt": "Match the limitation of the console game to the component that answers it.",
    "pairs": [
      [
        "Letters instead of a visible snake",
        "Rendering"
      ],
      [
        "The program never leaves one machine",
        "Networking"
      ],
      [
        "A fall has no physical law",
        "Mathematics and physics"
      ],
      [
        "The game’s memory use has no owner",
        "Memory management"
      ]
    ],
    "rule": "Picture, online play, motion, and memory are four components.",
    "why": "User controls would answer a key press. Audio would answer missing sound.",
    "source": "Lecture Dec 11",
    "example": "The engine slide is the one he called most important.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-match-b190",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "match",
    "prompt": "Match the path to the example.",
    "pairs": [
      [
        "C++ console Snake",
        "From scratch"
      ],
      [
        "Unity",
        "Commercial engine"
      ],
      [
        "Ogre3D",
        "Free engine"
      ],
      [
        "Story, levels, and cut scenes",
        "Game Design Document"
      ]
    ],
    "rule": "Scratch, paid, free, and the design document are four paths or artifacts.",
    "why": "Direct3D is a graphics API, not one of these four.",
    "source": "Lecture Dec 11",
    "example": "Irrlicht is the other free engine. Unreal is the other commercial engine.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-match-b191",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "match",
    "prompt": "Match the sentence to the role.",
    "pairs": [
      [
        "How does the body climb?",
        "Locomotion"
      ],
      [
        "Which way around the obstacle?",
        "Steering"
      ],
      [
        "Seek cover or keep going?",
        "Decision making"
      ],
      [
        "The scene has too many triangles",
        "Scene management, not an AI role"
      ]
    ],
    "rule": "Body, route, choice, and render efficiency are different.",
    "why": "Scene management keeps the frame rate usable. He wanted about 48 frames a second.",
    "source": "Prof study notes, W13 p.14",
    "example": "Audio is the component if the question is missing sound.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-match-b192",
    "subtopic": "game-ai"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "The notes say an application may ask the OS to draw a window, not only to open a file. Who reaches the display hardware?",
    "options": [
      "The operating system, through a driver",
      "The application, directly",
      "The scheduler, because drawing is a time slice",
      "apt, because drawing is a package"
    ],
    "answer": "The operating system, through a driver",
    "rule": "The application requests a service. The OS arranges it and uses a driver for the hardware.",
    "why": "The same split is the file read: the app asks, the OS checks, the driver retrieves.",
    "source": "OS study notes, section 4",
    "example": "A missing file, denied permission, and a disconnected device are still different failures of that request.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-mcq-b193",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "match",
    "prompt": "Match each OS service from the opening list to the job that is actually that service.",
    "pairs": [
      [
        "Schedule CPU work",
        "Choose which runnable thread receives time"
      ],
      [
        "Allocate memory",
        "Give the process its address space"
      ],
      [
        "Check access",
        "Decide whether this user may read the file"
      ],
      [
        "Use a driver",
        "Talk to the device after the access check"
      ]
    ],
    "rule": "Scheduling, memory, permission, and the device are four services.",
    "why": "The application asks. It does not replace any of these four.",
    "source": "Prof study notes, W8 p.2",
    "example": "A waiting process need not occupy the CPU while the scheduler gives time to a runnable thread.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w8-match-b194",
    "subtopic": "os-services"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "mcq",
    "prompt": "He compared a street-by-street route from Toronto to Guelph with the instruction “go west.” What did he say abstraction keeps?",
    "options": [
      "The direction the problem needs, and it hides street names that are not required",
      "Every street name, because each one is necessary",
      "The volunteer’s favourite music",
      "The compiler"
    ],
    "answer": "The direction the problem needs, and it hides street names that are not required",
    "rule": "Abstraction keeps the detail the problem uses and hides the rest.",
    "why": "He said the street list is not reusable from a different start, such as York instead of downtown.",
    "source": "Lecture Nov 13",
    "example": "Capacity matters to sign-up. Favourite music is the same kind of hidden detail.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b195",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "mcq",
    "prompt": "He said the detailed Toronto route is useful in one place and still fails a test he cares about. Which test?",
    "options": [
      "You cannot reuse those street names from a different starting point",
      "It hides too much",
      "It has no direction",
      "It is written in SQL"
    ],
    "answer": "You cannot reuse those street names from a different starting point",
    "rule": "“Go west” can be reused. The named streets cannot, once you start somewhere those streets are not.",
    "why": "He called the direction the important part and asked the class to pay attention to abstraction.",
    "source": "Lecture Nov 13",
    "example": "A Shift still keeps capacity and the volunteer count. It does not keep an unrelated fact.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-mcq-b196",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "order",
    "prompt": "Put his Toronto-to-Guelph abstraction in the order he argued it.",
    "items": [
      "The problem is to head from Toronto toward Guelph",
      "A full list of street names includes detail the direction does not need",
      "“Go west” keeps the direction and hides those names",
      "That shorter instruction can be reused from more than one starting place"
    ],
    "rule": "He used the example to show what to keep and what you can reuse.",
    "why": "The detailed route is not wrong for one start. It is not the abstracted instruction.",
    "source": "Lecture Nov 13",
    "example": "Favourite music fails the same keep-or-hide test on the sign-up app.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w9-order-b197",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "mcq",
    "prompt": "Version 2 of the loan app runs for a day and then crashes. He said the customers can return to version 1, which was working. What must be kept for that to be possible?",
    "options": [
      "The earlier versions, so you can go back and then fix the new one",
      "Only version 2, because it is newer",
      "Only the Issue title",
      "The scheduler’s algorithm name"
    ],
    "answer": "The earlier versions, so you can go back and then fix the new one",
    "rule": "He called that versioning, and he named GitHub as the tool that keeps the versions.",
    "why": "Going back is not the same as calling the crashed version Done.",
    "source": "Lecture Nov 20",
    "example": "A branch is the separate line you use while the current version stays in place.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-mcq-b198",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "match",
    "prompt": "The library practice asks for a page that renews an eligible loan. Match each sentence to its type.",
    "pairs": [
      [
        "As a borrower, I want to renew an eligible loan so I can keep it for the permitted period",
        "User story"
      ],
      [
        "Given an eligible loan, when the borrower renews, then the due date moves and the loan stays out",
        "Acceptance criterion"
      ],
      [
        "The renew control can be used with a keyboard, and that check is written down",
        "Quality requirement"
      ],
      [
        "A borrower can renew an eligible loan",
        "Functional requirement"
      ]
    ],
    "rule": "The story, the check, the quality bar, and the behaviour are four different sentences.",
    "why": "The notes say the criterion has an initial condition, an action, and an observable result.",
    "source": "Prof study notes, W10 pp.15–17",
    "example": "A confusing label found by trying the page belongs in the Sprint Review, not in this match.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w10-match-b199",
    "subtopic": "requirements"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "He called the chain of evidence one thing to watch. In that chain, a requirement is:",
    "options": [
      "What the user should observe",
      "The ordered decisions inside the computer",
      "The Python syntax",
      "The board column"
    ],
    "answer": "What the user should observe",
    "rule": "The requirement is the observable result. The algorithm is the ordered decisions that produce it.",
    "why": "Source code comes later. A test compares what happened with the requirement.",
    "source": "Lecture Nov 27",
    "example": "Seeing the available chargers and submitting a loan is the observable requirement in the charger app.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b200",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "He said an application is a set of related objects. The job he gave the class was to break the application into:",
    "options": [
      "Objects, and each object into state and behaviour",
      "One function with no objects",
      "Packages only",
      "Pixels and fragments"
    ],
    "answer": "Objects, and each object into state and behaviour",
    "rule": "Object-oriented design organizes the application around kinds of things that have state and behaviour.",
    "why": "The objects are related. A loan stores the charger it refers to.",
    "source": "Lecture Nov 27",
    "example": "Student studies a course, and a professor teaches a course, were his pictures of those relations.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b201",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "He described himself as an object. Name, highest degree, and the courses taught were state. Which of these did he call a method?",
    "options": [
      "Conduct office hours",
      "The name El Sayed",
      "The degree PhD",
      "The course title"
    ],
    "answer": "Conduct office hours",
    "rule": "State is information. A method is something the object can do.",
    "why": "Teach and grade were the other methods he named for that professor object.",
    "source": "Lecture Nov 27",
    "example": "A student object’s state, in the same talk, included id, name, email, and program.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b202",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "For a student object he listed id, name, email, and program. Which of those is state rather than a method?",
    "options": [
      "The email address",
      "Submit a loan",
      "Teach",
      "Grade"
    ],
    "answer": "The email address",
    "rule": "Those four are attributes. Submit, teach, and grade are behaviour.",
    "why": "The class is Student. One student, such as Dave, is the object.",
    "source": "Lecture Nov 27",
    "example": "The charger’s state is id, battery percentage, and status. loanOut() is the method.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b203",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "He assigned the charger a responsibility: check whether it is ready to be given out. Where does that check live?",
    "options": [
      "With the charger object, because the object owns the state the check uses",
      "On the decorative sticker",
      "In the catalogue price",
      "In the storyboard"
    ],
    "answer": "With the charger object, because the object owns the state the check uses",
    "rule": "Responsibility here means the behaviour that belongs with that object’s state.",
    "why": "The check uses availability and battery. Both are the charger’s state.",
    "source": "Lecture Nov 27",
    "example": "A loan is a different object. It stores the charger id. It does not replace the charger’s check.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-mcq-b204",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "order",
    "prompt": "Put the chain of evidence he described in order.",
    "items": [
      "The stakeholder says what the user should observe",
      "That observable result is the requirement",
      "The algorithm orders the decisions that produce it",
      "A test compares what happened with that requirement"
    ],
    "rule": "The requirement comes from the user-visible result. The test uses that same result.",
    "why": "Source code implements the algorithm. It is not the requirement.",
    "source": "Lecture Nov 27",
    "example": "For the charger, the user should see an approval only when the charger is available and at least 50%.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-order-b205",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "match",
    "prompt": "Match the piece from his professor-and-student picture to what it is.",
    "pairs": [
      [
        "The name El Sayed",
        "State of one professor object"
      ],
      [
        "Conduct office hours",
        "A method of that professor object"
      ],
      [
        "A student’s email address",
        "State of one student object"
      ],
      [
        "Grade",
        "A method, not a stored fact about the professor"
      ]
    ],
    "rule": "Information and behaviour stay distinct, and the two people are two objects.",
    "why": "Professor is the class. El Sayed is one instance.",
    "source": "Lecture Nov 27",
    "example": "Dave is one student instance. Student is the class.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w11-match-b206",
    "subtopic": "oop-model"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "mcq",
    "prompt": "The notes ask you to name the work when an animator sets a character’s starting pose and ending pose, then fills the frames between them.",
    "options": [
      "The two poses are key frames. The fill is in-betweening",
      "The two poses are a storyboard. The fill is dynamics",
      "The two poses are fragments. The fill is a pixel",
      "The two poses are a normal. The fill is a texture"
    ],
    "answer": "The two poses are key frames. The fill is in-betweening",
    "rule": "A key frame is a selected moment. In-betweening creates the frames between those moments.",
    "why": "The storyboard is the plan of the whole animation, not one of those two poses.",
    "source": "Prof study notes, W12 p.12",
    "example": "If the character then drops a ball, the ball’s path is dynamics.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w12-mcq-b207",
    "subtopic": "animation"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "The player presses a key and the character moves. The notes say to match the task to the component. Which component is the key?",
    "options": [
      "User controls",
      "Decision making",
      "Scene management",
      "A texture"
    ],
    "answer": "User controls",
    "rule": "User controls handle player input. Decision making is the agent choosing an action.",
    "why": "A missing sound would be audio. A bad route would be steering.",
    "source": "Prof study notes, W13 p.13",
    "example": "The engine holds these components together. One of them does not stand for the others.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "id": "w13-mcq-b208",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "The editor asks for notes.txt. The path names a real file, and the reply is permission denied. Which step of his file-read story failed?",
    "options": [
      "The access check, after the path was interpreted",
      "The driver, which already returned the bytes",
      "The scheduler, which refused a runnable thread",
      "apt update, which had not refreshed"
    ],
    "answer": "The access check, after the path was interpreted",
    "rule": "A correct path does not grant access. Permission denied is the access check.",
    "why": "A missing file and a disconnected device are different failures, and both also stop the request before data returns.",
    "source": "Prof study notes, W8 p.2",
    "example": "Retyping the same path does not change the permission decision.",
    "diagram": "file-read",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w8-mcq-s001",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "The editor asks for notes.txt, the path is interpreted, and there is no such file. What should the editor receive?",
    "options": [
      "An error, with no file contents",
      "The bytes, because the path was interpreted",
      "A new empty file created by the driver",
      "The music player's open handles"
    ],
    "answer": "An error, with no file contents",
    "rule": "A missing file fails before data can return.",
    "why": "The driver is not asked to retrieve bytes that are not there.",
    "source": "Prof study notes, W8 p.2",
    "example": "Permission denied and a disconnected device are the other two failures in that paragraph.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w8-mcq-s002",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "Permission for notes.txt has already passed, and the disk is then unplugged. Which failure is that in the notes?",
    "options": [
      "A disconnected device",
      "A missing path",
      "A waiting process",
      "A second copy of the editor"
    ],
    "answer": "A disconnected device",
    "rule": "The notes list a missing file, denied access, and a disconnected device as different failures.",
    "why": "The request has to succeed at the relevant check before data returns.",
    "source": "Prof study notes, W8 p.2",
    "example": "The driver is how the operating system reaches the device. It cannot return bytes from a device that is gone.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w8-mcq-s003",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "mcq",
    "prompt": "A music player is runnable. The editor is waiting for the next keypress. There is one CPU core. Who can receive the next turn?",
    "options": [
      "The music player, because the scheduler chooses a runnable thread",
      "The editor, because waiting threads are served first",
      "Both at the same instant, because one core can do that",
      "Neither, until apt install finishes"
    ],
    "answer": "The music player, because the scheduler chooses a runnable thread",
    "rule": "Waiting work need not occupy the CPU. The scheduler gives time to runnable work.",
    "why": "On one core those turns are short. They are not simultaneous.",
    "source": "Prof study notes, W8 p.2",
    "example": "Starting the editor twice would be a different fact: two processes.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w8-mcq-s004",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "mcq",
    "prompt": "The same editor and music player are both runnable, and the machine has two cores. What can happen that cannot happen on one core?",
    "options": [
      "Their threads can run at the same time",
      "The waiting state disappears",
      "The two programs become one process",
      "The file permission is skipped"
    ],
    "answer": "Their threads can run at the same time",
    "rule": "Multiple cores can run threads at the same time. One core gives short turns.",
    "why": "The scheduler still chooses among runnable work.",
    "source": "Prof study notes, W8 p.2",
    "example": "An editor waiting for a key still need not occupy a core.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w8-mcq-s005",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "mcq",
    "prompt": "The student launches the editor, then launches it again while the first one is still open. In the notes, what exists now?",
    "options": [
      "Two processes from one program",
      "One process with two address spaces",
      "A program that is no longer stored",
      "A driver for each window"
    ],
    "answer": "Two processes from one program",
    "rule": "A program is the stored instructions. Each launch can be its own process.",
    "why": "Each process has its own id, address space, and open handles.",
    "source": "Prof study notes, W8 p.2",
    "example": "Closing both would leave the program installed.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w8-mcq-s006",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "mcq",
    "prompt": "Word has prepared a page and the student presses Print. In the Nov 4 picture, who sends the job to the printer?",
    "options": [
      "The operating system, using the printer driver",
      "Word, directly to the printer hardware",
      "The scheduler, because printing is a time slice",
      "The editor that is waiting for a key"
    ],
    "answer": "The operating system, using the printer driver",
    "rule": "The application prepares the work. The operating system assigns the hardware.",
    "why": "The printer is hardware. The driver is software the operating system uses.",
    "source": "Lecture Nov 4",
    "example": "He called the operating system the government of the computer for this reason.",
    "diagram": "os-layers",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w8-mcq-s007",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "The student runs cp of notes.txt into the backup folder and the terminal prints nothing. What do the notes say that silence means?",
    "options": [
      "Nothing by itself. Check the copy with ls and cat",
      "The copy failed",
      "The source was deleted",
      "The shell is root"
    ],
    "answer": "Nothing by itself. Check the copy with ls and cat",
    "rule": "No success message from cp does not by itself indicate failure.",
    "why": "ls checks the location. cat checks the text.",
    "source": "Prof study notes, W8 p.3",
    "example": "The source is still in place after a successful cp.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w8-mcq-s008",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "mcq",
    "prompt": "The practice file already contains one line. The student runs printf of a new line through > into that same notes.txt. The next cat shows:",
    "options": [
      "Only the new line, because > overwrote the file",
      "Both lines, because > always appends",
      "The old line, because > refuses to replace a file",
      "Nothing, because cat copies rather than displays"
    ],
    "answer": "Only the new line, because > overwrote the file",
    "rule": "The greater-than redirection creates the file or overwrites it.",
    "why": "cat is how you see the text that is there now.",
    "source": "Prof study notes, W8 p.3",
    "example": "cp is a different command. It leaves the source in place.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w8-mcq-s009",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "The shell prints 0 for id -u. The student then types sudo apt install tree, and sudo is not a command. What went wrong in the install story?",
    "options": [
      "The shell is already root, so sudo should have been left off",
      "apt install was the wrong step after apt update",
      "tree --version had to come before apt update",
      "The editor was waiting, so apt cannot run"
    ],
    "answer": "The shell is already root, so sudo should have been left off",
    "rule": "id -u printing 0 means the shell is already root. sudo can be omitted.",
    "why": "The install order is still update, show, install, then tree --version.",
    "source": "Prof study notes, W8 p.3",
    "example": "apt update still only refreshes metadata.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w8-mcq-s010",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "The student has run sudo apt update and nothing else. The next thing they want is tree on the machine. Which command in the notes actually installs it?",
    "options": [
      "sudo apt install tree",
      "sudo apt update, run a second time",
      "apt show tree",
      "tree --version"
    ],
    "answer": "sudo apt install tree",
    "rule": "apt update refreshes metadata. apt install installs the named package.",
    "why": "apt show only displays package information. tree --version is the check after the install.",
    "source": "Prof study notes, W8 p.3",
    "example": "If id -u is 0, drop sudo and keep that same order.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w8-mcq-s011",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "order",
    "prompt": "The editor opens notes.txt and the read succeeds. Put his four steps in order.",
    "items": [
      "The editor asks the operating system to open the file",
      "The operating system interprets the path and checks read permission",
      "The filesystem and the device driver retrieve the stored data",
      "The operating system returns the contents to the editor"
    ],
    "rule": "The application asks. The operating system checks. The driver retrieves. The contents come back last.",
    "why": "Any failed check stops the story before the contents return.",
    "source": "Prof study notes, W8 p.2",
    "example": "Word's print uses the same split: the application prepares, the operating system reaches the device.",
    "diagram": "file-read",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w8-order-s012",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "order",
    "prompt": "The editor is waiting for a key and the music player is runnable on one core. Put the scheduling story in order.",
    "items": [
      "The editor is waiting, so it need not hold the CPU",
      "The music player is runnable",
      "The scheduler gives that runnable thread a short turn",
      "Both applications can still feel responsive"
    ],
    "rule": "Waiting frees the CPU. The scheduler spends the turn on runnable work.",
    "why": "Two cores would allow simultaneous threads. This story has one core.",
    "source": "Prof study notes, W8 p.2",
    "example": "A finished process is not a candidate for the next turn.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w8-order-s013",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "order",
    "prompt": "tree is not on the machine, and id -u is not 0. Put the notes' install in order.",
    "items": [
      "sudo apt update",
      "apt show tree",
      "sudo apt install tree",
      "tree --version"
    ],
    "rule": "Refresh metadata, inspect, install, then prove the command launches.",
    "why": "apt update does not install. tree --version does not install.",
    "source": "Prof study notes, W8 p.3",
    "example": "If id -u prints 0, omit sudo and keep this order.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w8-order-s014",
    "subtopic": "packages"
  },
  {
    "week": "w8",
    "topic": "paths",
    "type": "order",
    "prompt": "The student is about to delete the practice notes.txt with rm -i. Put the safe story in order.",
    "items": [
      "Print the current directory with pwd",
      "List the target so the exact name is visible",
      "Run rm -i and read the question it asks",
      "Confirm the file is gone, knowing regular rm has no desktop recycle bin"
    ],
    "rule": "You name the exact file before a delete that cannot be undone from a recycle bin.",
    "why": "cp would be the wrong command here. cp leaves the source in place.",
    "source": "Prof study notes, W8 p.3",
    "example": "A second cp onto the same destination can overwrite that destination. Inspect first.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w8-order-s015",
    "subtopic": "paths"
  },
  {
    "week": "w8",
    "topic": "os-services",
    "type": "match",
    "prompt": "The editor is mid-request for notes.txt. Match the symptom to the failed check.",
    "pairs": [
      [
        "The name is correct and the reply is permission denied",
        "The access check refused this user"
      ],
      [
        "The path is interpreted and no file has that name",
        "A missing file, before any bytes are read"
      ],
      [
        "Permission passed and the disk is unplugged",
        "A disconnected device"
      ],
      [
        "The contents appear in the editor",
        "Every check passed and the driver retrieved the data"
      ]
    ],
    "rule": "Three failures stop the return. One success completes it.",
    "why": "The scheduler is not one of these four outcomes.",
    "source": "Prof study notes, W8 p.2",
    "example": "Retyping a correct path does not fix permission denied.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w8-match-s016",
    "subtopic": "os-services"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "match",
    "prompt": "Match the moment to the word in the editor and music-player story.",
    "pairs": [
      [
        "The editor is installed and not running",
        "A program"
      ],
      [
        "The editor has been launched once",
        "A process, with its own address space"
      ],
      [
        "The editor is paused for the next key",
        "Waiting, so it need not hold the CPU"
      ],
      [
        "The music player is ready for a turn",
        "Runnable, so the scheduler may choose it"
      ]
    ],
    "rule": "Stored instructions, one running instance, waiting, and runnable are four different states.",
    "why": "A driver is not a process state.",
    "source": "Prof study notes, W8 p.2",
    "example": "Launching the editor a second time usually adds a second process.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w8-match-s017",
    "subtopic": "processes"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "match",
    "prompt": "Match the command in the tree story to what it does.",
    "pairs": [
      [
        "sudo apt update",
        "Refreshes package metadata and does not install tree"
      ],
      [
        "apt show tree",
        "Displays information about the package"
      ],
      [
        "sudo apt install tree",
        "Installs the named package"
      ],
      [
        "tree --version",
        "Shows that the command launches"
      ]
    ],
    "rule": "Refresh, inspect, install, and verify are four steps.",
    "why": "cp is not a package command. id -u only tells you whether sudo is required.",
    "source": "Prof study notes, W8 p.3",
    "example": "WinGet's refresh on Windows is winget source update, not apt update.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w8-match-s018",
    "subtopic": "packages"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "A student wants the Saturday welcome desk, 10 to 11. Four volunteers are already on a shift whose capacity is 6. What is the human goal, as he separated it from the rule?",
    "options": [
      "Reserve a place if the shift has room",
      "Keep the volunteer count under or equal to capacity",
      "Choose JavaScript because the page has a button",
      "Average the sensor readings"
    ],
    "answer": "Reserve a place if the shift has room",
    "rule": "The human goal is the user's aim. The program rule is the check that protects the count.",
    "why": "availableSpots() on this shift is 2, so the human goal can still be met.",
    "source": "Lecture Nov 13",
    "example": "Favourite music is not part of either the goal or the rule.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w9-mcq-s019",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "S24 has capacity 6 and 4 volunteers. Two more students are accepted. A fifth new student then submits. What must the stored count be?",
    "options": [
      "6. The extra sign-up is refused",
      "7, because the click arrived",
      "4, because later sign-ups are ignored entirely",
      "2, which is the old number of open places"
    ],
    "answer": "6. The extra sign-up is refused",
    "rule": "Two accepted sign-ups fill a shift that had 2 places. A further sign-up leaves the count at capacity.",
    "why": "The invariant is volunteer count less than or equal to capacity.",
    "source": "Prof study notes, W9 p.5",
    "example": "availableSpots() was 2 before those two sign-ups.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w9-mcq-s020",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "The sign-up form also asks for favourite music. The only rule is whether the shift has room. Abstraction says to:",
    "options": [
      "Leave the music out of the Shift model",
      "Store it as the invariant",
      "Use it instead of capacity",
      "Treat the button as the domain object"
    ],
    "answer": "Leave the music out of the Shift model",
    "rule": "Abstraction keeps the details the task uses. Capacity matters. Favourite music does not.",
    "why": "A screen or a button is a weaker domain object than the Shift whose state enforces the rule.",
    "source": "Prof study notes, W9 p.5",
    "example": "The sensor's casing colour is the same kind of unused detail in the CSV task.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w9-mcq-s021",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "The shift page must react when the student clicks Sign up and then change the number of open places. Which fit do the notes give that part?",
    "options": [
      "JavaScript",
      "Python, because a click is a CSV row",
      "Swift, because the page is in a browser",
      "C#, because the count is an integer"
    ],
    "answer": "JavaScript",
    "rule": "Browser interaction that responds to events and updates the page is the JavaScript fit.",
    "why": "HTML would be the structure of that page. CSS would be the presentation.",
    "source": "Prof study notes, W9 p.4",
    "example": "A local CSV summary of the same volunteers would be the Python fit instead.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w9-mcq-s022",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "The same club later wants a script on one computer that reads a volunteer CSV and writes a summary. The notes' primary fit is:",
    "options": [
      "Python",
      "JavaScript, because a file is an event",
      "Swift, because the file is on a phone",
      "SQL, because the script has a loop"
    ],
    "answer": "Python",
    "rule": "Local CSV processing is the Python example: read the file and repeat the workflow.",
    "why": "The language still has to be tied to where that part runs. This part is not the browser.",
    "source": "Prof study notes, W9 p.4",
    "example": "A native iPhone version of the sign-up would be the Swift fit.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w9-mcq-s023",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "mcq",
    "prompt": "The welcome desk is a Windows desktop kiosk, not a web page. Which primary fit do the notes name?",
    "options": [
      "C#, using the .NET desktop ecosystem",
      "JavaScript, because every kiosk is a browser",
      "Python, because a kiosk reads CSV files",
      "Swift, because Windows is an Apple platform"
    ],
    "answer": "C#, using the .NET desktop ecosystem",
    "rule": "The Windows desktop kiosk is the C# example.",
    "why": "These fits are for the stated part. They are not universal rules.",
    "source": "Prof study notes, W9 p.4",
    "example": "The browser version of the same desk would point back to JavaScript.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w9-mcq-s024",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "mcq",
    "prompt": "The CSV summary is written as one function after another: open the file, drop bad rows, average, save. Which paradigm is that organization?",
    "options": [
      "Procedural",
      "Declarative",
      "A class with no methods",
      "Functional, because the file is unchanged by definition"
    ],
    "answer": "Procedural",
    "rule": "A sequence of operations and reusable functions is the procedural picture.",
    "why": "A SQL query that only names the wanted rows would be declarative.",
    "source": "Prof study notes, W9 p.5",
    "example": "The Shift, with state and availableSpots(), is the object-oriented picture of the same week.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w9-mcq-s025",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "mcq",
    "prompt": "Someone writes a SQL query that asks for each sensor's monthly average and does not spell out the loop. The notes call that:",
    "options": [
      "Declarative",
      "Procedural, because SQL runs on a CPU",
      "Object-oriented, because a table is a class",
      "A quality requirement"
    ],
    "answer": "Declarative",
    "rule": "Declarative code states the wanted result rather than every control step.",
    "why": "The file-processing functions are the contrasting procedural example.",
    "source": "Prof study notes, W9 p.5",
    "example": "One language can still support more than one paradigm. The organization decides.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w9-mcq-s026",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "mcq",
    "prompt": "One sensor's rows are 6, blank, −3, and 18. The notes' monthly average uses:",
    "options": [
      "6 and 18 only, so the average is 12",
      "All four numbers, treating blank and −3 as zero, so the average is 6",
      "18 only",
      "6, −3, and 18, so the average is 7"
    ],
    "answer": "6 and 18 only, so the average is 12",
    "rule": "Missing and negative readings are rejected. They are not counted as zero.",
    "why": "Another sensor's rows stay in a separate group.",
    "source": "Prof study notes, W9 p.5",
    "example": "The Shift's favourite-music rule is the same idea: drop what the task does not use.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w9-mcq-s027",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "mcq",
    "prompt": "The student says “let people sign up” and stops. The notes say that request still needs:",
    "options": [
      "Design decisions, such as the capacity rule and the data to store",
      "No further work, because the sentence is already source code",
      "A printer driver",
      "The storyboard"
    ],
    "answer": "Design decisions, such as the capacity rule and the data to store",
    "rule": "A natural-language request still needs design decisions.",
    "why": "The design here includes the rule that checks capacity before adding a volunteer.",
    "source": "Prof study notes, W9 p.4",
    "example": "Source code comes after that design, in a language chosen for where the part runs.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w9-mcq-s028",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "lang-concepts",
    "type": "mcq",
    "prompt": "He said a street-by-street route from Toronto to Guelph was hard to reuse, and “go west” was not. In the sign-up app, which detail is the street-name kind of detail?",
    "options": [
      "Favourite music",
      "Capacity",
      "The volunteer count",
      "availableSpots()"
    ],
    "answer": "Favourite music",
    "rule": "Abstraction hides detail the problem does not need, so the useful part can be reused.",
    "why": "Capacity and the count are the direction: they decide every sign-up.",
    "source": "Lecture Nov 13",
    "example": "“Go west” was reusable from more than one starting point. The named streets were not.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w9-mcq-s029",
    "subtopic": "lang-concepts"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "order",
    "prompt": "S24 starts with capacity 6 and 4 volunteers. Put the sign-up story in order.",
    "items": [
      "availableSpots() is 2",
      "Two students are accepted and the shift is full",
      "Another student submits",
      "The count stays 6"
    ],
    "rule": "Open places are filled first. The invariant then refuses the extra person.",
    "why": "The human goal was to reserve a place if there was room. There is no longer room.",
    "source": "Prof study notes, W9 p.5",
    "example": "Favourite music never enters this sequence.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w9-order-s030",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "order",
    "prompt": "A campus tool needs four parts. Put each part with the fit the notes give it, in this order: page structure, click handling, a local CSV summary, a native iPhone screen.",
    "items": [
      "HTML for the page structure",
      "JavaScript for the click and the update",
      "Python for the local CSV summary",
      "Swift for the native iPhone screen"
    ],
    "rule": "Each fit follows where that part runs and what it has to do.",
    "why": "CSS would be the presentation, which this four-step list does not ask for.",
    "source": "Prof study notes, W9 p.4",
    "example": "C# would replace Swift if the screen were a Windows desktop kiosk.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w9-order-s031",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "order",
    "prompt": "Put the sensor month in the order the notes describe.",
    "items": [
      "Read rows of sensor id, date, and reading",
      "Reject the blank and the negative reading",
      "Average the accepted readings for that sensor-month",
      "Keep a different sensor-month in its own result"
    ],
    "rule": "Bad readings leave before the average. Groups are not mixed.",
    "why": "6 and 18 average to 12. Blank and −3 are not zeros.",
    "source": "Prof study notes, W9 p.5",
    "example": "A SQL statement of the same average would be declarative rather than a sequence of functions.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w9-order-s032",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "order",
    "prompt": "The club has one sign-up app. Put these four organizations in the order the notes introduce the ideas: the Shift, the file functions, the SQL average, a function that returns a new total without changing the stored count.",
    "items": [
      "Object-oriented: Shift holds the count and availableSpots()",
      "Procedural: a sequence of file functions",
      "Declarative: a SQL query names the average",
      "Functional: a function returns a new value and leaves the original count alone"
    ],
    "rule": "The paradigm is the organization, not the product name.",
    "why": "One language can hold more than one of these.",
    "source": "Prof study notes, W9 p.5",
    "example": "Functional here means transforming a value and often avoiding a change to the original data.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w9-order-s033",
    "subtopic": "paradigms"
  },
  {
    "week": "w9",
    "topic": "domain-objects",
    "type": "match",
    "prompt": "Match the sign-up piece to the role in S24.",
    "pairs": [
      [
        "Shift",
        "The class"
      ],
      [
        "S24 with capacity 6 and 4 volunteers",
        "One object"
      ],
      [
        "availableSpots() returning 2",
        "A method using that object's state"
      ],
      [
        "Volunteer count stays at or below 6",
        "The invariant"
      ]
    ],
    "rule": "Kind, instance, behaviour, and the rule that must stay true are different.",
    "why": "Favourite music is not a fifth role in this model.",
    "source": "Prof study notes, W9 p.5",
    "example": "Two further accepted sign-ups make availableSpots() return 0.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w9-match-s034",
    "subtopic": "domain-objects"
  },
  {
    "week": "w9",
    "topic": "lang-choice",
    "type": "match",
    "prompt": "Match the part of the campus tool to the primary fit.",
    "pairs": [
      [
        "The button updates the open-place count in the browser",
        "JavaScript"
      ],
      [
        "A script on one computer reads a CSV and writes a summary",
        "Python"
      ],
      [
        "A Windows desktop kiosk",
        "C#"
      ],
      [
        "A native iPhone app",
        "Swift"
      ]
    ],
    "rule": "The fit follows the platform of that part.",
    "why": "HTML is the page structure, not one of these four jobs.",
    "source": "Prof study notes, W9 p.4",
    "example": "A complete product may still use more than one of these languages.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w9-match-s035",
    "subtopic": "lang-choice"
  },
  {
    "week": "w9",
    "topic": "paradigms",
    "type": "match",
    "prompt": "Match the sentence from the week's examples to the paradigm.",
    "pairs": [
      [
        "Shift stores the count and exposes availableSpots()",
        "Object-oriented"
      ],
      [
        "Open the file, drop bad rows, average, save",
        "Procedural"
      ],
      [
        "A SQL query asks for the monthly average",
        "Declarative"
      ],
      [
        "A function returns a new total and does not change the stored count",
        "Functional"
      ]
    ],
    "rule": "Look at how the solution is organized.",
    "why": "The language name alone does not decide, because one language can support several of these.",
    "source": "Prof study notes, W9 p.5",
    "example": "The human goal, reserve a place, is not a paradigm.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w9-match-s036",
    "subtopic": "paradigms"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "A student cannot tell which loaner laptops are free before travelling to campus. In his loan-app story, that sentence is:",
    "options": [
      "The problem",
      "The pull request",
      "The Definition of Done",
      "The retrospective"
    ],
    "answer": "The problem",
    "rule": "Problem identification names who is stuck and what outcome matters.",
    "why": "The functional requirement is the later sentence: the student can see which laptops are free.",
    "source": "Lecture Nov 20",
    "example": "Staff confirmation can be a later slice. It is not this sentence.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-mcq-s037",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "mcq",
    "prompt": "The loan page must show Unavailable and block the request when stock is zero. Which sentence is the acceptance criterion?",
    "options": [
      "Given stock is 0, when the page opens, then the request is blocked",
      "As a student, I want to see available laptops so I can choose one",
      "The screens should be accessible",
      "Merge the branch"
    ],
    "answer": "Given stock is 0, when the page opens, then the request is blocked",
    "rule": "The criterion is the checkable condition. The As-a sentence is the user story.",
    "why": "Accessible screens are a quality requirement, not this behaviour check.",
    "source": "Prof study notes, W10 p.6",
    "example": "A rejection must not pretend the stock changed.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-mcq-s038",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "mcq",
    "prompt": "The loan app must keep student data protected, and the student must be able to request an available laptop. Which is the quality requirement?",
    "options": [
      "Student data stays protected",
      "The student can request an available laptop",
      "As a student, I want a laptop",
      "The Issue is open"
    ],
    "answer": "Student data stays protected",
    "rule": "A quality requirement constrains how well. A functional requirement is observable behaviour.",
    "why": "Both still need a check.",
    "source": "Prof study notes, W10 p.6",
    "example": "Accessible screens are the other quality example on that slide.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-mcq-s039",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "Two laptop spreadsheets disagree. He and the notes say to do what before designing a new record?",
    "options": [
      "Find which existing record is authoritative, and how it is updated",
      "Open a pull request",
      "Publish the whole app once",
      "Skip analysis because Agile has no analysis"
    ],
    "answer": "Find which existing record is authoritative, and how it is updated",
    "rule": "Analysis discovers what already exists. Design chooses a structure after that.",
    "why": "Both waterfall and Agile still need that design.",
    "source": "Prof study notes, W10 p.6",
    "example": "Implementation is the build that follows the design.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-mcq-s040",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "The team already knows the full loan rules and can wait until every screen is finished. He said that situation is:",
    "options": [
      "Waterfall: build the functions, the forms, and the database, then publish once",
      "Agile: ship the stock page this week because the information is missing",
      "A pull request",
      "A retrospective"
    ],
    "answer": "Waterfall: build the functions, the forms, and the database, then publish once",
    "rule": "Waterfall publishes once, when you have the information and you can wait.",
    "why": "The truck and the sedan were his picture that the two approaches have different uses.",
    "source": "Lecture Nov 20",
    "example": "Agile is the other case: you do not yet know enough, so you finish a usable part.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-mcq-s041",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "The team does not yet know how staff will confirm a loan. He told them to finish “students can see stock” first. That first slice is:",
    "options": [
      "An Agile increment",
      "A waterfall release of the whole app",
      "The Definition of Done for every later feature",
      "A commit"
    ],
    "answer": "An Agile increment",
    "rule": "Each iteration finishes a usable part. Seeing stock is the first one he named.",
    "why": "The request is the next slice. Staff confirmation is the one after that.",
    "source": "Lecture Nov 20",
    "example": "Requirements, design, test, and release still happen, on that slice rather than once for everything.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-mcq-s042",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "During the loan sprint the inventory feed goes down. Who helps with that impediment?",
    "options": [
      "The Scrum Master",
      "The Product Owner, by rewriting the form",
      "The pull-request author, by approving it",
      "The scheduler"
    ],
    "answer": "The Scrum Master",
    "rule": "The Scrum Master helps Scrum work and addresses impediments.",
    "why": "A new feature's priority belongs to the Product Owner. How the form is built belongs to the Developers.",
    "source": "Prof study notes, W10 p.7",
    "example": "Make the blocker visible. Do not call the feature Done while the check fails.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-mcq-s043",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "A student tries the stock page and says the label is confusing. Which event is that feedback for?",
    "options": [
      "The Sprint Review",
      "The Daily Scrum, because a label is a blocker",
      "The Retrospective, because the label is teamwork",
      "The merge, because a label is a commit"
    ],
    "answer": "The Sprint Review",
    "rule": "The Review inspects the increment with stakeholders.",
    "why": "The Retrospective would be the team deciding to ask for review earlier next time.",
    "source": "Prof study notes, W10 p.7",
    "example": "The Daily Scrum inspects progress toward the Sprint Goal during the sprint.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-mcq-s044",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "mcq",
    "prompt": "The loan stock page is on a branch. The author opens a pull request and approves it. What rule did that break?",
    "options": [
      "The author cannot approve their own pull request",
      "A branch is not allowed for a new feature",
      "Opening a pull request already means Done",
      "GitHub replaces the Product Owner"
    ],
    "answer": "The author cannot approve their own pull request",
    "rule": "The pull request is the review before the merge. The author is not the reviewer of their own change.",
    "why": "Opening the pull request does not mean the work is approved or Done.",
    "source": "Software engineering study notes, section 7",
    "example": "Done still needs the acceptance criteria and the Definition of Done.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-mcq-s045",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "mcq",
    "prompt": "The stock-page pull request is merged. The Project card does not move. What do the notes say to do?",
    "options": [
      "Check the board yourself. A merge does not move every card",
      "Treat the card as Done because the merge succeeded",
      "Delete the acceptance criterion",
      "Reinstall apt"
    ],
    "answer": "Check the board yourself. A merge does not move every card",
    "rule": "Merging combines the change. It does not guarantee that every Project card moves to Done.",
    "why": "Done is the acceptance criteria plus the Definition of Done.",
    "source": "Prof study notes, W10 p.7",
    "example": "He also said GitHub is a tool, not a formal Scrum requirement.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-mcq-s046",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "mcq",
    "prompt": "Version 2 of the loan app runs for a day and crashes. Version 1 worked. He said the team can:",
    "options": [
      "Return to version 1, because the versions were kept, and then fix version 2",
      "Delete version 1, because version 2 is newer",
      "Call version 2 Done",
      "Skip the pull request on the fix"
    ],
    "answer": "Return to version 1, because the versions were kept, and then fix version 2",
    "rule": "He called that versioning. GitHub is the tool he named for keeping the versions.",
    "why": "A branch is how you try the fix without editing the working version in place.",
    "source": "Lecture Nov 20",
    "example": "Going back is not the same as marking the crashed version Done.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-mcq-s047",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "mcq",
    "prompt": "A workshop in the same notes is fully booked. Another student registers. The criterion says the count is unchanged. Why is the unchanged count part of the test?",
    "options": [
      "A rejection must not pretend the booking grew",
      "The count is a colour constraint",
      "The sentence is a commit message",
      "The sentence chooses waterfall"
    ],
    "answer": "A rejection must not pretend the booking grew",
    "rule": "The criterion states the observable result, including what must not change.",
    "why": "The zero-stock laptop page is the same shape.",
    "source": "Prof study notes, W10 p.6",
    "example": "The user story would still be the wish to register. This sentence is the check.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-mcq-s048",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "mcq",
    "prompt": "The Product Owner wants students to see stock before they can request a laptop. Developers want to build the request form first. Who sets that order?",
    "options": [
      "The Product Owner",
      "The Developers, because they build the increment",
      "The Scrum Master, because order is an impediment",
      "Whoever merges the pull request"
    ],
    "answer": "The Product Owner",
    "rule": "The Product Owner orders the Product Backlog to maximize value.",
    "why": "Developers decide how to build the selected work.",
    "source": "Prof study notes, W10 p.7",
    "example": "The Sprint Backlog is the goal, the selected items, and the plan for this sprint only.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-mcq-s049",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "mcq",
    "prompt": "The pilot is in students' hands. A saved laptop shows as free. Which lifecycle activity is the fix?",
    "options": [
      "Maintenance, and the correction is retested",
      "Problem identification, as if the app had never shipped",
      "A new waterfall of every feature",
      "Deleting the Definition of Done"
    ],
    "answer": "Maintenance, and the correction is retested",
    "rule": "Maintenance is the care after release, including fixes.",
    "why": "Record the bug and test the correction. Do not skip the check because the pilot already shipped.",
    "source": "Software engineering study notes, section 2",
    "example": "He ended the lifecycle story by asking users what still fails.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-mcq-s050",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "order",
    "prompt": "The team does not yet know the staff rules. Put his Agile loan story in order.",
    "items": [
      "Ship a slice where a student can see which laptops are free",
      "Next slice: the student can request an available laptop",
      "Next slice: staff confirm, and errors are clearer",
      "Use what users say to choose the work after that"
    ],
    "rule": "Each slice is usable. Feedback then changes what is next.",
    "why": "Waterfall would hold the release until the whole set was finished, if the information was already known.",
    "source": "Lecture Nov 20",
    "example": "Design, test, and release still happen on each slice.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-order-s051",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "order",
    "prompt": "Put a zero-stock laptop through to Done.",
    "items": [
      "Write the behaviour: the student sees availability",
      "Write Given stock is 0, When the page opens, Then the request is blocked",
      "Test that criterion",
      "Call it Done only when that check and the Definition of Done pass"
    ],
    "rule": "The criterion is the check. Done uses the check.",
    "why": "A branch is not the criterion, and an open pull request is not Done.",
    "source": "Prof study notes, W10 p.6",
    "example": "Protected student data would be a separate quality check.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-order-s052",
    "subtopic": "requirements"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "order",
    "prompt": "Put the stock-page change through GitHub in his order.",
    "items": [
      "Keep the current loan feature and do the new work on a branch",
      "Open a pull request so someone other than the author can review it",
      "Merge after that review",
      "Check the board, because the merge may not have moved the card to Done"
    ],
    "rule": "The branch isolates the new work. The review comes before the merge. Done is checked after.",
    "why": "The author cannot approve the pull request.",
    "source": "Lecture Nov 25",
    "example": "GitHub remains a tool. It does not replace the Product Owner.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-order-s053",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "order",
    "prompt": "Put one loan sprint's accountabilities in order.",
    "items": [
      "The Product Owner puts “students can see stock” ahead of later requests",
      "Planning selects that work and how to build it",
      "Developers build the increment",
      "The Review shows the page to the people who will use it"
    ],
    "rule": "Value and order come before the build. The Review looks at the result.",
    "why": "A down inventory feed during the build is the Scrum Master's impediment.",
    "source": "Lecture Nov 20",
    "example": "The Retrospective, after the Review, would look at how the team worked.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-order-s054",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "sdlc",
    "type": "match",
    "prompt": "Match the loan moment to the activity.",
    "pairs": [
      [
        "Students cannot see free laptops before they travel",
        "Problem"
      ],
      [
        "The page must show stock and block a request when stock is 0",
        "Requirement"
      ],
      [
        "The team decides the records only after finding the authoritative spreadsheet",
        "Design, after analysis"
      ],
      [
        "A wrong “free” label is fixed after the pilot",
        "Maintenance"
      ]
    ],
    "rule": "The stuck user, the required behaviour, the chosen records, and the later fix are different.",
    "why": "A pull request is not one of these four activities.",
    "source": "Prof study notes, W10 p.6",
    "example": "Testing asks whether the behaviour meets the criterion. Deployment is how a tested version reaches users.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-match-s055",
    "subtopic": "sdlc"
  },
  {
    "week": "w10",
    "topic": "scrum",
    "type": "match",
    "prompt": "Match the loan decision to the accountability or event.",
    "pairs": [
      [
        "Stock is more important than staff confirmation this sprint",
        "Product Owner"
      ],
      [
        "The inventory feed is down",
        "Scrum Master"
      ],
      [
        "How the form is built",
        "Developers"
      ],
      [
        "A student finds a confusing label on the working page",
        "Sprint Review"
      ]
    ],
    "rule": "Order, impediment, implementation, and product feedback are different.",
    "why": "The Retrospective would be a decision about how the team works, such as asking for review earlier.",
    "source": "Prof study notes, W10 p.7",
    "example": "The Sprint Backlog holds the goal, the selected items, and the plan.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-match-s056",
    "subtopic": "scrum"
  },
  {
    "week": "w10",
    "topic": "github",
    "type": "match",
    "prompt": "Match the loan-app GitHub moment to what it means.",
    "pairs": [
      [
        "A branch for the stock page",
        "The current feature stays while the new work is tried"
      ],
      [
        "The pull request",
        "Review and tests before a merge"
      ],
      [
        "The author clicks Approve",
        "Not allowed"
      ],
      [
        "The merge succeeded and the card did not move",
        "Look at the board. Done is not automatic"
      ]
    ],
    "rule": "Isolation, review, a forbidden self-approval, and the board check are four different facts.",
    "why": "GitHub is still not a Scrum role.",
    "source": "Lecture Nov 25",
    "example": "Version 2 crashing is why he wanted the older version kept.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-match-s057",
    "subtopic": "github"
  },
  {
    "week": "w10",
    "topic": "requirements",
    "type": "match",
    "prompt": "Match each loan-app sentence to the kind of requirement language it is.",
    "pairs": [
      [
        "As a student, I want to see available laptops so I can choose one",
        "User story"
      ],
      [
        "Given stock is 0, when the page opens, then the request is blocked",
        "Acceptance criterion"
      ],
      [
        "A student can request an available laptop",
        "Functional requirement"
      ],
      [
        "Student data stays protected",
        "Quality requirement"
      ]
    ],
    "rule": "The story, the check, the behaviour, and the constraint are different sentences.",
    "why": "The workshop example is the same shape: a full class rejects the next student and the count stays put.",
    "source": "Prof study notes, W10 p.6",
    "example": "Done uses the criterion. It is not a fifth kind of requirement.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w10-match-s058",
    "subtopic": "requirements"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "Dave opens the charger app, sees C12, and presses submit. He said the requirement is which part of that story?",
    "options": [
      "What Dave should observe",
      "The Python syntax of loanOut()",
      "The order of the if statements",
      "The Project column"
    ],
    "answer": "What Dave should observe",
    "rule": "A requirement describes what the user should observe.",
    "why": "The algorithm is the ordered decision that produces that observation.",
    "source": "Lecture Nov 27",
    "example": "Seeing an approval only when C12 is available and charged enough is the observable result.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-mcq-s059",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "The charger rule is written as steps with no Python syntax: find C12, test Available and the battery, then update. He called that writing:",
    "options": [
      "Pseudocode, which does not run",
      "A passing test",
      "The requirement, because the user can read it",
      "A commit"
    ],
    "answer": "Pseudocode, which does not run",
    "rule": "Pseudocode describes the logic without one language's syntax.",
    "why": "Source code is what implements the plan and what a test can execute.",
    "source": "Lecture Nov 27",
    "example": "The algorithm is those ordered decisions. The requirement is what Dave should see.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-mcq-s060",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "C12 is Available at 80%. Dave's request is approved. What is stored, and when is it due?",
    "options": [
      "A loan exists, C12 is On Loan, and the due time is two hours after the start",
      "C12 stays Available and no loan is stored",
      "A loan exists and C12 stays Available",
      "The battery is set to 50% and no loan is stored"
    ],
    "answer": "A loan exists, C12 is On Loan, and the due time is two hours after the start",
    "rule": "Success creates the loan and marks the charger On Loan together.",
    "why": "A rejection would have stored neither change.",
    "source": "OOP study notes, section 3",
    "example": "The museum success creates a LendingRecord and sets In Use. Do not mix the two results.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-mcq-s061",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "C14 is Available at exactly 50%. Dave submits. What happens?",
    "options": [
      "Approve. At least 50% includes 50",
      "Reject. 50% is below the rule",
      "Approve, but leave C14 Available",
      "Reject, because 50% is the museum rule"
    ],
    "answer": "Approve. At least 50% includes 50",
    "rule": "The word at least includes the boundary.",
    "why": "49% on an available charger is the rejection.",
    "source": "OOP lecture, slides 14 and 19",
    "example": "The museum boundary is 60%, not 50%.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-mcq-s062",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "C12 is Available at 49%. Dave submits. What is stored afterward?",
    "options": [
      "No loan, and the status stays Available",
      "A loan, because 49 is close to 50",
      "No loan, and the status becomes On Loan",
      "A loan, and the battery is raised to 50"
    ],
    "answer": "No loan, and the status stays Available",
    "rule": "A failed condition changes nothing stored.",
    "why": "At least 50% does not include 49.",
    "source": "OOP study notes, section 6",
    "example": "Write that expected result before you run the test.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-mcq-s063",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "C12 is On Loan at 80%. A second student submits. Which condition fails?",
    "options": [
      "Availability. The charge does not override an active loan",
      "The charge, because 80% is too high",
      "The past history, which must be deleted",
      "The price"
    ],
    "answer": "Availability. The charge does not override an active loan",
    "rule": "One charger cannot have two active loans.",
    "why": "A rejection changes neither the loan records nor the status.",
    "source": "Prof study notes, W11 p.8",
    "example": "If no loan is active and the charger is Available at 80%, the charge rule passes.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-mcq-s064",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "loanOut() sets C12 to On Loan and never looks at Available or the battery. Which idea failed?",
    "options": [
      "Encapsulation",
      "Abstraction of the sticker",
      "The Sprint Review",
      "Texture filtering"
    ],
    "answer": "Encapsulation",
    "rule": "Encapsulation keeps the rule with the state it protects.",
    "why": "Abstraction is the separate choice to omit the sticker unless a requirement uses it.",
    "source": "Prof study notes, W11 p.9",
    "example": "The loan object stores the charger id. It does not replace this check.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-mcq-s065",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "isReady() passes for C12 at 80%, but the loan is stored while C12 stays Available. Which further test does the story need?",
    "options": [
      "An integration test that the loan and On Loan happen together",
      "Another call of isReady() only",
      "A storyboard",
      "apt install"
    ],
    "answer": "An integration test that the loan and On Loan happen together",
    "rule": "A unit test sees one method. An integration test sees the cooperating parts.",
    "why": "Success is both changes, or neither.",
    "source": "Prof study notes, W11 p.9",
    "example": "Passing the unit test is evidence for that method, not for the paired update.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-mcq-s066",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "The charger test fails. The student edits the expected result so it matches the bug. What has been hidden?",
    "options": [
      "The defect",
      "The class name",
      "The sprint goal",
      "The storyboard"
    ],
    "answer": "The defect",
    "rule": "A defect is a mismatch with the requirement. Moving the expected result erases the mismatch.",
    "why": "Write the expected result before the run.",
    "source": "Prof study notes, W11 p.9",
    "example": "After a real repair, repeat the original case. That rerun is the regression test.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-mcq-s067",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "Guide M8 is available at 59%. This is the museum rule, not the charger rule. What happens?",
    "options": [
      "Reject. No LendingRecord, and M8 stays available",
      "Approve, because 59 is close to 60",
      "Approve, using the charger rule of 50%",
      "Reject, and set M8 to In Use anyway"
    ],
    "answer": "Reject. No LendingRecord, and M8 stays available",
    "rule": "The museum threshold is at least 60%. A failure changes nothing stored.",
    "why": "60% on an available guide can approve. 50% is the charger number.",
    "source": "Prof study notes, W11 p.8",
    "example": "In Use at a high charge would fail for availability, which is a different condition.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-mcq-s068",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "mcq",
    "prompt": "M8 is available at 60%, and every other condition holds. What is stored?",
    "options": [
      "A LendingRecord, and M8 is In Use",
      "Nothing, because 60% is only the boundary",
      "A charger loan due in two hours",
      "A LendingRecord, and M8 stays available"
    ],
    "answer": "A LendingRecord, and M8 is In Use",
    "rule": "At least 60% includes 60 when the guide is available.",
    "why": "The two updates happen together.",
    "source": "Prof study notes, W11 p.8",
    "example": "Do not create a two-hour charger loan for a museum guide.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-mcq-s069",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "mcq",
    "prompt": "The cart checked the folders when the line was added. Before checkout, someone else buys the last folder. Checkout must:",
    "options": [
      "Fail the whole cart, with no order and no stock change",
      "Trust the earlier check",
      "Order the other lines",
      "Let stock go negative"
    ],
    "answer": "Fail the whole cart, with no order and no stock change",
    "rule": "Adding a line does not reserve stock. Checkout is all-or-nothing.",
    "why": "The stationery request uses the same rule at completion.",
    "source": "OOP study notes, section 7",
    "example": "A successful checkout stores the price at that later moment.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-mcq-s070",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "mcq",
    "prompt": "Three folders were bought at CAD 4. The catalogue later shows CAD 5. What does the completed purchase show?",
    "options": [
      "CAD 4 each, CAD 12 in total",
      "CAD 5 each, because the catalogue is the historical record",
      "CAD 4 on the catalogue and CAD 5 on the purchase",
      "No price, because payment is in scope and missing"
    ],
    "answer": "CAD 4 each, CAD 12 in total",
    "rule": "The purchase keeps the unit price at completion.",
    "why": "SupplyItem may show the new current price. PurchaseEntry does not follow it.",
    "source": "Prof study notes, W11 p.10",
    "example": "Payment and delivery are out of scope. Do not invent a shipping rule.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-mcq-s071",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "mcq",
    "prompt": "He described himself as an object: name, PhD, and courses taught were state. Which of these did he call a method?",
    "options": [
      "Conduct office hours",
      "The name El Sayed",
      "The degree PhD",
      "The course title"
    ],
    "answer": "Conduct office hours",
    "rule": "State is information. A method is something the object can do.",
    "why": "Teach and grade were the other methods he named.",
    "source": "Lecture Nov 27",
    "example": "Dave's email would be state on a student object, not a method.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-mcq-s072",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "mcq",
    "prompt": "You hold the guide available and try 59, then 60, then a high charge. Then you set it In Use at that high charge. Why is the last case its own case?",
    "options": [
      "So a failure is blamed on availability, not on the charge",
      "Because a high charge is illegal",
      "Because integration tests cannot use a high charge",
      "Because the first three already proved every rule"
    ],
    "answer": "So a failure is blamed on availability, not on the charge",
    "rule": "Change one condition at a time.",
    "why": "59, 60, and a high value are the charge boundary. In Use is the other condition.",
    "source": "Prof study notes, W11 p.8",
    "example": "A failed case changes nothing stored.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-mcq-s073",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "order",
    "prompt": "Put Dave's approved loan of C12 in the safe order.",
    "items": [
      "The requirement says he should see an approval only if C12 is available and at least 50%",
      "The algorithm checks Available and the battery before any write",
      "Pseudocode records that order without Python syntax",
      "Source code implements it, and a test compares the observed result with the requirement"
    ],
    "rule": "What he should see comes first. The checks come before the write. The test uses the requirement.",
    "why": "Pseudocode does not run, so it cannot be the test.",
    "source": "Lecture Nov 27",
    "example": "C12 Available at 80% is the case that should store a loan and On Loan together.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-order-s074",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "order",
    "prompt": "C12 is Available at 49%. Put the trace in order.",
    "items": [
      "Record the start: Available, 49%",
      "The at-least-50% check fails",
      "Do not create a loan",
      "Leave the status Available"
    ],
    "rule": "A failed condition stops before any stored change.",
    "why": "50% with the same availability would pass and then update both.",
    "source": "OOP study notes, section 6",
    "example": "On Loan at 80% would fail a different condition and still change nothing.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-order-s075",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "order",
    "prompt": "Put the CAD 4 folder purchase in order.",
    "items": [
      "The line is added. Stock is checked and not reserved",
      "Completion checks every line again",
      "All lines pass, so the purchase records CAD 4 and stock falls together",
      "The catalogue later becomes CAD 5 and the purchase still shows CAD 4"
    ],
    "rule": "The historical price is written at completion and is not rewritten by the catalogue.",
    "why": "One failed line would have stopped both the purchase and the stock change.",
    "source": "Prof study notes, W11 p.10",
    "example": "3 times 4 is 12.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-order-s076",
    "subtopic": "history-price"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "order",
    "prompt": "The loan record was stored while C12 stayed Available. Put the repair evidence in order.",
    "items": [
      "The expected result was already written: loan and On Loan together",
      "The run shows only the loan, so this is a defect against the requirement",
      "Repair the paired update",
      "Run that same case again"
    ],
    "rule": "The expected result comes first, or the defect is not visible.",
    "why": "The rerun is regression evidence for that case only.",
    "source": "Prof study notes, W11 p.9",
    "example": "Changing the expected result to match the bug would hide the defect.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-order-s077",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "match",
    "prompt": "Match the charger Dave submits to the stored result.",
    "pairs": [
      [
        "Available at 80%",
        "A loan exists and the status is On Loan"
      ],
      [
        "Available at 50%",
        "Also approved, because at least 50% includes the boundary"
      ],
      [
        "Available at 49%",
        "No loan, and the status stays Available"
      ],
      [
        "On Loan at 80%",
        "No new loan. The charge does not override an active loan"
      ]
    ],
    "rule": "Read the status and the number. Success updates both facts. Failure updates neither.",
    "why": "The due time on a success is two hours.",
    "source": "Prof study notes, W11 pp.8–9",
    "example": "A museum guide uses 60% and a LendingRecord, not this table.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-match-s078",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "oop-model",
    "type": "match",
    "prompt": "Match the piece of Dave's loan to the idea.",
    "pairs": [
      [
        "Charger, not C12",
        "The class"
      ],
      [
        "C12 at 80% and Available",
        "The object"
      ],
      [
        "loanOut() checks before it changes status",
        "Encapsulation"
      ],
      [
        "The sticker is omitted",
        "Abstraction"
      ]
    ],
    "rule": "Kind, instance, protecting state, and dropping unused detail are different.",
    "why": "The loan stores C12's id. That link is collaboration, not the sticker.",
    "source": "Lecture Nov 27",
    "example": "batteryPercent is the attribute. It is not a second class.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-match-s079",
    "subtopic": "oop-model"
  },
  {
    "week": "w11",
    "topic": "testing",
    "type": "match",
    "prompt": "Match the charger test to what it can show.",
    "pairs": [
      [
        "Call isReady() alone",
        "Unit evidence for that method"
      ],
      [
        "49%, 50%, and 80% while the charger stays available",
        "The charge boundary"
      ],
      [
        "The loan and On Loan are written together",
        "Integration of the two updates"
      ],
      [
        "The old failure is run again after the repair",
        "Regression evidence for that case"
      ]
    ],
    "rule": "Each test answers a different question.",
    "why": "None of them proves every other input.",
    "source": "Prof study notes, W11 p.9",
    "example": "Writing the expected result after you see the bug hides the defect.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-match-s080",
    "subtopic": "testing"
  },
  {
    "week": "w11",
    "topic": "trace-rules",
    "type": "match",
    "prompt": "Match the museum moment to the result. Do not use the charger numbers.",
    "pairs": [
      [
        "Available at 59%",
        "No LendingRecord, and the guide is unchanged"
      ],
      [
        "Available at 60%, other conditions valid",
        "A LendingRecord exists and the guide is In Use"
      ],
      [
        "In Use at 90%",
        "Rejected because it is already out, not because of the charge"
      ],
      [
        "A past loan, and no loan is active",
        "The past loan does not by itself block a new one"
      ]
    ],
    "rule": "The museum threshold is 60%. Failure changes nothing. Success updates both.",
    "why": "Two hours is the charger loan's due time, not this result.",
    "source": "Prof study notes, W11 p.8",
    "example": "Keep the other conditions valid while you test one number.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-match-s081",
    "subtopic": "trace-rules"
  },
  {
    "week": "w11",
    "topic": "history-price",
    "type": "match",
    "prompt": "Match the stationery moment to what is stored.",
    "pairs": [
      [
        "Add a line while stock is enough",
        "Checked, not reserved"
      ],
      [
        "One line fails at completion",
        "No purchase and no stock change"
      ],
      [
        "Three folders complete at CAD 4",
        "The purchase records CAD 4"
      ],
      [
        "The catalogue later shows CAD 5",
        "SupplyItem changes. The purchase still shows CAD 4"
      ]
    ],
    "rule": "The pending line, the failed completion, the snapshot, and the later catalogue are different.",
    "why": "Payment and delivery are out of scope.",
    "source": "Prof study notes, W11 p.10",
    "example": "Campus Cart checkout is the same all-or-nothing rule.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w11-match-s082",
    "subtopic": "history-price"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "He puts a cube at the origin and asks where that origin is.",
    "options": [
      "x = 0, y = 0, and z = 0",
      "x = 1, y = 1, and z = 1",
      "The top-left pixel",
      "The first key frame"
    ],
    "answer": "x = 0, y = 0, and z = 0",
    "rule": "Positions on the cube are measured from that origin.",
    "why": "On the axes he showed, x points right, y points up, and z is the depth.",
    "source": "Lecture Dec 4",
    "example": "A normal is a direction from a face, not a second origin.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w12-mcq-s083",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "On his cube, four vertices are grouped and he asks what they define.",
    "options": [
      "One face, and the normal says which way that face points",
      "One pixel",
      "One key frame",
      "The storyboard"
    ],
    "answer": "One face, and the normal says which way that face points",
    "rule": "Four vertices make one face. The cube has 8 vertices and 6 faces.",
    "why": "On his diagram, 4, 5, 0, and 1 were the front face.",
    "source": "Lecture Dec 4",
    "example": "The wood or metal look of that face is the texture, not another vertex.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w12-mcq-s084",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "The cube's front face is wood. He said that material is:",
    "options": [
      "A texture, using a colour or an image",
      "A fourth coordinate beside x, y, and z",
      "The storyboard",
      "The scheduler"
    ],
    "answer": "A texture, using a colour or an image",
    "rule": "Geometry is the vertices and the faces. Material is the texture.",
    "why": "Wrapping repeats that image. Filtering resizes it.",
    "source": "Lecture Dec 4",
    "example": "Alpha in RGBA is transparency, not the wood grain.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w12-mcq-s085",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "The cube has been built. Nothing has decided the pixel colours. Which step is still ahead?",
    "options": [
      "Rendering",
      "Modeling, a second time",
      "The storyboard",
      "apt install"
    ],
    "answer": "Rendering",
    "rule": "Modeling constructs the scene. Rendering determines the pixel colours.",
    "why": "Displaying shows or stores the rendered image. It does not colour it.",
    "source": "Prof study notes, W12 p.11",
    "example": "He told the class to pay attention to the rendering explanation.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w12-mcq-s086",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "The textured cube is in fragment processing. The image repeats across the face, and it is also too large on screen. Which pair of operations is that?",
    "options": [
      "Wrapping repeats it. Filtering resizes it",
      "Wrapping does both",
      "Filtering repeats it. Wrapping resizes it",
      "Output merging does both, before any fragment exists"
    ],
    "answer": "Wrapping repeats it. Filtering resizes it",
    "rule": "Wrapping and filtering are the two texture adjustments.",
    "why": "Both happen while fragments are processed, before output merging writes pixels.",
    "source": "Prof study notes, W12 p.11",
    "example": "A fragment is not yet a pixel.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w12-mcq-s087",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "mcq",
    "prompt": "The animator sets the arm's starting pose and ending pose, then fills the frames between them. The notes' names for those two jobs are:",
    "options": [
      "Key frames, then in-betweening",
      "A storyboard, then dynamics",
      "Fragments, then pixels",
      "A normal, then a texture"
    ],
    "answer": "Key frames, then in-betweening",
    "rule": "A key frame is a selected moment. In-betweening creates the frames between those moments.",
    "why": "The storyboard is the plan of the whole animation, not one of the two poses.",
    "source": "Prof study notes, W12 p.12",
    "example": "If the arm then drops a parcel, the parcel's path is dynamics.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w12-mcq-s088",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "mcq",
    "prompt": "The arm has placed the parcel and let go. The question is where the parcel lands. Which approach do the notes use?",
    "options": [
      "Dynamics",
      "In-betweening",
      "The storyboard",
      "Texture wrapping"
    ],
    "answer": "Dynamics",
    "rule": "Dynamics uses physical laws. The falling parcel is the example.",
    "why": "Kinematics would name how the arm's joints made the pose.",
    "source": "Prof study notes, W12 p.12",
    "example": "Avars and motion capture stay with kinematics.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w12-mcq-s089",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "mcq",
    "prompt": "Light hits the cube and scatters. A second sentence says light passes into the surface. Which pair is that?",
    "options": [
      "Diffuse reflection, then refraction",
      "Specular reflection, then a key frame",
      "Refraction, then diffuse reflection",
      "Ambient light, then a vertex"
    ],
    "answer": "Diffuse reflection, then refraction",
    "rule": "A scattered bounce is diffuse reflection. Light that passes into the surface is refraction.",
    "why": "A smooth bounce is specular reflection.",
    "source": "Prof study notes, W12 p.12",
    "example": "Use the Phong “like the sun” wording only when the question says Phong.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w12-mcq-s090",
    "subtopic": "light"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "mcq",
    "prompt": "The cube's face has a normal pointing up, and a position at a particular x, y, z. A student swaps the two words. Which correction matches the lecture?",
    "options": [
      "The normal is the direction. The position is the location",
      "They are the same attribute",
      "The normal is the RGBA alpha",
      "The position is the storyboard"
    ],
    "answer": "The normal is the direction. The position is the location",
    "rule": "He listed position, colour, normal, and texture as different vertex attributes.",
    "why": "Alpha is inside the colour. It is not the normal.",
    "source": "Lecture Dec 4",
    "example": "Four vertices with those attributes can define one face.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w12-mcq-s091",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "mcq",
    "prompt": "Rasterization has produced fragments of the cube. The screen is still blank. What has not happened?",
    "options": [
      "Output merging has not produced the pixels",
      "Vertex processing has not run, so fragments cannot exist",
      "The origin has moved",
      "The storyboard has become the mesh"
    ],
    "answer": "Output merging has not produced the pixels",
    "rule": "A fragment is a 3D projection of a pixel. The pixel is the screen point after output merging.",
    "why": "Fragment processing, including texture, sits between rasterization and that merge.",
    "source": "Prof study notes, W12 p.11",
    "example": "Modeling was the step that built the cube, before this pipeline.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w12-mcq-s092",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "pipeline",
    "type": "order",
    "prompt": "Put the wooden cube through the pipeline.",
    "items": [
      "Vertex processing works on the eight vertices",
      "Rasterization makes fragments",
      "Fragment processing applies the wood texture",
      "Output merging writes the pixels"
    ],
    "rule": "Texture waits for fragment processing. Pixels wait for the merge.",
    "why": "A fragment is not yet a pixel.",
    "source": "Prof study notes, W12 p.11",
    "example": "Wrapping or filtering can happen in that texture step.",
    "diagram": "pipeline",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w12-order-s093",
    "subtopic": "pipeline"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "order",
    "prompt": "The arm moves, then the parcel drops. Put the names in order.",
    "items": [
      "Sketch the storyboard",
      "Set the arm's starting and ending key frames",
      "Fill the in-between frames",
      "Use dynamics for the parcel's fall"
    ],
    "rule": "The animation plan is finished as frames before the separate physics question.",
    "why": "Kinematics would be the name if the question asked how the joints posed the arm.",
    "source": "Prof study notes, W12 p.12",
    "example": "Viewing the frame sequence is part of the plan, not the physics.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w12-order-s094",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "order",
    "prompt": "Put the wooden cube, from the origin to its material, in his order.",
    "items": [
      "Start from the origin at 0, 0, 0",
      "Place vertices where edges meet",
      "Group four vertices into a face",
      "Give that face a normal for its direction and a texture for its material"
    ],
    "rule": "The origin comes first, then points, then faces, then direction and material.",
    "why": "The cube has 8 vertices and 6 faces.",
    "source": "Lecture Dec 4",
    "example": "x is right, y is up, and z is the depth.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w12-order-s095",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "geometry",
    "type": "match",
    "prompt": "Match the cube fact to what he said it is.",
    "pairs": [
      [
        "x = 0, y = 0, z = 0",
        "The origin"
      ],
      [
        "8",
        "The number of vertices"
      ],
      [
        "4 vertices",
        "One face"
      ],
      [
        "Wood",
        "A texture, not another vertex"
      ]
    ],
    "rule": "The origin, the counts, and the material are different facts.",
    "why": "A normal is a direction, not a count.",
    "source": "Lecture Dec 4",
    "example": "6 is the number of faces, which is not one of these four answers.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w12-match-s096",
    "subtopic": "geometry"
  },
  {
    "week": "w12",
    "topic": "animation",
    "type": "match",
    "prompt": "Match the job in the arm-and-parcel piece to the name.",
    "pairs": [
      [
        "Sketches of the whole animation",
        "Storyboard"
      ],
      [
        "The starting pose and the ending pose",
        "Key frames"
      ],
      [
        "Frames filled between those poses",
        "In-betweening"
      ],
      [
        "Where the released parcel goes",
        "Dynamics"
      ]
    ],
    "rule": "Plan, chosen moments, fill, and physics are different.",
    "why": "Kinematics would be the arm's joints, not the parcel.",
    "source": "Prof study notes, W12 p.12",
    "example": "The storyboard is not the final set of rendered frames.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w12-match-s097",
    "subtopic": "animation"
  },
  {
    "week": "w12",
    "topic": "light",
    "type": "match",
    "prompt": "The cube is in a lit scene. Match the sentence to the term in the notes.",
    "pairs": [
      [
        "Light bounces off",
        "Reflection"
      ],
      [
        "The bounce is smooth",
        "Specular reflection"
      ],
      [
        "The bounce scatters",
        "Diffuse reflection"
      ],
      [
        "Light passes into the surface",
        "Refraction"
      ]
    ],
    "rule": "Read bounce versus pass-through first, then what kind of bounce.",
    "why": "Ambient and emissive are scene light and object light, not this surface split.",
    "source": "Prof study notes, W12 p.12",
    "example": "Phong diffuse means a distant light like the sun. That is a different list.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w12-match-s098",
    "subtopic": "light"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "The console shows O, F, and a hash boundary. He said a high-quality game replaces O and F with:",
    "options": [
      "Images of a snake and a piece of fruit",
      "More letters",
      "A pull request",
      "An apt package"
    ],
    "answer": "Images of a snake and a piece of fruit",
    "rule": "Letters were enough only because a console can print a character at x and y.",
    "why": "Pictures are a reason to use a rendering component, and an engine.",
    "source": "Lecture Dec 11",
    "example": "The hash is the boundary. fruitX and fruitY are where the fruit is.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w13-mcq-s099",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "The fruit is eaten. Which module in his Snake split places a new one at random?",
    "options": [
      "Logic",
      "Draw",
      "The design document",
      "Audio"
    ],
    "answer": "Logic",
    "rule": "Logic updates the game, including a new fruit after one is eaten.",
    "why": "Draw shows the screen. Input changes the direction.",
    "source": "Lecture Dec 9",
    "example": "He compared the modules to parts of a car so each job has a place.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w13-mcq-s100",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "Snake runs on one machine, made of letters, and nothing falls. He gave those limits as reasons to add:",
    "options": [
      "Networking, rendering, and mathematics and physics",
      "A second copy of the letter O",
      "A retrospective",
      "A vertex normal"
    ],
    "answer": "Networking, rendering, and mathematics and physics",
    "rule": "Online play needs networking. Images need rendering. A fall needs mathematics and physics.",
    "why": "Memory management is the component that owns the memory the game uses.",
    "source": "Lecture Dec 11",
    "example": "The design document still says what the game is, before those components implement it.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w13-mcq-s101",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "A chess move must arrive, in order. A race position changes every moment. He said you choose by:",
    "options": [
      "Whether this game needs trusted delivery or speed",
      "Whichever protocol has the larger name",
      "The font in the design document",
      "The number of triangles"
    ],
    "answer": "Whether this game needs trusted delivery or speed",
    "rule": "TCP is reliable and ordered, and slower. UDP does not guarantee arrival or order, and favours speed.",
    "why": "Chess fits TCP. A race fits UDP. A game may use more than one.",
    "source": "Lecture Dec 11",
    "example": "His pictures were a signature for TCP and leaving the package for UDP.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w13-mcq-s102",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "The race uses UDP. A packet never arrives. What did UDP fail to promise?",
    "options": [
      "That the data arrives, or arrives in order",
      "That a race may prefer it",
      "That it is connectionless",
      "That the design document can mention it"
    ],
    "answer": "That the data arrives, or arrives in order",
    "rule": "UDP is connectionless and does not guarantee arrival or order.",
    "why": "TCP does check, and is slower.",
    "source": "Lecture Dec 11",
    "example": "Do not answer this race with TCP unless the question changes to trusted, ordered moves.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w13-mcq-s103",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "mcq",
    "prompt": "The agent picks the wrong cover and then follows that route correctly. Which role failed?",
    "options": [
      "Decision making",
      "Steering",
      "Locomotion",
      "Scene management"
    ],
    "answer": "Decision making",
    "rule": "Choosing the action is decision making. Following the route is steering.",
    "why": "A bad running animation would be locomotion.",
    "source": "Prof study notes, W13 p.14",
    "example": "Too many triangles would be scene management, not an AI role.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w13-mcq-s104",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "mcq",
    "prompt": "The agent chose the right cover and the route walks through a wall. The run animation is fine. Which role failed?",
    "options": [
      "Steering",
      "Decision making",
      "Audio",
      "The design document"
    ],
    "answer": "Steering",
    "rule": "Steering is how the agent gets from one point to another.",
    "why": "The choice of cover was already correct.",
    "source": "Prof study notes, W13 p.14",
    "example": "Path planning is listed with steering.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w13-mcq-s105",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "The design document lists the story, the levels, and the cut scenes. It does not list the company's tax records. Why is that the distinction he wants?",
    "options": [
      "The document describes the game the team will build",
      "Tax records are a rendering API",
      "A design document replaces the engine",
      "Cut scenes are source code"
    ],
    "answer": "The document describes the game the team will build",
    "rule": "It is the shared description: story, play, levels, interface, animation, effects, sound, and cut scenes.",
    "why": "Implementation comes after that description.",
    "source": "Prof study notes, W13 p.13",
    "example": "Weapons are on the lecture list too. Tax records are not.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w13-mcq-s106",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "mcq",
    "prompt": "The character is still a polygon with many sides. The hardware has not drawn it. The lecture says the next conversion is into:",
    "options": [
      "Triangles",
      "A storyboard",
      "A TCP packet",
      "Letters O and F"
    ],
    "answer": "Triangles",
    "rule": "Triangles are the building blocks. A polygon is converted into them.",
    "why": "The image then appears as pixels. OpenGL or Direct3D is the API for that render.",
    "source": "Prof study notes, W13 p.13",
    "example": "A 2D character could instead be sequential pictures.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w13-mcq-s107",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "mcq",
    "prompt": "The team calls OpenGL from their own program, and they also run and publish the game inside Unity. Which of those is the engine?",
    "options": [
      "Unity, because the game is built, run, and published there",
      "OpenGL, because an API is the whole engine",
      "The letter O",
      "The design document"
    ],
    "answer": "Unity, because the game is built, run, and published there",
    "rule": "A library is something the program calls. An engine is also where the game runs.",
    "why": "OpenGL and Direct3D are graphics APIs, not the whole engine.",
    "source": "Lecture Dec 11",
    "example": "Unreal is the other commercial engine. Irrlicht and Ogre3D are the free ones.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w13-mcq-s108",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "order",
    "prompt": "Put one pass of the console Snake in order.",
    "items": [
      "Set up O, F, the hash boundary, and the starting x and y",
      "Read input and change x and y",
      "Run the logic, including a new random fruit after one is eaten",
      "Draw, then loop"
    ],
    "rule": "Setup happens before the repeating input, logic, and draw.",
    "why": "A high-quality game replaces those characters with images.",
    "source": "Lecture Dec 11",
    "example": "fruitX and fruitY are the fruit's position, not the snake's.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w13-order-s109",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "graphics-net",
    "type": "order",
    "prompt": "A new game needs a protocol. Put his choice in order.",
    "items": [
      "Ask whether this game needs trusted, ordered messages or speed",
      "If it needs trust, choose TCP",
      "If the state changes constantly, choose UDP",
      "Do not claim that UDP guarantees arrival, or that every game uses only one protocol"
    ],
    "rule": "The need comes before the name.",
    "why": "Chess fits TCP. A race fits UDP.",
    "source": "Lecture Dec 11",
    "example": "The signature and the package left at the door are the same choice.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w13-order-s110",
    "subtopic": "graphics-net"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "order",
    "prompt": "The letter Snake is finished. Put the reasons for an engine in the order he gave the limits.",
    "items": [
      "The console game is local and made of letters",
      "Images and motion need rendering",
      "Shared online play needs networking",
      "Falls and collisions need mathematics and physics"
    ],
    "rule": "Each limit of the letter game is a reason for a component.",
    "why": "Many triangles at about 48 frames a second are why the render gets heavy.",
    "source": "Lecture Dec 11",
    "example": "Memory management is the component that owns the memory, which this four-step list does not ask for.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w13-order-s111",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "match",
    "prompt": "Match each piece of the console Snake to the job he gave it.",
    "pairs": [
      [
        "Letter O",
        "Head"
      ],
      [
        "Letter F",
        "Fruit"
      ],
      [
        "Hash character",
        "Boundary"
      ],
      [
        "The code that runs after the fruit is eaten",
        "Logic, which places a new fruit"
      ]
    ],
    "rule": "Two characters, the wall, and the update are different.",
    "why": "Draw only shows the result. Input only changes direction.",
    "source": "Lecture Dec 11",
    "example": "x and y without the fruit prefix are the snake's position.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w13-match-s112",
    "subtopic": "gdd-engine"
  },
  {
    "week": "w13",
    "topic": "game-ai",
    "type": "match",
    "prompt": "Match the symptom in his agent story to the role.",
    "pairs": [
      [
        "Picks the wrong cover, and the route was correct",
        "Decision making"
      ],
      [
        "Picks the right cover, and the route hits a wall",
        "Steering"
      ],
      [
        "The route is right, and the run animation is wrong",
        "Locomotion"
      ],
      [
        "The scene has too many triangles",
        "Scene management, not an AI role"
      ]
    ],
    "rule": "Choice, route, body, and render efficiency are different.",
    "why": "Missing sound would be audio.",
    "source": "Prof study notes, W13 p.14",
    "example": "Neural networks, genetic algorithms, and rules are decision-making techniques, not locomotion.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w13-match-s113",
    "subtopic": "game-ai"
  },
  {
    "week": "w13",
    "topic": "gdd-engine",
    "type": "match",
    "prompt": "Match the need to the component or the protocol.",
    "pairs": [
      [
        "Two players share one online session",
        "Networking"
      ],
      [
        "A chess move must arrive in order",
        "TCP"
      ],
      [
        "A race position changes every moment",
        "UDP"
      ],
      [
        "The snake must be a picture rather than the letter O",
        "Rendering"
      ]
    ],
    "rule": "Online play, trusted play, fast play, and pictures are four needs.",
    "why": "Memory management would answer “who owns the game's memory.”",
    "source": "Lecture Dec 11",
    "example": "Scene management is what keeps a huge triangle count efficient.",
    "diagram": "",
    "pair": "",
    "priority": "high",
    "scenario": true,
    "id": "w13-match-s114",
    "subtopic": "gdd-engine"
  }
];
  if (typeof module !== 'undefined' && module.exports) module.exports = root.INFO_QUESTIONS;
})(typeof globalThis !== 'undefined' ? globalThis : this);
