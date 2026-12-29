// Sample classes (intentionally out of order)
const classes = [
  { time: "13:00", subject: "Database Systems", room: "Lab 3", instructor: "Dr. Patel" },
  { time: "09:00", subject: "Web Development", room: "Room 204", instructor: "Prof. Sharma" },
  { time: "15:15", subject: "Algorithms", room: "Room 101", instructor: "Dr. Khan" },
  { time: "10:30", subject: "Operating Systems", room: "Room 305", instructor: "Prof. Mehta" }
];

function showScreen(screenName) {
  const homeScreen = document.getElementById("screen-home");
  const timetableScreen = document.getElementById("screen-timetable");
  const tabHome = document.getElementById("tab-home");
  const tabTimetable = document.getElementById("tab-timetable");

  if (screenName === "timetable") {
    homeScreen.hidden = true;
    timetableScreen.hidden = false;
    tabHome.removeAttribute("aria-current");
    tabTimetable.setAttribute("aria-current", "page");
  } else {
    // default to home
    homeScreen.hidden = false;
    timetableScreen.hidden = true;
    tabTimetable.removeAttribute("aria-current");
    tabHome.setAttribute("aria-current", "page");
    screenName = "home";
  }

  // Update history so Back button works
  const state = { screen: screenName };
  const url = screenName === "home" ? "#home" : "#timetable";
  if (history.state && history.state.screen === screenName) {
    history.replaceState(state, "", url);
  } else {
    history.pushState(state, "", url);
  }
}

function renderTimetable() {
  const list = document.getElementById("timetable-list");
  list.innerHTML = "";

  // Sort by time (HH:MM). Malformed times sort last.
  const sorted = [...classes].sort((a, b) => {
    const ta = parseTime(a.time);
    const tb = parseTime(b.time);
    if (ta === null && tb === null) return 0;
    if (ta === null) return 1;
    if (tb === null) return -1;
    return ta - tb;
  });

  sorted.forEach((cls) => {
    const li = document.createElement("li");
    const timeStr = cls.time || "—";
    li.innerHTML = `
      <div class="time">${escapeHtml(timeStr)}</div>
      <div class="subject">${escapeHtml(cls.subject || "Untitled")}</div>
      <div class="meta">${escapeHtml(cls.room || "")} · ${escapeHtml(cls.instructor || "")}</div>
    `;
    list.appendChild(li);
  });
}

function parseTime(t) {
  if (!t || typeof t !== "string") return null;
  const m = t.match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return null;
  const h = parseInt(m[1], 10);
  const min = parseInt(m[2], 10);
  if (h > 23 || min > 59) return null;
  return h * 60 + min;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Handle browser Back / Forward
window.addEventListener("popstate", (e) => {
  const screen = (e.state && e.state.screen) || "home";
  // Update UI without pushing new history
  const homeScreen = document.getElementById("screen-home");
  const timetableScreen = document.getElementById("screen-timetable");
  const tabHome = document.getElementById("tab-home");
  const tabTimetable = document.getElementById("tab-timetable");

  if (screen === "timetable") {
    homeScreen.hidden = true;
    timetableScreen.hidden = false;
    tabHome.removeAttribute("aria-current");
    tabTimetable.setAttribute("aria-current", "page");
  } else {
    homeScreen.hidden = false;
    timetableScreen.hidden = true;
    tabTimetable.removeAttribute("aria-current");
    tabHome.setAttribute("aria-current", "page");
  }
});

// Init on load
document.addEventListener("DOMContentLoaded", () => {
  renderTimetable();

  // Respect initial hash or state
  let initial = "home";
  if (location.hash === "#timetable") {
    initial = "timetable";
  } else if (history.state && history.state.screen) {
    initial = history.state.screen;
  }

  // Set initial UI + history (replace so first entry is clean)
  const homeScreen = document.getElementById("screen-home");
  const timetableScreen = document.getElementById("screen-timetable");
  const tabHome = document.getElementById("tab-home");
  const tabTimetable = document.getElementById("tab-timetable");

  if (initial === "timetable") {
    homeScreen.hidden = true;
    timetableScreen.hidden = false;
    tabHome.removeAttribute("aria-current");
    tabTimetable.setAttribute("aria-current", "page");
  } else {
    homeScreen.hidden = false;
    timetableScreen.hidden = true;
    tabTimetable.removeAttribute("aria-current");
    tabHome.setAttribute("aria-current", "page");
  }
  history.replaceState({ screen: initial }, "", initial === "home" ? "#home" : "#timetable");
});
