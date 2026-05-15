// ─── BloodLink — Hospital Portal Logic ───

let selectedDonor = null;

// ── Render donor list ──
function renderDonors(donors) {
  const list = document.getElementById("donor-list");
  const countEl = document.getElementById("count-label");
  if (countEl) countEl.textContent = donors.length;

  if (donors.length === 0) {
    list.innerHTML = `<div style="text-align:center;padding:28px;color:var(--gray-400);font-size:14px;">No donors match your filters.</div>`;
    return;
  }

  list.innerHTML = donors.map(d => `
    <div class="donor-item">
      <div class="blood-badge">${d.blood}</div>
      <div class="donor-info">
        <div class="donor-name">${d.name}</div>
        <div class="donor-meta">
          <span class="status-dot ${d.avail === 'available' ? 'dot-green' : d.avail === 'on request' ? 'dot-amber' : 'dot-red'}"></span>
          ${d.avail} &nbsp;·&nbsp; ${d.phone}
        </div>
      </div>
      <span class="donor-dist">${fmtDist(d.dist)}</span>
      <button class="btn-outline" onclick="openContactModal(${d.id})" style="margin-left:6px;">Contact</button>
    </div>
  `).join("");
}

// ── Filter donors ──
function applyFilters() {
  const blood  = document.getElementById("filter-blood").value;
  const radius = parseFloat(document.getElementById("filter-radius").value);
  const avail  = document.getElementById("filter-avail").value;

  let filtered = BloodLinkData.donors.filter(d => {
    if (blood  && d.blood !== blood)           return false;
    if (d.dist > radius)                       return false;
    if (avail  && d.avail !== avail)           return false;
    return true;
  });

  const metricEl = document.getElementById("metric-count");
  if (metricEl) metricEl.innerHTML = `${filtered.length} <span class="unit">within ${radius >= 999 ? 'any' : radius + ' km'}</span>`;

  renderDonors(filtered);
  renderMapPins(filtered);
}

// ── Render map SVG pins ──
function renderMapPins(activeDonors) {
  const svg = document.getElementById("map-svg");
  if (!svg) return;

  // Keep hospital pin + ring, remove old donor pins
  const existing = svg.querySelectorAll(".donor-pin");
  existing.forEach(el => el.remove());

  const activeIds = new Set(activeDonors.map(d => d.id));

  BloodLinkData.mapDonorPins.forEach(pin => {
    const donor = BloodLinkData.donors.find(d => d.id === pin.id);
    if (!donor) return;

    const isActive = activeIds.has(pin.id);
    const fill = pin.avail === "available" ? "#639922" : pin.avail === "on request" ? "#BA7517" : "#888780";
    const opacity = isActive ? 1 : 0.25;

    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("class", "donor-pin");
    g.setAttribute("opacity", opacity);

    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", pin.x);
    circle.setAttribute("cy", pin.y);
    circle.setAttribute("r", 6);
    circle.setAttribute("fill", fill);

    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("x", pin.x);
    label.setAttribute("y", pin.y - 9);
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("font-size", "8");
    label.setAttribute("fill", "#2C2C2A");
    label.setAttribute("font-weight", "600");
    label.textContent = pin.blood;

    g.appendChild(circle);
    g.appendChild(label);
    svg.appendChild(g);
  });
}

// ── Render active requests ──
function renderRequests() {
  const list = document.getElementById("requests-list");
  if (!list) return;

  list.innerHTML = BloodLinkData.activeRequests.map(r => `
    <div class="request-item">
      <div class="request-top">
        <div class="blood-badge" style="width:32px;height:32px;font-size:11px;">${r.blood}</div>
        <span class="request-title">${r.hospital}</span>
        ${urgencyBadge(r.urgency)}
      </div>
      <div class="request-meta">${r.units} unit${r.units > 1 ? 's' : ''} needed &nbsp;·&nbsp; ${r.time}</div>
    </div>
  `).join("");
}

// ── Send urgent alert ──
function sendAlert() {
  showToast("⚡ Alert sent to all O− donors nearby!", "success");
  const btn = document.querySelector(".alert-banner .btn-danger");
  if (btn) { btn.textContent = "Sent ✓"; btn.disabled = true; btn.style.opacity = "0.6"; }
}

function dismissAlert() {
  const a = document.getElementById("urgent-alert");
  if (a) { a.style.opacity = "0"; setTimeout(() => a.remove(), 300); }
}

// ── Contact donor modal ──
function openContactModal(donorId) {
  selectedDonor = BloodLinkData.donors.find(d => d.id === donorId);
  if (!selectedDonor) return;

  const info = document.getElementById("contact-info");
  info.innerHTML = `
    <div style="display:flex;align-items:center;gap:14px;padding:16px;background:var(--gray-50);border-radius:var(--radius-md);margin-bottom:16px;">
      <div class="blood-badge" style="width:52px;height:52px;font-size:14px;">${selectedDonor.blood}</div>
      <div>
        <div style="font-size:16px;font-weight:700;color:var(--gray-800);">${selectedDonor.name}</div>
        <div style="font-size:13px;color:var(--gray-400);margin-top:2px;">${selectedDonor.phone}</div>
        <div style="margin-top:6px;">${availBadge(selectedDonor.avail)}</div>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:13px;">
      <div><span style="color:var(--gray-400);">Blood type:</span> <strong>${selectedDonor.blood}</strong></div>
      <div><span style="color:var(--gray-400);">Distance:</span> <strong>${fmtDist(selectedDonor.dist)}</strong></div>
      <div><span style="color:var(--gray-400);">City:</span> <strong>${selectedDonor.city}</strong></div>
      <div><span style="color:var(--gray-400);">Status:</span> <strong>${selectedDonor.avail}</strong></div>
    </div>
  `;
  openModal("contact-modal");
}

function confirmContact() {
  closeModal("contact-modal");
  showToast(`Request sent to ${selectedDonor ? selectedDonor.name : 'donor'}!`, "success");
}

// ── Submit new request ──
function submitRequest() {
  const blood   = document.getElementById("req-blood").value;
  const units   = document.getElementById("req-units").value;
  const urgency = document.getElementById("req-urgency").value;

  // Add to requests list
  BloodLinkData.activeRequests.unshift({
    id: Date.now(), blood, units: parseInt(units),
    urgency: urgency.split("—")[0].trim().toLowerCase().replace(" ", ""),
    hospital: "AIIMS Raipur", time: "Just now", status: "open"
  });

  closeModal("request-modal");
  renderRequests();
  showToast(`Blood request for ${blood} sent to nearby donors!`, "success");
}

// ── Set today's date in request form ──
function setDefaultDate() {
  const d = document.getElementById("req-date");
  if (d) d.valueAsDate = new Date();
}

// ── Init ──
document.addEventListener("DOMContentLoaded", () => {
  renderDonors(BloodLinkData.donors);
  renderRequests();
  renderMapPins(BloodLinkData.donors);
  setDefaultDate();
});
