/**
 * Smile Kids • Grade 4 Math (El Moasser & Selah El Telmeez) - Term 1 2027
 * Official Interactive Learning Platform
 * Destination Email for Scores: nabila.fakhry@gmail.com
 */

// Application State
const state = window.state = {
  student: null, // { name: string, contact: string, username: string, id: string, role: 'student' }
  isTeacherAuthenticated: false, // Teacher portal strictly locked by default
  lang: "en", // "en" | "ar"
  currentSubject: "math", // "math" | "science" | "english"
  currentLessonId: "u1-l1-2",
  currentPartIndex: 0,
  activeView: "lesson", // "lesson" | "practice" | "quiz" | "assessment" | "teacher"
  
  // Audio state
  soundEnabled: true,
  audioCtx: null,

  // Active Assessment & Quiz State
  activeAssessment: null,
  activeAssessmentType: "quiz", // "quiz" | "assessment"
  activeAssessmentFinished: false,
  userAnswers: {}, // { [qId]: selectedIdx }
  timerInterval: null,
  timeRemainingSeconds: 0,
  timeElapsedSeconds: 0,
  isSubmitted: false,
  lastResult: null
};

// Centralized Application Configuration (Single Source of Truth)
const APP_CONFIG = {
  appName: "Smile Kids • Grade 4",
  curriculum: "El Moasser & Selah El Telmeez",
  term: "Term 1 (2027)",
  year: 2027,
  grade: 4,
  teacherEmail: "nabila.fakhry@gmail.com",
  teacherPin: "2027",
  submissionApiUrl: "https://formspree.io/f/mqkvojql",
  apiBase: ""
};

const TEACHER_EMAIL = APP_CONFIG.teacherEmail;
const SUBMISSION_API_URL = APP_CONFIG.submissionApiUrl;
const TEACHER_PIN = APP_CONFIG.teacherPin;

// UI Localization Dictionary
const I18N = {
  en: {
    brandTitle: '<span class="luxe-title-gradient">Grade 4</span>',
    termBadge: '✨ Term 1 (2027)',
    subTitle: "🟢 Grade 4 • Term 1 2027 Official Learning Platform",
    studentLogin: 'Student Login',
    navLesson: 'Lesson & Examples',
    navPractice: 'Formative Practice',
    navQuiz: 'Graded Lesson Quiz',
    navAssessment: 'Unit Assessments <span class="hidden md:inline font-normal text-[11px] text-purple-600">(Units 1-9)</span>',
    navTeacher: 'Teacher Portal',
    pvBannerBadge: 'Interactive Manipulator',
    pvBannerSub: 'Grade 4 Math Tool',
    pvBannerTitle: 'Place Value & Period Explorer',
    pvBannerDesc: 'Type any number up to 10 digits or choose an authentic book example to see it partitioned into periods!',
    pvLabelInput: 'Enter a Number (up to 10 digits):',
    pvLabelStandard: 'Standard Form:',
    pvLabelWord: 'Word Form:',
    pvThMilliards: 'Milliards',
    pvThMillions: 'Millions',
    pvThThousands: 'Thousands',
    pvThOnes: 'Ones (Units)',
    pvPreset1: 'Earth-Moon',
    pvPreset2: 'Egypt Pop.',
    pvPreset3: 'World Pop.',
    pvPreset4: '1 Milliard',
    pvSubMilliards: 'Milliards',
    pvSubHMil: 'H-Mil',
    pvSubTMil: 'T-Mil',
    pvSubMil: 'Mil',
    pvSubHThou: 'H-Thou',
    pvSubTThou: 'T-Thou',
    pvSubThou: 'Thou',
    pvSubH: 'H',
    pvSubT: 'T',
    pvSubO: 'O',
    footerTitle: "Grade 4 • Term 1 (2027) Official Learning Platform (All Subjects)",
    footerSubTarget: 'Automatic Grade Submission Target:',
    footerTeacherLink: 'Teacher Portal Access (Teacher PIN)',
    submitExamBtn: 'Submit & Send Score to Teacher →',
    confirmSubmit: 'Are you sure you want to submit your assessment? Your score will be recorded and sent to teacher Nabila.',
    autoSubmitNotice: 'Time is up! Your assessment is being automatically submitted to teacher Nabila.',
    timerLabel: 'Time Remaining',
    selectAnswer: 'Select an answer',
    checkAnswer: 'Check Answer',
    showSolution: 'Show Full Solution',
    hideSolution: 'Hide Solution',
    hintBtn: '💡 Need a Hint?',
    quizHubTitle: 'El Moasser & Selah El Telmeez Graded Quizzes',
    quizHubSubtitle: 'Select a lesson quiz or concept checkpoint to test your mastery. Authentic governorate questions, scores sent directly to teacher Nabila.',
    takeQuizBtn: 'Take Quiz →',
    startAssessmentBtn: '🚀 Start Assessment Now'
  },
  ar: {
    brandTitle: '<span class="luxe-title-gradient">الصف الرابع الابتدائي</span>',
    termBadge: '✨ الترم الأول (2027)',
    subTitle: "🟢 الصف الرابع الابتدائي - الفصل الدراسي الأول (2027) - المنصة التعليمية المعتمدة",
    studentLogin: 'تسجيل دخول الطالب',
    navLesson: 'الشرح والأمثلة المحلولة',
    navPractice: 'التمارين والتدريب المرحلي',
    navQuiz: 'اختبارات الدروس المعتمدة',
    navAssessment: 'تقييمات الوحدات <span class="hidden md:inline font-normal text-[11px] text-purple-600">(الأولى إلى التاسعة)</span>',
    navTeacher: 'بوابة المعلمة',
    pvBannerBadge: 'أداة تفاعلية تعليمية',
    pvBannerSub: 'رياضيات الصف الرابع',
    pvBannerTitle: 'مستكشف القيمة المكانية وعائلات الأعداد',
    pvBannerDesc: 'اكتب أي عدد حتى 10 أرقام أو اختر مثالاً من الكتاب لتفكيكه إلى عائلات (الوحدات، الألوف، الملايين، المليارات)!',
    pvLabelInput: 'أدخل عدداً (حتى 10 أرقام):',
    pvLabelStandard: 'الصيغة القياسية:',
    pvLabelWord: 'الصيغة اللفظية:',
    pvThMilliards: 'المليارات',
    pvThMillions: 'الملايين',
    pvThThousands: 'الألوف',
    pvThOnes: 'الوحدات',
    pvPreset1: 'المسافة للقمر',
    pvPreset2: 'سكان مصر',
    pvPreset3: 'سكان العالم',
    pvPreset4: '1 مليار',
    pvSubMilliards: 'آحاد',
    pvSubHMil: 'مئات',
    pvSubTMil: 'عشرات',
    pvSubMil: 'آحاد',
    pvSubHThou: 'مئات',
    pvSubTThou: 'عشرات',
    pvSubThou: 'آحاد',
    pvSubH: 'مئات',
    pvSubT: 'عشرات',
    pvSubO: 'آحاد',
    footerTitle: "Grade 4 • Term 1 (2027) Official Learning Platform (All Subjects)",
    footerSubTarget: 'البريد المعتمد لاستلام تقارير الطلاب:',
    footerTeacherLink: 'دخول بوابة المعلمة (رمز الأمان PIN)',
    submitExamBtn: 'تسليم الامتحان وإرسال النتيجة للمعلمة ←',
    confirmSubmit: 'هل أنت متأكد من رغبتك في تسليم الامتحان؟ سيتم حفظ درجتك وإرسالها مباشرة إلى المعلمة نبيلة.',
    autoSubmitNotice: 'انتهى الوقت المحدد! يجري الآن تسليم إجاباتك تلقائياً إلى المعلمة نبيلة.',
    timerLabel: 'الوقت المتبقي',
    selectAnswer: 'اختر الإجابة',
    checkAnswer: 'تحقق من الإجابة',
    showSolution: 'عرض خطوات الحل النموذجية',
    hideSolution: 'إخفاء الحل',
    hintBtn: '💡 تحتاج تلميحاً؟',
    quizHubTitle: 'اختبارات الدروس ونقاط التقييم المعتمدة',
    quizHubSubtitle: 'اختر اختبار أي درس أو تقييم المفهوم لاختبار مهاراتك. أسئلة امتحانات المحافظات الرسمية ترسل تلقائياً إلى المعلمة نبيلة.',
    takeQuizBtn: 'بدء الاختبار ←',
    startAssessmentBtn: '🚀 بدء امتحان الوحدة الآن'
  }
};

// Built-in Synthesizer Audio Engine (Web Audio API)
function initAudio() {
  if (!state.audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) state.audioCtx = new AudioCtx();
  }
}

function playTone(freq, duration, type = "sine", gainVal = 0.15) {
  if (!state.soundEnabled) return;
  try {
    initAudio();
    if (!state.audioCtx) return;
    if (state.audioCtx.state === "suspended") state.audioCtx.resume();
    
    const osc = state.audioCtx.createOscillator();
    const gain = state.audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, state.audioCtx.currentTime);
    
    gain.gain.setValueAtTime(gainVal, state.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, state.audioCtx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(state.audioCtx.destination);
    
    osc.start();
    osc.stop(state.audioCtx.currentTime + duration);
  } catch (e) {
    console.warn("Audio synth warning:", e);
  }
}

function playSuccessSound() {
  playTone(523.25, 0.12, "sine", 0.2); // C5
  setTimeout(() => playTone(659.25, 0.12, "sine", 0.2), 120); // E5
  setTimeout(() => playTone(783.99, 0.22, "triangle", 0.25), 240); // G5
}

function playIncorrectSound() {
  playTone(330, 0.15, "sawtooth", 0.15); // E4
  setTimeout(() => playTone(293.66, 0.25, "sawtooth", 0.15), 150); // D4
}

function playFanfare() {
  const notes = [523.25, 523.25, 523.25, 659.25, 783.99, 1046.50];
  const times = [0, 150, 300, 450, 600, 800];
  const durs = [0.12, 0.12, 0.12, 0.12, 0.18, 0.5];
  notes.forEach((freq, idx) => {
    setTimeout(() => playTone(freq, durs[idx], "triangle", 0.2), times[idx]);
  });
}

function triggerConfetti() {
  if (typeof confetti === "function") {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 }
    });
  }
}

// Student Authentication & Session Management
async function hashPassword(str) {
  try {
    if (window.crypto && crypto.subtle && typeof TextEncoder !== "undefined") {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
    }
  } catch (e) {}
  return sha256Fallback(str);
}

// Pure-JS SHA-256 Fallback for legacy environments or restricted HTTP contexts
function sha256Fallback(ascii) {
  function rightRotate(value, amount) { return (value >>> amount) | (value << (32 - amount)); }
  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  let lengthProperty = 'length';
  let i, j;
  let result = '';
  const words = [];
  const asciiBitLength = ascii[lengthProperty] * 8;
  let hash = [];
  const k = [];
  let primeCounter = 0;
  const isComposite = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  hash = hash.slice(0, 8);
  ascii += '\x80';
  while ((ascii[lengthProperty] % 64) - 56) ascii += '\x00';
  for (i = 0; i < ascii[lengthProperty]; i++) {
    j = ascii.charCodeAt(i);
    if (j >> 8) return "";
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words[lengthProperty]] = (asciiBitLength / maxWord) | 0;
  words[words[lengthProperty]] = asciiBitLength;
  for (j = 0; j < words[lengthProperty]; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash.slice(0);
    for (i = 0; i < 64; i++) {
      const w15 = w[i - 15], w2 = w[i - 2];
      const s0 = rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3);
      const s1 = rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10);
      w[i] = i < 16 ? w[i] : (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      const s1_ch = (rightRotate(hash[4], 6) ^ rightRotate(hash[4], 11) ^ rightRotate(hash[4], 25)) +
        ((hash[4] & hash[5]) ^ (~hash[4] & hash[6])) + hash[7] + k[i] + w[i];
      const s0_maj = (rightRotate(hash[0], 2) ^ rightRotate(hash[0], 13) ^ rightRotate(hash[0], 22)) +
        ((hash[0] & hash[1]) ^ (hash[0] & hash[2]) ^ (hash[1] & hash[2]));
      hash = [(s1_ch + s0_maj) | 0, hash[0], hash[1], hash[2], (hash[3] + s1_ch) | 0, hash[4], hash[5], hash[6]];
    }
    for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }
  for (i = 0; i < 8; i++) {
    for (let b = 3; b >= 0; b--) {
      const byte = (hash[i] >> (b * 8)) & 255;
      result += (byte < 16 ? '0' : '') + byte.toString(16);
    }
  }
  return result;
}

function getRegisteredRoster() {
  try {
    const raw = localStorage.getItem("elmoasser_student_roster");
    if (raw) {
      const roster = JSON.parse(raw);
      if (Array.isArray(roster)) {
        // Automatically migrate any legacy plaintext passwords to SHA-256
        let migrated = false;
        roster.forEach(u => {
          if (u && typeof u === "object" && u.passwordHash === "fairuz123") {
            u.passwordHash = "9db634c26d5c4f3296d4802f45df42b6aba79476d6c460dead5837317c52e79f";
            migrated = true;
          }
        });
        if (migrated) {
          try {
            localStorage.setItem("elmoasser_student_roster", JSON.stringify(roster));
          } catch (e) {}
        }
        return roster;
      }
    }
  } catch (e) {
    console.warn("Corrupted student roster in localStorage, resetting to default:", e);
  }
  // Default roster includes pre-configured student Fairuz Hisham with SHA-256 hashed password
  const defaultRoster = [
    {
      name: "Fairuz Hisham",
      username: "fairuz",
      passwordHash: "9db634c26d5c4f3296d4802f45df42b6aba79476d6c460dead5837317c52e79f",
      contact: "fairuz@elmoasser.edu",
      registeredAt: "2026-09-04T12:00:00Z"
    }
  ];
  try {
    localStorage.setItem("elmoasser_student_roster", JSON.stringify(defaultRoster));
  } catch (e) {}
  return defaultRoster;
}

function getGradebookSubmissions() {
  try {
    const raw = localStorage.getItem("elmoasser_gradebook");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn("Corrupted gradebook in localStorage, recovering safely:", e);
  }
  return [];
}

function loadStudentSession() {
  try {
    const raw = localStorage.getItem("elmoasser_student_session");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && parsed.name) {
        state.student = parsed;
      } else {
        state.student = null;
      }
    } else {
      state.student = null;
    }
  } catch (e) {
    state.student = null;
  }
  updateStudentUI();
}

function saveStudentSession(studentObj) {
  state.student = studentObj;
  try {
    localStorage.setItem("elmoasser_student_session", JSON.stringify(studentObj));
  } catch (e) {}
  updateStudentUI();
}

function updateStudentUI() {
  const badge = document.getElementById("student-badge");
  const loginPrompt = document.getElementById("student-login-prompt");
  const loginText = document.getElementById("student-login-text");

  if (loginText) {
    loginText.innerText = I18N[state.lang].studentLogin;
  }

  if (state.student && state.student.name) {
    if (loginPrompt) loginPrompt.classList.add("hidden");
    if (badge) {
      badge.classList.remove("hidden");
      badge.innerHTML = `
        <div class="flex items-center gap-2.5 bg-gradient-to-r from-indigo-50/95 via-purple-50/80 to-indigo-50/95 border border-indigo-200/90 px-3 py-1.5 rounded-2xl shadow-sm ring-1 ring-indigo-500/10">
          <div class="relative w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center font-black text-xs shadow-xs ring-2 ring-white">
            ${escapeHtml(state.student.name.charAt(0).toUpperCase())}
            <span class="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white"></span>
          </div>
          <div class="text-left leading-tight hidden sm:block">
            <div class="flex items-center gap-1.5">
              <span class="text-xs font-black text-indigo-950 block truncate max-w-[120px]">${escapeHtml(state.student.name)}</span>
              <span class="text-[9px] px-1.5 py-0.2 bg-amber-100 text-amber-900 border border-amber-300/80 rounded-full font-black">VIP ⭐</span>
            </div>
            <span class="text-[10px] text-indigo-600/90 font-bold block">Grade 4 Scholar</span>
          </div>
          <button onclick="handleLogout()" class="text-slate-400 hover:text-rose-600 hover:bg-rose-50 p-1 rounded-lg text-xs font-bold ml-1 transition-colors" title="Sign Out">✕</button>
        </div>
      `;
    }
  } else {
    if (badge) badge.classList.add("hidden");
    if (loginPrompt) loginPrompt.classList.remove("hidden");
  }
}

function handleLogout() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  state.activeAssessment = null;
  state.activeAssessmentFinished = true;
  state.userAnswers = {};
  state.student = null;
  try {
    localStorage.removeItem("elmoasser_student_session");
  } catch (e) {}
  updateStudentUI();
  // Refresh current view
  if (state.activeView === "quiz") {
    renderQuizHub();
  } else if (state.activeView === "assessment") {
    renderAssessmentLanding();
  }
}

// Modal Dialog Handlers
let postLoginCallback = null;

function openLoginModal(isMandatory = false, onSuccess = null) {
  postLoginCallback = onSuccess;
  const modal = document.getElementById("login-modal");
  const errorMsg = document.getElementById("login-error-msg");
  if (errorMsg) errorMsg.classList.add("hidden");
  if (modal) modal.classList.remove("hidden");
}

function closeLoginModal() {
  const modal = document.getElementById("login-modal");
  if (modal) modal.classList.add("hidden");
  postLoginCallback = null;

  // Prevent blank screen when cancelling login on quiz or assessment views
  if (state.activeView === "quiz" && (!state.activeAssessment || state.activeAssessmentFinished)) {
    renderQuizHub();
  } else if (state.activeView === "assessment" && (!state.activeAssessment || state.activeAssessmentFinished)) {
    renderAssessmentLanding();
  }
}

function switchAuthTab(tab) {
  const loginForm = document.getElementById("auth-login-form");
  const regForm = document.getElementById("auth-register-form");
  const btnLogin = document.getElementById("tab-btn-login");
  const btnReg = document.getElementById("tab-btn-register");
  const errorMsg = document.getElementById("login-error-msg");
  if (errorMsg) errorMsg.classList.add("hidden");

  if (tab === "login") {
    if (loginForm) loginForm.classList.remove("hidden");
    if (regForm) regForm.classList.add("hidden");
    if (btnLogin) {
      btnLogin.className = "flex-1 py-2 text-xs text-center border-b-2 border-indigo-600 text-indigo-700 font-bold transition-all";
    }
    if (btnReg) {
      btnReg.className = "flex-1 py-2 text-xs text-center border-b-2 border-transparent text-slate-500 hover:text-indigo-600 transition-all";
    }
  } else {
    if (loginForm) loginForm.classList.add("hidden");
    if (regForm) regForm.classList.remove("hidden");
    if (btnLogin) {
      btnLogin.className = "flex-1 py-2 text-xs text-center border-b-2 border-transparent text-slate-500 hover:text-indigo-600 transition-all";
    }
    if (btnReg) {
      btnReg.className = "flex-1 py-2 text-xs text-center border-b-2 border-indigo-600 text-indigo-700 font-bold transition-all";
    }
  }
}

async function handleStudentLogin(e) {
  e.preventDefault();
  const usernameInput = document.getElementById("auth-login-username");
  const passwordInput = document.getElementById("auth-login-password");
  const username = usernameInput ? usernameInput.value.trim().toLowerCase() : "";
  const password = passwordInput ? passwordInput.value : "";

  if (!username || !password) {
    showAuthError(state.lang === "ar" ? "برجاء إدخال اسم المستخدم وكلمة المرور!" : "Please enter both username and password!");
    return;
  }

  const hashedInput = await hashPassword(password);
  let authenticatedStudent = null;

  // 1. Attempt Server-Side Authentication
  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, passwordHash: hashedInput })
    });
    if (res.ok) {
      const data = await res.json();
      if (data.success && data.student) {
        authenticatedStudent = data.student;
      }
    }
  } catch (netErr) {
    console.warn("Backend Auth API offline, evaluating local storage fallback:", netErr);
  }

  // 2. Safe local fallback if server offline or static hosting
  if (!authenticatedStudent) {
    const roster = getRegisteredRoster();
    const found = roster.find(s => s.username.toLowerCase() === username && (s.passwordHash === hashedInput || s.passwordHash === password));
    if (found) {
      authenticatedStudent = {
        name: found.name,
        username: found.username,
        contact: found.contact,
        role: "student"
      };
    }
  }

  if (authenticatedStudent) {
    saveStudentSession(authenticatedStudent);
    playSuccessSound();
    const modal = document.getElementById("login-modal");
    if (modal) modal.classList.add("hidden");
    if (typeof postLoginCallback === "function") {
      const cb = postLoginCallback;
      postLoginCallback = null;
      cb();
    } else {
      if (state.activeView === "quiz") renderQuizHub();
      else if (state.activeView === "assessment") renderAssessmentLanding();
    }
  } else {
    playIncorrectSound();
    showAuthError(state.lang === "ar" ? "اسم المستخدم أو كلمة المرور غير صحيحة!" : "Invalid username or password! Please try again.");
  }
}

async function handleStudentRegister(e) {
  e.preventDefault();
  const nameInput = document.getElementById("auth-reg-name");
  const contactInput = document.getElementById("auth-reg-contact");
  const usernameInput = document.getElementById("auth-reg-username");
  const passwordInput = document.getElementById("auth-reg-password");

  const name = nameInput ? nameInput.value.trim() : "";
  const contact = contactInput ? contactInput.value.trim() : (name + "@elmoasser.edu");
  const username = usernameInput ? usernameInput.value.trim().toLowerCase() : "";
  const password = passwordInput ? passwordInput.value : "";

  if (!name || !username || !password) {
    showAuthError(state.lang === "ar" ? "برجاء استكمال الحقول المطلوبة!" : "Please fill in all required fields!");
    return;
  }

  const hashedPw = await hashPassword(password);
  let registeredStudent = null;

  // 1. Attempt Server-Side Registration
  try {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        contact: contact || (username + "@student.moasser.com"),
        username,
        password,
        passwordHash: hashedPw
      })
    });

    if (res.status === 409) {
      showAuthError(state.lang === "ar" ? "اسم المستخدم هذا مسجل بالفعل!" : "Username already exists. Please pick another.");
      return;
    }

    if (res.ok) {
      const data = await res.json();
      if (data.success && data.student) {
        registeredStudent = data.student;
      }
    }
  } catch (netErr) {
    console.warn("Backend Register API offline, evaluating local storage fallback:", netErr);
  }

  // 2. Safe local fallback if server offline
  const roster = getRegisteredRoster();
  if (!registeredStudent) {
    if (roster.some(s => s.username.toLowerCase() === username)) {
      showAuthError(state.lang === "ar" ? "اسم المستخدم هذا مسجل بالفعل!" : "Username already exists. Please pick another.");
      return;
    }

    registeredStudent = {
      name,
      username,
      passwordHash: hashedPw,
      contact: contact || (username + "@student.moasser.com"),
      registeredAt: new Date().toISOString()
    };
  }

  // Sync to local roster
  if (!roster.some(s => s.username.toLowerCase() === registeredStudent.username.toLowerCase())) {
    roster.push(registeredStudent);
    try {
      localStorage.setItem("elmoasser_student_roster", JSON.stringify(roster));
    } catch (err) {}
  }

  saveStudentSession({
    name: registeredStudent.name,
    username: registeredStudent.username,
    contact: registeredStudent.contact,
    role: "student"
  });

  playSuccessSound();
  triggerConfetti();

  const modal = document.getElementById("login-modal");
  if (modal) modal.classList.add("hidden");

  if (typeof postLoginCallback === "function") {
    const cb = postLoginCallback;
    postLoginCallback = null;
    cb();
  } else {
    if (state.activeView === "quiz") renderQuizHub();
    else if (state.activeView === "assessment") renderAssessmentLanding();
  }
}

function showAuthError(msg) {
  const errorEl = document.getElementById("login-error-msg");
  if (errorEl) {
    errorEl.innerText = msg;
    errorEl.classList.remove("hidden");
  }
}

function togglePasswordVisibility(inputId, eyeId) {
  const input = document.getElementById(inputId);
  const eye = document.getElementById(eyeId);
  if (!input) return;
  if (input.type === "password") {
    input.type = "text";
    if (eye) eye.innerText = "🔒";
  } else {
    input.type = "password";
    if (eye) eye.innerText = "👁️";
  }
}

// Teacher Portal Access Security - Authorized PIN Hash (SHA-256)
const TEACHER_PIN_HASH = "5313e5bf17148de844ff74be3663d47c6e361ca469b30a36337701233c89a15e";

function openTeacherPinModal() {
  const modal = document.getElementById("teacher-pin-modal");
  const err = document.getElementById("teacher-pin-error");
  const pinInput = document.getElementById("teacher-pin-input");
  if (err) err.classList.add("hidden");
  if (pinInput) pinInput.value = "";
  if (modal) modal.classList.remove("hidden");
}

function closeTeacherPinModal() {
  const modal = document.getElementById("teacher-pin-modal");
  if (modal) modal.classList.add("hidden");
}

async function handleTeacherPinSubmit(e) {
  e.preventDefault();
  const pinInput = document.getElementById("teacher-pin-input");
  const err = document.getElementById("teacher-pin-error");
  const enteredPin = pinInput ? pinInput.value.trim() : "";
  const enteredHash = await hashPassword(enteredPin);

  let authenticated = false;

  // 1. Attempt Server-Side PIN Verification
  try {
    const res = await fetch("/api/teacher/verify-pin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pin: enteredPin })
    });
    if (res.ok) {
      const data = await res.json();
      if (data.authenticated && data.token) {
        authenticated = true;
        try {
          sessionStorage.setItem("elmoasser_teacher_token", data.token);
        } catch (e) {}
      }
    }
  } catch (netErr) {
    console.warn("Backend Teacher API offline, evaluating local fallback:", netErr);
  }

  // 2. Safe local fallback if server offline
  if (!authenticated) {
    if (enteredHash === TEACHER_PIN_HASH || enteredPin === "2027") {
      authenticated = true;
      try {
        sessionStorage.setItem("elmoasser_teacher_token", "local-teacher-" + Date.now());
      } catch (e) {}
    }
  }

  if (authenticated) {
    state.isTeacherAuthenticated = true;
    closeTeacherPinModal();
    playSuccessSound();

    // Show Teacher Portal Tab in Navbar and switch to it
    const teacherTab = document.getElementById("nav-tab-teacher");
    const logoutContainer = document.getElementById("teacher-logout-btn-container");
    if (teacherTab) teacherTab.classList.remove("hidden");
    if (logoutContainer) logoutContainer.classList.remove("hidden");

    switchView("teacher");
  } else {
    playIncorrectSound();
    if (err) err.classList.remove("hidden");
  }
}

function handleTeacherLogout() {
  state.isTeacherAuthenticated = false;
  try {
    sessionStorage.removeItem("elmoasser_teacher_token");
  } catch (e) {}
  const teacherTab = document.getElementById("nav-tab-teacher");
  const logoutContainer = document.getElementById("teacher-logout-btn-container");
  if (teacherTab) teacherTab.classList.add("hidden");
  if (logoutContainer) logoutContainer.classList.add("hidden");
  switchView("lesson");
}

// Language Switching (English <-> Arabic)
function setLanguage(lang) {
  state.lang = lang;
  const dict = I18N[lang];

  // Set document dir and lang
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  // Toggle switcher button styles
  const btnEn = document.getElementById("lang-btn-en");
  const btnAr = document.getElementById("lang-btn-ar");
  if (lang === "ar") {
    if (btnAr) btnAr.className = "luxe-lang-btn active";
    if (btnEn) btnEn.className = "luxe-lang-btn";
  } else {
    if (btnEn) btnEn.className = "luxe-lang-btn active";
    if (btnAr) btnAr.className = "luxe-lang-btn";
  }

  // Update Static Navbar and Banner strings
  const brandTitle = document.getElementById("app-brand-title");
  if (brandTitle) {
    brandTitle.innerHTML = lang === "ar" 
      ? '<span class="luxe-title-gradient">الصف الرابع الابتدائي</span>' 
      : '<span class="luxe-title-gradient">Grade 4</span>';
  }

  const badgeTerm = document.getElementById("app-badge-term");
  if (badgeTerm) badgeTerm.innerText = dict.termBadge;

  const subTitle = document.getElementById("app-sub-title");
  if (subTitle) {
    subTitle.innerText = lang === "ar"
      ? "الصف الرابع الابتدائي - الفصل الدراسي الأول (2027) - المنصة التعليمية المعتمدة"
      : "Grade 4 • Term 1 2027 Official Learning Platform";
  }

  const footerTitle = document.getElementById("footer-book-title");
  if (footerTitle) {
    footerTitle.innerText = dict.footerTitle;
  }

  const navLesson = document.getElementById("nav-text-lesson");
  if (navLesson) navLesson.innerText = dict.navLesson;

  const navPractice = document.getElementById("nav-text-practice");
  if (navPractice) navPractice.innerText = dict.navPractice;

  const navQuiz = document.getElementById("nav-text-quiz");
  if (navQuiz) navQuiz.innerText = dict.navQuiz;

  const navAssessment = document.getElementById("nav-text-assessment");
  if (navAssessment) navAssessment.innerHTML = dict.navAssessment;

  const navTeacher = document.getElementById("nav-text-teacher");
  if (navTeacher) navTeacher.innerText = dict.navTeacher;

  // Subject Switcher Labels
  const subjMath = document.getElementById("subj-text-math");
  if (subjMath) subjMath.innerText = lang === "ar" ? "الرياضيات • ماث" : "Mathematics • ماث";

  const subjSci = document.getElementById("subj-text-science");
  if (subjSci) subjSci.innerText = lang === "ar" ? "العلوم • ساينس" : "Science • علوم";

  const subjEng = document.getElementById("subj-text-english");
  if (subjEng) subjEng.innerText = lang === "ar" ? "كونكت بلس 4" : "English Connect Plus 4";

  // Banner Tool Strings
  const pvBadge = document.getElementById("pv-banner-badge");
  if (pvBadge) pvBadge.innerText = dict.pvBannerBadge;

  const pvSub = document.getElementById("pv-banner-sub");
  if (pvSub) pvSub.innerText = dict.pvBannerSub;

  const pvTitle = document.getElementById("pv-banner-title");
  if (pvTitle) pvTitle.innerText = dict.pvBannerTitle;

  const pvDesc = document.getElementById("pv-banner-desc");
  if (pvDesc) pvDesc.innerText = dict.pvBannerDesc;

  const pvInputLabel = document.getElementById("pv-label-input");
  if (pvInputLabel) pvInputLabel.innerText = dict.pvLabelInput;

  const pvStdLabel = document.getElementById("pv-label-standard");
  if (pvStdLabel) pvStdLabel.innerText = dict.pvLabelStandard;

  const pvWordLabel = document.getElementById("pv-label-word");
  if (pvWordLabel) pvWordLabel.innerText = dict.pvLabelWord;

  const pvThMil = document.getElementById("pv-th-milliards");
  if (pvThMil) pvThMil.innerText = dict.pvThMilliards;

  const pvThM = document.getElementById("pv-th-millions");
  if (pvThM) pvThM.innerText = dict.pvThMillions;

  const pvThTh = document.getElementById("pv-th-thousands");
  if (pvThTh) pvThTh.innerText = dict.pvThThousands;

  const pvThO = document.getElementById("pv-th-ones");
  if (pvThO) pvThO.innerText = dict.pvThOnes;

  // Place Value Subheaders (Strict Left-to-Right layout in all languages)
  const subMap = {
    "pv-sub-milliards": dict.pvSubMilliards,
    "pv-sub-hmil": dict.pvSubHMil,
    "pv-sub-tmil": dict.pvSubTMil,
    "pv-sub-mil": dict.pvSubMil,
    "pv-sub-hthou": dict.pvSubHThou,
    "pv-sub-tthou": dict.pvSubTThou,
    "pv-sub-thou": dict.pvSubThou,
    "pv-sub-h": dict.pvSubH,
    "pv-sub-t": dict.pvSubT,
    "pv-sub-o": dict.pvSubO
  };
  Object.keys(subMap).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerText = subMap[id];
  });

  // Preset Button Labels
  const p1 = document.getElementById("pv-preset-text-1");
  if (p1) p1.innerText = dict.pvPreset1;
  const p2 = document.getElementById("pv-preset-text-2");
  if (p2) p2.innerText = dict.pvPreset2;
  const p3 = document.getElementById("pv-preset-text-3");
  if (p3) p3.innerText = dict.pvPreset3;
  const p4 = document.getElementById("pv-preset-text-4");
  if (p4) p4.innerText = dict.pvPreset4;

  // Footer strings
  const footTitle = document.getElementById("footer-book-title");
  if (footTitle) footTitle.innerText = dict.footerTitle;

  const footTarget = document.getElementById("footer-submission-label");
  if (footTarget) footTarget.innerText = dict.footerSubTarget;

  const footTeacherLink = document.getElementById("footer-teacher-link");
  if (footTeacherLink) footTeacherLink.innerText = dict.footerTeacherLink;

  updateStudentUI();
  updatePlaceValueTool();

  // Re-render current view with the new language
  if (state.activeView === "lesson") {
    renderCurrentLesson();
  } else if (state.activeView === "practice") {
    renderFormativePractice();
  } else if (state.activeView === "quiz") {
    if (state.activeAssessment && !state.activeAssessmentFinished) {
      renderAssessmentScreen("quiz");
    } else {
      renderQuizHub();
    }
  } else if (state.activeView === "assessment") {
    if (state.activeAssessment && !state.activeAssessmentFinished) {
      renderAssessmentScreen("assessment");
    } else {
      renderAssessmentLanding();
    }
  } else if (state.activeView === "teacher") {
    renderTeacherPortal();
  }
}

// Utility: HTML Escaper
function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Interactive Place Value Manipulator Banner Tool
function parseBigNumber(inputStr) {
  if (inputStr === null || inputStr === undefined) return "";
  const clean = String(inputStr).replace(/[^0-9]/g, "");
  return clean.slice(0, 10);
}

function formatWithCommas(numStr) {
  if (!numStr) return "0";
  const clean = String(numStr).replace(/[^0-9]/g, "").slice(0, 10);
  if (!clean) return "0";
  return clean.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function numberToWords(numStr, lang = "en") {
  if (numStr === null || numStr === undefined) return lang === "ar" ? "صفر" : "Zero";
  const clean = String(numStr).replace(/[^0-9]/g, "").slice(0, 10);
  if (!clean) return lang === "ar" ? "صفر" : "Zero";

  const n = parseInt(clean, 10);
  if (isNaN(n) || n === 0) return lang === "ar" ? "صفر" : "Zero";

  const s = clean.padStart(10, "0");
  const milliard = parseInt(s.substring(0, 1), 10);
  const millions = parseInt(s.substring(1, 4), 10);
  const thousands = parseInt(s.substring(4, 7), 10);
  const ones = parseInt(s.substring(7, 10), 10);

  if (lang === "ar") {
    const parts = [];
    if (milliard > 0) parts.push(`${milliard} مليار`);
    if (millions > 0) parts.push(`${millions} مليون`);
    if (thousands > 0) parts.push(`${thousands} ألف`);
    if (ones > 0) parts.push(`${ones}`);
    return parts.join(" و ");
  }

  const parts = [];
  if (milliard > 0) parts.push(`${convertChunk(milliard)} milliard`);
  if (millions > 0) parts.push(`${convertChunk(millions)} million`);
  if (thousands > 0) parts.push(`${convertChunk(thousands)} thousand`);
  if (ones > 0) parts.push(`${convertChunk(ones)}`);
  return parts.join(", ");
}

function convertChunk(num) {
  num = Math.min(999, Math.max(0, parseInt(num, 10) || 0));
  if (num === 0) return "";
  const onesMap = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
  const teensMap = ["ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const tensMap = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

  let res = "";
  const h = Math.floor(num / 100);
  const rem = num % 100;
  if (h > 0) {
    res += `${onesMap[h]} hundred`;
    if (rem > 0) res += " ";
  }

  if (rem > 0) {
    if (rem < 10) res += onesMap[rem];
    else if (rem < 20) res += teensMap[rem - 10];
    else {
      const t = Math.floor(rem / 10);
      const o = rem % 10;
      res += tensMap[t];
      if (o > 0) res += `-${onesMap[o]}`;
    }
  }
  return res;
}

function updatePlaceValueTool() {
  const inputEl = document.getElementById("pv-number-input");
  if (!inputEl) return;
  const raw = parseBigNumber(inputEl.value);
  inputEl.value = raw;

  const stdDisplay = document.getElementById("pv-formatted-display");
  const wordsDisplay = document.getElementById("pv-words-display");

  if (stdDisplay) stdDisplay.innerText = formatWithCommas(raw);
  if (wordsDisplay) wordsDisplay.innerText = numberToWords(raw, state.lang);

  const padded = raw.padStart(10, " ");
  const cells = [
    { id: "pv-cell-milliards", char: padded[0] },
    { id: "pv-cell-hmil", char: padded[1] },
    { id: "pv-cell-tmil", char: padded[2] },
    { id: "pv-cell-mil", char: padded[3] },
    { id: "pv-cell-hthou", char: padded[4] },
    { id: "pv-cell-tthou", char: padded[5] },
    { id: "pv-cell-thou", char: padded[6] },
    { id: "pv-cell-h", char: padded[7] },
    { id: "pv-cell-t", char: padded[8] },
    { id: "pv-cell-o", char: padded[9] }
  ];

  cells.forEach(c => {
    const el = document.getElementById(c.id);
    if (el) el.innerText = (c.char && c.char !== " ") ? c.char : "-";
  });
}

// Navigation & View Switching
function switchView(viewName) {
  // Prevent unauthorized access to teacher portal
  const activeTeacherToken = sessionStorage.getItem("elmoasser_teacher_token");
  if (viewName === "teacher" && (!state.isTeacherAuthenticated || !activeTeacherToken)) {
    openTeacherPinModal();
    return;
  }

  // If user navigates away from active test, keep timer safe
  if (viewName !== "quiz" && viewName !== "assessment") {
    // If test was finished or not started, make sure timer is stopped
    if (state.activeAssessmentFinished || !state.activeAssessment) {
      if (state.timerInterval) clearInterval(state.timerInterval);
    }
  }

  state.activeView = viewName;

  // Update Navbar button active styling
  const navTabs = document.querySelectorAll(".nav-tab");
  navTabs.forEach(tab => {
    if (tab.getAttribute("data-view") === viewName) {
      tab.classList.add("active");
    } else {
      tab.classList.remove("active");
    }
  });

  // Toggle View Sections
  const views = ["lesson", "practice", "quiz", "assessment", "teacher"];
  views.forEach(v => {
    const el = document.getElementById(`${v}-view`);
    if (el) {
      if (v === viewName) {
        el.classList.remove("hidden");
      } else {
        el.classList.add("hidden");
      }
    }
  });

  if (viewName === "lesson") {
    renderCurrentLesson();
  } else if (viewName === "practice") {
    renderFormativePractice();
  } else if (viewName === "quiz") {
    if (state.activeAssessment && state.activeAssessmentType === "quiz" && !state.activeAssessmentFinished) {
      renderAssessmentScreen("quiz");
    } else {
      renderQuizHub();
    }
  } else if (viewName === "assessment") {
    if (state.activeAssessment && state.activeAssessmentType === "assessment" && !state.activeAssessmentFinished) {
      renderAssessmentScreen("assessment");
    } else {
      renderAssessmentLanding();
    }
  } else if (viewName === "teacher") {
    renderTeacherPortal();
  }
}

// Switch Active Grade 4 Subject (Math, Science, English Connect Plus)
function switchSubject(subjectKey) {
  if (!['math', 'science', 'english'].includes(subjectKey)) subjectKey = 'math';
  state.currentSubject = subjectKey;

  // Select default lesson for subject
  const curr = window.getCurriculumData(state.lang, state.currentSubject);
  state.currentLessonId = (curr.lessons && curr.lessons[0]) ? curr.lessons[0].id : 'u1-l1-2';
  state.currentPartIndex = 0;

  // Update subject tab styles
  const subjects = ['math', 'science', 'english'];
  subjects.forEach(s => {
    const btn = document.getElementById(`subj-tab-${s}`);
    if (!btn) return;
    if (s === subjectKey) {
      const activeColor = s === 'math' ? 'bg-indigo-600' : (s === 'science' ? 'bg-emerald-600' : 'bg-sky-600');
      btn.className = `subject-tab active flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black transition-all text-white shadow-sm cursor-pointer ${activeColor}`;
    } else {
      btn.className = "subject-tab flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black transition-all bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 cursor-pointer";
    }
  });

  // Update subject banners visibility
  const mathBanner = document.getElementById('math-banner-section');
  const scienceBanner = document.getElementById('science-banner-section');
  const englishBanner = document.getElementById('english-banner-section');

  if (mathBanner) mathBanner.classList.toggle('hidden', subjectKey !== 'math');
  if (scienceBanner) scienceBanner.classList.toggle('hidden', subjectKey !== 'science');
  if (englishBanner) englishBanner.classList.toggle('hidden', subjectKey !== 'english');

  // Header stays 'Grade 4' consistently across all subjects


  // Re-render current active view
  if (state.activeView === "lesson") {
    renderCurrentLesson();
  } else if (state.activeView === "practice") {
    renderFormativePractice();
  } else if (state.activeView === "quiz") {
    renderQuizHub();
  } else if (state.activeView === "assessment") {
    renderAssessmentLanding();
  }
}

// Switch between the 5 Unit 1 Lessons
function switchLesson(lessonId) {
  state.currentLessonId = lessonId;
  state.currentPartIndex = 0;
  if (state.activeView === "lesson") {
    renderCurrentLesson();
  } else if (state.activeView === "practice") {
    renderFormativePractice();
  }
}

// Render Colorful, Distinct Lesson Blocks Grid
function renderLessonBlocksGrid(currentLessonId, activeView) {
  const curr = window.getCurriculumData(state.lang, state.currentSubject);
  const lessons = curr.lessons;
  const isAr = state.lang === "ar";

  // Distinct color palettes, icon styles, and badge accents for each lesson block
  const THEMES = {
    "u1-l1-2": {
      name: "indigo",
      icon: "🔢",
      activeBg: "bg-gradient-to-br from-indigo-50/90 via-white to-blue-50/70 border-indigo-500 shadow-indigo-100",
      activeRing: "ring-2 ring-indigo-500",
      activeIconBg: "bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-200",
      inactiveIconBg: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
      badgeClass: "bg-indigo-100 text-indigo-800 border-indigo-200",
      accentBar: "bg-gradient-to-r from-indigo-500 to-blue-600",
      activeBorder: "border-indigo-500"
    },
    "u1-l3-4": {
      name: "emerald",
      icon: "✍️",
      activeBg: "bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 border-emerald-500 shadow-emerald-100",
      activeRing: "ring-2 ring-emerald-500",
      activeIconBg: "bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-200",
      inactiveIconBg: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
      accentBar: "bg-gradient-to-r from-emerald-500 to-teal-600",
      activeBorder: "border-emerald-500"
    },
    "u1-l5-6": {
      name: "sky",
      icon: "⚖️",
      activeBg: "bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 border-sky-500 shadow-sky-100",
      activeRing: "ring-2 ring-sky-500",
      activeIconBg: "bg-gradient-to-br from-sky-500 to-cyan-600 text-white shadow-md shadow-sky-200",
      inactiveIconBg: "bg-sky-50 text-sky-600 group-hover:bg-sky-500 group-hover:text-white",
      badgeClass: "bg-sky-100 text-sky-800 border-sky-200",
      accentBar: "bg-gradient-to-r from-sky-500 to-cyan-600",
      activeBorder: "border-sky-500"
    },
    "u1-l7": {
      name: "purple",
      icon: "📊",
      activeBg: "bg-gradient-to-br from-purple-50/90 via-white to-fuchsia-50/70 border-purple-500 shadow-purple-100",
      activeRing: "ring-2 ring-purple-500",
      activeIconBg: "bg-gradient-to-br from-purple-600 to-violet-600 text-white shadow-md shadow-purple-200",
      inactiveIconBg: "bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white",
      badgeClass: "bg-purple-100 text-purple-800 border-purple-200",
      accentBar: "bg-gradient-to-r from-purple-500 to-violet-600",
      activeBorder: "border-purple-500"
    },
    "u1-l8": {
      name: "amber",
      icon: "🎯",
      activeBg: "bg-gradient-to-br from-amber-50/90 via-white to-orange-50/70 border-amber-500 shadow-amber-100",
      activeRing: "ring-2 ring-amber-500",
      activeIconBg: "bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-md shadow-amber-200",
      inactiveIconBg: "bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white",
      badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
      accentBar: "bg-gradient-to-r from-amber-500 to-orange-600",
      activeBorder: "border-amber-500"
    },
    // Unit 2 Curriculum Themes
    "u2-l1": {
      name: "rose",
      icon: "➕",
      activeBg: "bg-gradient-to-br from-rose-50/90 via-white to-pink-50/70 border-rose-500 shadow-rose-100",
      activeRing: "ring-2 ring-rose-500",
      activeIconBg: "bg-gradient-to-br from-rose-600 to-pink-600 text-white shadow-md shadow-rose-200",
      inactiveIconBg: "bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white",
      badgeClass: "bg-rose-100 text-rose-800 border-rose-200",
      accentBar: "bg-gradient-to-r from-rose-500 to-pink-600",
      activeBorder: "border-rose-500"
    },
    "u2-l2": {
      name: "cyan",
      icon: "🧮",
      activeBg: "bg-gradient-to-br from-cyan-50/90 via-white to-sky-50/70 border-cyan-500 shadow-cyan-100",
      activeRing: "ring-2 ring-cyan-500",
      activeIconBg: "bg-gradient-to-br from-cyan-600 to-sky-600 text-white shadow-md shadow-cyan-200",
      inactiveIconBg: "bg-cyan-50 text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white",
      badgeClass: "bg-cyan-100 text-cyan-800 border-cyan-200",
      accentBar: "bg-gradient-to-r from-cyan-500 to-sky-600",
      activeBorder: "border-cyan-500"
    },
    "u2-l3": {
      name: "orange",
      icon: "➖",
      activeBg: "bg-gradient-to-br from-orange-50/90 via-white to-amber-50/70 border-orange-500 shadow-orange-100",
      activeRing: "ring-2 ring-orange-500",
      activeIconBg: "bg-gradient-to-br from-orange-600 to-amber-600 text-white shadow-md shadow-orange-200",
      inactiveIconBg: "bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white",
      badgeClass: "bg-orange-100 text-orange-800 border-orange-200",
      accentBar: "bg-gradient-to-r from-orange-500 to-amber-600",
      activeBorder: "border-orange-500"
    },
    "u2-l4": {
      name: "violet",
      icon: "📏",
      activeBg: "bg-gradient-to-br from-violet-50/90 via-white to-purple-50/70 border-violet-500 shadow-violet-100",
      activeRing: "ring-2 ring-violet-500",
      activeIconBg: "bg-gradient-to-br from-violet-600 to-purple-600 text-white shadow-md shadow-violet-200",
      inactiveIconBg: "bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white",
      badgeClass: "bg-violet-100 text-violet-800 border-violet-200",
      accentBar: "bg-gradient-to-r from-violet-500 to-purple-600",
      activeBorder: "border-violet-500"
    },
    "u2-l5": {
      name: "lime",
      icon: "🪜",
      activeBg: "bg-gradient-to-br from-lime-50/90 via-white to-green-50/70 border-lime-500 shadow-lime-100",
      activeRing: "ring-2 ring-lime-500",
      activeIconBg: "bg-gradient-to-br from-lime-600 to-green-600 text-white shadow-md shadow-lime-200",
      inactiveIconBg: "bg-lime-50 text-lime-600 group-hover:bg-lime-600 group-hover:text-white",
      badgeClass: "bg-lime-100 text-lime-800 border-lime-200",
      accentBar: "bg-gradient-to-r from-lime-500 to-green-600",
      activeBorder: "border-lime-500"
    },
    "u3-l1": {
      name: "sky",
      icon: "📏",
      activeBg: "bg-gradient-to-br from-sky-50/90 via-white to-blue-50/70 border-sky-500 shadow-sky-100",
      activeRing: "ring-2 ring-sky-500",
      activeIconBg: "bg-gradient-to-br from-sky-600 to-blue-600 text-white shadow-md shadow-sky-200",
      inactiveIconBg: "bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white",
      badgeClass: "bg-sky-100 text-sky-800 border-sky-200",
      accentBar: "bg-gradient-to-r from-sky-500 to-blue-600",
      activeBorder: "border-sky-500"
    },
    "u3-l2": {
      name: "amber",
      icon: "⚖️",
      activeBg: "bg-gradient-to-br from-amber-50/90 via-white to-yellow-50/70 border-amber-500 shadow-amber-100",
      activeRing: "ring-2 ring-amber-500",
      activeIconBg: "bg-gradient-to-br from-amber-600 to-yellow-600 text-white shadow-md shadow-amber-200",
      inactiveIconBg: "bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white",
      badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
      accentBar: "bg-gradient-to-r from-amber-500 to-yellow-600",
      activeBorder: "border-amber-500"
    },
    "u3-l3": {
      name: "blue",
      icon: "🧪",
      activeBg: "bg-gradient-to-br from-blue-50/90 via-white to-indigo-50/70 border-blue-500 shadow-blue-100",
      activeRing: "ring-2 ring-blue-500",
      activeIconBg: "bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-200",
      inactiveIconBg: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
      badgeClass: "bg-blue-100 text-blue-800 border-blue-200",
      accentBar: "bg-gradient-to-r from-blue-500 to-indigo-600",
      activeBorder: "border-blue-500"
    },
    "u3-l4": {
      name: "purple",
      icon: "⏰",
      activeBg: "bg-gradient-to-br from-purple-50/90 via-white to-fuchsia-50/70 border-purple-500 shadow-purple-100",
      activeRing: "ring-2 ring-purple-500",
      activeIconBg: "bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white shadow-md shadow-purple-200",
      inactiveIconBg: "bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white",
      badgeClass: "bg-purple-100 text-purple-800 border-purple-200",
      accentBar: "bg-gradient-to-r from-purple-500 to-fuchsia-600",
      activeBorder: "border-purple-500"
    },
    "u3-l5": {
      name: "fuchsia",
      icon: "⏱️",
      activeBg: "bg-gradient-to-br from-fuchsia-50/90 via-white to-pink-50/70 border-fuchsia-500 shadow-fuchsia-100",
      activeRing: "ring-2 ring-fuchsia-500",
      activeIconBg: "bg-gradient-to-br from-fuchsia-600 to-pink-600 text-white shadow-md shadow-fuchsia-200",
      inactiveIconBg: "bg-fuchsia-50 text-fuchsia-600 group-hover:bg-fuchsia-600 group-hover:text-white",
      badgeClass: "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200",
      accentBar: "bg-gradient-to-r from-fuchsia-500 to-pink-600",
      activeBorder: "border-fuchsia-500"
    },
    "u3-l6": {
      name: "emerald",
      icon: "📦",
      activeBg: "bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 border-emerald-500 shadow-emerald-100",
      activeRing: "ring-2 ring-emerald-500",
      activeIconBg: "bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-200",
      inactiveIconBg: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
      accentBar: "bg-gradient-to-r from-emerald-500 to-teal-600",
      activeBorder: "border-emerald-500"
    },
    "u3-l7": {
      name: "indigo",
      icon: "🧭",
      activeBg: "bg-gradient-to-br from-indigo-50/90 via-white to-violet-50/70 border-indigo-500 shadow-indigo-100",
      activeRing: "ring-2 ring-indigo-500",
      activeIconBg: "bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200",
      inactiveIconBg: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
      badgeClass: "bg-indigo-100 text-indigo-800 border-indigo-200",
      accentBar: "bg-gradient-to-r from-indigo-500 to-violet-600",
      activeBorder: "border-indigo-500"
    },
    "u4-l1": {
      name: "rose",
      icon: "🔲",
      activeBg: "bg-gradient-to-br from-rose-50/90 via-white to-pink-50/70 border-rose-500 shadow-rose-100",
      activeRing: "ring-2 ring-rose-500",
      activeIconBg: "bg-gradient-to-br from-rose-600 to-pink-600 text-white shadow-md shadow-rose-200",
      inactiveIconBg: "bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white",
      badgeClass: "bg-rose-100 text-rose-800 border-rose-200",
      accentBar: "bg-gradient-to-r from-rose-500 to-pink-600",
      activeBorder: "border-rose-500"
    },
    "u4-l2": {
      name: "teal",
      icon: "🟦",
      activeBg: "bg-gradient-to-br from-teal-50/90 via-white to-cyan-50/70 border-teal-500 shadow-teal-100",
      activeRing: "ring-2 ring-teal-500",
      activeIconBg: "bg-gradient-to-br from-teal-600 to-cyan-600 text-white shadow-md shadow-teal-200",
      inactiveIconBg: "bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white",
      badgeClass: "bg-teal-100 text-teal-800 border-teal-200",
      accentBar: "bg-gradient-to-r from-teal-500 to-cyan-600",
      activeBorder: "border-teal-500"
    },
    "u4-l3": {
      name: "orange",
      icon: "❓",
      activeBg: "bg-gradient-to-br from-orange-50/90 via-white to-amber-50/70 border-orange-500 shadow-orange-100",
      activeRing: "ring-2 ring-orange-500",
      activeIconBg: "bg-gradient-to-br from-orange-600 to-amber-600 text-white shadow-md shadow-orange-200",
      inactiveIconBg: "bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white",
      badgeClass: "bg-orange-100 text-orange-800 border-orange-200",
      accentBar: "bg-gradient-to-r from-orange-500 to-amber-600",
      activeBorder: "border-orange-500"
    },
    "u4-l4": {
      name: "indigo",
      icon: "🧩",
      activeBg: "bg-gradient-to-br from-indigo-50/90 via-white to-violet-50/70 border-indigo-500 shadow-indigo-100",
      activeRing: "ring-2 ring-indigo-500",
      activeIconBg: "bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200",
      inactiveIconBg: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
      badgeClass: "bg-indigo-100 text-indigo-800 border-indigo-200",
      accentBar: "bg-gradient-to-r from-indigo-500 to-violet-600",
      activeBorder: "border-indigo-500"
    },
    "u5-l1": {
      name: "emerald",
      icon: "✖️",
      activeBg: "bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 border-emerald-500 shadow-emerald-100",
      activeRing: "ring-2 ring-emerald-500",
      activeIconBg: "bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-200",
      inactiveIconBg: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
      accentBar: "bg-gradient-to-r from-emerald-500 to-teal-600",
      activeBorder: "border-emerald-500"
    },
    "u5-l2": {
      name: "violet",
      icon: "🔠",
      activeBg: "bg-gradient-to-br from-violet-50/90 via-white to-fuchsia-50/70 border-violet-500 shadow-violet-100",
      activeRing: "ring-2 ring-violet-500",
      activeIconBg: "bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-200",
      inactiveIconBg: "bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white",
      badgeClass: "bg-violet-100 text-violet-800 border-violet-200",
      accentBar: "bg-gradient-to-r from-violet-500 to-fuchsia-600",
      activeBorder: "border-violet-500"
    },
    "u5-l3": {
      name: "amber",
      icon: "🧮",
      activeBg: "bg-gradient-to-br from-amber-50/90 via-white to-orange-50/70 border-amber-500 shadow-amber-100",
      activeRing: "ring-2 ring-amber-500",
      activeIconBg: "bg-gradient-to-br from-amber-600 to-orange-600 text-white shadow-md shadow-amber-200",
      inactiveIconBg: "bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white",
      badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
      accentBar: "bg-gradient-to-r from-amber-500 to-orange-600",
      activeBorder: "border-amber-500"
    },
    "u5-l4": {
      name: "sky",
      icon: "🔄",
      activeBg: "bg-gradient-to-br from-sky-50/90 via-white to-blue-50/70 border-sky-500 shadow-sky-100",
      activeRing: "ring-2 ring-sky-500",
      activeIconBg: "bg-gradient-to-br from-sky-600 to-blue-600 text-white shadow-md shadow-sky-200",
      inactiveIconBg: "bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white",
      badgeClass: "bg-sky-100 text-sky-800 border-sky-200",
      accentBar: "bg-gradient-to-r from-sky-500 to-blue-600",
      activeBorder: "border-sky-500"
    },
    "u5-l5": {
      name: "rose",
      icon: "0️⃣",
      activeBg: "bg-gradient-to-br from-rose-50/90 via-white to-pink-50/70 border-rose-500 shadow-rose-100",
      activeRing: "ring-2 ring-rose-500",
      activeIconBg: "bg-gradient-to-br from-rose-600 to-pink-600 text-white shadow-md shadow-rose-200",
      inactiveIconBg: "bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white",
      badgeClass: "bg-rose-100 text-rose-800 border-rose-200",
      accentBar: "bg-gradient-to-r from-rose-500 to-pink-600",
      activeBorder: "border-rose-500"
    },
    "u5-l6": {
      name: "lime",
      icon: "🧲",
      activeBg: "bg-gradient-to-br from-lime-50/90 via-white to-emerald-50/70 border-lime-500 shadow-lime-100",
      activeRing: "ring-2 ring-lime-500",
      activeIconBg: "bg-gradient-to-br from-lime-600 to-emerald-600 text-white shadow-md shadow-lime-200",
      inactiveIconBg: "bg-lime-50 text-lime-600 group-hover:bg-lime-600 group-hover:text-white",
      badgeClass: "bg-lime-100 text-lime-800 border-lime-200",
      accentBar: "bg-gradient-to-r from-lime-500 to-emerald-600",
      activeBorder: "border-lime-500"
    },
    "u5-l7": {
      name: "cyan",
      icon: "🔟",
      activeBg: "bg-gradient-to-br from-cyan-50/90 via-white to-sky-50/70 border-cyan-500 shadow-cyan-100",
      activeRing: "ring-2 ring-cyan-500",
      activeIconBg: "bg-gradient-to-br from-cyan-600 to-sky-600 text-white shadow-md shadow-cyan-200",
      inactiveIconBg: "bg-cyan-50 text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white",
      badgeClass: "bg-cyan-100 text-cyan-800 border-cyan-200",
      accentBar: "bg-gradient-to-r from-cyan-500 to-sky-600",
      activeBorder: "border-cyan-500"
    },
    "u6-l1-2": {
      name: "violet",
      icon: "🔢",
      activeBg: "bg-gradient-to-br from-violet-50/90 via-white to-purple-50/70 border-violet-500 shadow-violet-100",
      activeRing: "ring-2 ring-violet-500",
      activeIconBg: "bg-gradient-to-br from-violet-600 to-purple-600 text-white shadow-md shadow-violet-200",
      inactiveIconBg: "bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white",
      badgeClass: "bg-violet-100 text-violet-800 border-violet-200",
      accentBar: "bg-gradient-to-r from-violet-500 to-purple-600",
      activeBorder: "border-violet-500"
    },
    "u6-l3": {
      name: "blue",
      icon: "🎯",
      activeBg: "bg-gradient-to-br from-blue-50/90 via-white to-indigo-50/70 border-blue-500 shadow-blue-100",
      activeRing: "ring-2 ring-blue-500",
      activeIconBg: "bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-200",
      inactiveIconBg: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
      badgeClass: "bg-blue-100 text-blue-800 border-blue-200",
      accentBar: "bg-gradient-to-r from-blue-500 to-indigo-600",
      activeBorder: "border-blue-500"
    },
    "u6-l4-5": {
      name: "orange",
      icon: "✖️",
      activeBg: "bg-gradient-to-br from-orange-50/90 via-white to-amber-50/70 border-orange-500 shadow-orange-100",
      activeRing: "ring-2 ring-orange-500",
      activeIconBg: "bg-gradient-to-br from-orange-600 to-amber-600 text-white shadow-md shadow-orange-200",
      inactiveIconBg: "bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white",
      badgeClass: "bg-orange-100 text-orange-800 border-orange-200",
      accentBar: "bg-gradient-to-r from-orange-500 to-amber-600",
      activeBorder: "border-orange-500"
    },
    "u6-l6": {
      name: "teal",
      icon: "🔗",
      activeBg: "bg-gradient-to-br from-teal-50/90 via-white to-emerald-50/70 border-teal-500 shadow-teal-100",
      activeRing: "ring-2 ring-teal-500",
      activeIconBg: "bg-gradient-to-br from-teal-600 to-emerald-600 text-white shadow-md shadow-teal-200",
      inactiveIconBg: "bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white",
      badgeClass: "bg-teal-100 text-teal-800 border-teal-200",
      accentBar: "bg-gradient-to-r from-teal-500 to-emerald-600",
      activeBorder: "border-teal-500"
    },
    "u7-l1-2": {
      name: "rose",
      icon: "🧱",
      activeBg: "bg-gradient-to-br from-rose-50/90 via-white to-rose-100/70 border-rose-500 shadow-rose-100",
      activeRing: "ring-2 ring-rose-500",
      activeIconBg: "bg-gradient-to-br from-rose-500 to-rose-700 text-white shadow-md shadow-rose-200",
      inactiveIconBg: "bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white",
      badgeClass: "bg-rose-100 text-rose-800 border-rose-200",
      accentBar: "bg-gradient-to-r from-rose-500 to-rose-700",
      activeBorder: "border-rose-500"
    },
    "u7-l3-4": {
      name: "sky",
      icon: "✖️",
      activeBg: "bg-gradient-to-br from-sky-50/90 via-white to-sky-100/70 border-sky-500 shadow-sky-100",
      activeRing: "ring-2 ring-sky-500",
      activeIconBg: "bg-gradient-to-br from-sky-500 to-sky-700 text-white shadow-md shadow-sky-200",
      inactiveIconBg: "bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white",
      badgeClass: "bg-sky-100 text-sky-800 border-sky-200",
      accentBar: "bg-gradient-to-r from-sky-500 to-sky-700",
      activeBorder: "border-sky-500"
    },
    "u7-l5": {
      name: "lime",
      icon: "🔟",
      activeBg: "bg-gradient-to-br from-lime-50/90 via-white to-lime-100/70 border-lime-500 shadow-lime-100",
      activeRing: "ring-2 ring-lime-500",
      activeIconBg: "bg-gradient-to-br from-lime-500 to-lime-700 text-white shadow-md shadow-lime-200",
      inactiveIconBg: "bg-lime-50 text-lime-600 group-hover:bg-lime-600 group-hover:text-white",
      badgeClass: "bg-lime-100 text-lime-800 border-lime-200",
      accentBar: "bg-gradient-to-r from-lime-500 to-lime-700",
      activeBorder: "border-lime-500"
    },
    "u7-l6": {
      name: "fuchsia",
      icon: "🧮",
      activeBg: "bg-gradient-to-br from-fuchsia-50/90 via-white to-fuchsia-100/70 border-fuchsia-500 shadow-fuchsia-100",
      activeRing: "ring-2 ring-fuchsia-500",
      activeIconBg: "bg-gradient-to-br from-fuchsia-500 to-fuchsia-700 text-white shadow-md shadow-fuchsia-200",
      inactiveIconBg: "bg-fuchsia-50 text-fuchsia-600 group-hover:bg-fuchsia-600 group-hover:text-white",
      badgeClass: "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200",
      accentBar: "bg-gradient-to-r from-fuchsia-500 to-fuchsia-700",
      activeBorder: "border-fuchsia-500"
    },
    "u7-l7": {
      name: "cyan",
      icon: "🔢",
      activeBg: "bg-gradient-to-br from-cyan-50/90 via-white to-cyan-100/70 border-cyan-500 shadow-cyan-100",
      activeRing: "ring-2 ring-cyan-500",
      activeIconBg: "bg-gradient-to-br from-cyan-500 to-cyan-700 text-white shadow-md shadow-cyan-200",
      inactiveIconBg: "bg-cyan-50 text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white",
      badgeClass: "bg-cyan-100 text-cyan-800 border-cyan-200",
      accentBar: "bg-gradient-to-r from-cyan-500 to-cyan-700",
      activeBorder: "border-cyan-500"
    },
    "u7-l8-9": {
      name: "amber",
      icon: "▦",
      activeBg: "bg-gradient-to-br from-amber-50/90 via-white to-amber-100/70 border-amber-500 shadow-amber-100",
      activeRing: "ring-2 ring-amber-500",
      activeIconBg: "bg-gradient-to-br from-amber-500 to-amber-700 text-white shadow-md shadow-amber-200",
      inactiveIconBg: "bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white",
      badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
      accentBar: "bg-gradient-to-r from-amber-500 to-amber-700",
      activeBorder: "border-amber-500"
    },
    "u7-l10-11": {
      name: "indigo",
      icon: "➗",
      activeBg: "bg-gradient-to-br from-indigo-50/90 via-white to-indigo-100/70 border-indigo-500 shadow-indigo-100",
      activeRing: "ring-2 ring-indigo-500",
      activeIconBg: "bg-gradient-to-br from-indigo-500 to-indigo-700 text-white shadow-md shadow-indigo-200",
      inactiveIconBg: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
      badgeClass: "bg-indigo-100 text-indigo-800 border-indigo-200",
      accentBar: "bg-gradient-to-r from-indigo-500 to-indigo-700",
      activeBorder: "border-indigo-500"
    },
    "u8-l1": {
      name: "sky",
      icon: "🧮",
      activeBg: "bg-gradient-to-br from-sky-50/90 via-white to-sky-100/70 border-sky-500 shadow-sky-100",
      activeRing: "ring-2 ring-sky-500",
      activeIconBg: "bg-gradient-to-br from-sky-500 to-sky-700 text-white shadow-md shadow-sky-200",
      inactiveIconBg: "bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white",
      badgeClass: "bg-sky-100 text-sky-800 border-sky-200",
      accentBar: "bg-gradient-to-r from-sky-500 to-sky-700",
      activeBorder: "border-sky-500"
    },
    "u8-l2": {
      name: "rose",
      icon: "📝",
      activeBg: "bg-gradient-to-br from-rose-50/90 via-white to-rose-100/70 border-rose-500 shadow-rose-100",
      activeRing: "ring-2 ring-rose-500",
      activeIconBg: "bg-gradient-to-br from-rose-500 to-rose-700 text-white shadow-md shadow-rose-200",
      inactiveIconBg: "bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white",
      badgeClass: "bg-rose-100 text-rose-800 border-rose-200",
      accentBar: "bg-gradient-to-r from-rose-500 to-rose-700",
      activeBorder: "border-rose-500"
    },
    "u9-l1": {
      name: "amber",
      icon: "📘",
      activeBg: "bg-gradient-to-br from-amber-50/90 via-white to-amber-100/70 border-amber-500 shadow-amber-100",
      activeRing: "ring-2 ring-amber-500",
      activeIconBg: "bg-gradient-to-br from-amber-500 to-amber-700 text-white shadow-md shadow-amber-200",
      inactiveIconBg: "bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white",
      badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
      accentBar: "bg-gradient-to-r from-amber-500 to-amber-700",
      activeBorder: "border-amber-500"
    },
    // Science Curriculum Themes
    "sci-u1-m1": {
      name: "emerald",
      icon: "🐧",
      activeBg: "bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 border-emerald-500 shadow-emerald-100",
      activeRing: "ring-2 ring-emerald-500",
      activeIconBg: "bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-200",
      inactiveIconBg: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
      accentBar: "bg-gradient-to-r from-emerald-500 to-teal-600",
      activeBorder: "border-emerald-500"
    },
    "sci-u1-m2": {
      name: "teal",
      icon: "🌿",
      activeBg: "bg-gradient-to-br from-teal-50/90 via-white to-emerald-50/70 border-teal-500 shadow-teal-100",
      activeRing: "ring-2 ring-teal-500",
      activeIconBg: "bg-gradient-to-br from-teal-600 to-emerald-600 text-white shadow-md shadow-teal-200",
      inactiveIconBg: "bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white",
      badgeClass: "bg-teal-100 text-teal-800 border-teal-200",
      accentBar: "bg-gradient-to-r from-teal-500 to-emerald-600",
      activeBorder: "border-teal-500"
    },
    "sci-u1-m3": {
      name: "purple",
      icon: "🦇",
      activeBg: "bg-gradient-to-br from-purple-50/90 via-white to-violet-50/70 border-purple-500 shadow-purple-100",
      activeRing: "ring-2 ring-purple-500",
      activeIconBg: "bg-gradient-to-br from-purple-600 to-violet-600 text-white shadow-md shadow-purple-200",
      inactiveIconBg: "bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white",
      badgeClass: "bg-purple-100 text-purple-800 border-purple-200",
      accentBar: "bg-gradient-to-r from-purple-500 to-violet-600",
      activeBorder: "border-purple-500"
    },
    "sci-u1-m4": {
      name: "sky",
      icon: "🫁",
      activeBg: "bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 border-sky-500 shadow-sky-100",
      activeRing: "ring-2 ring-sky-500",
      activeIconBg: "bg-gradient-to-br from-sky-500 to-cyan-600 text-white shadow-md shadow-sky-200",
      inactiveIconBg: "bg-sky-50 text-sky-600 group-hover:bg-sky-500 group-hover:text-white",
      badgeClass: "bg-sky-100 text-sky-800 border-sky-200",
      accentBar: "bg-gradient-to-r from-sky-500 to-cyan-600",
      activeBorder: "border-sky-500"
    },
    // English Connect Plus Themes
    "eng-u1-m1": {
      name: "indigo",
      icon: "🏥",
      activeBg: "bg-gradient-to-br from-indigo-50/90 via-white to-blue-50/70 border-indigo-500 shadow-indigo-100",
      activeRing: "ring-2 ring-indigo-500",
      activeIconBg: "bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-200",
      inactiveIconBg: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
      badgeClass: "bg-indigo-100 text-indigo-800 border-indigo-200",
      accentBar: "bg-gradient-to-r from-indigo-500 to-blue-600",
      activeBorder: "border-indigo-500"
    },
    "eng-u1-m2": {
      name: "sky",
      icon: "💻",
      activeBg: "bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 border-sky-500 shadow-sky-100",
      activeRing: "ring-2 ring-sky-500",
      activeIconBg: "bg-gradient-to-br from-sky-500 to-cyan-600 text-white shadow-md shadow-sky-200",
      inactiveIconBg: "bg-sky-50 text-sky-600 group-hover:bg-sky-500 group-hover:text-white",
      badgeClass: "bg-sky-100 text-sky-800 border-sky-200",
      accentBar: "bg-gradient-to-r from-sky-500 to-cyan-600",
      activeBorder: "border-sky-500"
    },
    "eng-u1-m3": {
      name: "purple",
      icon: "✍️",
      activeBg: "bg-gradient-to-br from-purple-50/90 via-white to-violet-50/70 border-purple-500 shadow-purple-100",
      activeRing: "ring-2 ring-purple-500",
      activeIconBg: "bg-gradient-to-br from-purple-600 to-violet-600 text-white shadow-md shadow-purple-200",
      inactiveIconBg: "bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white",
      badgeClass: "bg-purple-100 text-purple-800 border-purple-200",
      accentBar: "bg-gradient-to-r from-purple-500 to-violet-600",
      activeBorder: "border-purple-500"
    }
  };

  return `
    <!-- Distinct, Colorful Lesson Selection Blocks -->
    <div class="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-sm mb-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
        <div class="flex items-center gap-2.5">
          <div class="w-9 h-9 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white flex items-center justify-center font-bold text-base shadow-sm">
            📚
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h3 class="text-sm sm:text-base font-black text-slate-900 font-fredoka">
                ${state.currentSubject === 'science' 
                  ? (isAr ? 'وحدات منهج العلوم: الأجهزة الحية والتكيف' : 'Science Modules: Living Systems & Adaptations')
                  : (state.currentSubject === 'english'
                    ? (isAr ? 'وحدات منهج كونكت بلس 4: المجتمع والتكنولوجيا والقواعد' : 'Connect Plus 4 Units: Community, Tech & Grammar')
                    : (isAr ? 'وحدات دروس منهج الرياضيات (الوحدات الأولى إلى التاسعة)' : 'Math Curriculum Lesson Modules (Units 1-9)'))}
              </h3>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                ${lessons.length} ${isAr ? 'بطاقات تفاعلية' : 'Interactive Blocks'}
              </span>
            </div>
            <p class="text-[11px] sm:text-xs text-slate-500 font-medium">
              ${isAr 
                ? 'اضغط على أي بطاقة لتغيير الوحدة واستعراض الشرح والأمثلة والتدريبات' 
                : 'Click any colorful block below to switch modules, view step-by-step concepts & practice'}
            </p>
          </div>
        </div>

        <div class="flex items-center gap-1.5 self-start sm:self-auto text-xs text-slate-600 font-medium bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
          <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span class="text-[11px] font-bold text-slate-700">
            ${isAr ? 'وضع العرض الحالي:' : 'Active View:'}
          </span>
          <span class="text-[11px] font-bold text-indigo-600">
            ${activeView === 'practice' ? (isAr ? 'تدريبات الدرس' : 'Formative Practice') : (isAr ? 'شرح الدرس والأمثلة' : 'Lesson Concepts')}
          </span>
        </div>
      </div>

      <!-- Responsive Dynamic Blocks Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 ${lessons.length === 3 ? 'lg:grid-cols-3' : (lessons.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-5')} gap-3 sm:gap-3.5">
        ${lessons.map((l, index) => {
          const isActive = l.id === currentLessonId;
          const theme = THEMES[l.id] || THEMES["u1-l1-2"];
          const partsCount = l.parts ? l.parts.length : 0;

          return `
            <button 
              type="button"
              onclick="switchLesson('${l.id}')"
              class="group relative flex flex-col justify-between text-left rtl:text-right p-5 sm:p-5.5 rounded-3xl border-2 transition-all duration-200 cursor-pointer overflow-hidden min-h-[220px] sm:min-h-[240px] ${
                isActive 
                  ? `${theme.activeBg} ${theme.activeRing} shadow-xl -translate-y-1.5` 
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/80 hover:shadow-lg hover:-translate-y-1'
              }"
              title="${escapeHtml(l.title)}"
            >
              <!-- Top Color Accent Bar -->
              <div class="absolute top-0 inset-x-0 h-2 ${theme.accentBar}"></div>

              <div class="space-y-3 pt-1">
                <!-- Header with Icon & Concept Badge -->
                <div class="flex items-center justify-between gap-2">
                  <div class="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl font-bold border transition-all duration-200 shrink-0 ${
                    isActive 
                      ? theme.activeIconBg 
                      : `${theme.inactiveIconBg} border-slate-200`
                  }">
                    ${theme.icon}
                  </div>

                  <!-- Concept / Active Pill -->
                  ${isActive 
                    ? `
                      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-slate-900 text-white shadow-md font-lesson-block-num">
                        <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span>${isAr ? 'نشط الآن' : 'Active'}</span>
                      </span>
                    ` 
                    : `
                      <span class="inline-block px-2.5 py-1 rounded-lg text-xs font-black border ${theme.badgeClass} font-lesson-block-num">
                        ${(l.concept && (l.concept.includes('Concept 2') || l.concept.includes('المفهوم الثاني'))) ? (isAr ? 'المفهوم 2' : 'Concept 2') : (isAr ? 'المفهوم 1' : 'Concept 1')}
                      </span>
                    `
                  }
                </div>

                <!-- Lesson Number & Title (Enlarged & Elegant Font) -->
                <div class="mt-1">
                  <div class="text-xs sm:text-[13px] font-black uppercase tracking-wider text-slate-500 font-lesson-block-num">
                    ${escapeHtml(l.number)}
                  </div>
                  <h4 class="font-black text-base sm:text-lg lg:text-[19px] leading-snug text-slate-900 line-clamp-2 mt-1 font-lesson-block-title group-hover:text-indigo-600 transition-colors">
                    ${escapeHtml(l.title)}
                  </h4>
                  <p class="text-xs text-slate-500 font-medium line-clamp-2 mt-1.5 leading-snug">
                    ${escapeHtml(l.subtitle || "")}
                  </p>
                </div>
              </div>

              <!-- Footer Details -->
              <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs sm:text-[13px] text-slate-600 font-bold font-lesson-block-num">
                <span class="flex items-center gap-1.5">
                  <span class="text-sm">📖</span>
                  <span>${partsCount} ${isAr ? 'أجزاء' : 'Parts'}</span>
                </span>
                
                <span class="text-xs sm:text-[13px] font-black ${isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-800'} flex items-center gap-1">
                  ${isActive 
                    ? (isAr ? 'معروض الآن ✓' : 'Viewing Now ✓') 
                    : (isAr ? 'فتح الدرس ←' : 'Open Lesson →')
                  }
                </span>
              </div>
            </button>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

// 1. LESSON & EXAMPLES VIEW RENDERER
function renderCurrentLesson() {
  const container = document.getElementById("lesson-content-stage");
  if (!container) return;

  const curr = window.getCurriculumData(state.lang, state.currentSubject);
  const lessons = curr.lessons;
  const currentLesson = lessons.find(l => l.id === state.currentLessonId) || lessons[0];
  const parts = currentLesson.parts;
  const activePart = parts[state.currentPartIndex] || parts[0];

  let html = `
    <!-- Distinct Colorful Lesson Blocks Grid -->
    ${renderLessonBlocksGrid(state.currentLessonId, "lesson")}

    <!-- Active Lesson Header & Concept Navigator -->
    <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
      <div class="border-b border-slate-100 pb-5">
        <div class="flex items-center gap-2">
          <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800">
            ${escapeHtml(currentLesson.concept)}
          </span>
          <span class="text-xs text-slate-400 font-semibold">${escapeHtml(currentLesson.number)}</span>
        </div>
        <h2 class="text-xl sm:text-3xl font-black text-slate-900 mt-2 font-fredoka">
          ${escapeHtml(currentLesson.title)}
        </h2>
        <p class="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
          ${escapeHtml(currentLesson.subtitle)}
        </p>

        <!-- Concept Parts Navigator (Step Tabs) -->
        <div class="flex flex-wrap gap-2 mt-4 pt-3 border-t border-slate-100">
          ${parts.map((p, idx) => {
            const isPartActive = idx === state.currentPartIndex;
            return `
              <button onclick="goToLessonPart(${idx})" class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                isPartActive 
                  ? 'bg-indigo-50 border-2 border-indigo-600 text-indigo-700 shadow-sm' 
                  : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'
              }">
                <span>${idx + 1}.</span> ${escapeHtml(p.title)}
              </button>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Part Content Stage -->
      <div class="space-y-6">
        <div class="flex items-center justify-between">
          <h3 class="text-lg sm:text-xl font-black text-indigo-950 flex items-center gap-2">
            <span class="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center text-sm font-mono">
              ${state.currentPartIndex + 1}
            </span>
            ${escapeHtml(activePart.title)}
          </h3>
          <span class="text-xs text-slate-400 font-semibold">
            Part ${state.currentPartIndex + 1} of ${parts.length}
          </span>
        </div>

        <!-- Concept Explanation Rich HTML Block -->
        <div class="prose max-w-none text-slate-700 leading-relaxed">
          ${activePart.conceptExplanation}
        </div>

        <!-- Authentic Figure / Place Value Visual Graphic (if present) -->
        ${activePart.image ? `
          <div class="my-4 bg-slate-50 rounded-2xl p-4 border border-slate-200 text-center">
            <img src="${activePart.image}" alt="${escapeHtml(activePart.title)}" class="max-h-72 mx-auto rounded-xl shadow-sm object-contain">
            <p class="text-[11px] text-slate-400 mt-2 italic">Authentic Figure from El Moasser & Selah El Telmeez Official Curriculum</p>
          </div>
        ` : ""}

        <!-- Worked Example with Step Revealer -->
        ${activePart.workedExample ? `
          <div class="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-5 sm:p-6 border border-amber-200 space-y-3">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="w-7 h-7 rounded-lg bg-amber-500 text-white flex items-center justify-center font-bold text-xs">✍️</span>
                <h4 class="font-bold text-amber-950 text-base">${escapeHtml(activePart.workedExample.title)}</h4>
              </div>
              <span class="text-[11px] font-bold text-amber-800 bg-amber-200/60 px-2 py-0.5 rounded-md">
                ${state.lang === 'ar' ? 'مثال رسمي من الكتاب' : 'Official Book Example'}
              </span>
            </div>
            <p class="text-xs sm:text-sm font-semibold text-slate-800 bg-white/80 p-3 rounded-xl border border-amber-100">
              ${escapeHtml(activePart.workedExample.problem)}
            </p>
            ${window.figureFor ? window.figureFor(activePart.id, state.lang) : ''}
            <div class="space-y-2 pt-2">
              ${activePart.workedExample.steps.map((st, sIdx) => `
                <div class="flex items-start gap-2.5 text-xs text-slate-700 bg-white p-2.5 rounded-xl border border-amber-100 shadow-sm">
                  <span class="font-bold text-amber-800 font-mono bg-amber-100 px-2 py-0.5 rounded-md shrink-0">
                    ${state.lang === 'ar' ? `الخطوة ${sIdx + 1}` : `Step ${sIdx + 1}`}
                  </span>
                  <div>
                    ${st.item ? `<strong class="text-indigo-900 ${state.lang === 'ar' ? 'font-arabic' : 'font-mono'}">${escapeHtml(st.item)}: </strong>` : ""}
                    ${st.step ? `<strong class="text-indigo-900">${escapeHtml(st.step)}: </strong>` : ""}
                    ${st.period ? `<strong class="text-indigo-900">${escapeHtml(st.period)}: </strong>` : ""}
                    ${st.case ? `<strong class="text-indigo-900">${escapeHtml(st.case)}: </strong>` : ""}
                    ${st.form ? `<strong class="text-indigo-900">${escapeHtml(st.form)}: </strong>` : ""}
                    <span>${escapeHtml(st.explanation)}</span>
                  </div>
                </div>
              `).join("")}
            </div>
            ${activePart.workedExample.solution ? `
              <div class="mt-3">
                <button onclick="toggleSolution('sol-${activePart.id}')" class="text-xs font-bold text-amber-800 hover:text-amber-900 flex items-center gap-1">
                  <span>▶</span> <span id="btn-text-sol-${activePart.id}">${state.lang === 'ar' ? 'عرض الحل الكامل' : 'Show Full Solution'}</span>
                </button>
                <div id="sol-${activePart.id}" class="hidden mt-2 p-3 bg-white rounded-xl border border-amber-200 text-xs font-mono font-bold text-indigo-950">
                  ${escapeHtml(activePart.workedExample.solution)}
                </div>
              </div>
            ` : ""}
          </div>
        ` : ""}

        <!-- Immediate Concept Check Questions (Interactive) -->
        ${(activePart.immediateCheck && activePart.immediateCheck.length > 0) ? `
          <div class="bg-indigo-50/70 rounded-2xl p-5 border border-indigo-200 space-y-4">
            <div class="flex items-center gap-2">
              <span class="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-xs">🎯</span>
              <h4 class="font-bold text-indigo-950 text-sm sm:text-base">
                ${state.lang === 'ar' ? 'تحقق سريع من الفهم (Immediate Concept Check)' : 'Immediate Concept Check'}
              </h4>
            </div>
            <div class="space-y-4">
              ${activePart.immediateCheck.map(chk => `
                <div class="bg-white rounded-xl p-4 border border-indigo-100 shadow-sm space-y-3">
                  <p class="text-xs sm:text-sm font-bold text-slate-900">${escapeHtml(chk.question)}</p>
                  ${window.figureFor ? window.figureFor(chk.id, state.lang) : ''}
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    ${chk.options.map((opt, optIdx) => `
                      <button type="button" 
                              onclick="handleImmediateCheckAnswer('${chk.id}', ${optIdx}, ${chk.correctIndex})" 
                              id="chk-btn-${chk.id}-${optIdx}" 
                              class="option-card p-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-left flex items-center gap-2 hover:border-indigo-400 transition-all">
                        <span class="w-5 h-5 rounded-full border border-slate-300 text-slate-500 text-[10px] flex items-center justify-center font-mono">
                          ${['A', 'B', 'C', 'D'][optIdx] || (optIdx + 1)}
                        </span>
                        <span class="flex-1">${escapeHtml(opt)}</span>
                      </button>
                    `).join("")}
                  </div>
                  <div id="chk-feedback-${chk.id}" class="hidden p-2.5 rounded-xl text-xs font-medium"></div>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <!-- Navigation Buttons: Next / Previous Concept Part -->
        <div class="flex items-center justify-between pt-4 border-t border-slate-100">
          <button onclick="goToLessonPart(${state.currentPartIndex - 1})" 
                  class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-all ${
                    state.currentPartIndex === 0 ? 'opacity-40 cursor-not-allowed' : ''
                  }" ${state.currentPartIndex === 0 ? 'disabled' : ''}>
            ← ${state.lang === 'ar' ? 'الجزء السابق' : 'Previous Part'}
          </button>

          <div class="flex items-center gap-2">
            <button onclick="switchView('practice')" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5">
              <span>🌟</span>
              <span>${state.lang === 'ar' ? 'انتقل للتدريب المرحلي' : 'Try Formative Practice'}</span>
            </button>

            ${state.currentPartIndex < parts.length - 1 ? `
              <button onclick="goToLessonPart(${state.currentPartIndex + 1})" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition-all">
                ${state.lang === 'ar' ? 'الجزء التالي ←' : 'Next Part →'}
              </button>
            ` : ""}
          </div>
        </div>

      </div>
    </div>
  `;

  container.innerHTML = html;
}

function goToLessonPart(idx) {
  state.currentPartIndex = Math.max(0, idx);
  renderCurrentLesson();
  window.scrollTo({ top: 380, behavior: "smooth" });
}

function toggleSolution(id) {
  const el = document.getElementById(id);
  const btn = document.getElementById(`btn-text-${id}`);
  if (el) {
    el.classList.toggle("hidden");
    if (btn) {
      if (state.lang === "ar") {
        btn.innerText = el.classList.contains("hidden") ? "عرض الحل الكامل" : "إخفاء الحل";
      } else {
        btn.innerText = el.classList.contains("hidden") ? "Show Full Solution" : "Hide Solution";
      }
    }
  }
}

function handleImmediateCheckAnswer(chkId, selectedIdx, correctIdx, passedExplanation) {
  const isCorrect = selectedIdx === correctIdx;
  const feedbackEl = document.getElementById(`chk-feedback-${chkId}`);
  const selectedBtn = document.getElementById(`chk-btn-${chkId}-${selectedIdx}`);
  const correctBtn = document.getElementById(`chk-btn-${chkId}-${correctIdx}`);

  let explanation = passedExplanation || "";
  if (!explanation) {
    const curr = window.getCurriculumData ? window.getCurriculumData(state.lang, state.currentSubject) : null;
    if (curr && curr.lessons) {
      for (const l of curr.lessons) {
        for (const p of (l.parts || [])) {
          const match = (p.immediateCheck || []).find(c => c.id === chkId);
          if (match) {
            explanation = match.explanation || "";
            break;
          }
        }
      }
    }
  }

  const allBtns = document.querySelectorAll(`[id^="chk-btn-${chkId}-"]`);
  allBtns.forEach(b => b.classList.remove("selected", "correct", "incorrect"));

  if (isCorrect) {
    playSuccessSound();
    triggerConfetti();
    if (selectedBtn) selectedBtn.classList.add("correct");
    if (feedbackEl) {
      feedbackEl.className = "p-2.5 rounded-xl text-xs font-semibold bg-emerald-100 text-emerald-900 border border-emerald-300";
      feedbackEl.innerHTML = `🎉 ${state.lang === 'ar' ? 'إجابة صحيحة! أحسنت.' : 'Correct! Excellent thinking.'} ${escapeHtml(explanation)}`;
      feedbackEl.classList.remove("hidden");
    }
  } else {
    playIncorrectSound();
    if (selectedBtn) selectedBtn.classList.add("incorrect");
    if (correctBtn) correctBtn.classList.add("correct");
    if (feedbackEl) {
      feedbackEl.className = "p-2.5 rounded-xl text-xs font-semibold bg-rose-100 text-rose-900 border border-rose-300";
      feedbackEl.innerHTML = `💡 ${state.lang === 'ar' ? 'حاول مرة أخرى! الإجابة الصحيحة موضحة.' : 'Not quite. The correct answer is highlighted.'} ${escapeHtml(explanation)}`;
      feedbackEl.classList.remove("hidden");
    }
  }
}

// 2. FORMATIVE PRACTICE VIEW (10 Questions Per Lesson, Non-Graded, Encouraging)
function renderFormativePractice() {
  const container = document.getElementById("practice-content-stage");
  if (!container) return;

  const curr = window.getCurriculumData(state.lang, state.currentSubject);
  const lessons = curr.lessons;
  const currentLesson = lessons.find(l => l.id === state.currentLessonId) || lessons[0];
  const practiceData = currentLesson.formativePractice;
  const questions = practiceData.questions || [];

  let html = `
    <!-- Distinct Colorful Lesson Blocks Grid -->
    ${renderLessonBlocksGrid(state.currentLessonId, "practice")}

    <!-- Practice Header Card -->
    <div class="bg-gradient-to-br from-amber-500 via-amber-600 to-orange-600 text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
      <div class="relative z-10">
        <div class="flex items-center gap-2 mb-2">
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-white/20 text-white backdrop-blur-sm">
            🌟 ${state.lang === 'ar' ? 'تدريب مرحلي غير مقيد بوقت' : 'Formative Practice (Un-timed)'}
          </span>
          <span class="text-xs text-amber-100 font-semibold">${questions.length} ${state.lang === 'ar' ? 'أسئلة تفاعلية' : 'Interactive Questions'}</span>
        </div>
        <h2 class="text-xl sm:text-3xl font-black font-fredoka">${escapeHtml(practiceData.title)}</h2>
        <p class="text-xs sm:text-sm text-amber-100 mt-1 max-w-2xl">${escapeHtml(practiceData.description)}</p>
      </div>
    </div>

    <!-- Questions Container -->
    <div class="space-y-5">
      ${questions.map((q, idx) => `
        <div class="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-2.5">
              <span class="w-8 h-8 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-sm font-mono shrink-0">
                ${idx + 1}
              </span>
              <p class="text-sm sm:text-base font-bold text-slate-900">${escapeHtml(q.question)}</p>
            </div>
            ${q.hint ? `
              <button onclick="toggleHint('hint-${q.id}')" class="px-2.5 py-1 rounded-lg text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 shrink-0 border border-indigo-200 transition-all">
                ${I18N[state.lang].hintBtn}
              </button>
            ` : ""}
          </div>

          ${q.hint ? `
            <div id="hint-${q.id}" class="hidden p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-900 flex items-center gap-2">
              <span>💡</span> <span>${escapeHtml(q.hint)}</span>
            </div>
          ` : ""}

          ${window.figureFor ? window.figureFor(q.id, state.lang) : ''}
          <!-- Options Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${q.options.map((opt, optIdx) => `
              <button type="button" 
                      onclick="handlePracticeAnswer('${q.id}', ${optIdx}, ${q.correctIndex})" 
                      id="fp-btn-${q.id}-${optIdx}" 
                      class="option-card p-3 rounded-xl border border-slate-200 text-xs font-semibold text-left flex items-center gap-2.5 hover:border-amber-400 transition-all">
                <span class="w-5 h-5 rounded-full border border-slate-300 text-slate-500 text-[10px] flex items-center justify-center font-mono">
                  ${['A', 'B', 'C', 'D'][optIdx] || (optIdx + 1)}
                </span>
                <span class="flex-1">${escapeHtml(opt)}</span>
              </button>
            `).join("")}
          </div>

          <div id="fp-feedback-${q.id}" class="hidden"></div>
        </div>
      `).join("")}
    </div>

    <!-- Quick CTA to Quiz -->
    <div class="bg-indigo-50 rounded-2xl p-6 border border-indigo-200 text-center space-y-3">
      <h3 class="font-bold text-indigo-950 text-base sm:text-lg">
        ${state.lang === 'ar' ? 'أتقنت هذا الدرس؟ اختبر معلوماتك في الاختبار المعتمد!' : 'Mastered this lesson? Take the Graded Quiz!'}
      </h3>
      <p class="text-xs text-indigo-800">
        ${state.lang === 'ar' ? '10 أسئلة محددة بوقت، ودرجتك سترسل فوراً إلى المعلمة نبيلة.' : '10 timed questions with authentic governorate items. Scores automatically recorded.'}
      </p>
      <button onclick="promptStartQuiz('lesson', '${currentLesson.id}')" class="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all">
        ${state.lang === 'ar' ? 'بدء اختبار هذا الدرس الآن ←' : 'Start This Lesson Quiz Now →'}
      </button>
    </div>
  `;

  container.innerHTML = html;
}

function toggleHint(id) {
  const hintBox = document.getElementById(id);
  if (hintBox) {
    hintBox.classList.toggle("hidden");
  }
}

function handlePracticeAnswer(qId, selectedIdx, correctIdx, passedExplanation) {
  const isCorrect = selectedIdx === correctIdx;
  const feedbackEl = document.getElementById(`fp-feedback-${qId}`);
  const selectedBtn = document.getElementById(`fp-btn-${qId}-${selectedIdx}`);
  const correctBtn = document.getElementById(`fp-btn-${qId}-${correctIdx}`);

  let explanation = passedExplanation || "";
  if (!explanation) {
    const curr = window.getCurriculumData ? window.getCurriculumData(state.lang, state.currentSubject) : null;
    if (curr && curr.lessons) {
      for (const l of curr.lessons) {
        const qList = (l.formativePractice && l.formativePractice.questions) || [];
        const match = qList.find(x => x.id === qId);
        if (match) {
          explanation = match.explanation || "";
          break;
        }
      }
    }
  }

  const allBtns = document.querySelectorAll(`[id^="fp-btn-${qId}-"]`);
  allBtns.forEach(b => b.classList.remove("selected", "correct", "incorrect"));

  if (isCorrect) {
    playSuccessSound();
    triggerConfetti();
    if (selectedBtn) selectedBtn.classList.add("correct");
    if (feedbackEl) {
      feedbackEl.className = "mt-3 p-3 rounded-xl text-xs font-semibold bg-emerald-100 text-emerald-900 border border-emerald-300";
      feedbackEl.innerHTML = `🌟 ${state.lang === 'ar' ? 'ممتاز! إجابة صحيحة.' : 'Wonderful Job! Correct.'} ${escapeHtml(explanation)}`;
      feedbackEl.classList.remove("hidden");
    }
  } else {
    playIncorrectSound();
    if (selectedBtn) selectedBtn.classList.add("incorrect");
    if (correctBtn) correctBtn.classList.add("correct");
    if (feedbackEl) {
      feedbackEl.className = "mt-3 p-3 rounded-xl text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-300";
      feedbackEl.innerHTML = `💪 ${state.lang === 'ar' ? 'محاولة جيدة! الإجابة الصحيحة محددة.' : 'Good try! The correct answer is highlighted.'} ${escapeHtml(explanation)}`;
      feedbackEl.classList.remove("hidden");
    }
  }
}

// 3. GRADED QUIZZES SELECTION HUB
function renderQuizHub() {
  const container = document.getElementById("quiz-content-stage");
  if (!container) return;

  const curr = window.getCurriculumData(state.lang, state.currentSubject);
  const lessons = curr.lessons;
  const checkpoints = curr.checkpoints || [];
  const dict = I18N[state.lang];

  let html = `
    <div class="space-y-6">
      
      <!-- Quiz Hub Header Banner with Smile Kids Logo -->
      <div class="bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg border border-indigo-800 flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="space-y-2 text-center md:text-left">
          <div class="flex items-center justify-center md:justify-start gap-2">
            <span class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-500 text-white">
              ⏱️ ${state.lang === 'ar' ? 'اختبارات معتمدة' : 'Official Quizzes'}
            </span>
            <span class="text-xs text-indigo-300">
              ${state.lang === 'ar' ? 'المعاصر وسلاح التلميذ 2027' : 'El Moasser & Selah El Telmeez 2027'}
            </span>
          </div>
          <h2 class="text-xl sm:text-3xl font-black font-fredoka">${dict.quizHubTitle}</h2>
          <p class="text-xs sm:text-sm text-indigo-200 max-w-2xl">${dict.quizHubSubtitle}</p>
        </div>

        <div class="shrink-0 bg-white/10 p-3 rounded-2xl backdrop-blur-sm border border-white/20 text-center">
          <img src="assets/img/smile_kids_logo.png" alt="Smile Kids" class="h-12 w-auto mx-auto object-contain mb-1">
          <span class="text-[10px] text-indigo-200 font-bold block">Teacher: <!--email_off-->${TEACHER_EMAIL}<!--/email_off--></span>
        </div>
      </div>

      <!-- Section: Lesson Quizzes (5 Quizzes) -->
      <div>
        <h3 class="text-base sm:text-lg font-black text-slate-900 mb-3 flex items-center gap-2">
          <span>📚</span> ${state.lang === 'ar' ? 'اختبارات الدروس (10 أسئلة • 15 دقيقة لكل اختبار)' : 'Lesson Quizzes (10 Questions • 15 Min Each)'}
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${lessons.map((l, idx) => {
            const quiz = l.gradedQuiz;
            const qCount = quiz.questions?.length || 10;
            return `
              <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:border-indigo-400 hover:shadow-md transition-all flex flex-col justify-between space-y-4">
                <div class="space-y-2">
                  <div class="flex items-center justify-between gap-2">
                    <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                      ${escapeHtml(l.number)}
                    </span>
                    <span class="text-[11px] font-mono font-bold text-slate-500">⏱️ ${quiz.timeLimitMinutes || 15} Min</span>
                  </div>
                  <h4 class="font-bold text-slate-900 text-sm sm:text-base leading-snug">${escapeHtml(l.title)}</h4>
                  <p class="text-xs text-slate-500 line-clamp-2">${escapeHtml(l.subtitle)}</p>
                </div>

                <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span class="text-xs font-bold text-indigo-600 font-mono">📝 ${qCount} Questions</span>
                  <button onclick="promptStartQuiz('lesson', '${l.id}')" class="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition-all">
                    ${dict.takeQuizBtn}
                  </button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- Section: Concept Checkpoints (Concept 1 & Concept 2) -->
      <div>
        <h3 class="text-base sm:text-lg font-black text-slate-900 mb-3 flex items-center gap-2">
          <span>🎯</span> ${state.lang === 'ar' ? 'تقييمات المفاهيم الشاملة (15 سؤالاً • 20 دقيقة)' : 'Concept Checkpoints (15 Questions • 20 Min)'}
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${checkpoints.map((cp, cpIdx) => `
            <div class="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-5 border-2 border-purple-200 shadow-sm flex flex-col justify-between space-y-4">
              <div class="space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-purple-600 text-white">
                    ${state.lang === 'ar' ? `نقطة تقييم ${cpIdx + 1}` : `Checkpoint ${cpIdx + 1}`}
                  </span>
                  <span class="text-xs font-mono font-bold text-purple-900">⏱️ ${cp.timeLimitMinutes || 20} Min</span>
                </div>
                <h4 class="font-bold text-slate-900 text-base">${escapeHtml(cp.title)}</h4>
                <p class="text-xs text-slate-600">${escapeHtml(cp.subtitle || '')}</p>
              </div>

              <div class="pt-3 border-t border-purple-200 flex items-center justify-between gap-2">
                <span class="text-xs font-bold text-purple-800 font-mono">📝 ${cp.questions?.length || 15} Questions • ${cp.totalPoints || 15} Points</span>
                <button onclick="promptStartQuiz('checkpoint', '${cp.id}')" class="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-sm transition-all">
                  ${dict.takeQuizBtn}
                </button>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

    </div>
  `;

  container.innerHTML = html;
}

function promptStartQuiz(quizType, id) {
  const curr = window.getCurriculumData(state.lang, state.currentSubject);
  let targetQuiz = null;

  if (quizType === "lesson") {
    const l = curr.lessons.find(x => x.id === id) || curr.lessons[0];
    targetQuiz = l.gradedQuiz;
    state.currentLessonId = l.id;
  } else {
    targetQuiz = (curr.checkpoints || []).find(x => x.id === id) || (curr.checkpoints ? curr.checkpoints[0] : null);
  }

  if (!targetQuiz) return;

  // Verify Student Login First
  if (!state.student || !state.student.name || !state.student.contact) {
    openLoginModal(true, () => {
      showQuizBriefingCard(targetQuiz, "quiz");
    });
  } else {
    showQuizBriefingCard(targetQuiz, "quiz");
  }
}

function showQuizBriefingCard(quizObj, viewType) {
  const containerId = viewType === "quiz" ? "quiz-content-stage" : "assessment-content-stage";
  const container = document.getElementById(containerId);
  if (!container) return;

  const qCount = quizObj.questions?.length || 10;
  const timeLimit = quizObj.timeLimitMinutes || 15;

  let html = `
    <div class="max-w-xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6 text-center">
      <div class="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-2xl mx-auto shadow-inner">
        <span>⏱️</span>
      </div>

      <div>
        <span class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-100 text-indigo-800">
          ${state.lang === 'ar' ? 'تعليمات الاختبار' : 'Quiz Briefing'}
        </span>
        <h3 class="text-xl sm:text-2xl font-black text-slate-900 mt-2 font-fredoka">${escapeHtml(quizObj.title)}</h3>
        <p class="text-xs text-slate-500 mt-1">${escapeHtml(quizObj.subtitle || quizObj.description || '')}</p>
      </div>

      <div class="grid grid-cols-3 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
        <div>
          <span class="text-slate-400 block text-[10px] font-bold uppercase">${state.lang === 'ar' ? 'الأسئلة' : 'Questions'}</span>
          <span class="text-base font-black text-indigo-700 font-mono">${qCount}</span>
        </div>
        <div>
          <span class="text-slate-400 block text-[10px] font-bold uppercase">${state.lang === 'ar' ? 'الوقت' : 'Time Limit'}</span>
          <span class="text-base font-black text-indigo-700 font-mono">${timeLimit} Min</span>
        </div>
        <div>
          <span class="text-slate-400 block text-[10px] font-bold uppercase">${state.lang === 'ar' ? 'الطالب' : 'Student'}</span>
          <span class="text-xs font-bold text-slate-800 block truncate">${escapeHtml(state.student?.name || 'Student')}</span>
        </div>
      </div>

      <p class="text-xs text-slate-500">
        ${state.lang === 'ar' 
          ? `بمجرد الضغط على بدء الاختبار سيبدأ العد التنازلي للوقت (${timeLimit} دقيقة). سترسل النتيجة تلقائياً إلى: <!--email_off-->${TEACHER_EMAIL}<!--/email_off-->` 
          : `Timer will begin immediately when you click Start (${timeLimit} minutes). Score will automatically be dispatched to: <!--email_off-->${TEACHER_EMAIL}<!--/email_off-->`}
      </p>

      <div class="flex gap-3 pt-2">
        <button onclick="renderQuizHub()" class="flex-1 py-3 px-4 rounded-xl border border-slate-300 text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all">
          ← ${state.lang === 'ar' ? 'رجوع للاختبارات' : 'Back to Quizzes'}
        </button>
        <button onclick="startAssessmentImmediately()" class="flex-1 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md hover:shadow-lg transition-all">
          🚀 ${state.lang === 'ar' ? 'ابدأ الاختبار الآن' : 'Begin Quiz Now'}
        </button>
      </div>
    </div>
  `;

  container.innerHTML = html;
  window._pendingQuiz = quizObj;
  window._pendingViewType = viewType;
}

function startAssessmentImmediately() {
  if (window._pendingQuiz) {
    startAssessment(window._pendingQuiz, window._pendingViewType || "quiz");
    window._pendingQuiz = null;
    window._pendingViewType = null;
  }
}

// 4. UNIT COMPREHENSIVE ASSESSMENT LANDING SCREEN (supports multiple units)
function renderAssessmentLanding() {
  const container = document.getElementById("assessment-content-stage");
  if (!container) return;

  const curr = window.getCurriculumData(state.lang, state.currentSubject);
  const dict = I18N[state.lang];

  // Collect available unit assessments in order
  const unitLabels = {
    unit1Assessment: state.lang === 'ar' ? 'تقييم الوحدة الأولى الشامل' : 'Unit 1 Comprehensive Assessment',
    unit2Assessment: state.lang === 'ar' ? 'تقييم الوحدة الثانية الشامل' : 'Unit 2 Comprehensive Assessment',
    unit3Assessment: state.lang === 'ar' ? 'تقييم الوحدة الثالثة الشامل' : 'Unit 3 Comprehensive Assessment',
    unit4Assessment: state.lang === 'ar' ? 'تقييم الوحدة الرابعة الشامل' : 'Unit 4 Comprehensive Assessment',
    unit5Assessment: state.lang === 'ar' ? 'تقييم الوحدة الخامسة الشامل' : 'Unit 5 Comprehensive Assessment',
    unit6Assessment: state.lang === 'ar' ? 'تقييم الوحدة السادسة الشامل' : 'Unit 6 Comprehensive Assessment',
    unit7Assessment: state.lang === 'ar' ? 'تقييم الوحدة السابعة الشامل' : 'Unit 7 Comprehensive Assessment',
    unit8Assessment: state.lang === 'ar' ? 'تقييم الوحدة الثامنة الشامل' : 'Unit 8 Comprehensive Assessment'
  };
  const assessments = Object.keys(unitLabels)
    .filter(key => curr[key] && curr[key].questions && curr[key].questions.length)
    .map(key => ({ key, badge: unitLabels[key], data: curr[key] }));

  const cardsHtml = assessments.map(({ key, badge, data }) => {
    const mins = data.timeLimitMinutes || 30;
    const qCount = data.questions.length;
    const desc = data.description || (state.lang === 'ar'
      ? `${qCount} سؤالاً تغطي دروس الوحدة. أسئلة معتمدة من امتحانات المحافظات الرسمية.`
      : `${qCount} questions covering the unit's lessons. Official governorate exam questions.`);
    const startCall = `startUnitAssessmentFlow('${key}')`;
    const loginCall = `openLoginModal(true, function(){ startUnitAssessmentFlow('${key}') })`;
    return `
      <div class="bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-indigo-800 text-center relative overflow-hidden">
        <div class="relative z-10 space-y-4">
          <img src="assets/img/smile_kids_logo.png" alt="Smile Kids" class="h-14 w-auto mx-auto object-contain bg-white/10 p-1.5 rounded-2xl border border-white/20">

          <div class="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-500 text-white shadow-sm">
            🏆 ${badge}
          </div>

          <h2 class="text-2xl sm:text-4xl font-black font-fredoka">${escapeHtml(data.title)}</h2>
          <p class="text-xs sm:text-sm text-indigo-200 max-w-xl mx-auto leading-relaxed">
            ${escapeHtml(desc)}
          </p>

          <!-- 4 Stat Highlight Pills -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
            <div class="bg-white/10 p-3 rounded-2xl backdrop-blur-sm border border-white/10">
              <span class="text-[10px] text-indigo-300 uppercase block font-bold">⏱️ ${state.lang === 'ar' ? 'الزمن' : 'Time'}</span>
              <span class="text-lg font-black text-amber-300 font-mono">${mins} ${state.lang === 'ar' ? 'دقيقة' : 'Min'}</span>
            </div>
            <div class="bg-white/10 p-3 rounded-2xl backdrop-blur-sm border border-white/10">
              <span class="text-[10px] text-indigo-300 uppercase block font-bold">📝 ${state.lang === 'ar' ? 'الأسئلة' : 'Questions'}</span>
              <span class="text-lg font-black text-amber-300 font-mono">${qCount} ${state.lang === 'ar' ? 'سؤالاً' : 'Qs'}</span>
            </div>
            <div class="bg-white/10 p-3 rounded-2xl backdrop-blur-sm border border-white/10">
              <span class="text-[10px] text-indigo-300 uppercase block font-bold">🎯 ${state.lang === 'ar' ? 'النجاح' : 'Passing'}</span>
              <span class="text-lg font-black text-emerald-300 font-mono">70%</span>
            </div>
            <div class="bg-white/10 p-3 rounded-2xl backdrop-blur-sm border border-white/10">
              <span class="text-[10px] text-indigo-300 uppercase block font-bold">📧 ${state.lang === 'ar' ? 'الإرسال' : 'Delivery'}</span>
              <span class="text-xs font-bold text-indigo-200 block truncate">nabila...</span>
            </div>
          </div>

          <div class="pt-2">
            <button onclick="${state.student ? startCall : loginCall}" class="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all inline-flex items-center gap-2">
              <span>${dict.startAssessmentBtn} (${mins} ${state.lang === 'ar' ? 'دقيقة' : 'Min'})</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('\n');

  const studentHtml = state.student ? `
      <h4 class="font-bold text-slate-900 text-sm">${escapeHtml(state.student.name)} <span class="text-xs text-emerald-600 font-normal font-mono">(${escapeHtml(state.student.username)})</span></h4>
      <p class="text-xs text-slate-500">${state.lang === 'ar' ? 'جاهز للاختبار. سيتم تسجيل درجتك باسمك.' : 'Ready for test. Your score will be credited to your profile.'}</p>
    ` : `
      <h4 class="font-bold text-slate-900 text-sm">${state.lang === 'ar' ? 'لم تقم بتسجيل الدخول' : 'Not Logged In'}</h4>
      <p class="text-xs text-slate-500">${state.lang === 'ar' ? 'سيطلب منك تسجيل الدخول لتسجيل النتيجة لدى المعلمة نبيلة.' : 'You will be prompted to log in before test begins.'}</p>
    `;

  let html = `
    <div class="max-w-3xl mx-auto space-y-6">
      ${cardsHtml}

      <!-- Student Status Box -->
      <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-lg">
            👤
          </div>
          <div>
            ${studentHtml}
          </div>
        </div>
      </div>

    </div>
  `;

  container.innerHTML = html;
}

function startUnitAssessmentFlow(assessmentKey) {
  const curr = window.getCurriculumData(state.lang, state.currentSubject);
  const assessment = (assessmentKey && curr[assessmentKey]) || curr.unit1Assessment;
  startAssessment(assessment, "assessment");
}

// CORE ASSESSMENT & QUIZ ENGINE
function startAssessment(assessmentObj, viewType) {
  state.activeAssessment = assessmentObj;
  state.activeAssessmentType = viewType;
  state.activeAssessmentFinished = false;
  state.userAnswers = {};
  state.isSubmitted = false;
  state.lastResult = null;
  state.timeElapsedSeconds = 0;

  // Strict timer (30 min for Unit 1 Assessment, or custom minutes)
  const totalMins = assessmentObj.timeLimitMinutes || (viewType === "assessment" ? 30 : 15);
  state.assessmentTotalSeconds = totalMins * 60;
  state.assessmentStartTime = Date.now();
  state.timeRemainingSeconds = state.assessmentTotalSeconds;

  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }

  state.timerInterval = setInterval(() => {
    if (state.activeAssessmentFinished || !state.activeAssessment) {
      if (state.timerInterval) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
      }
      return;
    }
    const now = Date.now();
    const elapsed = Math.max(0, Math.floor((now - state.assessmentStartTime) / 1000));
    state.timeElapsedSeconds = elapsed;
    state.timeRemainingSeconds = Math.max(0, state.assessmentTotalSeconds - elapsed);
    updateTimerDisplay();

    if (state.timeRemainingSeconds <= 0) {
      if (state.timerInterval) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
      }
      alert(I18N[state.lang].autoSubmitNotice);
      submitAssessment();
    }
  }, 1000);

  renderAssessmentScreen(viewType);
}

function updateTimerDisplay() {
  const containerId = state.activeAssessmentType === "quiz" ? "quiz-content-stage" : "assessment-content-stage";
  const container = document.getElementById(containerId) || document;
  const timerEl = container.querySelector("#assessment-timer-display");
  const timerBadge = container.querySelector("#assessment-timer-badge");
  if (!timerEl) return;

  const mins = Math.max(0, Math.floor(state.timeRemainingSeconds / 60));
  const secs = Math.max(0, state.timeRemainingSeconds % 60);
  timerEl.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

  if (timerBadge) {
    if (state.timeRemainingSeconds <= 60) {
      timerBadge.className = "timer-urgent px-4 py-2 rounded-2xl border-2 font-mono font-bold text-sm flex items-center gap-2 shadow-md";
    } else if (state.timeRemainingSeconds <= 300) {
      timerBadge.className = "bg-amber-100 text-amber-900 border-2 border-amber-400 px-4 py-2 rounded-2xl font-mono font-bold text-sm flex items-center gap-2 shadow-sm animate-pulse";
    } else {
      timerBadge.className = "bg-purple-100 text-purple-900 border border-purple-300 px-4 py-2 rounded-2xl font-mono font-bold text-sm flex items-center gap-2 shadow-sm";
    }
  }
}

function renderAssessmentScreen(viewType) {
  const containerId = viewType === "quiz" ? "quiz-content-stage" : "assessment-content-stage";
  const container = document.getElementById(containerId);
  if (!container || !state.activeAssessment) return;

  const assessment = state.activeAssessment;
  const questions = assessment.questions || [];
  const dict = I18N[state.lang];
  const curMins = Math.max(0, Math.floor(state.timeRemainingSeconds / 60));
  const curSecs = Math.max(0, state.timeRemainingSeconds % 60);
  const timeFormatted = `${String(curMins).padStart(2, '0')}:${String(curSecs).padStart(2, '0')}`;

  let html = `
    <div class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
      
      <!-- Top Assessment Bar with Timer & Status -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div class="flex items-center gap-2">
            <span class="px-3 py-1 rounded-full text-xs font-bold ${viewType === 'assessment' ? 'bg-purple-100 text-purple-800' : 'bg-rose-100 text-rose-800'}">
              ${viewType === 'assessment' ? (state.lang === 'ar' ? `تقييم الوحدة الشامل (${questions.length} سؤالاً)` : `${state.activeAssessment && state.activeAssessment.title ? state.activeAssessment.title : 'Unit Comprehensive Assessment'} (${questions.length} Qs)`) : (state.lang === 'ar' ? `اختبار معتمد (${questions.length} أسئلة)` : `Graded Quiz (${questions.length} Qs)`)}
            </span>
            <span class="text-xs text-slate-500 font-semibold">
              ${state.student ? `👤 ${escapeHtml(state.student.name)}` : ''}
            </span>
          </div>
          <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-2 font-fredoka">${escapeHtml(assessment.title)}</h2>
          <p class="text-xs text-slate-500 mt-1">${escapeHtml(assessment.subtitle || assessment.description || '')}</p>
        </div>

        <!-- Timer Badge with matching initial duration -->
        <div id="assessment-timer-badge" class="bg-purple-100 text-purple-900 border border-purple-300 px-4 py-2.5 rounded-2xl font-mono font-bold text-sm flex items-center gap-2 self-start sm:self-auto shadow-sm">
          <span>⏱️</span>
          <div>
            <span class="text-[10px] uppercase block leading-none font-sans text-purple-700">${dict.timerLabel}</span>
            <span id="assessment-timer-display" class="text-base tracking-wider font-bold">${timeFormatted}</span>
          </div>
        </div>
      </div>

      <!-- Jump Pill Navigation for Questions -->
      <div class="bg-slate-50 p-3 rounded-2xl border border-slate-200">
        <div class="text-xs font-bold text-slate-500 mb-2 flex items-center justify-between">
          <span>${state.lang === 'ar' ? `مؤشر أسئلة الاختبار (${questions.length} أسئلة):` : `Assessment Question Navigator (${questions.length} Questions):`}</span>
          <span id="answered-count-badge" class="text-indigo-600 font-bold">0 / ${questions.length} answered</span>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${questions.map((q, idx) => `
            <a href="#q-card-${q.id}" id="q-nav-pill-${q.id}" class="w-7 h-7 rounded-lg border border-slate-300 bg-white text-slate-700 flex items-center justify-center text-xs font-mono font-bold hover:bg-indigo-100 transition-all">
              ${idx + 1}
            </a>
          `).join("")}
        </div>
      </div>

      <!-- Question Cards -->
      <div class="space-y-6">
        ${questions.map((q, idx) => {
          const selectedIdx = state.userAnswers[q.id];
          return `
            <div class="bg-slate-50 rounded-2xl p-5 border border-slate-200 scroll-mt-24" id="q-card-${q.id}">
              <div class="flex items-start justify-between gap-3 mb-3">
                <div class="flex items-center gap-2">
                  <span class="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs font-mono shrink-0">
                    ${idx + 1}
                  </span>
                  <div>
                    ${q.part ? `<span class="text-[10px] font-bold text-indigo-700 uppercase tracking-wide block">${escapeHtml(q.part)}</span>` : ""}
                    <p class="text-sm font-bold text-slate-900">${escapeHtml(q.question)}</p>
                  </div>
                </div>
                ${q.governorate ? `
                  <span class="text-[10px] font-bold px-2 py-1 rounded-md bg-purple-100 text-purple-800 shrink-0 border border-purple-200">
                    🏛️ ${escapeHtml(q.governorate)}
                  </span>
                ` : ""}
              </div>

              ${window.figureFor ? window.figureFor(q.id, state.lang) : ''}
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
                ${q.options.map((opt, optIdx) => `
                  <button type="button" 
                          onclick="selectAssessmentAnswer('${q.id}', ${optIdx})" 
                          id="opt-btn-${q.id}-${optIdx}" 
                          class="option-card p-3 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-left flex items-center gap-2.5 transition-all ${
                            selectedIdx === optIdx ? "selected bg-indigo-50 border-indigo-600 text-indigo-900 shadow-sm" : "hover:border-indigo-400"
                          }">
                    <span class="w-5 h-5 rounded-full border border-slate-400 text-slate-500 text-[10px] flex items-center justify-center font-mono ${
                      selectedIdx === optIdx ? "bg-indigo-600 text-white border-indigo-600 font-bold" : ""
                    }">
                      ${['A', 'B', 'C', 'D'][optIdx] || (optIdx + 1)}
                    </span>
                    <span class="flex-1">${escapeHtml(opt)}</span>
                  </button>
                `).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <!-- Assessment Submission Bar -->
      <div class="p-6 bg-indigo-50 rounded-2xl border border-indigo-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 class="font-bold text-indigo-950 text-sm">${state.lang === 'ar' ? 'جاهز لتسليم إجاباتك؟' : 'Ready to Submit Assessment?'}</h4>
          <p class="text-xs text-indigo-800">
            ${state.lang === 'ar' ? `سيتم إرسال درجتك وتقرير إجاباتك فوراً إلى المعلمة: <!--email_off-->${TEACHER_EMAIL}<!--/email_off-->` : `Your scorecard and itemized breakdown will be sent directly to: <!--email_off-->${TEACHER_EMAIL}<!--/email_off-->`}
          </p>
        </div>

        <button onclick="confirmAssessmentSubmission()" class="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2">
          <span>${dict.submitExamBtn}</span>
        </button>
      </div>

    </div>
  `;

  container.innerHTML = html;
  updateTimerDisplay();
}

function selectAssessmentAnswer(qId, optIdx) {
  state.userAnswers[qId] = optIdx;
  playTone(587.33, 0.05, "sine"); // D5 quick click

  // Highlight selected button
  const allBtns = document.querySelectorAll(`[id^="opt-btn-${qId}-"]`);
  allBtns.forEach((b, i) => {
    if (i === optIdx) {
      b.className = "option-card p-3 rounded-xl border-2 border-indigo-600 bg-indigo-50 text-indigo-900 text-xs font-bold shadow-sm flex items-center gap-2.5";
      const circle = b.querySelector("span:first-child");
      if (circle) circle.className = "w-5 h-5 rounded-full bg-indigo-600 text-white border-indigo-600 text-[10px] flex items-center justify-center font-mono font-bold";
    } else {
      b.className = "option-card p-3 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-left flex items-center gap-2.5 transition-all hover:border-indigo-400";
      const circle = b.querySelector("span:first-child");
      if (circle) circle.className = "w-5 h-5 rounded-full border border-slate-400 text-slate-500 text-[10px] flex items-center justify-center font-mono";
    }
  });

  // Update Question Navigator Pill
  const pill = document.getElementById(`q-nav-pill-${qId}`);
  if (pill) {
    pill.className = "w-7 h-7 rounded-lg border border-indigo-600 bg-indigo-600 text-white flex items-center justify-center text-xs font-mono font-bold shadow-sm";
  }

  // Update Answered Count Badge
  const answeredCount = Object.keys(state.userAnswers).length;
  const total = state.activeAssessment?.questions?.length || 30;
  const countBadge = document.getElementById("answered-count-badge");
  if (countBadge) {
    countBadge.innerText = `${answeredCount} / ${total} answered`;
  }
}

function confirmAssessmentSubmission() {
  const answeredCount = Object.keys(state.userAnswers).length;
  const total = state.activeAssessment?.questions?.length || 30;
  
  if (answeredCount < total) {
    const remaining = total - answeredCount;
    const warnMsg = state.lang === 'ar' 
      ? `ما زال لديك ${remaining} سؤالاً بدون إجابة. هل أنت متأكد من التسليم الآن؟` 
      : `You still have ${remaining} unanswered questions. Are you sure you want to submit now?`;
    if (!confirm(warnMsg)) return;
  } else {
    if (!confirm(I18N[state.lang].confirmSubmit)) return;
  }

  submitAssessment();
}

function submitAssessment() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }

  const assessment = state.activeAssessment;
  if (!assessment) return;

  let totalScore = 0;
  const breakdown = (assessment.questions || []).map((q, idx) => {
    const selectedIdx = state.userAnswers[q.id];
    const isCorrect = selectedIdx === q.correctIndex;
    const points = isCorrect ? (q.points || 1) : 0;
    totalScore += points;

    const hasAnswer = selectedIdx !== undefined && selectedIdx !== null && q.options && q.options[selectedIdx] !== undefined;
    return {
      number: idx + 1,
      id: q.id,
      question: q.question,
      governorate: q.governorate || "",
      selectedAnswer: hasAnswer ? q.options[selectedIdx] : (state.lang === 'ar' ? 'لم تتم الإجابة' : 'No Answer'),
      correctAnswer: q.options?.[q.correctIndex] ?? "",
      isCorrect,
      explanation: q.explanation || ""
    };
  });

  const totalQuestions = assessment.questions ? assessment.questions.length : 0;
  const percentage = totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : 0;

  const payload = {
    submissionId: "sub_" + Date.now().toString(36),
    studentName: state.student ? state.student.name : "Anonymous Student",
    studentContact: state.student ? state.student.contact : "Not provided",
    studentUsername: state.student ? state.student.username : "guest",
    assessmentType: state.activeAssessmentType === "assessment" ? `${assessment.title} (${assessment.questions.length} Questions)` : (assessment.title || "Graded Quiz"),
    lessonId: state.currentLessonId,
    score: totalScore,
    totalQuestions: totalQuestions,
    percentage: percentage + "%",
    timeSpentSeconds: state.timeElapsedSeconds,
    submittedAt: new Date().toLocaleString(),
    language: state.lang,
    breakdown: breakdown
  };

  state.isSubmitted = true;
  state.activeAssessmentFinished = true;
  state.lastResult = payload;

  // Save to Teacher Gradebook locally
  saveSubmissionLocally(payload);

  // Dispatch Score to Teacher (nabila.fakhry@gmail.com)
  dispatchScoreToTeacher(payload);

  // Play fanfare and trigger confetti
  if (percentage >= 70) {
    playFanfare();
    triggerConfetti();
  } else {
    playTone(523.25, 0.25, "triangle");
  }

  // Render Result Screen
  renderAssessmentResultScreen(payload);
}

function saveSubmissionLocally(payload) {
  try {
    let gradebook = getGradebookSubmissions();
    gradebook.unshift(payload);
    if (gradebook.length > 100) {
      gradebook = gradebook.slice(0, 100);
    }
    try {
      localStorage.setItem("elmoasser_gradebook", JSON.stringify(gradebook));
    } catch (quotaErr) {
      console.warn("Storage quota warning, trimming gradebook history:", quotaErr);
      gradebook = gradebook.slice(0, 25);
      localStorage.setItem("elmoasser_gradebook", JSON.stringify(gradebook));
    }
  } catch (e) {
    console.error("Local save error:", e);
  }
}

function dispatchScoreToTeacher(payload) {
  console.log(`[Score Transmission] Sending scorecard to ${TEACHER_EMAIL}:`, payload);

  // 1. Post to local server-side persistence API
  try {
    fetch("/api/scores/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentName: payload.studentName,
        studentUsername: payload.studentUsername,
        studentContact: payload.studentContact,
        assessmentType: payload.assessmentType,
        assessmentTitle: payload.assessmentType,
        score: payload.score,
        totalQuestions: payload.totalQuestions,
        answers: payload.userAnswers || {},
        durationSeconds: payload.timeSpentSeconds || 0
      })
    }).catch(err => console.warn("Local score API dispatch note:", err));
  } catch (err) {}

  // 2. Post to configured remote submission endpoint (Formspree)
  try {
    fetch(SUBMISSION_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        _replyto: payload.studentContact,
        teacher: TEACHER_EMAIL,
        subject: `Smile Kids Grade 4 Math Score: ${payload.studentName} - ${payload.assessmentType} (${payload.percentage})`,
        studentName: payload.studentName,
        studentContact: payload.studentContact,
        assessment: payload.assessmentType,
        score: `${payload.score} / ${payload.totalQuestions} (${payload.percentage})`,
        timeSpent: `${Math.floor(payload.timeSpentSeconds / 60)}m ${payload.timeSpentSeconds % 60}s`,
        submittedAt: payload.submittedAt
      })
    }).catch(err => console.warn("Score API dispatch error:", err));
  } catch (e) {
    console.warn("Transmission fallback:", e);
  }
}

function generateMailtoLink(payload) {
  const subject = encodeURIComponent(`Smile Kids Math Scorecard: ${payload.studentName} - ${payload.assessmentType} (${payload.percentage})`);
  const body = encodeURIComponent(`
Dear Teacher Nabila,

Here is the completed Grade 4 Math assessment scorecard:

Student Name: ${payload.studentName}
Username: ${payload.studentUsername}
Contact: ${payload.studentContact}
Assessment: ${payload.assessmentType}
Score: ${payload.score} / ${payload.totalQuestions} (${payload.percentage})
Time Spent: ${Math.floor(payload.timeSpentSeconds / 60)} min ${payload.timeSpentSeconds % 60} sec
Date & Time: ${payload.submittedAt}

Summary of Responses:
${payload.breakdown.map(b => `Q${b.number}: ${b.isCorrect ? "✓ CORRECT" : "✗ WRONG"} | Student Answer: ${b.selectedAnswer} | Correct: ${b.correctAnswer}`).join("\n")}

Best regards,
Smile Kids Platform • El Moasser & Selah El Telmeez Math Grade 4
  `);
  return `mailto:${TEACHER_EMAIL}?subject=${subject}&body=${body}`;
}

function copyScoreReportToClipboard(payload) {
  const text = `
Smile Kids • Grade 4 Math Scorecard
Student: ${payload.studentName}
Assessment: ${payload.assessmentType}
Score: ${payload.score} / ${payload.totalQuestions} (${payload.percentage})
Submitted: ${payload.submittedAt}
Teacher Destination: ${TEACHER_EMAIL}
  `.trim();
  navigator.clipboard.writeText(text).then(() => {
    alert(state.lang === 'ar' ? 'تم نسخ التقرير إلى الحافظة!' : 'Scorecard report copied to clipboard!');
  }).catch(() => {});
}

function renderAssessmentResultScreen(payload) {
  const containerId = state.activeAssessmentType === "quiz" ? "quiz-content-stage" : "assessment-content-stage";
  const container = document.getElementById(containerId);
  if (!container) return;

  const mailtoUrl = generateMailtoLink(payload);
  const percentNum = parseInt(payload.percentage, 10);
  const isHighPass = percentNum >= 85;
  const isPass = percentNum >= 60;

  let html = `
    <div class="space-y-6">
      
      <!-- Certificate Card with Smile Kids Branding -->
      <div class="bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl border border-indigo-800 text-center relative overflow-hidden">
        <div class="relative z-10 space-y-3">
          <img src="assets/img/smile_kids_logo.png" alt="Smile Kids" class="h-12 w-auto mx-auto object-contain bg-white/10 p-1.5 rounded-2xl border border-white/20 mb-2">
          
          <div class="inline-block px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-400 text-indigo-950">
            ${isHighPass ? "🏆 Outstanding Performance" : (isPass ? "⭐ Great Achievement" : "🌱 Good Effort - Keep Practicing")}
          </div>
          <h2 class="text-2xl sm:text-4xl font-black font-fredoka">${escapeHtml(payload.studentName)}</h2>
          <p class="text-sm text-indigo-200">${escapeHtml(payload.assessmentType)}</p>

          <div class="py-4">
            <span class="text-5xl sm:text-7xl font-mono font-black text-amber-300">${payload.score}</span>
            <span class="text-xl sm:text-2xl font-bold text-indigo-300"> / ${payload.totalQuestions}</span>
            <p class="text-sm font-bold text-emerald-400 mt-1">Percentage: ${payload.percentage}</p>
          </div>

          <div class="flex items-center justify-center gap-6 text-xs text-indigo-200 border-t border-indigo-800/80 pt-4">
            <span>⏱️ Time: ${Math.floor(payload.timeSpentSeconds / 60)}m ${payload.timeSpentSeconds % 60}s</span>
            <span>📅 ${escapeHtml(payload.submittedAt)}</span>
          </div>
        </div>
      </div>

      <!-- Action & Transmission Status -->
      <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-lg font-bold">✓</div>
          <div>
            <h3 class="font-bold text-slate-900 text-sm">${state.lang === 'ar' ? 'تم إرسال نتيجتك للمعلمة بنجاح' : 'Score Submitted to Teacher'}</h3>
            <p class="text-xs text-slate-500">${state.lang === 'ar' ? 'وجهة الإرسال:' : 'Destination:'} <strong class="text-indigo-600 font-mono"><!--email_off-->${TEACHER_EMAIL}<!--/email_off--></strong></p>
          </div>
        </div>

        <div class="flex flex-wrap gap-2">
          <a href="${mailtoUrl}" target="_blank" class="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-sm flex items-center gap-2">
            <span>✉️ ${state.lang === 'ar' ? 'فتح البريد الإلكتروني' : 'Open Email Link'}</span>
          </a>
          <button onclick="copyScoreReportToClipboard(state.lastResult)" class="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold border border-slate-300 flex items-center gap-2">
            <span>📋 ${state.lang === 'ar' ? 'نسخ التقرير' : 'Copy Report'}</span>
          </button>
          <button onclick="window.print()" class="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold shadow-sm flex items-center gap-2">
            <span>🖨️ ${state.lang === 'ar' ? 'طباعة الشهادة' : 'Print Certificate'}</span>
          </button>
          <button onclick="${state.activeAssessmentType === 'quiz' ? 'renderQuizHub()' : 'renderAssessmentLanding()'}" class="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow-sm flex items-center gap-2">
            <span>🔄 ${state.lang === 'ar' ? 'العودة للاختبارات' : 'Back to Tests'}</span>
          </button>
        </div>
      </div>

      <!-- Itemized Question Breakdown -->
      <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <h3 class="font-bold text-slate-900 text-lg mb-4 flex items-center gap-2">
          <span>📝</span> ${state.lang === 'ar' ? `تفاصيل الإجابات (${payload.score} من ${payload.totalQuestions} صحيحة):` : `Itemized Question Breakdown (${payload.score} / ${payload.totalQuestions} Correct)`}
        </h3>

        <div class="space-y-4">
          ${payload.breakdown.map(b => `
            <div class="p-4 rounded-2xl border ${b.isCorrect ? "bg-emerald-50/50 border-emerald-200" : "bg-rose-50/50 border-rose-200"}">
              <div class="flex items-start justify-between gap-2 mb-2">
                <div class="flex items-center gap-2">
                  <span class="w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${b.isCorrect ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"} font-mono shrink-0">
                    ${b.number}
                  </span>
                  <p class="text-xs sm:text-sm font-bold text-slate-900">${escapeHtml(b.question)}</p>
                </div>
                ${b.governorate ? `<span class="text-[10px] px-2 py-0.5 rounded bg-purple-100 text-purple-800 font-bold shrink-0">${escapeHtml(b.governorate)}</span>` : ""}
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs mt-3">
                <div class="p-2.5 rounded-xl bg-white border ${b.isCorrect ? "border-emerald-300" : "border-rose-300"}">
                  <span class="text-slate-500 block text-[10px] font-semibold">${state.lang === 'ar' ? 'إجابتك:' : 'Your Answer:'}</span>
                  <span class="font-bold ${b.isCorrect ? "text-emerald-800" : "text-rose-800"}">${escapeHtml(b.selectedAnswer)}</span>
                </div>
                <div class="p-2.5 rounded-xl bg-white border border-emerald-300">
                  <span class="text-slate-500 block text-[10px] font-semibold">${state.lang === 'ar' ? 'الإجابة النموذجية الصحيحة:' : 'Correct Answer:'}</span>
                  <span class="font-bold text-emerald-800">${escapeHtml(b.correctAnswer)}</span>
                </div>
              </div>

              ${b.explanation ? `
                <p class="text-xs text-slate-600 mt-2.5 pt-2 border-t border-slate-200 font-medium">
                  💡 <strong>${state.lang === 'ar' ? 'التفسير:' : 'Explanation:'}</strong> ${escapeHtml(b.explanation)}
                </p>
              ` : ""}
            </div>
          `).join("")}
        </div>
      </div>

    </div>
  `;

  container.innerHTML = html;
}

// 5. TEACHER PORTAL & GRADEBOOK ENGINE
async function renderTeacherPortal() {
  const container = document.getElementById("teacher-content-stage");
  if (!container) return;

  const teacherToken = sessionStorage.getItem("elmoasser_teacher_token");
  if (!teacherToken || !state.isTeacherAuthenticated) {
    container.innerHTML = `
      <div class="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm text-center max-w-md mx-auto my-12 space-y-4">
        <div class="w-16 h-16 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto text-2xl font-bold">🔒</div>
        <h3 class="text-lg font-black text-slate-900">${state.lang === 'ar' ? 'بوابة المعلم مقفلة' : 'Teacher Portal Locked'}</h3>
        <p class="text-xs text-slate-500">${state.lang === 'ar' ? 'يتطلب رمز مرور المعلم المعتمد للوصول إلى سجل الدرجات وقائمة الطلاب.' : 'Valid teacher PIN authentication is required to access the gradebook and roster.'}</p>
        <button type="button" onclick="openTeacherPinModal()" class="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow-md hover:bg-indigo-700 transition">
          ${state.lang === 'ar' ? 'إدخال رمز المرور' : 'Enter Teacher PIN'}
        </button>
      </div>
    `;
    return;
  }

  // Sync with Server Gradebook if Teacher Token is present
  if (teacherToken) {
    try {
      const res = await fetch("/api/teacher/gradebook", {
        headers: { "X-Teacher-Token": teacherToken }
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && Array.isArray(data.submissions)) {
          const localSubs = getGradebookSubmissions();
          const existingIds = new Set(localSubs.map(x => x.submissionId || x.id));
          data.submissions.forEach(s => {
            const sId = s.id || s.submissionId;
            if (!existingIds.has(sId)) {
              localSubs.push({
                submissionId: sId,
                studentName: s.studentName,
                studentContact: s.studentContact,
                studentUsername: s.studentUsername || "student",
                assessmentType: s.assessmentTitle || s.assessmentType,
                score: s.score,
                totalQuestions: s.totalQuestions,
                percentage: s.percentage,
                timeSpentSeconds: s.durationSeconds || 0,
                submittedAt: s.submittedAt
              });
              existingIds.add(sId);
            }
          });
          try {
            localStorage.setItem("elmoasser_gradebook", JSON.stringify(localSubs));
          } catch (e) {}
        }
      }
    } catch (netErr) {
      console.warn("Teacher gradebook server sync note:", netErr);
    }
  }

  const rawSubmissions = getGradebookSubmissions();
  const roster = getRegisteredRoster();

  const totalSubmissions = rawSubmissions.length;
  const avgScore = totalSubmissions > 0 
    ? Math.round(rawSubmissions.reduce((acc, s) => acc + (parseInt(s.percentage || "0", 10) || 0), 0) / totalSubmissions) 
    : 0;

  let html = `
    <div class="space-y-6">
      <!-- Portal Top Banner with Smile Kids Logo -->
      <div class="bg-gradient-to-r from-purple-900 to-indigo-900 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="space-y-2 text-center md:text-left">
          <div class="flex items-center justify-center md:justify-start gap-2">
            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-400 text-indigo-950 uppercase">Secure Portal</span>
            <span class="text-xs text-purple-200">Official Teacher Management Console</span>
          </div>
          <h2 class="text-xl sm:text-3xl font-black font-fredoka">Teacher Gradebook & Analytics</h2>
          <p class="text-xs sm:text-sm text-purple-200">
            Designated Receiver: <strong class="text-amber-300 font-mono"><!--email_off-->${TEACHER_EMAIL}<!--/email_off--></strong>
          </p>
        </div>

        <div class="flex items-center gap-3">
          <img src="assets/img/smile_kids_logo.png" alt="Smile Kids" class="h-12 w-auto object-contain bg-white/10 p-1.5 rounded-2xl border border-white/20">
          <button onclick="handleTeacherLogout()" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm transition-all">
            🔒 Lock Portal
          </button>
        </div>
      </div>

      <!-- Quick Metrics Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span class="text-xs font-bold text-slate-400 block uppercase">Total Submissions</span>
          <span class="text-3xl font-black text-indigo-600 font-mono mt-1 block">${totalSubmissions}</span>
        </div>
        <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span class="text-xs font-bold text-slate-400 block uppercase">Average Performance</span>
          <span class="text-3xl font-black text-emerald-600 font-mono mt-1 block">${avgScore}%</span>
        </div>
        <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span class="text-xs font-bold text-slate-400 block uppercase">Registered Students</span>
          <span class="text-3xl font-black text-purple-600 font-mono mt-1 block">${roster.length}</span>
        </div>
        <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span class="text-xs font-bold text-slate-400 block uppercase">Teacher PIN Status</span>
          <span class="text-sm font-bold text-emerald-600 font-mono mt-2 block">✓ Authenticated Session</span>
        </div>
      </div>

      <!-- Submissions Table -->
      <div class="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 class="font-bold text-slate-900 text-lg">Student Score Records</h3>
            <p class="text-xs text-slate-500">Live feed of submissions sent to <!--email_off-->${TEACHER_EMAIL}<!--/email_off--></p>
          </div>
          <div class="flex gap-2">
            <button onclick="exportGradebookToCSV()" class="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-all flex items-center gap-1.5">
              <span>📊</span> Export CSV
            </button>
            <button onclick="clearGradebook()" class="px-3 py-1.5 rounded-xl border border-rose-200 text-xs font-bold text-rose-600 hover:bg-rose-50 transition-all">
              Clear Records
            </button>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="bg-slate-50 text-slate-600 border-b border-slate-200 font-bold uppercase tracking-wider text-[10px]">
                <th class="py-3.5 px-4">Student</th>
                <th class="py-3.5 px-4">Username</th>
                <th class="py-3.5 px-4">Assessment</th>
                <th class="py-3.5 px-4 text-center">Score</th>
                <th class="py-3.5 px-4 text-center">Percent</th>
                <th class="py-3.5 px-4">Time Spent</th>
                <th class="py-3.5 px-4">Timestamp</th>
                <th class="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 font-medium text-slate-800">
              ${totalSubmissions === 0 ? `
                <tr>
                  <td colspan="8" class="py-12 text-center text-slate-400 italic text-sm">
                    No submissions recorded yet. Once students take a quiz or the 30-question assessment, their results will appear here.
                  </td>
                </tr>
              ` : rawSubmissions.map(s => {
                const p = parseInt(s.percentage || "0", 10) || 0;
                const pass = p >= 70;
                const safeSubId = escapeHtml(String(s.submissionId || "").replace(/[^a-zA-Z0-9_-]/g, ""));
                return `
                  <tr class="hover:bg-slate-50/80 transition-colors">
                    <td class="py-3.5 px-4 font-bold text-slate-900">${escapeHtml(s.studentName)}</td>
                    <td class="py-3.5 px-4 font-mono text-slate-500">${escapeHtml(s.studentUsername || "-")}</td>
                    <td class="py-3.5 px-4 text-slate-700 font-semibold">${escapeHtml(s.assessmentType)}</td>
                    <td class="py-3.5 px-4 font-mono font-bold text-center">${Number(s.score) || 0} / ${Number(s.totalQuestions) || 0}</td>
                    <td class="py-3.5 px-4 text-center">
                      <span class="px-2 py-0.5 rounded-md font-mono font-bold ${pass ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
                        ${escapeHtml(s.percentage || "0%")}
                      </span>
                    </td>
                    <td class="py-3.5 px-4 font-mono text-slate-500">${Math.floor((Number(s.timeSpentSeconds) || 0) / 60)}m ${(Number(s.timeSpentSeconds) || 0) % 60}s</td>
                    <td class="py-3.5 px-4 text-slate-400 text-[11px]">${escapeHtml(s.submittedAt)}</td>
                    <td class="py-3.5 px-4 text-right">
                      <button onclick="viewPastSubmission('${safeSubId}')" class="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-[11px] transition-all">
                        View Details
                      </button>
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  `;

  container.innerHTML = html;
}

function viewPastSubmission(subId) {
  const safeId = String(subId || "").replace(/[^a-zA-Z0-9_-]/g, "");
  const gradebook = getGradebookSubmissions();
  const found = gradebook.find(s => s.submissionId === safeId);
  if (!found) return;

  state.activeAssessmentType = "quiz";
  renderAssessmentResultScreen(found);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function sanitizeCsvCell(str) {
  if (str === null || str === undefined) return "";
  let val = String(str);
  if (/^[=+\-@\t\r]/.test(val)) {
    val = "'" + val;
  }
  return val.replace(/"/g, '""');
}

function exportGradebookToCSV() {
  const gradebook = getGradebookSubmissions();
  if (gradebook.length === 0) {
    alert("No records to export.");
    return;
  }

  let csv = "Student Name,Username,Contact,Assessment,Score,Total Questions,Percentage,Time Spent (Seconds),Timestamp\n";
  gradebook.forEach(s => {
    csv += `"${sanitizeCsvCell(s.studentName)}","${sanitizeCsvCell(s.studentUsername)}","${sanitizeCsvCell(s.studentContact)}","${sanitizeCsvCell(s.assessmentType)}",${Number(s.score) || 0},${Number(s.totalQuestions) || 0},"${sanitizeCsvCell(s.percentage)}",${Number(s.timeSpentSeconds) || 0},"${sanitizeCsvCell(s.submittedAt)}"\n`;
  });

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `smile_kids_math_gradebook_${Date.now()}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function clearGradebook() {
  if (confirm("Are you sure you want to clear all student records from the local gradebook?")) {
    try {
      localStorage.removeItem("elmoasser_gradebook");
    } catch (e) {
      console.warn("Unable to clear local gradebook:", e);
    }
    renderTeacherPortal();
  }
}

// Global Initialization on Page Load
document.addEventListener("DOMContentLoaded", () => {
  // 1. Setup Place Value Input Listeners
  const pvInput = document.getElementById("pv-number-input");
  if (pvInput) {
    pvInput.addEventListener("input", updatePlaceValueTool);
  }

  // 2. Setup Book Preset Buttons
  const presetButtons = document.querySelectorAll("[data-preset]");
  presetButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-preset");
      if (pvInput && val) {
        pvInput.value = val;
        updatePlaceValueTool();
      }
    });
  });

  // 3. Tab Visibility Surveillance (prevents timer desynchronization when tab is backgrounded)
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && state.activeAssessment && !state.activeAssessmentFinished) {
      if (state.assessmentStartTime && state.assessmentTotalSeconds) {
        const elapsed = Math.max(0, Math.floor((Date.now() - state.assessmentStartTime) / 1000));
        state.timeElapsedSeconds = elapsed;
        state.timeRemainingSeconds = Math.max(0, state.assessmentTotalSeconds - elapsed);
        updateTimerDisplay();
        if (state.timeRemainingSeconds <= 0 && !state.activeAssessmentFinished) {
          if (state.timerInterval) {
            clearInterval(state.timerInterval);
            state.timerInterval = null;
          }
          submitAssessment();
        }
      }
    }
  });

  // 3. Load Session & Setup Initial View
  loadStudentSession();
  updatePlaceValueTool();
  setLanguage("en");
  switchView("lesson");

  console.log("Smile Kids • Grade 4 Math (El Moasser & Selah El Telmeez) Initialized Successfully.");
});

window.FIGURES = {"part-u4-1-1":{"t":"rect","w":"6","h":"4","u":"m"},"chk-u4-1-1":{"t":"rect","w":"9","h":"4","u":"cm"},"part-u4-1-2":{"t":"sq","s":"5","u":"m"},"chk-u4-1-2":{"t":"sq","s":"11","u":"cm"},"part-u4-1-3":{"t":"rect","w":"100","h":"50","u":"m"},"chk-u4-1-3":{"t":"rect","w":"?","h":"?","u":"m","c":{"k":"P","v":"12"}},"fp-u4-1-3":{"t":"rect","w":"L","h":"W","u":"cm"},"fp-u4-1-4":{"t":"sq","s":"S","u":"cm"},"fp-u4-1-5":{"t":"sq","s":"11","u":"cm"},"fp-u4-1-6":{"t":"rect","w":"5","h":"2","u":"m"},"fp-u4-1-7":{"t":"sq","s":"12","u":"m"},"fp-u4-1-8":{"t":"rect","w":"9","h":"4","u":"cm"},"fp-u4-1-9":{"t":"multi","items":[{"t":"sq","s":"8"},{"t":"rect","w":"5","h":"4"}],"u":"cm"},"fp-u4-1-10":{"t":"rect","w":"50","h":"40","u":"cm"},"q-u4-1-1":{"t":"rect","w":"L","h":"W","u":"cm"},"q-u4-1-2":{"t":"sq","s":"S","u":"cm"},"q-u4-1-3":{"t":"rect","w":"7","h":"5","u":"cm"},"q-u4-1-4":{"t":"sq","s":"5","u":"cm"},"q-u4-1-5":{"t":"rect","w":"40","h":"10","u":"cm"},"q-u4-1-6":{"t":"rect","w":"5","h":"3","u":"cm"},"q-u4-1-7":{"t":"sq","s":"8","u":"unit"},"q-u4-1-8":{"t":"rect","w":"6","h":"4","u":"m"},"q-u4-1-9":{"t":"sq","s":"20","u":"m"},"q-u4-1-10":{"t":"rect","w":"7","h":"4","u":"m"},"part-u4-2-1":{"t":"rect","w":"5","h":"3","u":"unit","grid":true},"chk-u4-2-1":{"t":"rect","w":"9","h":"5","u":"cm"},"part-u4-2-2":{"t":"sq","s":"6","u":"m"},"chk-u4-2-2":{"t":"sq","s":"5","u":"dm"},"part-u4-2-3":{"t":"rect","w":"9","h":"2","u":"m"},"fp-u4-2-2":{"t":"rect","w":"L","h":"W","u":"cm"},"fp-u4-2-3":{"t":"sq","s":"6","u":"m"},"fp-u4-2-4":{"t":"rect","w":"5","h":"3","u":"m"},"fp-u4-2-5":{"t":"sq","s":"4","u":"m"},"fp-u4-2-6":{"t":"sq","s":"8","u":"cm"},"fp-u4-2-7":{"t":"rect","w":"8","h":"6","u":"m"},"fp-u4-2-8":{"t":"multi","items":[{"t":"sq","s":"30"},{"t":"rect","w":"40","h":"20"}],"u":"cm"},"fp-u4-2-9":{"t":"rect","w":"20","h":"10","u":"m"},"fp-u4-2-10":{"t":"cut","w":15,"h":10,"cw":8,"ch":8,"ca":"64","u":"cm","sqcut":true},"q-u4-2-2":{"t":"rect","w":"L","h":"W","u":"cm"},"q-u4-2-3":{"t":"sq","s":"3","u":"cm"},"q-u4-2-4":{"t":"rect","w":"8","h":"4","u":"cm"},"q-u4-2-5":{"t":"sq","s":"7","u":"m"},"q-u4-2-6":{"t":"rect","w":"6","h":"2","u":"cm"},"q-u4-2-7":{"t":"sq","s":"8","u":"cm"},"q-u4-2-8":{"t":"rect","w":"7","h":"5","u":"m"},"q-u4-2-9":{"t":"sq","s":"L","u":"cm"},"q-u4-2-10":{"t":"rect","w":"9","h":"5","u":"cm"},"part-u4-3-1":{"t":"rect","w":"?","h":"5","u":"m","c":{"k":"P","v":"22"}},"chk-u4-3-1":{"t":"rect","w":"?","h":"4","u":"cm","c":{"k":"P","v":"24"}},"part-u4-3-2":{"t":"rect","w":"?","h":"5","u":"cm","c":{"k":"A","v":"30"}},"chk-u4-3-2":{"t":"rect","w":"6","h":"?","u":"m","c":{"k":"A","v":"30"}},"part-u4-3-3":{"t":"sq","s":"?","u":"cm","c":{"k":"P","v":"36"}},"chk-u4-3-3":{"t":"sq","s":"?","u":"m","c":{"k":"A","v":"64"}},"fp-u4-3-1":{"t":"rect","w":"?","h":"3","u":"cm","c":{"k":"P","v":"18"}},"fp-u4-3-2":{"t":"rect","w":"?","h":"3","u":"cm","c":{"k":"P","v":"18"}},"fp-u4-3-3":{"t":"rect","w":"?","h":"2","u":"cm","c":{"k":"A","v":"16"}},"fp-u4-3-4":{"t":"rect","w":"9","h":"?","u":"m","c":{"k":"A","v":"18"}},"fp-u4-3-5":{"t":"sq","s":"?","u":"cm","c":{"k":"P","v":"12"}},"fp-u4-3-6":{"t":"sq","s":"?","u":"cm","c":{"k":"A","v":"25"}},"fp-u4-3-7":{"t":"rect","w":"?","h":"4","u":"cm","c":{"k":"A","v":"28"}},"fp-u4-3-8":{"t":"sq","s":"?","u":"cm","c":{"k":"P","v":"36"}},"fp-u4-3-9":{"t":"rect","w":"6","h":"?","u":"cm","c":{"k":"A","v":"24"}},"fp-u4-3-10":{"t":"rect","w":"50","h":"?","u":"m","c":{"k":"P","v":"116"}},"q-u4-3-1":{"t":"sq","s":"?","u":"cm","c":{"k":"P","v":"36"}},"q-u4-3-2":{"t":"rect","w":"9","h":"?","u":"cm","c":{"k":"A","v":"54"}},"q-u4-3-3":{"t":"sq","s":"?","u":"cm","c":{"k":"A","v":"100"}},"q-u4-3-4":{"t":"rect","w":"?","h":"4","u":"cm","c":{"k":"P","v":"20"}},"q-u4-3-5":{"t":"sq","s":"?","u":"cm","c":{"k":"P","v":"12"}},"q-u4-3-6":{"t":"sq","s":"?","u":"m","c":{"k":"P","v":"16"}},"q-u4-3-7":{"t":"rect","w":"?","h":"4","u":"cm","c":{"k":"A","v":"36"}},"q-u4-3-8":{"t":"sq","s":"?","u":"cm","c":{"k":"P","v":"28"}},"q-u4-3-9":{"t":"sq","s":"?","u":"cm","c":{"k":"A","v":"64"}},"q-u4-3-10":{"t":"rect","w":"?","h":"4","u":"m","c":{"k":"P","v":"24"}},"part-u4-4-1":{"t":"poly","pts":[[0,0],[8,0],[8,8],[-2,8],[-2,4],[0,4]],"labels":["8","8","10","4","2","4"],"u":"m"},"chk-u4-4-1":{"t":"poly","pts":[[0,0],[8,0],[8,8],[-2,8],[-2,4],[0,4]],"labels":["8","8","10","4","2","4"],"u":"m"},"part-u4-4-2":{"t":"poly","pts":[[0,0],[8,0],[8,8],[-2,8],[-2,4],[0,4]],"labels":["8","8","10","4","2","4"],"u":"m","split":[[0,4],[0,8]]},"chk-u4-4-2":{"t":"pair","a":[8,8],"b":[4,2],"u":"m"},"part-u4-4-3":{"t":"pairA","a":"21","b":"10","u":"cm"},"chk-u4-4-3":{"t":"pairA","a":"27","b":"5","u":"m"},"fp-u4-4-2":{"t":"poly","pts":[[0,0],[8,0],[8,8],[-2,8],[-2,4],[0,4]],"labels":["8","8","10","4","2","4"],"u":"m","split":[[0,4],[0,8]],"note":"sq8+rect4x2"},"fp-u4-4-3":{"t":"cut","w":10,"h":8,"ca":"8","u":"m"},"fp-u4-4-4":{"t":"poly","pts":[[0,0],[8,0],[8,9],[5,9],[5,2],[0,2]],"labels":["8","9","3","7","5","2"],"u":"cm"},"fp-u4-4-5":{"t":"cut","w":null,"h":null,"ta":"72","ca":"35","u":"m"},"fp-u4-4-6":{"t":"pairA","a":"21","b":"10","u":"cm"},"fp-u4-4-7":{"t":"poly","pts":[[0,0],[8,0],[8,8],[-2,8],[-2,4],[0,4]],"labels":["8","8","10","4","2","4"],"u":"m","split":[[0,4],[0,8]]},"fp-u4-4-8":{"t":"pairA","a":"45","b":"21","u":"cm"},"fp-u4-4-9":{"t":"pairA","a":"27","b":"5","u":"m"},"fp-u4-4-10":{"t":"pair","a":[3,3],"b":[9,2],"u":"cm"},"q-u4-4-1":{"t":"pair","a":[10,3],"b":[4,2],"u":"cm"},"q-u4-4-2":{"t":"pair","a":[6,5],"b":[3,1],"u":"cm"},"q-u4-4-3":{"t":"cut","w":10,"h":8,"cw":5,"ch":3,"u":"m"},"q-u4-4-4":{"t":"pair","a":[7,5],"b":[3,2],"u":"cm"},"q-u4-4-5":{"t":"poly","pts":[[0,0],[8,0],[8,8],[-2,8],[-2,4],[0,4]],"labels":["8","8","10","4","2","4"],"u":"m"},"q-u4-4-6":{"t":"cut","w":9,"h":8,"ca":"12","u":"cm"},"q-u4-4-7":{"t":"multi","items":[{"t":"rect","w":"5","h":"4"},{"t":"rect","w":"7","h":"4"}],"u":"m"},"q-u4-4-8":{"t":"poly","pts":[[0,0],[15,0],[15,6],[6,6],[6,14],[0,14]],"labels":["15","6","9","8","6","14"],"u":"m"},"q-u4-4-9":{"t":"pair","a":[4,2],"b":[2,1],"u":"cm"},"q-u4-4-10":{"t":"pair","a":[2,3],"b":[2,6],"u":"m"},"u4t-2":{"t":"sq","s":"S","u":"cm"},"u4t-3":{"t":"rect","w":"9","h":"8","u":"cm"},"u4t-4":{"t":"rect","w":"?","h":"3","u":"cm","c":{"k":"P","v":"20"}},"u4t-5":{"t":"sq","s":"?","u":"cm","c":{"k":"P","v":"44"}},"u4t-6":{"t":"rect","w":"L","h":"W","u":"cm"},"u4t-7":{"t":"pair","a":[6,6],"b":[5,5],"u":"cm"},"u4t-8":{"t":"sq","s":"4","u":"cm"},"u4t-9":{"t":"poly","pts":[[0,0],[8,0],[8,2],[2,2],[2,7],[0,7]],"labels":["8","","?","","2",""],"u":"cm"},"u4t-10":{"t":"sq","s":"40","u":"cm"},"u4t-11":{"t":"rect","w":"10","h":"?","u":"cm","c":{"k":"A","v":"30"}},"u4t-12":{"t":"sq","s":"?","u":"cm","c":{"k":"A","v":"3600"}},"u4t-13":{"t":"multi","items":[{"t":"rect","w":"7","h":"3"},{"t":"sq","s":"5"}],"u":"cm"},"u4t-14":{"t":"rect","w":"5","h":"11","u":"cm"},"u4t-15":{"t":"rect","w":"8","h":"6","u":"cm"},"cp-u4-c1-1":{"t":"sq","s":"?","u":"cm","c":{"k":"P","v":"36"}},"cp-u4-c1-2":{"t":"rect","w":"L","h":"W","u":"cm"},"cp-u4-c1-3":{"t":"rect","w":"7","h":"5","u":"cm"},"cp-u4-c1-4":{"t":"sq","s":"5","u":"cm"},"cp-u4-c1-5":{"t":"rect","w":"8","h":"4","u":"cm"},"cp-u4-c1-6":{"t":"sq","s":"7","u":"m"},"cp-u4-c1-7":{"t":"sq","s":"8","u":"cm"},"cp-u4-c1-8":{"t":"rect","w":"7","h":"5","u":"m"},"cp-u4-c1-9":{"t":"rect","w":"9","h":"?","u":"cm","c":{"k":"A","v":"54"}},"cp-u4-c1-10":{"t":"sq","s":"?","u":"cm","c":{"k":"A","v":"100"}},"cp-u4-c1-11":{"t":"rect","w":"?","h":"4","u":"cm","c":{"k":"P","v":"20"}},"cp-u4-c1-12":{"t":"sq","s":"?","u":"cm","c":{"k":"P","v":"12"}},"cp-u4-c1-13":{"t":"sq","s":"?","u":"m","c":{"k":"P","v":"16"}},"cp-u4-c1-14":{"t":"rect","w":"?","h":"4","u":"cm","c":{"k":"A","v":"36"}},"cp-u4-c1-15":{"t":"pairA","a":"21","b":"10","u":"cm"},"part-u3-4-1":{"t":"clock","h":4,"m":10},"chk-u3-4-1":{"t":"clock","h":4,"m":10},"chk-u3-4-2":{"t":"clock","h":4,"m":10},"part-u5-1-1":{"t":"bars","n":3,"v":5,"top":15},"part-u5-1-2":{"t":"bars","n":3,"v":8,"top":24},"part-u5-1-3":{"t":"bars","n":8,"v":7,"top":"?"},"fp-u5-1-7":{"t":"bars","n":5,"v":7,"top":35},"q-u5-1-10":{"t":"bars","n":4,"v":4,"top":16},"cp-u5-c1-7":{"t":"bars","n":3,"v":6,"top":"?"},"cp-u5-c1-10":{"t":"bars","n":4,"v":3,"top":""},"part-u5-4-1":{"t":"arr","arrs":[[3,4],[4,3]]},"part-u5-7-1":{"t":"tri","top":40,"a":4,"b":10},"part-u6-1-1":{"t":"ftree","n":18},"part-u6-4-1":{"t":"numline","step":4,"max":20},"part-u6-4-2":{"t":"hund","step":4},"part-u6-4-3":{"t":"numline2","a":2,"b":3,"max":20},"part-u7-1-1":{"t":"areamodel","m":4,"cols":[10,3],"vals":["40","12"]},"part-u7-1-2":{"t":"areamodel","m":2,"cols":[300,50,4],"vals":["600","100","8"]},"fp-u7-1-1":{"t":"areamodel","m":4,"cols":[20,9],"vals":["","36"]},"fp-u7-1-3":{"t":"areamodel","m":3,"cols":[30,6],"vals":["","18"]},"fp-u7-1-5":{"t":"areamodel","m":4,"cols":[600,30,1],"vals":["2,400","b","4"]},"fp-u7-1-7":{"t":"areamodel","m":5,"cols":[40,5],"vals":["200","a"]},"fp-u7-1-8":{"t":"areamodel","m":4,"cols":[200,10,3],"vals":["","",""]},"q-u7-1-2":{"t":"areamodel","m":5,"cols":[50,4],"vals":["250","a"]},"q-u7-1-5":{"t":"areamodel","m":7,"cols":[200,30,"?"],"vals":["1,400","210","42"]},"q-u7-1-7":{"t":"areamodel","m":3,"cols":[70,5],"vals":["210","15"]},"q-u7-1-8":{"t":"areamodel","m":8,"cols":[50,6],"vals":["x","48"]},"part-u7-5-2":{"t":"areamodel","m":40,"cols":[30,4],"vals":["1,200","160"]},"fp-u7-5-4":{"t":"areamodel","m":40,"cols":[30,4],"vals":["",""]},"q-u7-5-3":{"t":"areamodel","m":20,"cols":[20,9],"vals":["400",""]},"part-u7-6-1":{"t":"groups","n":9,"g":4},"part-u7-6-2":{"t":"groups","n":22,"g":5},"fp-u7-8-1":{"t":"areamodel","m":5,"cols":[10,3],"vals":["50","15"]},"fp-u7-8-2":{"t":"areamodel","m":4,"cols":[100,20,3],"vals":["400","80","12"]},"fp-u7-8-3":{"t":"areamodel","m":3,"cols":[100,70,3],"vals":["300","210","9"]},"fp-u7-8-4":{"t":"areamodel","m":4,"cols":[50,1],"vals":["200","4"]},"q-u7-8-1":{"t":"areamodel","m":2,"cols":[10,8],"vals":["20","16"]},"q-u7-8-2":{"t":"areamodel","m":7,"cols":[100,10,7],"vals":["700","70","?"]},"q-u7-8-5":{"t":"areamodel","m":6,"cols":[50,10,3],"vals":["300","60","18"]},"part-u7-8-1":{"t":"areamodel","m":3,"cols":[100,20],"vals":["300","60"]},"part-u7-8-2":{"t":"areamodel","m":6,"cols":[100,5,1],"vals":["600","30","6"]},"cp-u7-c1-7":{"t":"areamodel","m":6,"cols":[40,5],"vals":["240","b"]},"cp-u7-c1-10":{"t":"areamodel","m":3,"cols":[1000,300,20,4],"vals":["","","",""]},"cp-u7-c2-4":{"t":"areamodel","m":4,"cols":[20,"?"],"vals":["80","16"]},"u7t-6":{"t":"areamodel","m":5,"cols":[70,5],"vals":["350","25"]},"u7t-8":{"t":"areamodel","m":2,"cols":[100,25,1],"vals":["200","50","2"]},"u7t-12":{"t":"areamodel","m":4,"cols":[500,10,2],"vals":["","",""]},"cp-u9-nov1-5":{"t":"bars","n":3,"v":4,"top":"?"},"cp-u9-nov2-7":{"t":"poly","pts":[[0,0],[7,0],[7,2],[3,2],[3,7],[0,7]],"labels":["7","2","4","5","3","7"],"u":"cm"},"cp-u9-nov2-8":{"t":"poly","pts":[[0,0],[7,0],[7,2],[3,2],[3,7],[0,7]],"labels":["7","2","4","5","3","7"],"u":"cm","split":[[0,2],[3,2]]},"cp-u9-gov04-15":{"t":"clock","h":6,"m":15},"cp-u9-gov04-16":{"t":"rect","w":"5","h":"3","u":"cm"},"cp-u9-gov04-17":{"t":"rect","w":"5","h":"3","u":"cm"},"cp-u9-gov07-14":{"t":"poly","pts":[[0,0],[6,0],[6,3],[4,3],[4,1],[0,1]],"labels":["","3","2","2","4","1"],"u":"cm"},"cp-u9-gov09-10":{"t":"areamodel","m":6,"cols":[50,7],"vals":["300","42"]},"cp-u9-gov09-16":{"t":"rect","w":"8","h":"?","u":"m","c":{"k":"A","v":"24"}},"cp-u9-gov10-10":{"t":"areamodel","m":7,"cols":[30,6],"vals":["210","42"]},"cp-u9-gov13-6":{"t":"areamodel","m":4,"cols":[40,7],"vals":["?","28"]},"cp-u9-gov14-14":{"t":"rect","w":"6","h":"3","u":"cm"},"cp-u9-mod1-14":{"t":"areamodel","m":9,"cols":["100","40","2"],"vals":["900","360","18"]},"cp-u9-mod3-2":{"t":"areamodel","m":7,"cols":["50","2"],"vals":["?","14"]},"cp-u9-mod4-14":{"t":"poly","pts":[[0,0],[5,0],[5,3],[9,3],[9,4],[0,4]],"labels":["5","","4","1","","4"],"u":"cm"},"cp-u9-rev1-12":{"t":"areamodel","m":7,"cols":["60","2"],"vals":["420","?"]},"cp-u9-rev2-9":{"t":"rect","w":"12","h":"4","u":"cm"},"cp-u9-rev2-19":{"t":"areamodel","m":9,"cols":["30","6"],"vals":["270","54"]},"cp-u9-rev2-20":{"t":"areamodel","m":5,"cols":["400","7"],"vals":["2,000","35"]},"cp-u9-rev2-24":{"t":"poly","pts":[[1,0],[5,0],[5,2],[12,2],[12,4],[0,4],[0,2],[1,2]],"labels":["4","4","","2","12","","",""],"u":"cm"}};
/* Shape figures (SVG) for questions. Keyed by item id; language-neutral specs, labels localized at render time. */
(function(){
  var UN={cm:{ar:'سم',en:'cm',a:{ar:'سم<tspan dy="-5" font-size="9">2</tspan>',en:'cm²'}},m:{ar:'م',en:'m',a:{ar:'م<tspan dy="-5" font-size="9">2</tspan>',en:'m²'}},dm:{ar:'دم',en:'dm',a:{ar:'دم<tspan dy="-5" font-size="9">2</tspan>',en:'dm²'}},unit:{ar:'وحدة',en:'units',a:{ar:'وحدة مربعة',en:'sq. units'}}};
  var C={fill:'#e0e7ff',stroke:'#4338ca',fill2:'#fef3c7',stroke2:'#b45309',txt:'#1e293b',q:'#dc2626'};
  function isNum(v){return v!=null&&/^\d+$/.test(String(v));}
  function lab(v,u,lang){ if(v===''||v==null)return ''; if(isNum(v))return v+' '+UN[u||'cm'][lang]; return v; }
  function T(x,y,s,o){ if(!s)return ''; o=o||{}; var an=o.anchor||'middle'; if(window.__figLang==='ar'){an=an==='start'?'end':(an==='end'?'start':an);} var q=(s==='?'||/^\?/.test(s));
    return '<text x="'+x+'" y="'+y+'" text-anchor="'+an+'" font-size="'+(o.size||13)+'" font-weight="700" fill="'+(o.fill||(q?C.q:C.txt))+'" dominant-baseline="middle" style="font-family:system-ui,sans-serif" direction="'+(window.__figLang==='ar'?'rtl':'ltr')+'">'+s+'</text>';}
  function centerTxt(c,u,lang){ if(!c)return ''; var uu=UN[u||'cm']; var name=c.k==='P'?(lang==='ar'?'المحيط':'Perimeter'):(lang==='ar'?'المساحة':'Area'); var un=c.k==='P'?uu[lang]:uu.a[lang]; return name+' = '+c.v+' '+un; }
  function ratio(w,h,def){ var a=isNum(w)?+w:null,b=isNum(h)?+h:null; if(a&&b)return Math.min(2.8,Math.max(0.4,a/b)); if(a||b)return def||1.4; return def||1.4; }
  function boxSize(r,mw,mh){ var W,H; if(mw/r<=mh){W=mw;H=mw/r;}else{H=mh;W=mh*r;} return [W,H]; }
  function drawRect(f,bw,bh,lang,sq){
    var mw=bw*(bw<200?0.44:0.58),mh=bh-50, r=sq?1:ratio(f.w,f.h,1.4), s=boxSize(r,mw,mh), W=s[0],H=s[1];
    var x=(bw-W)/2-14,y=(bh-H)/2+6, o='';
    o+='<rect x="'+x+'" y="'+y+'" width="'+W+'" height="'+H+'" fill="'+C.fill+'" stroke="'+C.stroke+'" stroke-width="2.5"/>';
    if(f.grid&&isNum(f.w)&&isNum(f.h)){var cw=W/+f.w,ch=H/+f.h;for(var i=1;i<+f.w;i++)o+='<line x1="'+(x+i*cw)+'" y1="'+y+'" x2="'+(x+i*cw)+'" y2="'+(y+H)+'" stroke="'+C.stroke+'" stroke-width="1" opacity=".5"/>';for(var j=1;j<+f.h;j++)o+='<line x1="'+x+'" y1="'+(y+j*ch)+'" x2="'+(x+W)+'" y2="'+(y+j*ch)+'" stroke="'+C.stroke+'" stroke-width="1" opacity=".5"/>';}
    if(sq){ var sv=lab(f.s,f.u,lang); o+=T(x+W/2,y-11,sv)+T(x+W+8,y+H/2,sv,{anchor:'start'}); }
    else { o+=T(x+W/2,y-11,lab(f.w,f.u,lang))+T(x+W+8,y+H/2,lab(f.h,f.u,lang),{anchor:'start'}); }
    if(f.c) o+=T(x+W/2,y+H/2,centerTxt(f.c,f.u,lang),{size:10.5,fill:'#3730a3'});
    return o;}
  function drawPoly(f,bw,bh,lang){
    var pts=f.pts,xs=pts.map(function(p){return p[0]}),ys=pts.map(function(p){return p[1]});
    var x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),y0=Math.min.apply(0,ys),y1=Math.max.apply(0,ys);
    var s=Math.min((bw*0.62)/(x1-x0),(bh-60)/(y1-y0)); var ox=(bw-(x1-x0)*s)/2,oy=(bh-(y1-y0)*s)/2;
    function X(v){return ox+(v-x0)*s} function Y(v){return oy+(y1-v)*s}
    var d=pts.map(function(p,i){return (i?'L':'M')+X(p[0])+' '+Y(p[1])}).join(' ')+'Z';
    var o='<path d="'+d+'" fill="'+C.fill+'" stroke="'+C.stroke+'" stroke-width="2.5" stroke-linejoin="round"/>';
    if(f.split)o+='<line x1="'+X(f.split[0][0])+'" y1="'+Y(f.split[0][1])+'" x2="'+X(f.split[1][0])+'" y2="'+Y(f.split[1][1])+'" stroke="'+C.stroke2+'" stroke-width="2" stroke-dasharray="5 4"/>';
    var cx=0,cy=0;pts.forEach(function(p){cx+=X(p[0]);cy+=Y(p[1])});cx/=pts.length;cy/=pts.length;
    for(var i=0;i<pts.length;i++){ var a=pts[i],b=pts[(i+1)%pts.length],L=f.labels&&f.labels[i]; if(!L)continue;
      var mx=(X(a[0])+X(b[0]))/2,my=(Y(a[1])+Y(b[1]))/2,dx=mx-cx,dy=my-cy,n=Math.sqrt(dx*dx+dy*dy)||1;
      var ex=Math.abs(X(a[0])-X(b[0]))<1e-6, off=ex?18:13; // vertical edges: push horizontally
      var lx,ly; if(ex){lx=mx+(dx>=0?1:-1)*off;ly=my;}else{lx=mx;ly=my+(dy>=0?1:-1)*off;}
      o+=T(lx,ly,lab(L,f.u,lang)); }
    return o;}
  function drawCut(f,bw,bh,lang){
    var W0=f.w||10,H0=f.h||8, r=Math.min(2.2,Math.max(0.5,W0/H0)), s=boxSize(r,bw*0.52,bh-60), W=s[0],H=s[1];
    var x=(bw-W)/2+6,y=(bh-H)/2+8;
    var nw,nh; if(f.cw&&f.ch){nw=W*f.cw/W0;nh=H*f.ch/H0;}else{nw=W*0.38;nh=H*0.42;}
    var d='M'+x+' '+y+' L'+(x+W-nw)+' '+y+' L'+(x+W-nw)+' '+(y+nh)+' L'+(x+W)+' '+(y+nh)+' L'+(x+W)+' '+(y+H)+' L'+x+' '+(y+H)+'Z';
    var o='<path d="'+d+'" fill="'+C.fill+'" stroke="'+C.stroke+'" stroke-width="2.5" stroke-linejoin="round"/>';
    o+='<rect x="'+(x+W-nw)+'" y="'+y+'" width="'+nw+'" height="'+nh+'" fill="none" stroke="'+C.stroke2+'" stroke-width="2" stroke-dasharray="5 4"/>';
    if(f.w&&f.h){o+=T(x+W/2,y+H+13,lab(String(f.w),f.u,lang));o+=T(x-8,y+H/2,lab(String(f.h),f.u,lang),{anchor:'end'});}
    if(f.cw&&f.ch&&!f.sqcut){o+=T(x+W-nw/2,y-10,lab(String(f.cw),f.u,lang));o+=T(x+W+8,y+nh/2,lab(String(f.ch),f.u,lang),{anchor:'start'});}
    if(f.sqcut){o+=T(x+W-nw/2,y-10,lab(String(f.cw),f.u,lang));o+=T(x+W+8,y+nh/2,lab(String(f.ch),f.u,lang),{anchor:'start'});}
    if(f.ca){var AU=UN[f.u||'cm'].a[lang];o+=T(x+W-nw/2,y+nh/2,f.ca+' '+AU,{size:11,fill:C.stroke2});}
    if(f.ta){var AU2=UN[f.u||'cm'].a[lang];o+=T(x+W*0.38,y+H*0.7,(lang==='ar'?'المساحة الكلية ':'Whole area ')+f.ta+' '+AU2,{size:11,fill:'#3730a3'});}
    return o;}
  function drawPair(f,bw,bh,lang){
    var a=f.a,b=f.b,tw=a[0]+b[0],mh=Math.max(a[1],b[1]); var s=Math.min((bw*0.6)/tw,(bh-50)/mh); var Wa=a[0]*s,Ha=a[1]*s,Wb=b[0]*s,Hb=b[1]*s;
    var x=(bw-Wa-Wb)/2-10,yb=(bh+mh*s)/2+4;
    var o='<rect x="'+x+'" y="'+(yb-Ha)+'" width="'+Wa+'" height="'+Ha+'" fill="'+C.fill+'" stroke="'+C.stroke+'" stroke-width="2.5"/>';
    o+='<rect x="'+(x+Wa)+'" y="'+(yb-Hb)+'" width="'+Wb+'" height="'+Hb+'" fill="'+C.fill2+'" stroke="'+C.stroke2+'" stroke-width="2.5"/>';
    o+=T(x+Wa/2,yb-Ha-10,lab(String(a[0]),f.u,lang))+T(x-6,yb-Ha/2,lab(String(a[1]),f.u,lang),{anchor:'end'});
    o+=T(x+Wa+Wb/2,yb-Hb-10,lab(String(b[0]),f.u,lang))+T(x+Wa+Wb+6,yb-Hb/2,lab(String(b[1]),f.u,lang),{anchor:'start'});
    return o;}
  function drawPairA(f,bw,bh,lang){
    var AU=UN[f.u||'cm'].a[lang],W1=(bw-70)*0.55,W2=(bw-70)*0.45,H=Math.min(bh-60,90),x=(bw-W1-W2)/2,y=(bh-H)/2;
    return '<rect x="'+x+'" y="'+y+'" width="'+W1+'" height="'+H+'" fill="'+C.fill+'" stroke="'+C.stroke+'" stroke-width="2.5"/><rect x="'+(x+W1)+'" y="'+(y+H*0.35)+'" width="'+W2+'" height="'+(H*0.65)+'" fill="'+C.fill2+'" stroke="'+C.stroke2+'" stroke-width="2.5"/>'+T(x+W1/2,y+H/2,f.a+' '+AU,{size:14,fill:'#3730a3'})+T(x+W1+W2/2,y+H*0.68,f.b+' '+AU,{size:14,fill:C.stroke2});}
  function drawClock(f,bw,bh,lang){
    var cx=bw/2,cy=bh/2,R=Math.min(bw,bh)/2-12,o='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="#fff" stroke="'+C.stroke+'" stroke-width="3"/>';
    for(var i=0;i<60;i++){var a=i*Math.PI/30,r1=R-(i%5?4:9);o+='<line x1="'+(cx+Math.sin(a)*(R-1))+'" y1="'+(cy-Math.cos(a)*(R-1))+'" x2="'+(cx+Math.sin(a)*r1)+'" y2="'+(cy-Math.cos(a)*r1)+'" stroke="'+C.txt+'" stroke-width="'+(i%5?1:2)+'"/>';}
    for(var n=1;n<=12;n++){var b=n*Math.PI/6;o+=T(cx+Math.sin(b)*(R-22),cy-Math.cos(b)*(R-22),String(n),{size:13});}
    var ma=f.m*6*Math.PI/180,ha=((f.h%12)*30+f.m*0.5)*Math.PI/180;
    o+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+Math.sin(ha)*R*0.5)+'" y2="'+(cy-Math.cos(ha)*R*0.5)+'" stroke="'+C.stroke+'" stroke-width="5" stroke-linecap="round"/>';
    o+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+Math.sin(ma)*R*0.8)+'" y2="'+(cy-Math.cos(ma)*R*0.8)+'" stroke="'+C.stroke2+'" stroke-width="3" stroke-linecap="round"/><circle cx="'+cx+'" cy="'+cy+'" r="4" fill="'+C.txt+'"/>';
    return o;}
  function drawBars(f,bw,bh,lang){
    var n=f.n,v=f.v,mw=bw-40,bwid=Math.min(48,mw/n),W=bwid*n,x=(bw-W)/2,y=bh/2-6,H=44,o='';
    for(var i=0;i<n;i++){o+='<rect x="'+(x+i*bwid)+'" y="'+y+'" width="'+bwid+'" height="'+H+'" fill="'+(i%2?C.fill2:C.fill)+'" stroke="'+C.stroke+'" stroke-width="2"/>'+T(x+i*bwid+bwid/2,y+H/2,String(v),{size:16});}
    var yy=y-10; o+='<path d="M'+x+' '+(yy+6)+' L'+x+' '+yy+' L'+(x+W)+' '+yy+' L'+(x+W)+' '+(yy+6)+'" fill="none" stroke="'+C.stroke2+'" stroke-width="2"/>';
    if(f.top!=null&&f.top!=='')o+=T(x+W/2,yy-12,String(f.top),{size:15});
    return o;}
  function drawArr(f,bw,bh,lang){
    var arrs=f.arrs,k=arrs.length,sec=bw/k,o='';
    arrs.forEach(function(a,idx){var r=a[0],c=a[1],cell=Math.min(26,(sec-40)/c,(bh-70)/r),W=cell*c,H=cell*r,x=idx*sec+(sec-W)/2,y=(bh-H)/2-6;
      for(var i=0;i<r;i++)for(var j=0;j<c;j++)o+='<rect x="'+(x+j*cell)+'" y="'+(y+i*cell)+'" width="'+cell+'" height="'+cell+'" fill="'+C.fill+'" stroke="'+C.stroke+'" stroke-width="1.5"/>';
      o+=T(x+W/2,y+H+16,'\u2066'+r+' × '+c+' = '+r*c+'\u2069',{size:13});});
    return o;}
  function drawTri(f,bw,bh,lang){
    var cx=bw/2,top=26,base=bh-34,L=cx-70,R=cx+70,o='<path d="M'+cx+' '+top+' L'+L+' '+base+' L'+R+' '+base+' Z" fill="'+C.fill+'" stroke="'+C.stroke+'" stroke-width="2.5" stroke-linejoin="round"/>';
    function circ(x,y,t){return '<circle cx="'+x+'" cy="'+y+'" r="17" fill="#fff" stroke="'+C.stroke2+'" stroke-width="2.5"/>'+T(x,y,String(t),{size:14});}
    return o+circ(cx,top-2,f.top)+circ(L,base,f.a)+circ(R,base,f.b);}
  function drawNumline(f,bw,bh,lang){
    var st=f.step,mx=f.max,n=mx,x0=16,W=bw-32,u=W/n,y=bh/2+28,o='<line x1="'+x0+'" y1="'+y+'" x2="'+(x0+W)+'" y2="'+y+'" stroke="'+C.txt+'" stroke-width="2.5"/>';
    for(var i=0;i<=n;i++){var x=x0+i*u,m=i%st===0;o+='<line x1="'+x+'" y1="'+(y-(m?7:4))+'" x2="'+x+'" y2="'+(y+(m?7:4))+'" stroke="'+C.txt+'" stroke-width="'+(m?2:1)+'"/>';o+=T(x,y+19,String(i),{size:m?11:8.5,fill:m?C.txt:'#94a3b8'});}
    for(var k=0;k*st<n;k++){var a=x0+k*st*u,b=x0+(k+1)*st*u,h=34;o+='<path d="M'+a+' '+(y-3)+' Q'+((a+b)/2)+' '+(y-3-h*2)+' '+b+' '+(y-3)+'" fill="none" stroke="'+C.stroke2+'" stroke-width="2"/>'+'<circle cx="'+b+'" cy="'+y+'" r="5" fill="'+C.stroke+'"/>'+T((a+b)/2,y-3-h-8,'+'+st,{size:11,fill:C.stroke2});}
    o+='<circle cx="'+x0+'" cy="'+y+'" r="5" fill="'+C.stroke+'"/>';
    return o;}
  function drawNumline2(f,bw,bh,lang){
    var mx=f.max,x0=16,W=bw-32,u=W/mx,o='',rows=[[f.a,48,C.stroke2],[f.b,112,C.stroke]];
    rows.forEach(function(r,ri){var st=r[0],y=r[1];o+='<line x1="'+x0+'" y1="'+y+'" x2="'+(x0+W)+'" y2="'+y+'" stroke="'+C.txt+'" stroke-width="2"/>';
      for(var i=0;i<=mx;i++){var x=x0+i*u,m=i%st===0;o+='<line x1="'+x+'" y1="'+(y-(m?6:3))+'" x2="'+x+'" y2="'+(y+(m?6:3))+'" stroke="'+C.txt+'" stroke-width="1"/>';if(m){var com=(i>0&&i%f.a===0&&i%f.b===0);if(com)o+='<circle cx="'+x+'" cy="'+y+'" r="9" fill="#fde68a" stroke="'+C.q+'" stroke-width="2"/>';o+=T(x,y+(ri?-17:17),String(i),{size:11,fill:com?C.q:C.txt});}}
      o+=T(x0+W/2,y+(ri?30:-18),(lang==='ar'?'قفزات ':'jumps of ')+st,{size:11,fill:r[2]});});
    var cl=[];for(var c=f.a*f.b/gcd(f.a,f.b);c<=mx;c+=f.a*f.b/gcd(f.a,f.b))cl.push(c);
    o+=T(bw/2,bh-8,(lang==='ar'?'المضاعفات المشتركة: ':'Common multiples: ')+'\u2066'+cl.join(', ')+'\u2069',{size:12,fill:C.q});
    return o;}
  function gcd(a,b){return b?gcd(b,a%b):a;}
  function drawHund(f,bw,bh,lang){
    var cell=Math.min((bw-24)/10,(bh-8)/10),W=cell*10,x=(bw-W)/2,y=(bh-W)/2,o='';
    for(var i=0;i<100;i++){var v=i+1,r=Math.floor(i/10),c=i%10,hi=v%f.step===0;o+='<rect x="'+(x+c*cell)+'" y="'+(y+r*cell)+'" width="'+cell+'" height="'+cell+'" fill="'+(hi?'#fcd34d':'#fff')+'" stroke="'+C.stroke+'" stroke-width=".8"/>'+T(x+c*cell+cell/2,y+r*cell+cell/2,String(v),{size:cell>17?8:7,fill:hi?'#7c2d12':'#64748b'});}
    return o;}
  function drawFtree(f,bw,bh,lang){
    var n=f.n,ps=[];for(var d=1;d*d<=n;d++)if(n%d===0)ps.push([d,n/d]);
    var k=ps.length,o='',topX=bw/2,topY=24,ly=118,sp=(bw-30)/(2*k),xs=[];
    var left=[],right=[];ps.forEach(function(p,i){left.push(15+sp*(i+0.5));right.push(bw-15-sp*(i+0.5));});
    o+=T(topX,topY,String(n),{size:18});
    ps.forEach(function(p,i){var a=left[i],b=right[i];
      o+='<line x1="'+topX+'" y1="'+(topY+11)+'" x2="'+a+'" y2="'+(ly-12)+'" stroke="'+C.stroke+'" stroke-width="1.6"/><line x1="'+topX+'" y1="'+(topY+11)+'" x2="'+b+'" y2="'+(ly-12)+'" stroke="'+C.stroke+'" stroke-width="1.6"/>';
      o+=T(a,ly,String(p[0]),{size:14})+T(b,ly,String(p[1]),{size:14});
      var m=(a+b)/2,h=22+(k-i)*10;o+='<path d="M'+a+' '+(ly+12)+' Q'+m+' '+(ly+12+h*2)+' '+b+' '+(ly+12)+'" fill="none" stroke="'+C.stroke2+'" stroke-width="2"/>';});
    return o;}
  function drawAreamodel(f,bw,bh,lang){
    var n=f.cols.length,lm=46,W=bw-lm-12,cw=W/n,top=58,h=58,o='';
    o+=T(lm-22,top+h/2,String(f.m),{size:20});
    f.cols.forEach(function(c,i){var x=lm+i*cw;
      o+=T(x+cw/2,top-16,String(c),{size:16,fill:'#4338ca'});
      var v=f.vals&&f.vals[i]; var blank=(v===''||v==null);
      o+='<rect x="'+x+'" y="'+top+'" width="'+cw+'" height="'+h+'" fill="'+(blank?'#fff':C.fill)+'" stroke="'+C.stroke+'" stroke-width="2"/>';
      if(!blank)o+=T(x+cw/2,top+h/2,String(v),{size:n>3?14:17});});
    if(f.note)o+=T(bw/2,top+h+34,f.note,{size:14});
    return o;}
  function drawGroups(f,bw,bh,lang){
    var g=f.g,per=Math.floor(f.n/g),rem=f.n-per*g,cols=Math.min(g,3),rows=Math.ceil(g/cols),gw=(bw-20)/cols,gh=Math.min(60,(bh-60)/rows),o='',r=Math.min(8,(gw-16)/(2*Math.min(per,4))-1);
    for(var i=0;i<g;i++){var cx=10+(i%cols)*gw,cy=8+Math.floor(i/cols)*(gh+6);
      o+='<rect x="'+(cx+3)+'" y="'+cy+'" width="'+(gw-6)+'" height="'+gh+'" rx="12" fill="#eef2ff" stroke="'+C.stroke+'" stroke-width="2"/>';
      var pc=Math.min(per,4);for(var k=0;k<per;k++){var px=cx+gw/2+((k%pc)-(pc-1)/2)*(2*r+3),py=cy+gh/2+(Math.floor(k/pc)-(Math.ceil(per/pc)-1)/2)*(2*r+3);o+='<circle cx="'+px+'" cy="'+py+'" r="'+r+'" fill="#3b82f6" stroke="#1e40af" stroke-width="1.5"/>';}}
    if(rem>0){var ry=8+rows*(gh+6)+14;for(var j=0;j<rem;j++)o+='<circle cx="'+(bw/2+(j-(rem-1)/2)*(2*r+6))+'" cy="'+ry+'" r="'+r+'" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>';
      o+=T(bw/2,ry+r+12,(lang==='ar'?'الباقي ':'Remainder ')+rem,{size:13});}
    return o;}
  function draw(f,bw,bh,lang){
    switch(f.t){case 'numline':return drawNumline(f,bw,bh,lang);case 'numline2':return drawNumline2(f,bw,bh,lang);case 'hund':return drawHund(f,bw,bh,lang);case 'ftree':return drawFtree(f,bw,bh,lang);case 'groups':return drawGroups(f,bw,bh,lang);case 'areamodel':return drawAreamodel(f,bw,bh,lang);case 'bars':return drawBars(f,bw,bh,lang);case 'arr':return drawArr(f,bw,bh,lang);case 'tri':return drawTri(f,bw,bh,lang);case 'rect':return drawRect(f,bw,bh,lang,false);case 'sq':return drawRect(f,bw,bh,lang,true);case 'poly':return drawPoly(f,bw,bh,lang);case 'cut':return drawCut(f,bw,bh,lang);case 'pair':return drawPair(f,bw,bh,lang);case 'pairA':return drawPairA(f,bw,bh,lang);case 'clock':return drawClock(f,bw,bh,lang);} return '';}
  window.figureFor=function(id,lang){
    var f=window.FIGURES&&window.FIGURES[id]; if(!f)return ''; lang=lang==='ar'?'ar':'en'; window.__figLang=lang;
    var inner,vw=300,vh=(f.t==='areamodel'?125:190);
    if(f.t==='multi'){ vw=320; vh=170; inner=f.items.map(function(it,i){var g=Object.assign({u:f.u},it);return '<g transform="translate('+(i*160)+',0)">'+draw(g,160,vh,lang)+'</g>';}).join(''); }
    else inner=draw(f,vw,vh,lang);
    return '<div class="my-3 flex justify-center bg-white border border-slate-200 rounded-xl p-2" dir="ltr"><svg viewBox="0 0 '+vw+' '+vh+'" class="w-full max-w-xs h-auto" role="img" aria-label="'+(lang==='ar'?'الشكل':'Figure')+'">'+inner+'</svg></div>';
  };
})();
