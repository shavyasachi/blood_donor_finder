// ─── BloodLink — Shared App Utilities ───

// Toast notification
function showToast(msg, type = "default") {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.className = "show";
  if (type === "success") t.style.background = "var(--green-dark)";
  else if (type === "error") t.style.background = "var(--red-dark)";
  else t.style.background = "var(--gray-800)";
  clearTimeout(t._timer);
  t._timer = setTimeout(() => { t.className = ""; }, 3000);
}

// Modal helpers
function openModal(id) {
  document.getElementById(id).classList.add("open");
}
function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}
function closeModalOutside(e, id) {
  if (e.target.id === id) closeModal(id);
}

// Format distance
function fmtDist(km) {
  return km < 1 ? (km * 1000).toFixed(0) + " m" : km.toFixed(1) + " km";
}

// Availability badge HTML
function availBadge(avail) {
  const map = {
    "available":   ["badge-green", "Available"],
    "on request":  ["badge-amber", "On Request"],
    "unavailable": ["badge-gray",  "Unavailable"],
  };
  const [cls, label] = map[avail] || ["badge-gray", avail];
  return `<span class="badge ${cls}">${label}</span>`;
}

// Urgency badge HTML
function urgencyBadge(urgency) {
  const map = {
    "critical": ["badge-red",   "Critical"],
    "urgent":   ["badge-amber", "Urgent"],
    "routine":  ["badge-blue",  "Routine"],
  };
  const [cls, label] = map[urgency] || ["badge-gray", urgency];
  return `<span class="badge ${cls}">${label}</span>`;
}

// Initials from name
function initials(name) {
  return name.split(" ").map(w => w[0]).slice(0,2).join("").toUpperCase();
}
