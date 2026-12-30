const SESSION_KEY = "snl_student_session_v2";
const SHEET_WEBHOOK_URL = ""; // விருப்பப்பட்டால் Google Apps Script Web App URL இங்கே போடுங்க

const NOTICE = {
  tag: "LIVE UPDATE",
  title: "6th–12th State Board & NEET/JEE CBT திறந்துள்ளது",
  body: "தினசரி பயிற்சி மற்றும் சனிக்கிழமை டீம் ஸ்டார் போர்டு அப்டேட்களை இங்கே பார்க்கலாம்."
};

const TEAMS = [
  { name: "ராயல் ராக்கெட்ஸ்", sub: "Royal Rockets • Team A", stars: 0 },
  { name: "ஈகிள் லீடர்ஸ்", sub: "Eagle Leaders • Team B", stars: 0 },
  { name: "சிகரங்கள்", sub: "Sikarangal • Team C", stars: 0 }
];

let deferredInstallPrompt = null;

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  const btn = document.getElementById("installBtn");
  if (btn) btn.classList.remove("hide");
});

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

  document.getElementById("hdrName").textContent = session.name || "மாணவர்";
  document.getElementById("hdrBatch").textContent = session.batch;
  document.getElementById("welcomeName").textContent = session.name || "மாணவர்";
  document.getElementById("welcomePhone").textContent = `+91 ${session.phone}`;

  document.getElementById("profName").textContent = session.name || "-";
  document.getElementById("profPhone").textContent = `+91 ${session.phone}`;
  document.getElementById("profBatch").textContent = session.batch;
  document.getElementById("profPin").textContent = session.pin || "Standard";
  document.getElementById("profTime").textContent = session.loginAt;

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
    const pin = document.getElementById("pinInput").value.trim();

    const session = {
      name,
      phone,
      batch,
      pin,
      loginAt: new Date().toLocaleString("ta-IN")
    };
    setSession(session);

    if (SHEET_WEBHOOK_URL) {
      fetch(SHEET_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...session, iso: new Date().toISOString() })
      }).catch(() => {});
    }
    renderApp();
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
