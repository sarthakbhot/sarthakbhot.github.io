# W13 Game development. Lecture slides and prof Test 2 notes.

M("w13", "gdd-engine",
  "What is the process of making a game called?",
  ["Game development", "Game rendering", "The Game Design Document", "Game networking"],
  "Game development",
  "The process of making a game is called game development.",
  "It starts with an idea, then design, then implementation.",
  "Game development lecture, slide 3",
  "The design is described in a Game Design Document.")

M("w13", "gdd-engine",
  "Which of these is not listed as Game Design Document content?",
  ["The company’s tax records", "The storyline", "Level design", "Sound effects"],
  "The company’s tax records",
  "The document describes the game: story, gameplay, levels, interface, animation, effects, sound, and cut scenes.",
  "The lecture also names weapons, the type of GUI animation, special effects, and dramatic cut scenes.",
  "Game development lecture, slide 4",
  "It is a shared description of what to build, not a billing file.")

M("w13", "gdd-engine",
  "Which skill is listed as fundamental?",
  ["A solid understanding of mathematics and physics", "Accounting", "Public speaking", "Network cabling certification"],
  "A solid understanding of mathematics and physics",
  "The source emphasizes mathematics and physics, 2D image editing, and programming in at least one language.",
  "The lecture prefers C++ or C, and names Photoshop as a 2D image editor.",
  "Game development lecture, slide 5",
  "Those are preparation. They are not a substitute for the design document.")

M("w13", "gdd-engine",
  "Which languages does the lecture prefer for this work?",
  ["C++ or C", "HTML or CSS only", "SQL only", "Swift only"],
  "C++ or C",
  "The lecture says the ability to program in at least one language, preferably C++ or C.",
  "Swift is the iPhone fit from the languages week. It is not the preference on this slide.",
  "Game development lecture, slide 5",
  "Building an engine from scratch in the notes uses a language such as C++ and an IDE such as Visual Studio.")

M("w13", "gdd-engine",
  "Which software is the lecture’s example of 2D image editing?",
  ["Photoshop", "Unreal Engine", "Ogre3D", "Visual Studio"],
  "Photoshop",
  "2D image editing is a fundamental skill. Photoshop is the example.",
  "Unreal and Unity are engines. Ogre3D is a free engine. Visual Studio is the IDE in the from-scratch path.",
  "Game development lecture, slide 5",
  "Image editing is not the same job as rendering the 3D scene.")

M("w13", "gdd-engine",
  "What is a game engine?",
  ["Software used to develop games", "A design document", "A graphics card", "A kind of controller"],
  "Software used to develop games",
  "A game engine is software used to develop games.",
  "It contains cooperating components. The lecture’s example name is Unity, among others.",
  "Game development lecture, slide 6",
  "You can use a ready-made engine or build one from scratch.")

M("w13", "gdd-engine",
  "In the C++ tutorial on the lecture slides, what kind of game was built?",
  ["A console game with standard C++ libraries and no graphics", "A 3D shooter in Unreal", "A browser game in JavaScript", "A native Swift iPhone game"],
  "A console game with standard C++ libraries and no graphics",
  "The slide says standard C++ libraries were used to build a game on a console screen, with no graphics.",
  "The later Unreal tutorial is a different slide: it shows the engine and adding an object.",
  "Game development lecture, slide 9",
  "High-quality graphics are why the lecture says you then need a graphics and animation engine.")

M("w13", "graphics-net",
  "What are the two graphics libraries named as most popular?",
  ["OpenGL and DirectX (Direct3D)", "Unity and Unreal", "TCP and UDP", "Photoshop and Visual Studio"],
  "OpenGL and DirectX (Direct3D)",
  "OpenGL and Direct3D are the graphics APIs in the notes.",
  "They render geometry from viewpoints. Unity and Unreal are engines. TCP and UDP are networking protocols.",
  "Game development lecture, slide 11",
  "A polygon is transformed into triangles before hardware rendering.")

M("w13", "graphics-net",
  "What are the building blocks of every 3D polygon rendering in this lecture?",
  ["Triangles", "Circles", "Pixels only, with no triangles", "Storyboard frames"],
  "Triangles",
  "Triangles are the building blocks. A polygon is converted into triangles for hardware rendering.",
  "All perspective transformations in that description are performed on the triangles.",
  "Game development lecture, slide 11",
  "Complex scenes can contain many triangles. Scene-management structures organize that work.")

M("w13", "graphics-net",
  "How do 2D and 3D games show their worlds, in the lecture?",
  ["2D uses sequential pictures; 3D uses triangles rendered with a transformation, shown as pixels", "2D uses triangles; 3D uses only sequential pictures", "Both use only text", "Both are defined as sound files"],
  "2D uses sequential pictures; 3D uses triangles rendered with a transformation, shown as pixels",
  "2D animation in this lecture is sequential pictures. 3D models are triangles rendered from viewpoints.",
  "Transformations place the view. The image appears as pixels.",
  "Game development lecture, slide 12",
  "Do not swap the 2D and 3D methods.",
  "", "2d-3d")

M("w13", "graphics-net",
  "Which protocol is connection-oriented and sends data reliably and in order?",
  ["TCP", "UDP", "DirectX", "A storyboard"],
  "TCP",
  "TCP is connection-oriented, reliable, and ordered.",
  "UDP is connectionless and does not guarantee arrival or order.",
  "Prof study notes, W13 p.14",
  "The lecture’s slower-paced examples for reliable ordered messages are games such as Ludo and chess.",
  "tcpudp", "tcp-udp")

M("w13", "game-ai",
  "Path planning belongs to which game AI area?",
  ["Steering", "Locomotion", "Decision making", "Rendering"],
  "Steering",
  "Steering is how the agent moves from one point to another, including a route or a movement pattern.",
  "Locomotion is the physical motion: walk, run, jump, or climb. Decision making chooses the action.",
  "Prof study notes, W13 p.14",
  "A poor route with the right action is a steering problem.",
  "ai", "steer-decide")

M("w13", "game-ai",
  "Which is listed as a decision-making technique?",
  ["Genetic algorithms", "Texture wrapping", "Motion capture", "Output merging"],
  "Genetic algorithms",
  "Decision making may use neural networks, genetic algorithms, or rule-based AI.",
  "The source does not require implementing those techniques in code. Know their role.",
  "Game development lecture, slide 14",
  "Motion capture belongs with kinematics in the graphics week, not with this decision list.")

M("w13", "gdd-engine",
  "The Unreal tutorial on the later lecture slide shows how to:",
  ["Use Unreal Engine and add an object", "Install apt packages", "Create a GitHub issue", "Write the console game with no graphics"],
  "Use Unreal Engine and add an object",
  "That slide is the Unreal tutorial, separate from the C++ console example.",
  "Unreal is listed with Unity as a commercial engine.",
  "Game development lecture, slide 15",
  "Irrlicht and Ogre3D are the free-engine examples.")

M("w13", "graphics-net",
  "A fast-paced game whose state changes rapidly favours which protocol in the notes?",
  ["UDP", "TCP", "Neither; the notes ban both", "Only a graphics API"],
  "UDP",
  "UDP is the fit when frequently changing state favours speed.",
  "TCP is the fit for slower-paced play where reliable ordered messages matter. A game need not use only one protocol.",
  "Prof study notes, W13 p.14",
  "UDP does not guarantee arrival or order.",
  "tcpudp", "tcp-udp")

M("w13", "gdd-engine",
  "Which of these belongs in a Game Design Document?",
  ["Cut scenes", "Operating-system driver source", "Payroll records", "Server billing invoices"],
  "Cut scenes",
  "The document includes story, gameplay, levels, interface, animation, effects, sound, and cut scenes.",
  "It is a shared description of what to build.",
  "Prof study notes, W13 p.13",
  "Weapons, GUI animation, and special effects are on the lecture list too.")

M("w13", "graphics-net",
  "In polygon rendering, polygons are converted into what before hardware rendering?",
  ["Triangles", "Key frames", "TCP segments as the geometry", "Storyboard panels"],
  "Triangles",
  "Polygons are converted into triangles for hardware rendering.",
  "Transformations place the view, and the image appears as pixels.",
  "Prof study notes, W13 p.13",
  "OpenGL and Direct3D are the APIs named for this work.")

M("w13", "graphics-net",
  "Which statement about UDP is true in the notes?",
  ["It does not guarantee arrival or order", "It guarantees successful delivery", "It is connection-oriented", "Every game must use only UDP"],
  "It does not guarantee arrival or order",
  "UDP is connectionless and does not guarantee arrival or order.",
  "The examples do not mean every game must use only one protocol, and UDP does not guarantee delivery.",
  "Prof study notes, W13 p.14",
  "The lecture also calls UDP fast, and lists a maximum buffer of 4096 bytes as a disadvantage.",
  "tcpudp", "tcp-udp")

M("w13", "game-ai",
  "An agent chooses the wrong action but follows its route correctly. Which responsibility needs work?",
  ["Decision making", "Steering", "Locomotion", "Audio"],
  "Decision making",
  "Choosing the action is decision making. Following the route is steering and locomotion.",
  "If the action is right but the route is poor, the responsibility that changes is steering.",
  "Prof study notes, W13 p.14",
  "Seeking cover is the decision. The path around an obstacle is steering. The run is locomotion.",
  "ai", "steer-decide")

M("w13", "game-ai",
  "An agent picks a suitable action but takes a poor route. Which responsibility needs work?",
  ["Steering", "Decision making", "Audio", "Memory management"],
  "Steering",
  "Steering is how the agent gets from one point to another.",
  "The action was already right, so decision making is not the failed part. A poor running animation would be locomotion.",
  "Prof study notes, W13 p.14",
  "Path planning and pattern-based movement are steering examples.",
  "ai", "locomotion-steering")

M("w13", "gdd-engine",
  "What do scene-management data structures do?",
  ["Organize rendering work as scenes full of triangles become complex", "Choose the agent’s action", "Guarantee UDP delivery", "Replace the audio component"],
  "Organize rendering work as scenes full of triangles become complex",
  "Scene management keeps a complex scene efficient. It is not one of the three AI roles.",
  "The lecture says thousands of triangles can bring the frame rate down, so those structures are for efficiency.",
  "Prof study notes, W13 p.13",
  "Rendering still generates the visual scene. Scene management organizes that work.")

M("w13", "gdd-engine",
  "What is the main purpose of the Game Design Document?",
  ["A shared description of what to build", "The engine’s source code", "A network trace", "A test log of one defect"],
  "A shared description of what to build",
  "The document describes the intended game so people share one description of what to build.",
  "It includes story, gameplay, levels, interface, animation, effects, sound, and cut scenes.",
  "Prof study notes, W13 p.13",
  "Implementation comes after that design, using a ready-made engine or one built from scratch.")

M("w13", "graphics-net",
  "How do 2D games commonly animate characters in these notes?",
  ["With sequential pictures", "With TCP packets as the pictures", "With memory-management charts", "With the Game Design Document as the animation"],
  "With sequential pictures",
  "2D games can animate characters with sequential pictures.",
  "3D games construct models with triangles and render them from viewpoints.",
  "Prof study notes, W13 p.13",
  "Sequential pictures are not triangles.",
  "", "2d-3d")

M("w13", "gdd-engine",
  "Which preparation does the source emphasize?",
  ["Mathematics and physics, 2D image editing, and programming in at least one language", "Only one engine’s menus", "Only a networking certificate", "Only drawing, with no programming"],
  "Mathematics and physics, 2D image editing, and programming in at least one language",
  "Those three are the preparation the professor’s notes emphasize.",
  "The lecture adds “preferably C++ or C” and Photoshop as the image-editing example.",
  "Prof study notes, W13 p.13",
  "You can still choose a ready-made engine afterward.")

M("w13", "gdd-engine",
  "Which component handles player input?",
  ["User controls", "Audio", "Memory management", "The Game Design Document"],
  "User controls",
  "User controls handle player input.",
  "Audio handles sounds. Memory management manages the memory the game uses. The design document is not an engine component.",
  "Prof study notes, W13 p.13",
  "Match the task: input, motion, drawing, sound, online play, action choice, or memory.",
  "engine")

M("w13", "gdd-engine",
  "Which component manages the memory the game uses?",
  ["Memory management", "User controls", "Audio", "Steering"],
  "Memory management",
  "Memory management is one of the seven engine components.",
  "Do not drop it when you list the engine. Steering is an AI responsibility, not this component’s name.",
  "Prof study notes, W13 p.13",
  "The seven are user controls, mathematics and physics, rendering, audio, networking, artificial intelligence, and memory management.",
  "engine")

M("w13", "graphics-net",
  "Why does the lecture say a network engine is needed?",
  ["So multiple players can meet in the same online session", "So a console game with no graphics can compile", "So Photoshop can edit a texture", "So the design document can be printed"],
  "So multiple players can meet in the same online session",
  "Networking supports players in a shared online session.",
  "High-quality graphics need a graphics and animation engine. Falling objects need mathematics and physics.",
  "Game development lecture, slide 10",
  "TCP and UDP are the protocol choices inside that networking discussion.")

M("w13", "game-ai",
  "Walk, run, jump, and climb are examples of:",
  ["Locomotion", "Steering", "Decision making", "Scene management"],
  "Locomotion",
  "Locomotion is how the character performs the physical motion.",
  "Steering plans the route. Decision making chooses the action. Scene management keeps complex rendering efficient.",
  "Prof study notes, W13 p.14",
  "Performing the run, after a route exists, is locomotion.",
  "ai", "locomotion-steering")

M("w13", "game-ai",
  "Neural networks, genetic algorithms, and rule-based AI are used for:",
  ["Decision making", "Locomotion only", "Texture filtering", "Package installation"],
  "Decision making",
  "Those three are the decision-making techniques named in the source.",
  "You are not asked to implement them. Know that they help choose an action.",
  "Game development lecture, slide 14",
  "A rule that selects “seek cover” is decision making even before any route exists.")

M("w13", "graphics-net",
  "The lecture lists which UDP disadvantage about buffer size?",
  ["A maximum buffer size of 4096 bytes", "A larger buffer than TCP", "No buffer, because delivery is guaranteed", "A buffer that replaces triangles"],
  "A maximum buffer size of 4096 bytes",
  "The slide lists UDP as not reliable and gives a maximum buffer size of 4096 bytes.",
  "TCP’s disadvantage on that slide is that it is not as fast as UDP in most cases. TCP’s advantage is reliable delivery and a large buffer.",
  "Game development lecture, slide 13",
  "Fast-paced shooters and races are the UDP examples. Chess and Ludo are the TCP examples.",
  "tcpudp", "tcp-udp")

M("w13", "gdd-engine",
  "Which pair are the free engine examples?",
  ["Irrlicht and Ogre3D", "Unreal and Unity", "OpenGL and Direct3D", "TCP and UDP"],
  "Irrlicht and Ogre3D",
  "Irrlicht and Ogre3D are the free engines on the slide. Unreal and Unity are the commercial examples.",
  "OpenGL and Direct3D are graphics APIs, not the engine examples. TCP and UDP are protocols.",
  "Game development lecture, slide 8",
  "A free engine is downloaded and used at no cost. A commercial engine may require a license fee.")

M("w13", "gdd-engine",
  "Which pair are the commercial engine examples?",
  ["Unreal Engine and Unity", "Irrlicht and Ogre3D", "OpenGL and Direct3D", "Photoshop and Visual Studio"],
  "Unreal Engine and Unity",
  "Unreal and Unity are the commercial examples. Irrlicht and Ogre3D are free.",
  "A commercial path on the methods slide is to download the engine and pay a license fee.",
  "Game development lecture, slide 8",
  "You can also build an engine from scratch with C++ and an IDE such as Visual Studio.")

M("w13", "game-ai",
  "Choosing an unsuitable destination, taking a poor route, and missing sound are three failures of:",
  ["Decision making, steering, and audio", "One single component that covers all three", "Only the rendering pipeline", "Only TCP"],
  "Decision making, steering, and audio",
  "The destination is the decision. The route is steering. Missing sound is the audio engine.",
  "One component cannot stand for all three, because they solve different problems.",
  "Prof study notes, W13 pp.16–17",
  "An unrealistic fall would point at mathematics and physics, which is a fourth symptom in the matching set.")

M("w13", "gdd-engine",
  "Falling objects are the job of which engine component?",
  ["Mathematics and physics", "Audio", "User controls", "Memory management"],
  "Mathematics and physics",
  "Mathematics and physics implement motion and falling objects.",
  "Rendering generates the visual scene. It does not, by itself, decide the fall.",
  "Prof study notes, W13 p.13",
  "Dynamics, from the graphics week, is the related idea of using physical laws.",
  "engine")

M("w13", "graphics-net",
  "What does the lecture say about perspective transformations?",
  ["They are performed on the triangles through the graphics APIs", "They are performed on the Game Design Document", "They replace UDP", "They are a kind of retrospective"],
  "They are performed on the triangles through the graphics APIs",
  "The graphics library renders triangles from a point of view, with perspective.",
  "A polygon becomes triangles before that hardware rendering.",
  "Game development lecture, slide 11",
  "The resulting image is pixels on the screen.")

M("w13", "gdd-engine",
  "High-quality graphics and animation, in the lecture, require you to:",
  ["Use or build a graphics and animation engine", "Avoid all engines", "Use only the console C++ example", "Store the art in a pull request"],
  "Use or build a graphics and animation engine",
  "The console C++ example had no graphics. High-quality graphics need an engine.",
  "Online multiplayer needs a network engine. Falling objects need mathematics and physics.",
  "Game development lecture, slide 10",
  "Scene-management structures are the efficiency tool when triangle counts get large.")

O("w13", "gdd-engine",
  "Put the game-development route in the order the answer key uses.",
  ["Build the preparation: mathematics and physics, 2D image editing, and programming",
   "Start with a game idea",
   "Design it in a Game Design Document",
   "Implement it with a ready-made engine or one built from scratch"],
  "Preparation comes first in that ordering, then the idea, then the shared design, then the build.",
  "The professor’s notes also say development starts with an idea, followed by design and implementation. The vetted four-step order places the skill preparation before the idea.",
  "Prof study notes, W13 p.13",
  "The design document includes story, gameplay, levels, interface, animation, effects, sound, and cut scenes.")

O("w13", "graphics-net",
  "Put the polygon-to-screen workflow in order.",
  ["Build the model from polygons",
   "Convert the polygons into triangles for hardware rendering",
   "Apply transformations to place the view",
   "The image appears as pixels"],
  "Hardware rendering uses triangles, the view is placed by transformations, and pixels are the result.",
  "OpenGL and Direct3D are the APIs that support rendering from viewpoints.",
  "Prof study notes, W13 p.13",
  "2D games, by contrast, can animate with sequential pictures.")

O("w13", "game-ai",
  "An agent reaches cover. Put the work in order.",
  ["The agent selects seek cover as its action",
   "The agent plans a route around the obstacle",
   "The agent performs the running movement along the route",
   "The agent arrives at cover"],
  "The action is chosen before the route, and the run follows the route.",
  "Decision making, then steering, then locomotion.",
  "Prof study notes, W13 p.14",
  "A wrong action with a correct route is still a decision-making problem.")

O("w13", "gdd-engine",
  "Put these engine needs in the order the lecture argues for them.",
  ["A console prototype can exist with standard libraries and no graphics",
   "High-quality graphics need a graphics and animation engine",
   "Shared online play needs a network engine",
   "A complex triangle scene needs scene-management structures for efficiency"],
  "Each need appears when the game asks for something the previous setup does not provide.",
  "Mathematics and physics are the component for falling objects, alongside these needs.",
  "Game development lecture, slides 9 and 10",
  "Memory management is still one of the seven components even though it is not this sequence.")

O("w13", "graphics-net",
  "Put a 3D model’s appearance on screen in order.",
  ["Triangles form the 3D model",
   "A viewpoint is chosen",
   "A matrix transformation renders that view",
   "The result is shown as pixels"],
  "The model exists before a view of it can be rendered, and pixels are the result.",
  "The lecture contrasts this with 2D sequential pictures.",
  "Game development lecture, slide 12",
  "Polygons were converted into those triangles first.")

O("w13", "game-ai",
  "Put the diagnosis of three symptoms in the order the notes tell the story.",
  ["The character chooses an unsuitable destination",
   "The character then takes a poor route",
   "The running motion itself may still be a separate question",
   "Missing sound is yet another component, the audio engine"],
  "Choice, route, body movement, and sound are four different responsibilities.",
  "Decision making, steering, locomotion, and audio do not collapse into one component.",
  "Prof study notes, W13 pp.14 and 16",
  "An unrealistic fall would be mathematics and physics instead of audio.")

O("w13", "gdd-engine",
  "Put the ways of obtaining an engine in the order the methods slide groups them.",
  ["Decide to use a ready-made engine or to build one",
   "A free ready-made engine is downloaded at no cost",
   "A commercial ready-made engine may require a license fee",
   "Building from scratch uses a language such as C++ and an IDE such as Visual Studio"],
  "The first fork is ready-made versus scratch. Free and commercial are the two ready-made paths.",
  "Unity and Unreal are commercial examples. Irrlicht and Ogre3D are free examples.",
  "Game development lecture, slide 7",
  "The engine you obtain still has the seven components to account for.")

O("w13", "graphics-net",
  "Put the protocol choice in the order a careful answer uses.",
  ["Name what the game needs: reliable ordered messages, or speed for rapid state",
   "If reliable ordered messages matter, TCP fits the notes’ slower-paced examples",
   "If rapidly changing state favours speed, UDP fits",
   "Remember UDP does not guarantee arrival or order, and a game need not use only one protocol"],
  "The requirement decides the protocol. The guarantee is part of the answer, not an afterthought.",
  "Chess and Ludo illustrate TCP. Fast-paced shooters and races illustrate UDP.",
  "Prof study notes, W13 p.14",
  "Do not say UDP guarantees delivery.",
  "tcpudp", "tcp-udp")

P("w13", "game-ai",
  "Match each responsibility to its job.",
  [["Locomotion", "Walk, run, jump, or climb"],
   ["Steering", "Move from one point to another, such as planning a route"],
   ["Decision making", "Choose an action using rules or another AI technique"],
   ["Scene management", "Keep a complex scene efficient"]],
  "Body movement, route, chosen action, and rendering efficiency are four different jobs.",
  "Neural networks, genetic algorithms, and rule-based AI belong to decision making.",
  "Prof study notes, W13 p.14",
  "Seek cover, plan around an obstacle, then run.",
  "ai", "steer-decide")

P("w13", "gdd-engine",
  "Match each engine component to the need it serves.",
  [["User controls", "Handle player input"],
   ["Audio", "Handle sounds and sound effects"],
   ["Networking", "Support players in a shared online session"],
   ["Memory management", "Manage the memory used by the game"]],
  "Input, sound, online play, and memory are four of the seven components.",
  "The other three are mathematics and physics, rendering, and artificial intelligence.",
  "Prof study notes, W13 p.13",
  "Missing sound is the audio component, not steering.",
  "engine")

P("w13", "game-ai",
  "Match each symptom to the responsibility.",
  [["Chooses an unsuitable destination", "Decision making"],
   ["Takes a poor route", "Steering"],
   ["Sound is missing", "Audio"],
   ["A falling object moves unrealistically", "Mathematics and physics"]],
  "Four symptoms, four different parts. One component does not cover the others.",
  "The practice response in the professor’s notes uses decision making, steering, and audio for the first three.",
  "Prof study notes, W13 pp.16–17",
  "Locomotion would be the right name if the run itself looked wrong while the route was fine.",
  "ai")

P("w13", "graphics-net",
  "Match each term to its description.",
  [["TCP", "Connection-oriented, reliable, and ordered"],
   ["UDP", "Connectionless, with no guarantee of arrival or order"],
   ["OpenGL and Direct3D", "Graphics APIs for rendering geometry from viewpoints"],
   ["Game Design Document", "A shared description of what to build"]],
  "Two protocols, the graphics APIs, and the design document are different.",
  "UDP favouring speed does not mean it guarantees delivery.",
  "Prof study notes, W13 pp.13–14",
  "Triangles are what those graphics APIs render after polygons are converted.",
  "tcpudp", "tcp-udp")

P("w13", "gdd-engine",
  "Match each engine to the description on the lecture slides.",
  [["Unreal Engine", "A commercial engine, and the later tutorial for adding an object"],
   ["Unity", "A commercial engine named beside Unreal"],
   ["Irrlicht", "A free engine example"],
   ["Ogre3D", "The other free engine example"]],
  "Unreal and Unity are the commercial pair. Irrlicht and Ogre3D are the free pair.",
  "A free engine is downloaded at no cost. A commercial engine may require a license fee. OpenGL is a graphics API, not one of these four.",
  "Game development lecture, slide 8",
  "A third path is to write the engine from scratch.")

P("w13", "gdd-engine",
  "Match each need to what solves it.",
  [["High-quality graphics and animation", "A graphics and animation engine"],
   ["Several players in one online session", "A network engine"],
   ["Motion and objects falling", "Mathematics and physics"],
   ["Thousands of triangles slowing the frame rate", "Scene-management data structures"]],
  "Drawing, online play, physical motion, and efficiency are different needs.",
  "The lecture states each of these needs on the “why engines” slide.",
  "Game development lecture, slide 10",
  "Memory management is a component too, but it is not the fix named for the triangle-count problem.")

P("w13", "graphics-net",
  "Match each statement to TCP or UDP as the lecture’s table states it.",
  [["Reliable, with a large buffer", "TCP: reliable and ordered"],
   ["Fast, and not reliable", "UDP: connectionless and not reliable"],
   ["Better fit for chess or Ludo in the notes", "TCP: the slower-paced examples"],
   ["The slide’s maximum buffer of 4096 bytes", "UDP: the buffer size the slide states"]],
  "Reliability and the large buffer go with TCP. Speed, no reliability guarantee, and the 4096-byte note go with UDP.",
  "TCP is not as fast as UDP in most cases, on that slide.",
  "Game development lecture, slide 13",
  "Fast-paced shooters and races are the UDP game examples.",
  "", "tcp-udp")

P("w13", "game-ai",
  "Match each AI question to the role that answers it.",
  [["How does the body walk, run, jump, or climb?", "Locomotion"],
   ["How does the agent move from one point to another?", "Steering"],
   ["Which action should the agent choose?", "Decision making"],
   ["Which techniques does the source name for that choice?", "Neural networks, genetic algorithms, and rule-based AI"]],
  "The three roles ask different questions. The technique list belongs to decision making.",
  "You do not have to implement the techniques. Know their role.",
  "Prof study notes, W13 p.14",
  "A correct action with a poor route is steering, not a new decision technique.",
  "ai", "locomotion-steering")

card("w13", "Game Design Document", "A shared description of the game: story, gameplay, levels, interface, animation, effects, sound, and cut scenes.", "Prof study notes, W13 p.13")
card("w13", "Preparation", "Mathematics and physics, 2D image editing such as Photoshop, and programming in at least one language, preferably C++ or C.", "Game development lecture, slide 5")
card("w13", "Seven components", "User controls, mathematics and physics, rendering, audio, networking, artificial intelligence, memory management.", "Prof study notes, W13 p.13")
card("w13", "How you get an engine", "Ready-made free (Irrlicht, Ogre3D), ready-made commercial (Unreal, Unity), or from scratch with C++ and an IDE such as Visual Studio.", "Game development lecture, slides 7 and 8")
card("w13", "Triangles", "Polygons are converted into triangles for hardware rendering. OpenGL and Direct3D render them from viewpoints. The image appears as pixels.", "Prof study notes, W13 p.13")
card("w13", "2D vs 3D games", "2D: sequential pictures. 3D: triangles, a transformation, then pixels.", "Game development lecture, slide 12")
card("w13", "TCP", "Connection-oriented, reliable, ordered. Slower-paced play such as chess or Ludo. Not as fast as UDP in most cases.", "Game development lecture, slide 13")
card("w13", "UDP", "Connectionless. No guarantee of arrival or order. Favours speed when state changes rapidly. The slide lists a 4096-byte maximum buffer.", "Prof study notes, W13 p.14")
card("w13", "Not only one protocol", "The examples do not mean every game must use only one protocol, and UDP does not guarantee delivery.", "Prof study notes, W13 p.14")
card("w13", "Three AI roles", "Locomotion: walk, run, jump, climb. Steering: the route. Decision making: the action, using neural networks, genetic algorithms, or rules.", "Prof study notes, W13 p.14")
card("w13", "Seek cover", "Choosing cover is decision making. The route is steering. The run is locomotion.", "Prof study notes, W13 p.14")
card("w13", "Three symptoms", "Bad destination: decision making. Poor route: steering. Missing sound: audio. An unrealistic fall: mathematics and physics.", "Prof study notes, W13 pp.16–17")
card("w13", "Scene management", "Organizes rendering when a scene has many triangles and the frame rate would otherwise fall.", "Game development lecture, slide 10")
card("w13", "Console C++ example", "Standard C++ libraries, a console screen, no graphics. The Unreal slide is the separate tutorial for adding an object.", "Game development lecture, slides 9 and 15")

sheet("w13", "W13 Game development", [
  {"h": "Document and preparation", "rows": [
    ["Game development", "Making a game: idea, then design, then implementation"],
    ["Game Design Document", "Story, gameplay, levels, interface, animation, effects, sound, cut scenes"],
    ["Also on the slide", "Weapons, GUI animation, special effects, dramatic cut scenes"],
    ["Preparation", "Mathematics and physics; 2D editing such as Photoshop; at least one language, preferably C++ or C"]
  ]},
  {"h": "Seven engine components", "ol": [
    "User controls — player input",
    "Mathematics and physics — motion and falling",
    "Rendering — the visual scene",
    "Audio — sounds and effects",
    "Networking — a shared online session",
    "Artificial intelligence — movement and action selection",
    "Memory management — the memory the game uses"
  ]},
  {"h": "Engines", "rows": [
    ["Commercial", "Unreal, Unity; a license fee may apply"],
    ["Free", "Irrlicht, Ogre3D"],
    ["From scratch", "C++ and an IDE such as Visual Studio"],
    ["Console tutorial", "Standard C++ libraries, no graphics"],
    ["Unreal tutorial", "Use the engine and add an object"]
  ]},
  {"h": "On screen", "rows": [
    ["Graphics APIs", "OpenGL and Direct3D"],
    ["Triangles", "Polygons are converted into triangles before hardware rendering"],
    ["2D", "Sequential pictures"],
    ["3D", "Triangles, a transformation, then pixels"],
    ["Many triangles", "Scene-management structures keep the work efficient"]
  ]},
  {"h": "TCP vs UDP", "rows": [
    ["TCP", "Connection-oriented, reliable, ordered; chess and Ludo; large buffer; not as fast as UDP in most cases"],
    ["UDP", "Connectionless; no guarantee of arrival or order; fast-changing games; slide says max buffer 4096 bytes"],
    ["Careful claim", "A game need not use only one protocol. UDP does not guarantee delivery"]
  ]},
  {"h": "Three AI roles", "rows": [
    ["Decision making", "Which action? Neural networks, genetic algorithms, or rules. Seek cover."],
    ["Steering", "Which route? Path planning or a movement pattern."],
    ["Locomotion", "How does the body move? Walk, run, jump, climb."]
  ]}
])
