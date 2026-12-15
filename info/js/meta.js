/* Course structure for INFO15514 Test 2. Weights are shares of questions. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.INFOMeta = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const WEEKS = [
    { id: "w8", num: "W8", name: "Operating Systems", blurb: "Linux and Unix terminal", weight: 0.1625, questions: 13, marks: 18, study: 3 },
    { id: "w9", num: "W9", name: "Programming Languages", blurb: "Paradigms, fit, and objects", weight: 0.1625, questions: 13, marks: 18, study: 4 },
    { id: "w10", num: "W10", name: "Software Engineering", blurb: "Lifecycle, Scrum, GitHub", weight: 0.175, questions: 14, marks: 19, study: 2 },
    { id: "w11", num: "W11", name: "Object-Oriented Programming", blurb: "Rules, models, and tests", weight: 0.20, questions: 16, marks: 22, study: 1 },
    { id: "w12", num: "W12", name: "Computer Graphics", blurb: "Pipeline, light, animation", weight: 0.15, questions: 12, marks: 16, study: 5 },
    { id: "w13", num: "W13", name: "Game Development", blurb: "Engines, networking, AI", weight: 0.15, questions: 12, marks: 17, study: 6 }
  ];

  const STUDY_ORDER = ["w11", "w10", "w8", "w9", "w12", "w13"];

  const TOPICS = [
    { id: "os-services", week: "w8", name: "OS services and the file read", share: 0.28 },
    { id: "processes", week: "w8", name: "Program, process, scheduler", share: 0.28 },
    { id: "paths", week: "w8", name: "Paths, files, and commands", share: 0.24 },
    { id: "packages", week: "w8", name: "apt, sudo, and WinGet", share: 0.20 },
    { id: "lang-concepts", week: "w9", name: "Shared language concepts", share: 0.22 },
    { id: "paradigms", week: "w9", name: "Four paradigms", share: 0.26 },
    { id: "lang-choice", week: "w9", name: "Choosing a language", share: 0.26 },
    { id: "domain-objects", week: "w9", name: "Domain objects, Shift, CSV", share: 0.26 },
    { id: "sdlc", week: "w10", name: "Eight lifecycle activities", share: 0.28 },
    { id: "requirements", week: "w10", name: "Functional vs quality, stories", share: 0.24 },
    { id: "scrum", week: "w10", name: "Scrum roles, events, artifacts", share: 0.26 },
    { id: "github", week: "w10", name: "GitHub flow", share: 0.22 },
    { id: "trace-rules", week: "w11", name: "Lending and loan rules", share: 0.28 },
    { id: "oop-model", week: "w11", name: "Class, object, encapsulation", share: 0.24 },
    { id: "testing", week: "w11", name: "Unit, integration, boundary, regression", share: 0.26 },
    { id: "history-price", week: "w11", name: "Cart, stock, historical price", share: 0.22 },
    { id: "geometry", week: "w12", name: "Vertices, mesh, coordinates", share: 0.26 },
    { id: "pipeline", week: "w12", name: "Rendering pipeline", share: 0.28 },
    { id: "light", week: "w12", name: "Light and texture", share: 0.22 },
    { id: "animation", week: "w12", name: "Animation and motion", share: 0.24 },
    { id: "gdd-engine", week: "w13", name: "Design document and engine parts", share: 0.36 },
    { id: "graphics-net", week: "w13", name: "Triangles, TCP and UDP", share: 0.32 },
    { id: "game-ai", week: "w13", name: "Three game AI roles", share: 0.32 }
  ];

  const PAIRS = [
    { id: "program-process", name: "Program vs process", week: "w8" },
    { id: "waiting-runnable", name: "Waiting vs runnable", week: "w8" },
    { id: "absolute-relative", name: "Absolute vs relative path", week: "w8" },
    { id: "apt-update-install", name: "apt update vs apt install", week: "w8" },
    { id: "cp-rm", name: "cp vs rm", week: "w8" },
    { id: "functional-quality", name: "Functional vs quality requirement", week: "w10" },
    { id: "analysis-design", name: "Analysis vs design", week: "w10" },
    { id: "waterfall-agile", name: "Waterfall vs Agile", week: "w10" },
    { id: "backlogs", name: "Product Backlog vs Sprint Backlog", week: "w10" },
    { id: "review-retro", name: "Sprint Review vs Retrospective", week: "w10" },
    { id: "pr-done", name: "Pull request vs Done", week: "w10" },
    { id: "class-object", name: "Class vs object", week: "w11" },
    { id: "unit-integration", name: "Unit vs integration test", week: "w11" },
    { id: "boundary-regression", name: "Boundary vs regression test", week: "w11" },
    { id: "encapsulation-abstraction", name: "Encapsulation vs abstraction", week: "w11" },
    { id: "current-historical", name: "Current price vs price at purchase", week: "w11" },
    { id: "procedural-functional", name: "Procedural vs functional", week: "w9" },
    { id: "declarative-procedural", name: "Declarative vs procedural", week: "w9" },
    { id: "dynamics-kinematics", name: "Dynamics vs kinematics", week: "w12" },
    { id: "reflection-refraction", name: "Reflection vs refraction", week: "w12" },
    { id: "specular-diffuse", name: "Specular vs diffuse reflection", week: "w12" },
    { id: "ambient-emissive", name: "Ambient vs emissive light", week: "w12" },
    { id: "model-render", name: "Modeling vs rendering", week: "w12" },
    { id: "wrap-filter", name: "Texture wrapping vs filtering", week: "w12" },
    { id: "tcp-udp", name: "TCP vs UDP", week: "w13" },
    { id: "steer-decide", name: "Steering vs decision making", week: "w13" },
    { id: "locomotion-steering", name: "Locomotion vs steering", week: "w13" },
    { id: "2d-3d", name: "2D pictures vs 3D triangles", week: "w13" }
  ];

  const SESSIONS = [
    { id: "tue", label: "Tue night", when: "Tue Dec 15", minutes: "50 min" },
    { id: "wed", label: "Wed evening", when: "Wed Dec 16", minutes: "55 min" },
    { id: "thu", label: "Thursday", when: "Thu Dec 17", minutes: "60 min" }
  ];

  function week(id) {
    return WEEKS.find(function (w) { return w.id === id; });
  }
  function topic(id) {
    return TOPICS.find(function (t) { return t.id === id; });
  }

  return {
    WEEKS: WEEKS,
    STUDY_ORDER: STUDY_ORDER,
    TOPICS: TOPICS,
    PAIRS: PAIRS,
    SESSIONS: SESSIONS,
    week: week,
    topic: topic,
    PASS_PCT: 36,
    COMFORT_PCT: 60,
    MOCK_MARKS: 110,
    PASS_MARKS: 40,
    COMFORT_MARKS: 66
  };
});
