const DATA = [
  { id:1, name:"HTML Fundamentals",    desc:"Build webpage structure using semantic HTML5 elements.", subject:"Web Dev",     week:"Week 1", status:"completed" },
  { id:2, name:"CSS Styling & Layout", desc:"Apply flexbox and grid to create responsive designs.",   subject:"Web Dev",     week:"Week 2", status:"completed" },
  { id:3, name:"JavaScript Basics",    desc:"Learn variables, functions and DOM manipulation.",       subject:"Programming", week:"Week 3", status:"completed" },
  { id:4, name:"Responsive Design",    desc:"Use media queries so your app works on all screens.",    subject:"Web Dev",     week:"Week 4", status:"pending"   },
  { id:5, name:"React Fundamentals",   desc:"Understand components, props and state in React.",       subject:"Framework",   week:"Week 5", status:"pending"   },
  { id:6, name:"Local Storage",        desc:"Save data in the browser without a backend.",            subject:"Programming", week:"Week 6", status:"pending"   },
  { id:7, name:"API Integration",      desc:"Fetch data from REST APIs using fetch().",               subject:"Advanced",    week:"Week 7", status:"pending"   },
  { id:8, name:"Capstone Project",     desc:"Build a complete front-end app as your final project.",  subject:"Project",     week:"Week 8", status:"pending"   },
];

let activities = JSON.parse(localStorage.getItem("sat")) || DATA;
let filter = "all";
let toastTimer;

function save() { localStorage.setItem("sat", JSON.stringify(activities)); }

function stats() {
  const total = activities.length;
  const done  = activities.filter(a => a.status === "completed").length;
  return { total, done, pending: total - done, pct: total ? Math.round(done / total * 100) : 0 };
}

function toggle(id) {
  const a  = activities.find(x => x.id === id);
  a.status = a.status === "completed" ? "pending" : "completed";
  save(); renderAll();
  toast(a.status === "completed" ? "✅ Marked as completed!" : "↩ Marked as pending");
}

function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2500);
}

function renderHome() {
  const { total, done, pending, pct } = stats();
  document.getElementById("home-stats").innerHTML = `
    <div class="stat-box"><div class="num blue">${total}</div><div class="lbl">Total</div></div>
    <div class="stat-box"><div class="num green">${done}</div><div class="lbl">Completed</div></div>
    <div class="stat-box"><div class="num orange">${pending}</div><div class="lbl">Pending</div></div>
    <div class="stat-box"><div class="num blue">${pct}%</div><div class="lbl">Progress</div></div>`;
  document.getElementById("home-recent").innerHTML = activities.slice(0, 5).map(a => `
    <div class="card ${a.status}">
      <div><div class="card-title">${a.name}</div><div class="card-desc">${a.desc}</div></div>
      <span class="badge ${a.status}">${a.status}</span>
    </div>`).join("");
}

function renderActivities() {
  const list = activities.filter(a => filter === "all" || a.status === filter);
  document.getElementById("act-list").innerHTML = list.length === 0
    ? `<p style="text-align:center;color:#aaa;padding:40px">No activities found.</p>`
    : list.map(a => `
    <div class="card ${a.status}" id="card-${a.id}">
      <div>
        <div class="card-title">${a.name}</div>
        <div class="card-desc">${a.desc}</div>
        <div class="card-week">📅 ${a.week} &nbsp;|&nbsp; ${a.subject}</div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
        <span class="badge ${a.status}">${a.status}</span>
        <button class="btn-toggle ${a.status === "completed" ? "mark-pending" : "mark-done"}"
          onclick="toggle(${a.id})">
          ${a.status === "completed" ? "↩ Undo" : "✓ Done"}
        </button>
      </div>
    </div>`).join("");
}

function renderProgress() {
  const { done, total, pct } = stats();
  document.getElementById("pg-frac").innerHTML = `${done}<span>/${total}</span>`;
  document.getElementById("pg-bar").style.width = pct + "%";
  document.getElementById("pg-pct").textContent = pct + "%";
  const map = {};
  activities.forEach(a => {
    if (!map[a.subject]) map[a.subject] = { total: 0, done: 0 };
    map[a.subject].total++;
    if (a.status === "completed") map[a.subject].done++;
  });
  document.getElementById("pg-subjects").innerHTML = Object.entries(map).map(([name, v]) => {
    const p = v.total ? Math.round(v.done / v.total * 100) : 0;
    return `<div class="subj-row">
      <div class="subj-name">${name}</div>
      <div class="subj-count">${v.done}/${v.total}</div>
      <div class="subj-track"><div class="subj-fill" style="width:${p}%"></div></div>
      <div class="subj-pct">${p}%</div>
    </div>`;
  }).join("");
}

function renderAll() { renderHome(); renderActivities(); renderProgress(); }

function showPage(id, btn) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.querySelectorAll("nav button").forEach(b => b.classList.remove("active"));
  document.getElementById("page-" + id).classList.add("active");
  btn.classList.add("active");
}

function setFilter(f, btn) {
  filter = f;
  document.querySelectorAll(".f-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderActivities();
}

renderAll();