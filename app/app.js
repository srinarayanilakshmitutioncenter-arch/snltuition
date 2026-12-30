<!doctype html>
<html lang="ta">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover" />
  <title>ஸ்ரீ நாராயணி லட்சுமி டியூஷன் சென்டர் — App</title>
  <link rel="manifest" href="/app/manifest.json" />
  <meta name="theme-color" content="#0f2952" />
  <style>
    :root{
      --navy:#0f2952;
      --navy2:#1e40af;
      --accent:#f59e0b;
      --bg:#eef2f7;
      --card:#ffffff;
      --text:#0f172a;
      --muted:#64748b;
      --border:#e2e8f0;
    }
    *{box-sizing:border-box}
    body{margin:0;font-family:"Noto Sans Tamil",system-ui,-apple-system,sans-serif;background:var(--bg);color:var(--text);line-height:1.45}
    .hide{display:none!important}

    /* Login Screen */
    .login-wrap{min-height:100vh;display:grid;place-items:center;padding:16px;background:linear-gradient(155deg,#091936 0%,#0f2952 55%,#1d4ed8 100%)}
    .login-card{width:100%;max-width:440px;background:var(--card);border-radius:22px;padding:24px;box-shadow:0 24px 55px rgba(0,0,0,.32)}
    .brand{display:flex;gap:12px;align-items:flex-start;margin-bottom:16px;padding-bottom:14px;border-bottom:1px solid var(--border)}
    .brand img{width:54px;height:54px;border-radius:14px;object-fit:cover;border:1px solid var(--border);flex-shrink:0}
    .brand-title{font-weight:800;font-size:15px;color:var(--navy);line-height:1.35;word-break:break-word}
    .brand-sub{font-size:12px;color:var(--muted);margin-top:3px}

    .field{margin-top:11px}
    label{display:block;font-size:12.5px;font-weight:700;color:var(--navy);margin-bottom:5px}
    input,select{width:100%;padding:12px 13px;border:1.5px solid #cbd5e1;border-radius:12px;font-size:14.5px;background:#fff;color:var(--text)}
    input:focus,select:focus{outline:none;border-color:var(--navy2)}
    .err-msg{margin-top:10px;padding:9px 11px;border-radius:10px;background:#fef2f2;border:1px solid #fecaca;color:#b91c1c;font-size:12.5px;font-weight:600}
    .primary-btn{width:100%;margin-top:16px;padding:13.5px;border:0;border-radius:13px;background:linear-gradient(90deg,var(--navy),var(--navy2));color:#fff;font-size:15px;font-weight:800;cursor:pointer}
    .note-foot{margin-top:12px;font-size:11.5px;color:var(--muted);text-align:center}

    /* App Shell */
    .shell{min-height:100vh;display:flex;flex-direction:column;padding-bottom:78px}
    .topbar{position:sticky;top:0;z-index:20;background:var(--navy);color:#fff;padding:12px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px;box-shadow:0 4px 16px rgba(15,41,82,.22)}
    .topbar-left{display:flex;gap:10px;align-items:center;min-width:0}
    .topbar img{width:38px;height:38px;border-radius:10px;object-fit:cover;flex-shrink:0}
    .topbar-title{font-weight:800;font-size:13px;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .topbar-sub{font-size:11px;opacity:.85}
    .batch-pill{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.22);padding:5px 10px;border-radius:999px;font-size:11px;font-weight:700;white-space:nowrap}

    .content{width:100%;max-width:600px;margin:0 auto;padding:14px;display:grid;gap:12px}
    .hero-banner{background:linear-gradient(135deg,#0f2952 0%,#1d4ed8 100%);color:#fff;border-radius:18px;padding:18px;box-shadow:0 12px 26px rgba(15,41,82,.18)}
    .tag{display:inline-block;background:var(--accent);color:#0f172a;font-size:10.5px;font-weight:800;padding:3px 9px;border-radius:999px;letter-spacing:.3px}
    .hero-title{font-size:17px;font-weight:800;margin:8px 0 4px;line-height:1.35}
    .hero-meta{font-size:12.5px;opacity:.92}

    .card{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:16px;box-shadow:0 4px 14px rgba(15,23,42,.04)}
    .card h3{margin:0 0 8px;font-size:15.5px;color:var(--navy)}
    .notice-box{background:#fffbeb;border:1px solid #fde68a;border-radius:13px;padding:12px}
    .notice-title{font-weight:800;font-size:13.5px;color:#92400e}
    .notice-body{font-size:12.5px;color:#78350f;margin-top:4px}

    .tile{display:flex;justify-content:space-between;align-items:center;text-decoration:none;color:var(--text);background:#f8fafc;border:1px solid var(--border);padding:14px;border-radius:13px;font-weight:700;margin-top:10px}
    .tile small{display:block;font-weight:500;color:var(--muted);font-size:11.5px;margin-top:2px}
    .go{color:var(--navy2);font-size:13px;font-weight:800;white-space:nowrap;margin-left:10px}

    .team-card{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--border)}
    .team-card:last-child{border-bottom:0}
    .rank{width:30px;height:30px;border-radius:9px;background:#eff6ff;color:var(--navy);font-weight:800;font-size:13px;display:grid;place-items:center;flex-shrink:0}
    .team-info{flex:1;min-width:0}
    .team-name{font-weight:800;font-size:14px;color:var(--navy)}
    .team-sub{font-size:11.5px;color:var(--muted)}
    .star-pill{background:#fef3c7;color:#92400e;padding:6px 11px;border-radius:999px;font-weight:800;font-size:12.5px;white-space:nowrap}

    .meta-row{display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid var(--border);font-size:13.5px}
    .meta-row:last-of-type{border-bottom:0}
    .install-btn{width:100%;margin-top:12px;padding:12px;border:0;border-radius:12px;background:var(--navy2);color:#fff;font-weight:800;cursor:pointer}
    .danger-btn{width:100%;margin-top:10px;padding:12px;border:1px solid #fecaca;background:#fef2f2;color:#b91c1c;border-radius:12px;font-weight:800;cursor:pointer}

    .bottom-nav{position:fixed;bottom:0;left:0;right:0;background:#fff;border-top:1px solid var(--border);display:grid;grid-template-columns:repeat(4,1fr);z-index:30;box-shadow:0 -6px 20px rgba(15,23,42,.08)}
    .nav-btn{border:0;background:none;padding:11px 4px;font-size:12px;font-weight:700;color:var(--muted);cursor:pointer}
    .nav-btn.active{color:var(--navy);border-top:3px solid var(--navy);background:#f8fafc}
  </style>
</head>
<body>
  <section id="loginScreen" class="login-wrap">
    <div class="login-card">
      <div class="brand">
        <img src="/logo.png" alt="SNL Tuition Logo" />
        <div>
          <div class="brand-title">ஸ்ரீ நாராயணி லட்சுமி டியூஷன் சென்டர்</div>
          <div class="brand-sub">6th–12th State Board • NEET / JEE • Tindivanam</div>
        </div>
      </div>

      <form id="loginForm" novalidate>
        <div class="field">
          <label for="nameInput">மாணவர் பெயர்</label>
          <input id="nameInput" type="text" placeholder="உதா: கவிதா / கார்த்திக்" required />
        </div>

        <div class="field">
          <label for="phoneInput">மாணவர் மொபைல் எண் (10 இலக்கம்)</label>
          <input id="phoneInput" type="tel" inputmode="numeric" maxlength="13" placeholder="9876543210" required />
        </div>

        <div class="field">
          <label for="batchInput">வகுப்பு / பேட்ச்</label>
          <select id="batchInput" required>
            <option value="6th State Board">6th Standard (State Board)</option>
            <option value="7th State Board">7th Standard (State Board)</option>
            <option value="8th State Board">8th Standard (State Board)</option>
            <option value="9th State Board">9th Standard (State Board)</option>
            <option value="10th State Board">10th Standard (State Board)</option>
            <option value="11th State Board">11th Standard (State Board)</option>
            <option value="12th State Board">12th Standard (State Board)</option>
            <option value="NEET / JEE Foundation">NEET / JEE Foundation</option>
          </select>
        </div>

        <div class="field">
          <label for="pinInput">Student Code / PIN (விரும்பினால்)</label>
          <input id="pinInput" type="text" maxlength="12" placeholder="உதா: SNL-06 (இல்லையெனில் காலியாக விடலாம்)" />
        </div>

        <div id="loginError" class="err-msg hide"></div>
        <button id="loginBtn" class="primary-btn" type="submit">உள்நுழைக (Open Student App)</button>
        <div class="note-foot">snltuition.in • AdSense-safe Student Portal</div>
      </form>
    </div>
  </section>

  <section id="appShell" class="shell hide">
    <header class="topbar">
      <div class="topbar-left">
        <img src="/logo.png" alt="Logo" />
        <div>
          <div class="topbar-title">ஸ்ரீ நாராயணி லட்சுமி டியூஷன் சென்டர்</div>
          <div class="topbar-sub">மாணவர்: <span id="hdrName"></span></div>
        </div>
      </div>
      <span class="batch-pill" id="hdrBatch"></span>
    </header>

    <main class="content">
      <div data-tab-panel="home">
        <div class="hero-banner">
          <span class="tag" id="noticeTag"></span>
          <div class="hero-title">வணக்கம், <span id="welcomeName"></span>!</div>
          <div class="hero-meta">இணைந்த எண்: <span id="welcomePhone"></span> • திண்டிவனம்</div>
        </div>

        <div class="card">
          <div class="notice-box">
            <div class="notice-title" id="noticeTitle"></div>
            <div class="notice-body" id="noticeBody"></div>
          </div>

          <a class="tile" href="/daily-cbt.html">
            <div>Daily Free CBT<small>6th–12th தினசரி பயிற்சித் தேர்வு</small></div>
            <span class="go">திறக்க →</span>
          </a>
          <a class="tile" href="/cbt.html">
            <div>Mock CBT (NEET / JEE / Board)<small>முழு நேர மாதிரித் தேர்வுகள்</small></div>
            <span class="go">திறக்க →</span>
          </a>
          <a class="tile" href="/paid-cbt.html">
            <div>Weekly Paid CBT<small>வாராந்திர சிறப்புத் தேர்வுகள்</small></div>
            <span class="go">திறக்க →</span>
          </a>
        </div>
      </div>

      <div data-tab-panel="cbt" class="hide">
        <div class="card">
          <h3>CBT Test Portal</h3>
          <a class="tile" href="/daily-cbt.html">
            <div>Daily Free Practice<small>தினசரி இலவச CBT</small></div>
            <span class="go">Start →</span>
          </a>
          <a class="tile" href="/cbt.html">
            <div>Full Mock Test<small>NEET / JEE / State Board</small></div>
            <span class="go">Start →</span>
          </a>
          <a class="tile" href="/paid-cbt.html">
            <div>Paid Test Series<small>சிறப்புத் தேர்வுத் தொடர்</small></div>
            <span class="go">Start →</span>
          </a>
        </div>
      </div>

      <div data-tab-panel="teams" class="hide">
        <div class="card">
          <h3>Saturday Star Board</h3>
          <div id="teamList"></div>
        </div>
      </div>

      <div data-tab-panel="profile" class="hide">
        <div class="card">
          <h3>Student Profile</h3>
          <div class="meta-row"><span>பெயர்</span><strong id="profName"></strong></div>
          <div class="meta-row"><span>மொபைல்</span><strong id="profPhone"></strong></div>
          <div class="meta-row"><span>வகுப்பு</span><strong id="profBatch"></strong></div>
          <div class="meta-row"><span>Code / PIN</span><strong id="profPin"></strong></div>
          <div class="meta-row"><span>Last Login</span><span id="profTime"></span></div>

          <button id="installBtn" class="install-btn hide" type="button">Install App (Home Screen)</button>
          <a class="tile" href="/">
            <div>Website Home (snltuition.in)<small>முழுத் தளத்தைப் பார்க்க</small></div>
            <span class="go">Visit →</span>
          </a>
          <button id="logoutBtn" class="danger-btn" type="button">Logout</button>
        </div>
      </div>
    </main>

    <nav class="bottom-nav">
      <button class="nav-btn active" data-tab-btn="home" type="button">Home</button>
      <button class="nav-btn" data-tab-btn="cbt" type="button">CBT</button>
      <button class="nav-btn" data-tab-btn="teams" type="button">Teams</button>
      <button class="nav-btn" data-tab-btn="profile" type="button">Profile</button>
    </nav>
  </section>

  <script>
    (function () {
      const SESSION_KEY = "snl_student_session_v2";
      const SHEET_WEBHOOK_URL = ""; // விருப்பப்பட்டால் Google Apps Script Web App URL இங்கே போடுங்க

      const NOTICE = {
        tag: "LIVE UPDATE",
        title: "6th–12th State Board & NEET/JEE CBT திறந்துள்ளது",
        body: "தினசரி பயிற்சி மற்றும் சனிக்கிழமை டீம் ஸ்டார் போர்டு அப்டேட்களை இங்கே பார்க்கலாம்."
      };

      const TEAMS = [
        { name: "ராயல் ராக்கெட்ஸ்", sub: "Royal Rockets • Team A", stars: 47 },
        { name: "சிகரங்கள்", sub: "Sikarangal • Team C", stars: 45 },
        { name: "ஈகிள் லீடர்ஸ்", sub: "Eagle Leaders • Team B", stars: 41 }
      ];

      let deferredInstallPrompt = null;

      window.addEventListener("beforeinstallprompt", function (e) {
        e.preventDefault();
        deferredInstallPrompt = e;
        const btn = document.getElementById("installBtn");
        if (btn) btn.classList.remove("hide");
      });

      function getSession() {
        try {
          return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
        } catch (err) {
          return null;
        }
      }

      function setSession(data) {
        try {
          localStorage.setItem(SESSION_KEY, JSON.stringify(data));
        } catch (err) {}
      }

      function clearSession() {
        try {
          localStorage.removeItem(SESSION_KEY);
        } catch (err) {}
      }

      function showError(msg) {
        const box = document.getElementById("loginError");
        if (!box) return;
        if (!msg) {
          box.classList.add("hide");
          box.textContent = "";
        } else {
          box.textContent = msg;
          box.classList.remove("hide");
        }
      }

      function renderTeams() {
        const box = document.getElementById("teamList");
        if (!box) return;
        box.innerHTML = TEAMS.map(function (t, i) {
          return (
            '<div class="team-card">' +
              '<div class="rank">#' + (i + 1) + '</div>' +
              '<div class="team-info">' +
                '<div class="team-name">' + t.name + '</div>' +
                '<div class="team-sub">' + t.sub + '</div>' +
              '</div>' +
              '<div class="star-pill">⭐ ' + t.stars + '</div>' +
            '</div>'
          );
        }).join("");
      }

      function switchTab(tabName) {
        document.querySelectorAll("[data-tab-panel]").forEach(function (el) {
          el.classList.toggle("hide", el.dataset.tabPanel !== tabName);
        });
        document.querySelectorAll("[data-tab-btn]").forEach(function (btn) {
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
        document.getElementById("welcomePhone").textContent = "+91 " + session.phone;

        document.getElementById("profName").textContent = session.name || "-";
        document.getElementById("profPhone").textContent = "+91 " + session.phone;
        document.getElementById("profBatch").textContent = session.batch;
        document.getElementById("profPin").textContent = session.pin || "Standard";
        document.getElementById("profTime").textContent = session.loginAt;

        renderTeams();
        switchTab("home");
      }

      const form = document.getElementById("loginForm");
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        showError("");

        const name = document.getElementById("nameInput").value.trim();
        const rawPhone = document.getElementById("phoneInput").value.replace(/\D/g, "");
        const phone = rawPhone.length > 10 ? rawPhone.slice(-10) : rawPhone;
        const batch = document.getElementById("batchInput").value;
        const pin = document.getElementById("pinInput").value.trim();

        if (!name) {
          showError("தயவுசெய்து மாணவர் பெயரை உள்ளிடவும்.");
          return;
        }
        if (phone.length !== 10) {
          showError("சரியான 10-இலக்க மொபைல் எண்ணை உள்ளிடவும்.");
          return;
        }

        const session = {
          name: name,
          phone: phone,
          batch: batch,
          pin: pin,
          loginAt: new Date().toLocaleString("ta-IN")
        };

        setSession(session);

        if (SHEET_WEBHOOK_URL) {
          fetch(SHEET_WEBHOOK_URL, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: session.name,
              phone: session.phone,
              batch: session.batch,
              pin: session.pin,
              loginAt: session.loginAt,
              iso: new Date().toISOString()
            })
          }).catch(function () {});
        }

        renderApp();
      });

      document.querySelectorAll("[data-tab-btn]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          switchTab(btn.dataset.tabBtn);
        });
      });

      document.getElementById("logoutBtn").addEventListener("click", function () {
        clearSession();
        renderApp();
      });

      document.getElementById("installBtn").addEventListener("click", async function () {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        document.getElementById("installBtn").classList.add("hide");
      });

      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("/app/sw.js").catch(function () {});
      }

      renderApp();
    })();
  </script>
</body>
</html>
