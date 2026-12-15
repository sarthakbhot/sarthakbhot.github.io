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
    "id": "w8-mcq-001"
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
    "id": "w8-mcq-002"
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
    "id": "w8-mcq-003"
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
    "id": "w8-mcq-004"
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
    "id": "w8-mcq-005"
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
    "id": "w8-mcq-006"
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
    "id": "w8-mcq-007"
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
    "id": "w8-mcq-008"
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
    "id": "w8-mcq-009"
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
    "id": "w8-mcq-010"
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
    "id": "w8-mcq-011"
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
    "id": "w8-mcq-012"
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
    "id": "w8-mcq-013"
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
    "id": "w8-mcq-014"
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
    "id": "w8-mcq-015"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "A terminal says 'apt: command not found'. What is the most likely reason in these notes?",
    "options": [
      "The Linux distribution uses a different package manager, such as apk or dnf",
      "The file is read-only",
      "Your webcam is off",
      "You forgot to type pwd"
    ],
    "answer": "The Linux distribution uses a different package manager, such as apk or dnf",
    "rule": "apt belongs to Ubuntu. Other distributions may use another package manager, and the commands are not interchangeable.",
    "why": "The mistakes table says to check the distribution when apt is not found.",
    "source": "OS study notes, sections 5 and 7",
    "example": "JSLinux images vary, so do not assume apt is available there.",
    "diagram": "",
    "pair": "",
    "id": "w8-mcq-016"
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
    "id": "w8-mcq-017"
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
    "id": "w8-mcq-018"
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
    "id": "w8-mcq-019"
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
    "id": "w8-mcq-020"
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
    "id": "w8-mcq-021"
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
    "id": "w8-mcq-022"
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
    "id": "w8-mcq-023"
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
    "id": "w8-mcq-024"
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
    "id": "w8-mcq-025"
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
    "id": "w8-mcq-026"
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
    "id": "w8-mcq-027"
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
    "id": "w8-mcq-028"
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
    "id": "w8-mcq-029"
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
    "id": "w8-mcq-030"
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
    "id": "w8-mcq-031"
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
    "id": "w8-mcq-032"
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
    "id": "w8-mcq-033"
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
    "id": "w8-mcq-034"
  },
  {
    "week": "w8",
    "topic": "processes",
    "type": "mcq",
    "prompt": "Does this class ask you to memorize CPU scheduling algorithms?",
    "options": [
      "No. The focus is the effect of scheduling, not the algorithm names",
      "Yes. You must name every algorithm",
      "Yes, but only for the GPU",
      "Only if id -u prints 0"
    ],
    "answer": "No. The focus is the effect of scheduling, not the algorithm names",
    "rule": "The study notes say the class focuses on the effect of scheduling, not on memorizing scheduling algorithms.",
    "why": "What you do need is runnable, waiting, short turns, and multiple cores running threads at the same time.",
    "source": "OS study notes, section 2",
    "example": "Explain why a waiting editor leaves CPU time for another app.",
    "diagram": "",
    "pair": "",
    "id": "w8-mcq-035"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "The shell says 'sudo: command not found'. The notes say to check what first?",
    "options": [
      "id -u, because a root shell runs apt without sudo",
      "The webcam",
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
    "id": "w8-mcq-036"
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
    "id": "w8-mcq-037"
  },
  {
    "week": "w8",
    "topic": "packages",
    "type": "mcq",
    "prompt": "What does the lab say about installing sqlite3?",
    "options": [
      "sqlite3 --version confirms it launches; creating a database is not required",
      "You must design a database schema",
      "sqlite3 replaces apt",
      "It only works with sudo twice"
    ],
    "answer": "sqlite3 --version confirms it launches; creating a database is not required",
    "rule": "The version output confirms the program launches.",
    "why": "Omit sudo on a root shell. This class does not require creating a database.",
    "source": "OS study notes, section 6",
    "example": "The same verify idea is used for tree --version.",
    "diagram": "",
    "pair": "",
    "id": "w8-mcq-038"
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
    "id": "w8-mcq-039"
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
    "id": "w8-mcq-040"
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
    "id": "w8-mcq-041"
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
    "id": "w8-mcq-042"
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
    "id": "w8-mcq-043"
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
    "id": "w8-order-044"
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
    "id": "w8-order-045"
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
    "id": "w8-order-046"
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
    "id": "w8-order-047"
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
    "id": "w8-order-048"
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
    "id": "w8-order-049"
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
    "id": "w8-order-050"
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
    "id": "w8-order-051"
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
    "id": "w8-match-052"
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
    "id": "w8-match-053"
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
    "id": "w8-match-054"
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
    "id": "w8-match-055"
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
    "id": "w8-match-056"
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
    "id": "w8-match-057"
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
    "id": "w8-match-058"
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
    "id": "w8-match-059"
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
    "id": "w9-mcq-060"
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
    "id": "w9-mcq-061"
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
    "id": "w9-mcq-062"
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
    "id": "w9-mcq-063"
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
    "id": "w9-mcq-064"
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
    "id": "w9-mcq-065"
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
    "id": "w9-mcq-066"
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
    "id": "w9-mcq-067"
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
    "id": "w9-mcq-068"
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
    "id": "w9-mcq-069"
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
    "id": "w9-mcq-070"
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
    "id": "w9-mcq-071"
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
    "id": "w9-mcq-072"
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
    "id": "w9-mcq-073"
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
    "id": "w9-mcq-074"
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
    "id": "w9-mcq-075"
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
    "id": "w9-mcq-076"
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
    "id": "w9-mcq-077"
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
    "id": "w9-mcq-078"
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
    "id": "w9-mcq-079"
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
    "id": "w9-mcq-080"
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
    "id": "w9-mcq-081"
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
    "id": "w9-mcq-082"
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
    "id": "w9-mcq-083"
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
    "id": "w9-mcq-084"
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
    "id": "w9-mcq-085"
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
    "id": "w9-mcq-086"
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
    "id": "w9-mcq-087"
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
    "id": "w9-mcq-088"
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
    "id": "w9-mcq-089"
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
    "id": "w9-mcq-090"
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
    "id": "w9-mcq-091"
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
    "id": "w9-mcq-092"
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
    "id": "w9-mcq-093"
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
    "id": "w9-mcq-094"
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
    "id": "w9-mcq-095"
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
    "id": "w9-order-096"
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
    "id": "w9-order-097"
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
    "id": "w9-order-098"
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
    "id": "w9-order-099"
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
    "id": "w9-order-100"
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
    "id": "w9-order-101"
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
    "id": "w9-order-102"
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
    "id": "w9-order-103"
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
    "id": "w9-match-104"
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
    "id": "w9-match-105"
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
    "id": "w9-match-106"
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
    "id": "w9-match-107"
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
    "id": "w9-match-108"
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
    "id": "w9-match-109"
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
    "id": "w9-match-110"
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
    "id": "w9-match-111"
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
    "id": "w10-mcq-112"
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
    "id": "w10-mcq-113"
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
    "id": "w10-mcq-114"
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
    "id": "w10-mcq-115"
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
    "id": "w10-mcq-116"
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
    "id": "w10-mcq-117"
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
    "id": "w10-mcq-118"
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
    "id": "w10-mcq-119"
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
    "id": "w10-mcq-120"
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
    "id": "w10-mcq-121"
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
    "id": "w10-mcq-122"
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
    "id": "w10-mcq-123"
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
    "id": "w10-mcq-124"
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
    "id": "w10-mcq-125"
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
    "id": "w10-mcq-126"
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
    "id": "w10-mcq-127"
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
    "id": "w10-mcq-128"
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
    "id": "w10-mcq-129"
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
    "id": "w10-mcq-130"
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
    "id": "w10-mcq-131"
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
    "id": "w10-mcq-132"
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
    "id": "w10-mcq-133"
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
    "id": "w10-mcq-134"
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
    "id": "w10-mcq-135"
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
    "id": "w10-mcq-136"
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
    "id": "w10-mcq-137"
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
    "id": "w10-mcq-138"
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
    "id": "w10-mcq-139"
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
    "id": "w10-mcq-140"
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
    "id": "w10-mcq-141"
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
    "id": "w10-mcq-142"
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
    "id": "w10-mcq-143"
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
    "id": "w10-mcq-144"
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
    "id": "w10-mcq-145"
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
    "id": "w10-mcq-146"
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
    "id": "w10-mcq-147"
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
    "id": "w10-order-148"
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
    "id": "w10-order-149"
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
    "id": "w10-order-150"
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
    "id": "w10-order-151"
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
    "id": "w10-order-152"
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
    "id": "w10-order-153"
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
    "id": "w10-order-154"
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
    "id": "w10-order-155"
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
    "id": "w10-match-156"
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
    "id": "w10-match-157"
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
    "id": "w10-match-158"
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
    "id": "w10-match-159"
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
    "id": "w10-match-160"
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
    "id": "w10-match-161"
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
    "id": "w10-match-162"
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
    "id": "w10-match-163"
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
    "id": "w11-mcq-164"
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
    "id": "w11-mcq-165"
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
    "id": "w11-mcq-166"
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
    "id": "w11-mcq-167"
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
    "id": "w11-mcq-168"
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
    "id": "w11-mcq-169"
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
    "id": "w11-mcq-170"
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
    "id": "w11-mcq-171"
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
    "id": "w11-mcq-172"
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
    "id": "w11-mcq-173"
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
    "id": "w11-mcq-174"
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
    "id": "w11-mcq-175"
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
    "id": "w11-mcq-176"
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
    "id": "w11-mcq-177"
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
    "id": "w11-mcq-178"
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
    "id": "w11-mcq-179"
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
    "id": "w11-mcq-180"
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
    "id": "w11-mcq-181"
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
    "id": "w11-mcq-182"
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
    "id": "w11-mcq-183"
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
    "id": "w11-mcq-184"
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
    "id": "w11-mcq-185"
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
    "id": "w11-mcq-186"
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
    "id": "w11-mcq-187"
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
    "id": "w11-mcq-188"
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
    "id": "w11-mcq-189"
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
    "id": "w11-mcq-190"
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
    "id": "w11-mcq-191"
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
    "id": "w11-mcq-192"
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
    "id": "w11-mcq-193"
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
    "id": "w11-mcq-194"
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
    "id": "w11-mcq-195"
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
    "id": "w11-mcq-196"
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
    "id": "w11-mcq-197"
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
    "id": "w11-mcq-198"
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
    "id": "w11-mcq-199"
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
    "id": "w11-mcq-200"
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
    "id": "w11-mcq-201"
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
    "id": "w11-mcq-202"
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
    "id": "w11-mcq-203"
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
    "id": "w11-mcq-204"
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
    "id": "w11-mcq-205"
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
    "id": "w11-mcq-206"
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
    "id": "w11-mcq-207"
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
    "id": "w11-order-208"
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
    "id": "w11-order-209"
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
    "id": "w11-order-210"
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
    "id": "w11-order-211"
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
    "id": "w11-order-212"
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
    "id": "w11-order-213"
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
    "id": "w11-order-214"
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
    "id": "w11-order-215"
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
    "id": "w11-match-216"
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
    "id": "w11-match-217"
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
    "id": "w11-match-218"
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
    "id": "w11-match-219"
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
    "id": "w11-match-220"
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
    "id": "w11-match-221"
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
    "id": "w11-match-222"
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
    "id": "w11-match-223"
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
    "id": "w11-match-224"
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
    "id": "w12-mcq-225"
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
    "id": "w12-mcq-226"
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
    "id": "w12-mcq-227"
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
    "id": "w12-mcq-228"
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
    "id": "w12-mcq-229"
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
    "id": "w12-mcq-230"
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
    "id": "w12-mcq-231"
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
    "id": "w12-mcq-232"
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
    "id": "w12-mcq-233"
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
    "id": "w12-mcq-234"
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
    "id": "w12-mcq-235"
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
    "id": "w12-mcq-236"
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
    "id": "w12-mcq-237"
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
    "id": "w12-mcq-238"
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
    "id": "w12-mcq-239"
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
    "id": "w12-mcq-240"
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
    "id": "w12-mcq-241"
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
    "id": "w12-mcq-242"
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
    "id": "w12-mcq-243"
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
    "id": "w12-mcq-244"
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
    "id": "w12-mcq-245"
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
    "id": "w12-mcq-246"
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
    "id": "w12-mcq-247"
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
    "id": "w12-mcq-248"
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
    "id": "w12-mcq-249"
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
    "id": "w12-mcq-250"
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
    "id": "w12-mcq-251"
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
    "id": "w12-mcq-252"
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
    "id": "w12-mcq-253"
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
    "id": "w12-mcq-254"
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
    "id": "w12-mcq-255"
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
    "id": "w12-mcq-256"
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
    "id": "w12-mcq-257"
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
    "id": "w12-mcq-258"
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
    "id": "w12-mcq-259"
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
    "id": "w12-mcq-260"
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
    "id": "w12-mcq-261"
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
    "id": "w12-order-262"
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
    "id": "w12-order-263"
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
    "id": "w12-order-264"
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
    "id": "w12-order-265"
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
    "id": "w12-order-266"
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
    "id": "w12-order-267"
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
    "id": "w12-order-268"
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
    "id": "w12-order-269"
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
    "id": "w12-match-270"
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
    "id": "w12-match-271"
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
    "id": "w12-match-272"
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
    "id": "w12-match-273"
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
    "id": "w12-match-274"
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
    "id": "w12-match-275"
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
    "id": "w12-match-276"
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
    "id": "w12-match-277"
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
    "id": "w13-mcq-278"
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
    "id": "w13-mcq-279"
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
    "id": "w13-mcq-280"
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
    "id": "w13-mcq-281"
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
    "id": "w13-mcq-282"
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
    "id": "w13-mcq-283"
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
    "id": "w13-mcq-284"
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
    "id": "w13-mcq-285"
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
    "id": "w13-mcq-286"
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
    "id": "w13-mcq-287"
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
    "id": "w13-mcq-288"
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
    "id": "w13-mcq-289"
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
    "id": "w13-mcq-290"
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
    "id": "w13-mcq-291"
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
    "id": "w13-mcq-292"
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
    "id": "w13-mcq-293"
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
    "id": "w13-mcq-294"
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
    "id": "w13-mcq-295"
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
    "id": "w13-mcq-296"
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
    "id": "w13-mcq-297"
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
    "id": "w13-mcq-298"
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
    "id": "w13-mcq-299"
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
    "id": "w13-mcq-300"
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
    "id": "w13-mcq-301"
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
    "id": "w13-mcq-302"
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
    "id": "w13-mcq-303"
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
    "id": "w13-mcq-304"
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
    "id": "w13-mcq-305"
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
    "id": "w13-mcq-306"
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
    "id": "w13-mcq-307"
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
    "id": "w13-mcq-308"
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
    "id": "w13-mcq-309"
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
    "id": "w13-mcq-310"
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
    "id": "w13-mcq-311"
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
    "id": "w13-mcq-312"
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
    "id": "w13-mcq-313"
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
    "id": "w13-order-314"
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
    "id": "w13-order-315"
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
    "id": "w13-order-316"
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
    "id": "w13-order-317"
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
    "id": "w13-order-318"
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
    "id": "w13-order-319"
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
    "id": "w13-order-320"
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
    "id": "w13-order-321"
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
    "id": "w13-match-322"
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
    "id": "w13-match-323"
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
    "id": "w13-match-324"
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
    "id": "w13-match-325"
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
    "id": "w13-match-326"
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
    "id": "w13-match-327"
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
    "id": "w13-match-328"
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
    "id": "w13-match-329"
  }
];
  if (typeof module !== 'undefined' && module.exports) module.exports = root.INFO_QUESTIONS;
})(typeof globalThis !== 'undefined' ? globalThis : this);
