/* Walkthroughs of the professor's running examples. Facts are from his notes and lectures. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.INFOScenarios = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const WEEKS = [
    {
      week: "w8",
      title: "The editor, the music player, and notes.txt",
      lead: "Week 8 keeps coming back to one computer doing ordinary work: an editor asks for a file, a music player needs the CPU, and Word wants a printer. The operating system is the layer every one of those requests goes through.",
      scenes: [
        {
          name: "The editor opens notes.txt",
          source: "Prof study notes, W8 p.2",
          steps: [
            "The editor is an application. It asks the operating system to open notes.txt. It does not talk to the disk itself.",
            "The operating system interprets the path, then checks whether this user may read the file.",
            "The filesystem and the device driver retrieve the stored bytes.",
            "The operating system returns the contents to the editor. A missing file, a denied permission, and a disconnected device are three different failures, and each one stops the request before data comes back."
          ]
        },
        {
          name: "The editor and the music player",
          source: "Prof study notes, W8 p.2",
          steps: [
            "A program is the stored editor. A process is one running instance, with its own id, address space, open handles, and at least one thread.",
            "Starting the editor twice usually makes two processes.",
            "The scheduler chooses which runnable thread gets CPU time. On one core, short turns keep the music player and the editor responsive.",
            "An editor waiting for the next keypress need not occupy the CPU. Several cores can run threads at the same time."
          ]
        },
        {
          name: "Word prints a page",
          source: "Lecture Nov 4",
          steps: [
            "He called the operating system the government of the computer. Applications reach hardware only through it.",
            "Word prepares the page. The operating system assigns the printer.",
            "The printer is hardware. The driver is the software the operating system uses to talk to it."
          ]
        }
      ],
      diagram: "file-read",
      rows: [
        ["Program", "The installed editor, even while it is closed"],
        ["Process", "One running editor, with its own memory and handles"],
        ["Waiting", "The editor is paused for a keypress and need not hold the CPU"],
        ["Scheduler", "Picks the next runnable thread, such as the music player"],
        ["Path check", "The operating system interprets notes.txt before any read"],
        ["Permission", "A correct path can still be permission denied"],
        ["Driver", "Retrieves the bytes, or talks to the printer, after the operating system allows it"],
        ["apt update", "Refreshes package metadata. It does not install tree"],
        ["tree --version", "Shows the command actually launches"]
      ],
      clues: [
        ["“Permission denied” and the folder name is already right", "The access check. Retyping the path does not change it."],
        ["“The file is not there”", "A missing-file failure. Different from permission and from a disconnected device."],
        ["“Waiting for the next key” or “waiting for the file”", "Waiting. The scheduler can give the CPU to a runnable thread."],
        ["“One CPU core”", "Short turns. Two runnable threads do not run at the same instant."],
        ["“Several cores”", "Threads can run at the same time."],
        ["“Opened the editor twice”", "Two processes from one program."],
        ["“No message after cp”", "Not proof of success or failure. Check with ls and cat."],
        ["“apt update” in an install story", "Metadata only. apt install is the step that installs tree."]
      ]
    },
    {
      week: "w9",
      title: "The campus shift sign-up",
      lead: "The language week is taught on a volunteer sign-up. A student wants a place on a shift. The program’s job is to refuse the sign-up when the shift is full. The same week then asks which language fits a different part of an application, and which paradigm the code is using.",
      scenes: [
        {
          name: "Saturday welcome desk",
          source: "Prof study notes, W9 p.5; Lecture Nov 13",
          steps: [
            "A shift is a scheduled block, such as Saturday welcome desk from 10 to 11. The human goal is to reserve a place if the shift has room.",
            "The program rule is the part he called critical: check capacity before adding the volunteer.",
            "Shift is the class. S24, with capacity 6 and 4 volunteers, is one object. availableSpots() is 2.",
            "Two accepted sign-ups fill it. A further sign-up must leave the count at 6. The invariant is volunteer count less than or equal to capacity.",
            "Abstraction keeps capacity and the count. A volunteer’s favourite music is not part of the sign-up rule. A screen or a button is a weaker domain object than the Shift."
          ]
        },
        {
          name: "Which language does this part",
          source: "Prof study notes, W9 p.4",
          steps: [
            "Browser clicks and page updates are the JavaScript fit. HTML is structure. CSS is presentation.",
            "A local script that reads a CSV and repeats the workflow is the Python fit.",
            "A Windows desktop kiosk is the C# fit, because of the .NET desktop ecosystem. A native iPhone app is the Swift fit.",
            "These are primary fits for the stated part, not a rule that one language does a whole product. A natural-language request still needs design."
          ]
        },
        {
          name: "The sensor CSV",
          source: "Prof study notes, W9 p.5",
          steps: [
            "Each row has a sensor id, a date, and a reading. Reject a missing or negative reading.",
            "For one sensor, the readings 6, blank, −3, and 18 leave 6 and 18. The average is 12.",
            "A different sensor-month stays in its own group. A sequence of file functions is the procedural picture. A SQL query that asks for the result is the declarative picture."
          ]
        }
      ],
      diagram: "paradigms",
      rows: [
        ["Human goal", "Reserve a place if the shift has room"],
        ["Program rule", "Check capacity before the volunteer is added"],
        ["Class / object", "Shift, and the one shift S24"],
        ["availableSpots()", "6 − 4 = 2 on S24"],
        ["Invariant", "The volunteer count never goes above capacity"],
        ["Abstraction", "Keep capacity. Leave out favourite music"],
        ["JavaScript", "The browser part that reacts and updates the page"],
        ["Python", "The local CSV script"],
        ["Declarative", "State the result, as a SQL query does"]
      ],
      clues: [
        ["“The student wants a place”", "The human goal, not the invariant."],
        ["“Check before adding” or “the shift is full”", "The program rule and the invariant."],
        ["A named shift with a capacity and a count", "An object. Shift is the class."],
        ["“Favourite music” or “sensor colour”", "Abstraction. That detail is not needed for the task."],
        ["“Click” or “update the page”", "JavaScript in the browser example."],
        ["“Local CSV” or “repeat the workflow on files”", "Python, and often a procedural organization."],
        ["“The query names the result”", "Declarative."],
        ["“Blank and negative readings”", "Reject them. Do not treat them as zero. Average only the accepted values."]
      ]
    },
    {
      week: "w10",
      title: "The campus equipment-loan app",
      lead: "Software engineering is taught on the laptop-loan desk. Students cannot tell what is free before they travel to campus. The app is built in slices, checked against a written result, and recorded in GitHub. Scrum names who decides, who builds, and who clears a blocker.",
      scenes: [
        {
          name: "Students cannot see the stock",
          source: "Prof study notes, W10 p.6; Lecture Nov 20",
          steps: [
            "The problem is the stuck user: a student cannot see which laptops are free.",
            "A functional requirement is observable behaviour, such as seeing stock or requesting an available laptop. A quality requirement is a constraint such as accessible screens or protected student data.",
            "The story form is: As a student, I want to see available laptops so I can choose one.",
            "The acceptance criterion is the check: Given stock is 0, when the page opens, then the request is blocked.",
            "If two inventory records disagree, find the authoritative source before designing a new one. Analysis comes before that design."
          ]
        },
        {
          name: "One slice at a time",
          source: "Lecture Nov 20",
          steps: [
            "Waterfall builds the functions, the forms, and the database, then publishes once. He said to use it when you already have the information and you can wait.",
            "Agile is for incomplete information. Iteration 1 shows stock. Iteration 2 adds the request. Iteration 3 adds staff confirmation.",
            "He compared them to a truck and a sedan: different jobs, not a winner. Both still need requirements, design, tests, documentation, and release."
          ]
        },
        {
          name: "Scrum and GitHub on the same loan",
          source: "Prof study notes, W10 p.7; Lecture Nov 25",
          steps: [
            "The Product Owner orders the backlog. The Scrum Master helps with impediments. Developers plan the sprint and build the increment.",
            "Planning sets the sprint goal. The Daily Scrum inspects progress. The Review looks at the increment with the people who will use it. The Retrospective looks at teamwork.",
            "An Issue records the work. A branch keeps the current feature while the new version is tried. A pull request is the review. The author cannot approve it. A merge adds the change, and Done still means the acceptance criteria and the Definition of Done.",
            "He said GitHub is a tool, not a Scrum rule. After a merge, look at the board yourself."
          ]
        }
      ],
      diagram: "sdlc",
      rows: [
        ["Problem", "The student cannot see free laptops"],
        ["Functional requirement", "The student can see stock, or request an available laptop"],
        ["Quality requirement", "Accessible screens, or student data stays protected"],
        ["Acceptance criterion", "Stock 0 blocks the request and does not pretend a laptop was taken"],
        ["Waterfall", "Build the whole app, then publish once, when you can wait"],
        ["Agile slice", "Show stock, then the request, then staff confirmation"],
        ["Product Owner", "Which request is next"],
        ["Pull request", "Review and tests before the merge. Not Done by itself"],
        ["Done", "Acceptance criteria and the Definition of Done"]
      ],
      clues: [
        ["“Who is stuck?”", "Problem identification, before the requirement."],
        ["“The user can see or do”", "Functional requirement."],
        ["“Accessible”, “private”, “fast enough”", "Quality requirement. It still needs a check."],
        ["“As a … I want … so that …”", "User story. Given / When / Then is the criterion, not the story."],
        ["“We already know everything and we can wait”", "Waterfall."],
        ["“Ship the stock page first”", "An Agile increment."],
        ["“Which feature is next?”", "Product Owner."],
        ["“The build server is down”", "Scrum Master, an impediment."],
        ["“The author approves the pull request”", "Not allowed. Done is still not the open pull request."]
      ]
    },
    {
      week: "w11",
      title: "The charger loan, from what Dave sees to the test",
      lead: "He called this chain the thing to watch. The requirement is what the user should observe. The algorithm is the ordered decision. Pseudocode writes that decision without committing to one language. Source code implements it. A test asks whether the outcome matches the requirement.",
      scenes: [
        {
          name: "Dave borrows charger C12",
          source: "Lecture Nov 27; Prof study notes, W11 pp.8–9",
          steps: [
            "The requirement is observable. Dave should see the available chargers, choose one, and see an approval only when the rule allows it.",
            "The algorithm is the order: find the charger, check Available and at least 50% charge, and only then create the loan and mark it On Loan together. A rejection changes nothing.",
            "Pseudocode can say that without Python syntax. It does not run. Source code is what a test can execute.",
            "C12 Available at 80% is approved. The loan lasts two hours. C14 Available at exactly 50% is also approved, because “at least 50%” includes 50. Available at 49% is rejected, and the status stays Available.",
            "Already On Loan fails even at 80%. Past loans do not block a new one when none is active.",
            "Charger is the class. C12 is the object. batteryPercent is the attribute. loanOut() is the method, and it has to check before it changes status. That is encapsulation. Leaving out the sticker is abstraction. The loan is a second object and stores the charger id."
          ]
        },
        {
          name: "The museum guide is a different rule",
          source: "Prof study notes, W11 pp.8–9",
          steps: [
            "A guide must be available and at least 60% charged. Success creates a LendingRecord and sets In Use together.",
            "M8 available at 68% succeeds. Available at 59% fails and changes nothing. In Use at 90% fails because of availability, not the charge.",
            "Do not reuse 50% here, and do not reuse 60% on the charger."
          ]
        },
        {
          name: "The folders stay at CAD 4",
          source: "Prof study notes, W11 p.10",
          steps: [
            "Adding a line checks stock and does not reserve it. Checkout, or stationery completion, checks every line again.",
            "One failed line means no purchase and no stock change.",
            "Three folders bought at CAD 4 stay CAD 4 on the purchase after the catalogue becomes CAD 5. SupplyItem holds the current price. PurchaseEntry holds the price at completion."
          ]
        }
      ],
      diagram: "class-object",
      rows: [
        ["Requirement", "What Dave should see: approval only when the charger is available and charged enough"],
        ["Algorithm", "Check every condition, then one combined update"],
        ["Pseudocode", "The plan, with no language syntax and no output"],
        ["50%", "Charger boundary. 49% rejects. 50% can approve"],
        ["60%", "Museum boundary. Not the charger number"],
        ["Encapsulation", "loanOut() checks the rule that protects the status"],
        ["Test", "Expected result written first. A mismatch is a defect"],
        ["Integration", "The loan record and On Loan change together"],
        ["Historical price", "CAD 4 stays on the completed purchase"]
      ],
      clues: [
        ["“What should the user see?”", "The requirement, not the algorithm."],
        ["“Step by step” or “the order of the checks”", "The algorithm."],
        ["“No Python yet” or “language-independent”", "Pseudocode. It does not run."],
        ["A charger and 49, 50, or 80", "The 50% rule, plus availability."],
        ["A guide and 59 or 60", "The museum rule. Different threshold, LendingRecord, In Use."],
        ["“The method changed the status without checking”", "Encapsulation failed."],
        ["“Only isReady() was tested”", "Unit evidence. The paired status change needs an integration test."],
        ["“The catalogue price changed after the sale”", "The historical record keeps the old price."],
        ["“Expected result written after the bug appeared”", "The defect has been hidden."]
      ]
    },
    {
      week: "w12",
      title: "The cube, then the arm and the parcel",
      lead: "Graphics is taught on a cube and on a short animation. The cube supplies the geometry, the material, and the path to pixels. The arm and the dropped parcel supply the difference between a planned pose and a motion that uses physics.",
      scenes: [
        {
          name: "His cube",
          source: "Lecture Dec 4; Prof study notes, W12 p.11",
          steps: [
            "The origin is x = 0, y = 0, z = 0. On the WebGL axes he used, x points right, y points up, and z is the depth out of the screen.",
            "A vertex is where edges meet. The cube has 8 vertices and 6 faces. Four vertices define one face. On his diagram, 4, 5, 0, 1 were the front face and 7, 4, 5, 6 were the top.",
            "Position is the location. The normal is the direction the face points. Colour is RGBA, and alpha is transparency. A material such as metal or wood is a texture, a colour or an image on the surface.",
            "Modeling builds the scene. Rendering decides the pixel colours and turns the 3D scene into a 2D image. Displaying shows that image live or stores it."
          ]
        },
        {
          name: "The textured cube through the pipeline",
          source: "Prof study notes, W12 p.11",
          steps: [
            "Vertex processing works on the vertices.",
            "Rasterization produces fragments. A fragment is not yet a pixel.",
            "Fragment processing prepares the appearance, including the texture. Wrapping repeats the image. Filtering changes its size for the screen.",
            "Output merging produces the pixels on the 2D grid."
          ]
        },
        {
          name: "The arm places a parcel",
          source: "Prof study notes, W12 p.12",
          steps: [
            "The storyboard sketches the whole animation. It is not the final set of rendered frames.",
            "The starting pose and the ending pose are key frames. In-betweening fills the frames between them.",
            "How the joints pose the arm is kinematics. Where the parcel falls after it is released is dynamics, because that uses physical laws."
          ]
        }
      ],
      diagram: "pipeline",
      rows: [
        ["Origin", "x, y, and z are 0"],
        ["Vertex / face", "8 vertices on the cube. 4 of them make one face"],
        ["Normal", "The direction the face points, not its location"],
        ["Texture", "The metal or wood look. Applied in fragment processing"],
        ["Fragment", "A 3D projection of a pixel, before output merging"],
        ["Rendering", "Decides pixel colours. He told the class to watch this step"],
        ["Key frame", "One chosen pose, such as the start or the end"],
        ["In-betweening", "The frames filled between those poses"],
        ["Dynamics", "The parcel’s fall. Kinematics is the arm’s joints"]
      ],
      clues: [
        ["“x right, y up”", "The WebGL axes from the lecture. z is the depth."],
        ["“Where the face points”", "The normal, not the position."],
        ["“Metal” or “wood”", "A texture, not another vertex."],
        ["“Repeats across the surface”", "Wrapping. “Too big on screen” is filtering."],
        ["“Not a pixel yet”", "A fragment. Pixels come from output merging."],
        ["“The scene is built, the colours are not chosen”", "Modeling is done. Rendering is not."],
        ["“Starting pose and ending pose”", "Key frames. The fill is in-betweening."],
        ["“The parcel drops” or “a ball falls”", "Dynamics. The arm’s joints are kinematics."],
        ["The word “Phong” plus “like the sun”", "Diffuse on that slide. A smooth bounce in the notes is specular reflection."]
      ]
    },
    {
      week: "w13",
      title: "Snake on the console, then the engine",
      lead: "Game development starts as a console Snake made of letters, then asks what you add when the game needs pictures, online players, and falling objects. The engine slide is the one he called most important. Networking and the three AI jobs are separate decisions inside that same game.",
      scenes: [
        {
          name: "The letter Snake",
          source: "Lecture Dec 9; Lecture Dec 11",
          steps: [
            "Setup stores the start. The head is the letter O. The fruit is F. The boundary is a hash character. x and y are the snake. fruitX and fruitY are the fruit.",
            "The loop reads input, updates x and y, runs the logic, and draws. Eating the fruit is logic: place a new one at random.",
            "He split main, input, logic, and draw the way a car is split into parts, so each job has a place.",
            "A high-quality game replaces O and F with images. That console program is local, so shared play needs networking. A fall needs mathematics and physics you would otherwise write yourself."
          ]
        },
        {
          name: "What the engine is for",
          source: "Prof study notes, W13 p.13; Lecture Dec 11",
          steps: [
            "The Game Design Document is the shared description: story, gameplay, levels, interface, animation, effects, sound, and cut scenes.",
            "A library is code you call. OpenGL and Direct3D are graphics APIs. An engine is the place you also run and publish the game.",
            "The seven components are user controls, mathematics and physics, rendering, audio, networking, artificial intelligence, and memory management.",
            "From scratch, in the lecture, uses a language such as C++ and an IDE such as Visual Studio. Irrlicht and Ogre3D are free engines. Unity and Unreal are commercial.",
            "Polygons become triangles, then pixels. Many triangles at about 48 frames a second are why scene management exists. He told the class that graphics and games together are about 30%, 15% and 15% in the notes."
          ]
        },
        {
          name: "Chess, a race, and an agent who wants cover",
          source: "Lecture Dec 11; Prof study notes, W13 p.14",
          steps: [
            "TCP is the careful delivery: reliable and ordered, and slower. His picture was a signature. Chess fits it.",
            "UDP does not promise arrival or order, and it favours speed. His picture was leaving the package. A race fits it. A game may use more than one protocol.",
            "Seeking cover is decision making. The route around the obstacle is steering. The running movement is locomotion. Missing sound is audio, not one of those three."
          ]
        }
      ],
      diagram: "engine",
      rows: [
        ["O / F / hash", "Head, fruit, and the boundary on the console"],
        ["Logic", "Includes placing a new fruit after one is eaten"],
        ["Rendering component", "Images instead of the letters"],
        ["Networking", "Players share a session. The console Snake never leaves one machine"],
        ["Mathematics and physics", "The fall and the collision"],
        ["TCP", "The chess move that must arrive, in order"],
        ["UDP", "The race position that changes every moment"],
        ["Decision making", "Seek cover, or pick the winner"],
        ["Scene management", "Too many triangles. Not an AI role"]
      ],
      clues: [
        ["“The letter on the console”", "Snake from scratch. O, F, or the hash, depending on which letter."],
        ["“After the fruit is eaten”", "Logic places a new one. Draw only shows it."],
        ["“Pictures instead of letters”", "Rendering, and a reason for an engine."],
        ["“Two players online”", "Networking."],
        ["“It falls” or “it collides”", "Mathematics and physics."],
        ["“The move must arrive in order”", "TCP. “It must be fast and the state changes constantly” is UDP."],
        ["“The wrong action, and the route was fine”", "Decision making."],
        ["“The right action, and a bad route”", "Steering. A bad run animation is locomotion."],
        ["“The frame rate collapses because of the triangles”", "Scene management."]
      ]
    }
  ];

  function week(id) {
    return WEEKS.find(function (item) { return item.week === id; });
  }

  return { WEEKS: WEEKS, week: week };
});
