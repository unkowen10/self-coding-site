/* Self-writing site — typing engine + shell UI */
(function () {
  "use strict";

  var FILES = {
    html: { name: "index.html", lang: "xml" },
    css:  { name: "styles.css", lang: "css" },
    js:   { name: "script.js",  lang: "javascript" }
  };
  var chunks = window.BUILD.chunks;
  var buffers = { html: "", css: "", js: "" };

  var UI = {
    en: {
      title: "this site is writing itself",
      pill: "LIVE BUILD", pillDone: "BUILD COMPLETE",
      speed: "Speed", skip: "Skip to end", open: "Open full page",
      code: "Code", live: "Live",
      waiting: "waiting for the first keystroke",
      warming: "warming up",
      typing: function (f, l) { return "typing " + f + " · " + l; },
      paused: "paused",
      doneText: "build complete · the page is real and working"
    },
    ar: {
      title: "الموقع ده بيكتب نفسه",
      pill: "بناء مباشر", pillDone: "اكتمل البناء",
      speed: "السرعة", skip: "تخطي للنهاية", open: "افتح الصفحة كاملة",
      code: "الكود", live: "النتيجة",
      waiting: "مستني أول حرف",
      warming: "بيستعد",
      typing: function (f, l) { return "بيكتب " + f + " · " + l; },
      paused: "وقفة",
      doneText: "البناء خلص · الصفحة حقيقية وشغالة"
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var codeView = $("codeView"), lineNums = $("lineNums"), codeWrap = $("codeWrap"),
      caret = $("caret"), frame = $("frame"), bootNote = $("bootNote"),
      statusText = $("statusText"), statusPct = $("statusPct"),
      progressFill = $("progressFill"), statusPill = $("statusPill"),
      statusPillText = $("statusPillText"), playBtn = $("playBtn"),
      playIcon = $("playIcon"), changeDot = $("changeDot");

  var ci = 0, pos = 0, playing = true, done = false, speed = 1;
  var activeFile = "html", viewFile = "html";
  var shellLang = "en", previewLang = "en";
  var totalChars = chunks.reduce(function (n, c) { return n + c.code.length; }, 0);
  var timer = null, highlightQueued = false;

  /* ---------- i18n ---------- */
  function t() { return UI[shellLang]; }
  function applyShellLang() {
    var u = t();
    document.documentElement.lang = shellLang;
    document.documentElement.dir = shellLang === "ar" ? "rtl" : "ltr";
    $("siteTitle").textContent = u.title;
    $("speedLabel").textContent = u.speed;
    $("skipText").textContent = u.skip;
    $("openText").textContent = u.open;
    $("mtabCode").textContent = u.code;
    $("mtabLive").firstChild.textContent = u.live;
    $("bootText").textContent = u.waiting;
    $("langBtn").textContent = shellLang === "ar" ? "EN" : "عربي";
    statusPillText.textContent = done ? u.pillDone : u.pill;
    updateStatus();
  }

  /* ---------- editor rendering ---------- */
  function renderEditor() {
    var buf = buffers[viewFile];
    var html;
    try { html = hljs.highlight(buf, { language: FILES[viewFile].lang }).value; }
    catch (e) { html = buf.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
    codeView.innerHTML = html;
    codeView.appendChild(caret);
    var lines = buf === "" ? 1 : buf.split("\n").length;
    var nums = "";
    for (var i = 1; i <= lines; i++) nums += i + "\n";
    lineNums.textContent = nums;
    codeWrap.scrollTop = codeWrap.scrollHeight;
  }
  function queueHighlight() {
    if (highlightQueued) return;
    highlightQueued = true;
    requestAnimationFrame(function () { highlightQueued = false; renderEditor(); });
  }

  function switchFile(f) {
    viewFile = f;
    var tabs = document.querySelectorAll(".ftab");
    tabs.forEach(function (tab) { tab.classList.toggle("on", tab.dataset.file === f); });
    renderEditor();
  }

  /* ---------- preview ---------- */
  function assemble() {
    var d = buffers.html;
    var styleTag = "<style>\n" + buffers.css + "\n</style>";
    if (d.indexOf("</head>") !== -1) d = d.replace("</head>", styleTag + "\n</head>");
    else d += styleTag;
    if (buffers.js.trim()) {
      var s = "<scr" + "ipt>\n" + buffers.js + "\n</scr" + "ipt>";
      if (d.indexOf("</body>") !== -1) d = d.replace("</body>", s + "\n</body>");
      else d += s;
    }
    return d;
  }
  function applyPreview() {
    bootNote.classList.add("gone");
    frame.srcdoc = assemble();
    if (window.innerWidth <= 860 && !document.getElementById("previewPane").classList.contains("shown")) {
      changeDot.classList.add("show");
    }
  }
  frame.addEventListener("load", function () {
    try {
      if (frame.contentWindow && typeof frame.contentWindow.setLang === "function") {
        frame.contentWindow.setLang(previewLang);
      }
    } catch (e) { /* mid-build, no JS yet */ }
  });

  /* ---------- status ---------- */
  function typedChars() {
    var n = 0;
    for (var i = 0; i < ci; i++) n += chunks[i].code.length;
    return n + pos;
  }
  function updateStatus() {
    var u = t();
    var pct = done ? 100 : Math.round((typedChars() / totalChars) * 100);
    progressFill.style.width = pct + "%";
    statusPct.textContent = pct + "%";
    if (done) { statusText.textContent = u.doneText; return; }
    if (!playing) { statusText.textContent = u.paused + " · " + FILES[chunks[ci].f].name; return; }
    var c = chunks[ci];
    statusText.textContent = u.typing(FILES[c.f].name, shellLang === "ar" ? c.ar : c.en);
  }

  /* ---------- typing engine ---------- */
  var BASE = 10; // ms per char at 1x
  function delayFor(ch) {
    var d = BASE * (0.6 + Math.random() * 0.9);
    if (ch === "\n") d += 40 + Math.random() * 40;
    else if (ch === " " || ch === "\t") d += 10;
    else if (ch === "{" || ch === "}" || ch === ";") d += 35;
    else if (ch === "<" || ch === ">") d += 15;
    if (Math.random() < 0.02) d += 350 + Math.random() * 500;
    return d / speed;
  }
  function tick() {
    if (!playing || done) return;
    var c = chunks[ci];
    var ch = c.code[pos];
    buffers[c.f] += ch;
    pos++;
    queueHighlight();
    updateStatus();
    if (pos >= c.code.length) endChunk();
    if (!done) timer = setTimeout(tick, delayFor(ch));
  }
  function endChunk() {
    applyPreview();
    ci++; pos = 0;
    if (ci >= chunks.length) { finish(); return; }
    if (chunks[ci].f !== activeFile) {
      activeFile = chunks[ci].f;
      switchFile(activeFile);
    }
  }
  function finish() {
    done = true; playing = false;
    clearTimeout(timer);
    statusPill.classList.add("done");
    applyPreview();
    setPlayIcon();
    $("openBtn").classList.remove("hidden");
    if (window.innerWidth <= 860) setPane("live");
    applyShellLang();
  }

  /* ---------- controls ---------- */
  var ICON_PAUSE = '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>';
  var ICON_PLAY = '<path d="M7 4.5l13 7.5-13 7.5z"/>';
  function setPlayIcon() {
    playIcon.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
    playBtn.setAttribute("aria-label", playing ? "Pause" : "Play");
  }
  playBtn.addEventListener("click", function () {
    if (done) return;
    playing = !playing;
    setPlayIcon(); updateStatus();
    if (playing) tick();
  });
  document.getElementById("speedSeg").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    speed = parseFloat(b.dataset.speed);
    this.querySelectorAll("button").forEach(function (x) { x.classList.toggle("on", x === b); });
  });
  $("replayBtn").addEventListener("click", function () {
    clearTimeout(timer);
    buffers = { html: "", css: "", js: "" };
    ci = 0; pos = 0; done = false; playing = true;
    activeFile = "html";
    statusPill.classList.remove("done");
    $("openBtn").classList.add("hidden");
    bootNote.classList.remove("gone");
    frame.srcdoc = "";
    switchFile("html");
    setPlayIcon(); applyShellLang();
    setTimeout(tick, 600);
  });
  $("skipBtn").addEventListener("click", function () {
    if (done) return;
    clearTimeout(timer);
    buffers[chunks[ci].f] += chunks[ci].code.slice(pos); // only the untyped remainder of the current chunk
    for (var i = ci + 1; i < chunks.length; i++) buffers[chunks[i].f] += chunks[i].code;
    ci = chunks.length; pos = 0;
    activeFile = chunks[chunks.length - 1].f;
    switchFile(activeFile);
    finish();
  });
  $("openBtn").addEventListener("click", function () {
    window.open("result.html", "_blank", "noopener");
  });
  $("langBtn").addEventListener("click", function () {
    shellLang = shellLang === "ar" ? "en" : "ar";
    previewLang = shellLang;
    applyShellLang();
    try {
      if (frame.contentWindow && typeof frame.contentWindow.setLang === "function") {
        frame.contentWindow.setLang(previewLang);
      }
    } catch (e) {}
  });
  document.getElementById("fileTabs").addEventListener("click", function (e) {
    var tab = e.target.closest(".ftab");
    if (tab) switchFile(tab.dataset.file);
  });

  /* ---------- mobile panes ---------- */
  function setPane(which) {
    document.getElementById("editorPane").classList.toggle("shown", which === "code");
    document.getElementById("previewPane").classList.toggle("shown", which === "live");
    document.querySelectorAll(".mtab").forEach(function (m) {
      m.classList.toggle("on", m.dataset.pane === which);
    });
    if (which === "live") changeDot.classList.remove("show");
  }
  document.getElementById("mobileTabs").addEventListener("click", function (e) {
    var m = e.target.closest(".mtab");
    if (m) setPane(m.dataset.pane);
  });

  /* ---------- go ---------- */
  setPane("code");
  applyShellLang();
  setPlayIcon();
  renderEditor();
  setTimeout(tick, 900);
})();
