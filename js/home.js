/* Mobile-first navigation: Home (unit cards) -> Unit page -> Lesson/Practice/Quiz.
   Loads after app.js and wraps its navigation functions. */
(function () {
  var S = window.HOME = { level: "home", unit: null };
  var $ = function (id) { return document.getElementById(id); };
  var isAr = function () { return state.lang === "ar"; };
  var t = function (en, ar) { return isAr() ? ar : en; };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  var UNITS = {
    math: {
      1: ["Place Value", "القيمة المكانية", "🔢", "u-indigo"],
      2: ["Addition & Subtraction", "الجمع والطرح", "➕", "u-rose"],
      3: ["Measurement", "القياس", "📏", "u-sky"],
      4: ["Area & Perimeter", "المساحة والمحيط", "🔲", "u-emerald"],
      5: ["Multiplication", "الضرب وخواصه", "✖️", "u-amber"],
      6: ["Factors & Multiples", "العوامل والمضاعفات", "🔗", "u-violet"],
      7: ["Multiplication & Division", "الضرب والقسمة", "✖️", "u-violet"],
      8: ["Order of Operations", "ترتيب العمليات", "🧮", "u-sky"],
      9: ["Term 1 Review", "مراجعة الفصل الأول", "📘", "u-amber"]
    },
    science: { 1: ["Living Systems & Adaptation", "الأجهزة الحية والتكيف", "🔬", "u-emerald"] },
    english: { 1: ["Community, Tech & Grammar", "المجتمع والتكنولوجيا والقواعد", "📚", "u-sky"] }
  };
  var SUBJ_SHORT = { math: ["Math", "الرياضيات"], science: ["Science", "العلوم"], english: ["English", "الإنجليزي"] };

  function unitOf(id) {
    var m = /(?:^|-)u(\d+)(?:-|$)/.exec(id || "");
    if (m) return +m[1];
    return 1; // cp-concept-1 / cp-concept-2 style ids belong to Unit 1
  }
  function curr() { return window.getCurriculumData(state.lang, state.currentSubject); }
  function unitInfo(n) {
    var u = (UNITS[state.currentSubject] || {})[n];
    var name = u ? t(u[0], u[1]) : t("Unit " + n, "الوحدة " + n);
    return { name: name, icon: u ? u[2] : "📘", cls: u ? u[3] : "u-indigo" };
  }
  function unitData(n) {
    var c = curr();
    return {
      lessons: (c.lessons || []).filter(function (l) { return unitOf(l.id) === n; }),
      cps: (c.checkpoints || []).filter(function (x) { return unitOf(x.id) === n; }),
      test: c["unit" + n + "Assessment"] && c["unit" + n + "Assessment"].questions && c["unit" + n + "Assessment"].questions.length ? "unit" + n + "Assessment" : null
    };
  }
  function unitNumbers() {
    var seen = {};
    (curr().lessons || []).forEach(function (l) { seen[unitOf(l.id)] = 1; });
    return Object.keys(seen).map(Number).sort(function (a, b) { return a - b; });
  }
  function unitWord(n) { return t("Unit " + n, "الوحدة " + n); }

  function ensureDom() {
    if ($("home-view")) return;
    var main = document.querySelector("main");
    var bar = document.createElement("div");
    bar.id = "home-bar";
    bar.className = "hidden";
    main.insertBefore(bar, main.firstChild);
    var sec = document.createElement("section");
    sec.id = "home-view";
    main.insertBefore(sec, bar.nextSibling);
  }

  function hideViews() {
    ["lesson", "practice", "quiz", "assessment", "teacher"].forEach(function (v) {
      var el = $(v + "-view"); if (el) el.classList.add("hidden");
    });
    document.querySelectorAll(".nav-tab").forEach(function (x) { x.classList.remove("active"); });
  }

  function chrome() {
    var home = S.level !== "content";
    document.body.classList.toggle("hm-home", home);
    document.body.classList.toggle("hm-content", !home);
    var tools = !home && state.currentSubject === "math" && state.activeView === "lesson" && unitOf(state.currentLessonId) === 1;
    document.body.classList.toggle("hm-tools", tools);
    // short subject labels
    ["math", "science", "english"].forEach(function (s) {
      var el = $("subj-text-" + s); if (el) el.textContent = t(SUBJ_SHORT[s][0], SUBJ_SHORT[s][1]);
    });
    var bar = $("home-bar");
    if (home && S.level === "home") { bar.classList.add("hidden"); return; }
    bar.classList.remove("hidden");
    var n = S.level === "unit" ? S.unit : (S.unit || unitOf(state.currentLessonId));
    var label;
    if (S.level === "unit") label = t("All units", "كل الوحدات");
    else label = unitWord(n) + " · " + unitInfo(n).name;
    var action = S.level === "unit" ? "HOME.show()" : "HOME.show(" + n + ")";
    bar.innerHTML = '<button type="button" class="hm-back" onclick="' + action + '"><span class="hm-arrow">' + (isAr() ? "›" : "‹") + "</span> " + esc(label) + "</button>";
  }

  function homeHtml() {
    var nums = unitNumbers();
    var subj = state.currentSubject;
    var title = t("Choose a unit", "اختر الوحدة");
    var sub = t("Grade 4 · Term 1", "الصف الرابع الابتدائي · الفصل الدراسي الأول");
    var cards = nums.map(function (n) {
      var d = unitData(n), info = unitInfo(n);
      var meta = d.lessons.length + " " + t("lessons", "دروس") + (d.test ? " · " + t("Unit test", "اختبار الوحدة") : "");
      return '<button type="button" class="hm-unit ' + info.cls + '" onclick="HOME.show(' + n + ')">' +
        '<span class="hm-ico">' + info.icon + "</span>" +
        '<span class="hm-txt"><span class="hm-unum">' + unitWord(n) + '</span><span class="hm-uname">' + esc(info.name) + '</span><span class="hm-umeta">' + esc(meta) + "</span></span>" +
        '<span class="hm-go">' + (isAr() ? "‹" : "›") + "</span></button>";
    }).join("");
    return '<div class="hm-head"><h2>' + title + "</h2><p>" + sub + '</p></div><div class="hm-units">' + cards + "</div>";
  }

  function unitHtml(n) {
    var d = unitData(n), info = unitInfo(n);
    var rows = d.lessons.map(function (l) {
      return '<div class="hm-lesson"><button type="button" class="hm-lmain" onclick="HOME.open(\'' + l.id + "','lesson')\">" +
        '<span class="hm-lnum">' + esc(l.number) + '</span><span class="hm-ltitle">' + esc(l.title) + "</span></button>" +
        '<div class="hm-acts">' +
        '<button type="button" onclick="HOME.open(\'' + l.id + "','lesson')\">📖 " + t("Lesson", "الدرس") + "</button>" +
        '<button type="button" onclick="HOME.open(\'' + l.id + "','practice')\">✏️ " + t("Practice", "تدريب") + "</button>" +
        '<button type="button" onclick="HOME.open(\'' + l.id + "','quiz')\">⏱️ " + t("Quiz", "اختبار") + "</button></div></div>";
    }).join("");
    var cps = d.cps.map(function (c) {
      return '<button type="button" class="hm-row" onclick="HOME.cp(\'' + c.id + '\')"><span>🎯 ' + esc(c.title) + '</span><span class="hm-go">' + (isAr() ? "‹" : "›") + "</span></button>";
    }).join("");
    var test = d.test ? '<button type="button" class="hm-test" onclick="HOME.test(\'' + d.test + '\')">🏆 ' + t("Unit test", "اختبار الوحدة") + "</button>" : "";
    return '<div class="hm-uhead ' + info.cls + '"><span class="hm-ico">' + info.icon + '</span><div><div class="hm-unum">' + unitWord(n) + '</div><h2>' + esc(info.name) + "</h2></div></div>" +
      '<h3 class="hm-sec">' + t("Lessons", "الدروس") + '</h3><div class="hm-lessons">' + rows + "</div>" +
      (cps ? '<h3 class="hm-sec">' + t("Concept checkpoints", "تقييمات المفاهيم") + '</h3><div class="hm-rows">' + cps + "</div>" : "") +
      (test ? '<h3 class="hm-sec">' + t("Unit test", "اختبار الوحدة") + "</h3>" + test : "");
  }

  function render() {
    ensureDom();
    var v = $("home-view");
    v.innerHTML = S.level === "unit" ? unitHtml(S.unit) : homeHtml();
    chrome();
  }

  var api = {
    show: function (n) {
      ensureDom();
      hideViews();
      $("home-view").classList.remove("hidden");
      S.level = n ? "unit" : "home";
      S.unit = n || null;
      render();
      window.scrollTo(0, 0);
    },
    open: function (id, view) {
      S.unit = unitOf(id);
      state.currentLessonId = id; state.currentPartIndex = 0;
      if (view === "quiz") { S.level = "content"; $("home-view").classList.add("hidden"); window.switchView("quiz"); window.promptStartQuiz("lesson", id); chrome(); }
      else window.switchView(view);
      window.scrollTo(0, 0);
    },
    cp: function (id) { S.unit = unitOf(id); S.level = "content"; $("home-view").classList.add("hidden"); window.switchView("quiz"); window.promptStartQuiz("checkpoint", id); chrome(); window.scrollTo(0, 0); },
    test: function (key) {
      var m = /unit(\d+)Assessment/.exec(String(key)); if (m) S.unit = +m[1];
      S.level = "content"; $("home-view").classList.add("hidden");
      window.switchView("assessment");
      var f = function () { window.startUnitAssessmentFlow(key); };
      if (state.student) f(); else window.openLoginModal(true, f);
      chrome(); window.scrollTo(0, 0);
    }
  };
  window.HOME.show = api.show; window.HOME.open = api.open; window.HOME.cp = api.cp; window.HOME.test = api.test;

  // wrap switchView
  var _sv = window.switchView;
  window.switchView = function (v) {
    if (v === "home") { api.show(S.unit && S.level === "unit" ? S.unit : null); return; }
    ensureDom();
    S.level = "content";
    $("home-view").classList.add("hidden");
    var r = _sv.apply(this, arguments);
    chrome();
    return r;
  };
  // wrap language / subject
  var _sl = window.setLanguage;
  window.setLanguage = function () { var r = _sl.apply(this, arguments); ensureDom(); if (S.level !== "content") render(); else chrome(); return r; };
  var _ss = window.switchSubject;
  window.switchSubject = function () {
    var r = _ss.apply(this, arguments);
    ensureDom();
    S.level = "home"; S.unit = null; hideViews(); $("home-view").classList.remove("hidden"); render();
    return r;
  };

  // Replace the old 28-block grid with a compact per-lesson bar
  window.renderLessonBlocksGrid = function (currentLessonId, activeView) {
    var c = curr(), n = unitOf(currentLessonId);
    var ls = (c.lessons || []).filter(function (l) { return unitOf(l.id) === n; });
    var cur = (c.lessons || []).find(function (l) { return l.id === currentLessonId; }) || ls[0];
    var opts = ls.map(function (l) { return '<option value="' + l.id + '"' + (l.id === currentLessonId ? " selected" : "") + ">" + esc(l.number + " · " + l.title) + "</option>"; }).join("");
    var seg = function (v, ico, label, act) { return '<button type="button" class="' + (activeView === v ? "on" : "") + '" onclick="' + act + '">' + ico + " " + label + "</button>"; };
    return '<div class="hm-lbar"><select class="hm-select" aria-label="' + t("Lesson", "الدرس") + '" onchange="HOME.open(this.value,\'' + activeView + "')\">" + opts + "</select>" +
      '<div class="hm-seg">' + seg("lesson", "📖", t("Lesson", "الدرس"), "HOME.open('" + cur.id + "','lesson')") +
      seg("practice", "✏️", t("Practice", "تدريب"), "HOME.open('" + cur.id + "','practice')") +
      seg("quiz", "⏱️", t("Quiz", "اختبار"), "HOME.open('" + cur.id + "','quiz')") + "</div></div>";
  };

  document.addEventListener("DOMContentLoaded", function () {
    ensureDom();
    api.show();
  });
})();
