const SESSION_KEY = "snl_student_session_v7";
const ATT_KEY = "snl_student_attendance_v7";
const SHEET_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbx88YXf8FSWmtYo6PfKyH7o2UhDSRLG2SS_7hCQadIRmiVy2Kevq0m66PUddQDXg6pTYw/exec";

const BATCH_PINS = {
  "6th State Board": "SNL6",
  "7th State Board": "SNL7",
  "8th State Board": "SNL8",
  "9th State Board": "SNL9",
  "10th State Board": "SNL10",
  "11th State Board": "SNL11",
  "12th State Board": "SNL12"
};

const NOTICE = {
  tag: "LIVE CLASSROOM",
  title: "6th–12th State Board CBT & Notes திறந்துள்ளது",
  body: "தினசரி வருகைப்பதிவு, வீட்டுப்பாடம், CBT தேர்வுகள் மற்றும் சனிக்கிழமை டீம் ஸ்டார்களை ஒரே இடத்தில் பாருங்கள்."
};

const TEAMS = [
  { name: "ராயல் ராக்கெட்ஸ்", sub: "Royal Rockets • Team A", stars: 0 },
  { name: "ஈகிள் லீடர்ஸ்", sub: "Eagle Leaders • Team B", stars: 0 },
  { name: "சிகரங்கள்", sub: "Sikarangal • Team C", stars: 0 }
];

const HOMEWORK_BY_BATCH = {
  "6th State Board": [
    { title: "Science — Measurement Notes", meta: "Worksheet • Today" },
    { title: "Maths — Fractions Practice", meta: "10 Questions" }
  ],
  "7th State Board": [
    { title: "Science — Matter Around Us", meta: "Summary • Today" },
    { title: "Maths — Integers Drill", meta: "12 Questions" }
  ],
  "8th State Board": [
    { title: "Science — Force & Pressure", meta: "Notes • Today" },
    { title: "Maths — Algebraic Expressions", meta: "15 Questions" }
  ],
  "9th State Board": [
    { title: "Science — Atomic Structure", meta: "Daily Sheet" },
    { title: "Maths — Polynomials", meta: "Practice Set" }
  ],
  "10th State Board": [
    { title: "Science — Chemical Reactions & Animals", meta: "Board Focus" },
    { title: "Maths — Trigonometry", meta: "Formula Sheet" }
  ],
  "11th State Board": [
    { title: "Chemistry — Mole Concept & Unit 2", meta: "Problem Set" },
    { title: "Physics — Kinematics", meta: "Notes" }
  ],
  "12th State Board": [
    { title: "Chemistry — Coordination & Electrochemistry", meta: "Revision" },
    { title: "Physics — Electrostatics", meta: "Important Q&A" }
  ]
};

let deferredInstallPrompt = null;

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  const btn = document.getElementById("installBtn");
  if (btn) btn.classList.remove("hide");
});

function sendToSheet(payload) {
  if (!SHEET_WEBHOOK_URL) return;
  fetch(SHEET_WEBHOOK_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  }).catch(() => {});
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
  } catch {
    return null;
  }
}

function setSession(data) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(data));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

function getAttendanceMap() {
  try {
    return JSON.parse(localStorage.getItem(ATT_KEY) || "{}");
  } catch {
    return {};
  }
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function countStudentDays(phone) {
  const map = getAttendanceMap();
  return Object.keys(map).filter((k) => k.startsWith(`${phone}_`)).length;
}

function markAttendance(session) {
  const map = getAttendanceMap();
  const key = `${session.phone}_${todayKey()}`;
  map[key] = new Date().toLocaleTimeString("ta-IN", { hour: "2-digit", minute: "2-digit" });
  localStorage.setItem(ATT_KEY, JSON.stringify(map));
  sendToSheet({
    type: "attendance",
    name: session.name,
    phone: session.phone,
    batch: session.batch
  });
  renderAttendanceStatus(session);
}

function renderAttendanceStatus(session) {
  const map = getAttendanceMap();
  const key = `${session.phone}_${todayKey()}`;
  const time = map[key];
  const el = document.getElementById("attStatus");
  const btn = document.getElementById("attBtn");
  const daysEl = document.getElementById("attDaysCount");

  const totalDays = countStudentDays(session.phone);
  if (daysEl) daysEl.textContent = `${totalDays} நாள்`;

  if (!el || !btn) return;
  if (time) {
    el.textContent = `இன்றைய வருகை பதிவானது (${time})`;
    el.className = "att-badge ok";
    btn.textContent = "Attendance Marked ✓";
    btn.disabled = true;
  } else {
    el.textContent = "இன்றைய வருகை இன்னும் பதியவில்லை";
    el.className = "att-badge pending";
    btn.textContent = "Mark Today's Attendance";
    btn.disabled = false;
  }
}

function renderHomework(batch) {
  const box = document.getElementById("hwList");
  if (!box) return;
  const items = HOMEWORK_BY_BATCH[batch] || HOMEWORK_BY_BATCH["10th State Board"];
  box.innerHTML = items
    .map(
      (item) => `
        <div class="hw-item">
          <div class="hw-title">${item.title}</div>
          <div class="hw-meta">${item.meta}</div>
        </div>
      `
    )
    .join("");
}

function renderTeams() {
  const box = document.getElementById("teamList");
  if (!box) return;
  box.innerHTML = TEAMS.map(
    (t, i) => `
      <div class="team-card">
        <div class="rank">#${i + 1}</div>
        <div class="team-info">
          <div class="team-name">${t.name}</div>
          <div class="team-sub">${t.sub}</div>
        </div>
        <div class="star-pill">⭐ ${t.stars}</div>
      </div>
    `
  ).join("");
}

function switchTab(tabName) {
  document.querySelectorAll("[data-tab-panel]").forEach((el) => {
    el.classList.toggle("hide", el.dataset.tabPanel !== tabName);
  });
  document.querySelectorAll("[data-tab-btn]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tabBtn === tabName);
  });
}

function renderApp() {
  const session = getSession();
  const loginScreen = document.getElementById("loginScreen");
  const appShell = document.getElementById("appShell");

  if (!session) {
    loginScreen.classList.remove("hide");
    appShell.classList.add("hide");
    return;
  }

  loginScreen.classList.add("hide");
  appShell.classList.remove("hide");

  document.getElementById("noticeTag").textContent = NOTICE.tag;
  document.getElementById("noticeTitle").textContent = NOTICE.title;
  document.getElementById("noticeBody").textContent = NOTICE.body;

  document.getElementById("hdrName").textContent = session.name;
  document.getElementById("hdrBatch").textContent = session.batch;
  document.getElementById("welcomeName").textContent = session.name;
  document.getElementById("welcomePhone").textContent = `+91 ${session.phone}`;

  document.getElementById("profName").textContent = session.name;
  document.getElementById("profPhone").textContent = `+91 ${session.phone}`;
  document.getElementById("profBatch").textContent = session.batch;
  document.getElementById("profTime").textContent = session.loginAt;

  renderAttendanceStatus(session);
  renderHomework(session.batch);
  renderTeams();
  switchTab("home");
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("nameInput").value.trim();
    const phone = document.getElementById("phoneInput").value.trim();
    const batch = document.getElementById("batchInput").value;
    const pin = document.getElementById("pinInput").value.trim().toUpperCase();

    if (pin !== BATCH_PINS[batch]) {
      alert("தவறான PIN! உங்கள் வகுப்புக்கான PIN-ஐச் சரிபார்க்கவும்.");
      return;
    }

    const session = {
      name,
      phone,
      batch,
      loginAt: new Date().toLocaleString("ta-IN")
    };
    setSession(session);
    sendToSheet({
      type: "login",
      name,
      phone,
      batch
    });
    renderApp();
  });

  document.getElementById("attBtn").addEventListener("click", () => {
    const session = getSession();
    if (!session) return;
    markAttendance(session);
  });

  document.querySelectorAll("[data-tab-btn]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tabBtn));
  });

  document.getElementById("logoutBtn").addEventListener("click", () => {
    clearSession();
    renderApp();
  });

  document.getElementById("installBtn").addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    document.getElementById("installBtn").classList.add("hide");
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/app/sw.js").catch(() => {});
  }

  renderApp();
});
