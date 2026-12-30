const SESSION_KEY = "snl_student_session_v1";
const SHEET_WEBHOOK_URL = ""; // விருப்பப்பட்டால் Google Apps Script Web App URL இங்கே போடுங்க

const TEAMS = [
  { name: "ராயல் ராக்கெட்ஸ் (Royal Rockets)", stars: 0, note: "சனிக்கிழமை கேம் அப்டேட்" },
  { name: "ஈகிள் லீடர்ஸ் (Eagle Leaders)", stars: 0, note: "சனிக்கிழமை கேம் அப்டேட்" },
  { name: "சிகரங்கள் (Sikarangal)", stars: 0, note: "சனிக்கிழமை கேம் அப்டேட்" }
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
    (t) => `
      <div class="team-row">
        <div>
          <div class="team-name">${t.name}</div>
          <div class="muted">${t.note}</div>
        </div>
        <div class="badge">⭐ ${t.stars}</div>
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

  document.getElementById("hdrPhone").textContent = `+91 ${session.phone}`;
  document.getElementById("hdrBatch").textContent = session.batch;
  document.getElementById("profPhone").textContent = `+91 ${session.phone}`;
  document.getElementById("profBatch").textContent = session.batch;
  document.getElementById("profTime").textContent = session.loginAt;

  renderTeams();
  switchTab("home");
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const phone = document.getElementById("phoneInput").value.trim();
    const batch = document.getElementById("batchInput").value;
    const session = {
      phone,
      batch,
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
