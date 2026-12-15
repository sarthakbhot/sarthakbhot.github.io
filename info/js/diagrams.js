/* Inline diagrams drawn from the course notes. No outside images. */
(function (root) {
  function svg(title, body, w, h) {
    return (
      '<svg class="diagram" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + title + '">' +
      "<title>" + title + "</title>" + body + "</svg>"
    );
  }
  function box(x, y, w, h, label, sub) {
    return (
      '<g class="dbox"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + (sub ? 28 : 36)) + '" text-anchor="middle">' + label + "</text>" +
      (sub ? '<text class="sub" x="' + (x + w / 2) + '" y="' + (y + 50) + '" text-anchor="middle">' + sub + "</text>" : "") +
      "</g>"
    );
  }
  let arrowSerial = 0;
  function arrow(x1, y, x2) {
    arrowSerial += 1;
    const id = "arrow" + arrowSerial;
    return (
      '<defs><marker id="' + id + '" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">' +
      '<path d="M0,0 L6,3 L0,6 Z" class="arrowhead"/></marker></defs>' +
      '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" marker-end="url(#' + id + ')"/>'
    );
  }

  const DIAGRAMS = {
    "os-layers": function () {
      return svg("Application, OS service, driver, hardware",
        box(16, 70, 130, 72, "Application", "asks to read a file") +
        arrow(148, 106, 176) +
        box(178, 70, 130, 72, "OS service", "path and permission") +
        arrow(310, 106, 338) +
        box(340, 70, 130, 72, "Driver", "talks to the device") +
        arrow(472, 106, 500) +
        box(502, 70, 120, 72, "Hardware", "SSD, display") +
        '<text class="sub" x="320" y="180" text-anchor="middle">The reply returns to the app as data or an error</text>',
        640, 210);
    },
    "program-process": function () {
      return svg("Program on storage versus a running process",
        box(24, 40, 260, 150, "", "") +
        '<text x="154" y="78" text-anchor="middle">Program</text>' +
        '<text class="sub" x="154" y="108" text-anchor="middle">Stored instructions</text>' +
        '<text class="sub" x="154" y="132" text-anchor="middle">Still a program when idle</text>' +
        '<text class="sub" x="154" y="156" text-anchor="middle">Can be launched twice</text>' +
        box(356, 40, 260, 150, "", "") +
        '<text x="486" y="78" text-anchor="middle">Process</text>' +
        '<text class="sub" x="486" y="108" text-anchor="middle">Running instance</text>' +
        '<text class="sub" x="486" y="132" text-anchor="middle">Id, address space, handles</text>' +
        '<text class="sub" x="486" y="156" text-anchor="middle">At least one thread</text>',
        640, 220);
    },
    "file-read": function () {
      const steps = [
        ["1. App asks", "to open the file"],
        ["2. OS checks", "path and permission"],
        ["3. Driver", "retrieves the data"],
        ["4. OS returns", "the contents"]
      ];
      let body = "";
      steps.forEach(function (s, i) {
        const x = 16 + i * 156;
        body += box(x, 48, 146, 110, s[0], s[1]);
        if (i < 3) body += arrow(x + 146, 100, x + 156);
      });
      return svg("Four steps of a successful file read", body, 640, 200);
    },
    apt: function () {
      const steps = ["sudo apt update", "apt show tree", "sudo apt install tree", "tree --version"];
      const subs = ["refresh metadata", "show package info", "install the package", "verify it launches"];
      let body = "";
      steps.forEach(function (s, i) {
        const y = 24 + i * 52;
        body += '<rect x="24" y="' + y + '" width="36" height="36" rx="18"/>';
        body += '<text x="42" y="' + (y + 24) + '" text-anchor="middle">' + (i + 1) + "</text>";
        body += '<text class="left" x="76" y="' + (y + 16) + '">' + s + "</text>";
        body += '<text class="sub left" x="76" y="' + (y + 34) + '">' + subs[i] + "</text>";
      });
      return svg("Ubuntu package sequence for tree", body, 640, 240);
    },
    paradigms: function () {
      const items = [
        ["Procedural", "Sequence of steps"],
        ["Object-oriented", "State and methods"],
        ["Functional", "Transform values"],
        ["Declarative", "State the result"]
      ];
      let body = "";
      items.forEach(function (s, i) {
        const x = 20 + (i % 2) * 310;
        const y = 24 + Math.floor(i / 2) * 90;
        body += box(x, y, 290, 74, s[0], s[1]);
      });
      return svg("Four programming paradigms", body, 640, 220);
    },
    sdlc: function () {
      const steps = ["Problem", "Requirements", "Analysis", "Design", "Implement", "Test", "Deploy", "Maintain"];
      let body = "";
      steps.forEach(function (s, i) {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const x = 16 + col * 156;
        const y = 28 + row * 88;
        body += box(x, y, 144, 64, (i + 1) + ". " + s, "");
      });
      body += '<text class="sub" x="320" y="210" text-anchor="middle">Activities can overlap and repeat when feedback finds a gap</text>';
      return svg("Eight software lifecycle activities", body, 640, 230);
    },
    scrum: function () {
      return svg("Scrum accountabilities and the sprint cycle",
        box(20, 24, 180, 70, "Product Owner", "value and backlog order") +
        box(230, 24, 180, 70, "Scrum Master", "Scrum and impediments") +
        box(440, 24, 180, 70, "Developers", "plan and the increment") +
        box(20, 130, 140, 64, "Planning", "goal, selection, how") +
        box(176, 130, 140, 64, "Daily Scrum", "progress to the goal") +
        box(332, 130, 140, 64, "Review", "inspect the increment") +
        box(488, 130, 132, 64, "Retro", "improve teamwork"),
        640, 220);
    },
    github: function () {
      const steps = [
        ["Issue", "work and criteria"],
        ["Branch", "from main"],
        ["Commit", "a recorded change"],
        ["Pull request", "a proposal, not Done"]
      ];
      let body = "";
      steps.forEach(function (s, i) {
        const x = 16 + i * 156;
        body += box(x, 50, 146, 90, s[0], s[1]);
        if (i < 3) body += arrow(x + 146, 95, x + 156);
      });
      body += '<text class="sub" x="320" y="180" text-anchor="middle">Then review, address feedback, merge, and verify the board</text>';
      return svg("GitHub flow for one change", body, 640, 200);
    },
    "class-object": function () {
      return svg("Class compared with one object",
        box(24, 36, 280, 160, "", "") +
        '<text x="164" y="70" text-anchor="middle">Class AudioGuide</text>' +
        '<text class="sub" x="164" y="102" text-anchor="middle">Describes attributes and methods</text>' +
        '<text class="sub" x="164" y="128" text-anchor="middle">chargePercent, status</text>' +
        '<text class="sub" x="164" y="154" text-anchor="middle">canLend()</text>' +
        box(340, 36, 276, 160, "", "") +
        '<text x="478" y="70" text-anchor="middle">Object M8</text>' +
        '<text class="sub" x="478" y="102" text-anchor="middle">One guide, its own values</text>' +
        '<text class="sub" x="478" y="128" text-anchor="middle">Available, 68% charge</text>' +
        '<text class="sub" x="478" y="154" text-anchor="middle">A lending record is not the class</text>',
        640, 220);
    },
    tests: function () {
      const items = [
        ["Unit", "One method alone"],
        ["Integration", "Parts working together"],
        ["Boundary", "At and near the limit"],
        ["Regression", "The old failure, after the fix"]
      ];
      let body = "";
      items.forEach(function (s, i) {
        body += box(20, 18 + i * 52, 600, 46, s[0], "");
        body += '<text class="sub left" x="180" y="' + (48 + i * 52) + '">' + s[1] + "</text>";
      });
      return svg("Four test ideas", body, 640, 240);
    },
    pipeline: function () {
      const steps = [
        ["Vertex", "vertices → primitives"],
        ["Raster", "primitives → fragments"],
        ["Fragment", "texture and colour"],
        ["Output merge", "pixels on screen"]
      ];
      let body = "";
      steps.forEach(function (s, i) {
        const x = 12 + i * 158;
        body += box(x, 56, 148, 96, s[0], s[1]);
        if (i < 3) body += arrow(x + 148, 104, x + 158);
      });
      return svg("Four rendering pipeline stages", body, 640, 200);
    },
    animation: function () {
      const steps = ["Storyboard", "Key frames", "In-betweening", "View the frames"];
      const subs = ["whole sequence", "chosen moments", "fill the gaps", "the animation"];
      let body = "";
      steps.forEach(function (s, i) {
        const x = 16 + i * 156;
        body += box(x, 50, 146, 96, s, subs[i]);
        if (i < 3) body += arrow(x + 146, 98, x + 156);
      });
      return svg("Four animation planning steps", body, 640, 190);
    },
    motion: function () {
      return svg("Dynamics compared with kinematics",
        box(24, 40, 280, 140, "Dynamics", "laws of physics") +
        '<text class="sub" x="164" y="130" text-anchor="middle">Where a dropped ball goes</text>' +
        box(336, 40, 280, 140, "Kinematics", "joints and appendages") +
        '<text class="sub" x="476" y="130" text-anchor="middle">A character arm’s pose</text>',
        640, 210);
    },
    engine: function () {
      const parts = [
        "User controls", "Math and physics", "Rendering", "Audio",
        "Networking", "Artificial intelligence", "Memory management"
      ];
      let body = "";
      parts.forEach(function (s, i) {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const x = 16 + col * 156;
        const y = 24 + row * 78;
        body += box(x, y, 146, 64, s, "");
      });
      return svg("Seven game engine components", body, 640, 200);
    },
    tcpudp: function () {
      return svg("TCP compared with UDP",
        box(24, 30, 290, 170, "TCP", "connection-oriented") +
        '<text class="sub" x="169" y="110" text-anchor="middle">Reliable and ordered</text>' +
        '<text class="sub" x="169" y="136" text-anchor="middle">Slower-paced play</text>' +
        '<text class="sub" x="169" y="162" text-anchor="middle">Chess, Ludo</text>' +
        box(330, 30, 286, 170, "UDP", "connectionless") +
        '<text class="sub" x="473" y="110" text-anchor="middle">No guarantee of arrival</text>' +
        '<text class="sub" x="473" y="136" text-anchor="middle">or order. Favours speed</text>' +
        '<text class="sub" x="473" y="162" text-anchor="middle">Fast-changing state</text>',
        640, 230);
    },
    ai: function () {
      return svg("Three game AI responsibilities",
        box(16, 50, 196, 110, "Decision making", "which action") +
        box(222, 50, 196, 110, "Steering", "which route") +
        box(428, 50, 196, 110, "Locomotion", "how the body moves") +
        '<text class="sub" x="320" y="190" text-anchor="middle">Seek cover, then plan around an obstacle, then run</text>',
        640, 210);
    },
    price: function () {
      return svg("Catalogue price versus the price kept on a purchase",
        box(24, 40, 280, 140, "SupplyItem now", "catalogue is CAD 5") +
        box(336, 40, 280, 140, "PurchaseEntry", "still CAD 4") +
        '<text class="sub" x="476" y="150" text-anchor="middle">3 × 4 = CAD 12</text>',
        640, 210);
    }
  };

  root.INFODiagrams = {
    has: function (id) { return !!(id && DIAGRAMS[id]); },
    render: function (id) { return DIAGRAMS[id] ? DIAGRAMS[id]() : ""; }
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
