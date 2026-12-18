# Test 2 bank. Study notes are the core. Slides fill gaps the notes point at.
# No lecture-transcript anecdotes. No cloud computing.

FILE = (
    "A text editor needs the contents of notes.txt and cannot talk to the disk itself. "
    "It asks the operating system to open the file. The operating system must interpret the path, "
    "decide whether this user may read it, and only then have the filesystem and the device driver return the bytes."
)
SCHED = (
    "A music player and a text editor are both open. The editor is waiting for the next keypress. "
    "The music player is ready to run. The computer may have one CPU core or more than one. "
    "A scheduler chooses which runnable thread receives CPU time."
)
PATHS = (
    "A student is at a terminal, creating a practice folder, writing notes.txt, copying it, and checking the copy. "
    "Windows and Ubuntu do not use the same path separator or the same commands. "
    "A delete from the Ubuntu terminal does not go to a desktop recycle bin."
)
PKG = (
    "The command tree is not available yet. On Ubuntu, apt is the package tool used in the notes. "
    "The task is to refresh package information, inspect tree, install it, and prove that the command launches. "
    "The shell may already be root."
)
SHIFT = (
    "A campus app records volunteer sign-ups for shifts. Shift S24 is the Saturday welcome desk. "
    "Its capacity is 6 and 4 volunteers are already signed up. "
    "A sign-up that would push the volunteer count above capacity must be refused, and the count must stay at capacity."
)
LANG = (
    "One campus system has several parts. A browser page must react to a click. A script on one computer reads a CSV and writes a summary. "
    "A kiosk runs as a Windows desktop app. A native iPhone screen uses Apple frameworks. "
    "The language is chosen for the part that is being built, not as a universal rule for the whole product."
)
CSV = (
    "A script reads rows that each contain a sensor id, a date, and a reading. "
    "A missing reading or a negative reading is rejected and is not treated as zero. "
    "The monthly average uses only accepted readings, and each sensor-month stays in its own group."
)
LOAN = (
    "Students cannot tell which loaner laptops are free before they travel to campus. "
    "The app must let a student see availability and request an available laptop. "
    "When stock is zero, the page shows Unavailable and blocks the request. Student data stays protected, and the screens must be accessible."
)
AGILE = (
    "The laptop-loan team does not yet know every staff rule. "
    "They can ship one usable piece at a time: first the student sees which laptops are free, then the student can request one, then staff confirm. "
    "If the team already knew every rule and could wait, they could instead build the whole application and publish once."
)
SCRUM = (
    "The laptop-loan work is organized with Scrum. One person orders the backlog by value. "
    "Another helps when a service the team needs goes down. The people in the sprint decide how to build the selected work. "
    "A finished increment must be usable and meet the Definition of Done."
)
GH = (
    "The stock page is a change to the laptop-loan app. The current version stays while the new work is done on a branch. "
    "A pull request is where the change is reviewed and tested before it is combined. "
    "Opening or merging that request does not by itself mean the work is Done."
)
CHARGER = (
    "Dave wants a portable charger for two hours. The app approves only when that charger is Available and its battery is at least 50 percent. "
    "Approval creates a loan and marks the charger On Loan together. "
    "A rejection stores no loan and leaves the charger unchanged. Charger C12 is one real charger."
)
MUSEUM = (
    "A museum lends audio guides. This rule is not the charger rule. "
    "A guide must be available and charged to at least 60 percent. "
    "Success creates a LendingRecord and sets the guide to In Use together. A failure changes neither the record nor the guide. Guide M8 is one real guide."
)
CART = (
    "A stationery request checks the quantity when a line is added, but it does not reserve the stock. "
    "At completion every line is checked again, and the purchase is all or nothing. "
    "A completed purchase keeps the unit price from that moment. Three folders were bought at 4 Canadian dollars each."
)
CUBE = (
    "A scene contains one cube. The axes meet where x, y, and z are all 0. "
    "On the WebGL axes in the notes, x points right, y points up, and z is the depth out of the screen. "
    "The cube has 8 vertices and 6 faces. Four vertices define one face. A normal is the direction a face points, not its location."
)
PIPE = (
    "The cube has been modeled and still has to become a picture on the screen. "
    "Vertex processing works on vertices. Rasterization produces fragments. Fragment processing prepares appearance, including texture. "
    "Output merging produces pixels. A fragment is not yet a pixel."
)
ANIM = (
    "An animation shows a mechanical arm placing a parcel and then letting go. "
    "A storyboard sketches the whole piece. The starting pose and the ending pose are key frames. "
    "In-betweening fills the frames between those poses. The joints of the arm and the fall of the parcel are different questions."
)
LIGHT = (
    "Light reaches the surface of the cube. Light that bounces off is reflection. A smooth bounce and a scattered bounce are different. "
    "Light that passes into the surface is refraction. "
    "Separately, the Phong model on the graphics slides names distant light, a bulb, constant scene light, and light the object itself emits."
)
GDD = (
    "A team is about to build a game. They write one Game Design Document so everyone shares the same description. "
    "It includes the story, gameplay, levels, interface, animation, effects, sound, and cut scenes. "
    "It describes the game they will build. It is not a financial record."
)
ENGINE = (
    "The team must cover seven jobs: player input, motion and falling, pictures, sound, players in one online session, choosing actions, and the memory the game uses. "
    "They can use a ready-made engine or build the game with a language and development tools. "
    "A graphics library is something the program calls. An engine is also where the game is run and published."
)
NET = (
    "One game is chess: a move must arrive, and it must arrive in order. "
    "Another is a race: the position changes constantly and speed matters. "
    "The notes do not say that every game uses only one protocol, and they do not say that the faster protocol guarantees delivery."
)
AI = (
    "A game character decides to seek cover, plans a route around an obstacle, and then runs. "
    "Choosing the action, finding the route, and performing the run are three different jobs. "
    "A scene that becomes too heavy because it contains many triangles is not one of those three jobs."
)

def mc(week, topic, prompt, options, answer, rule, why, source, situation="", example="", priority="high"):
    M(week, topic, prompt, options, answer, rule, why, source, example)
    QUESTIONS[-1]["priority"] = priority
    QUESTIONS[-1]["_explicit"] = True
    QUESTIONS[-1]["situation"] = situation

def od(week, topic, prompt, items, rule, why, source, situation="", example="", priority="high"):
    O(week, topic, prompt, items, rule, why, source, example)
    QUESTIONS[-1]["priority"] = priority
    QUESTIONS[-1]["_explicit"] = True
    QUESTIONS[-1]["situation"] = situation

def ma(week, topic, prompt, pairs, rule, why, source, situation="", example="", priority="high"):
    P(week, topic, prompt, pairs, rule, why, source, example)
    QUESTIONS[-1]["priority"] = priority
    QUESTIONS[-1]["_explicit"] = True
    QUESTIONS[-1]["situation"] = situation
