// ─── BloodLink — Donor Portal Logic ───

let selectedBloodType = "O+";
let selectedAvailability = "Available now";

const bloodTypes = ["O−","O+","A+","A−","B+","B−","AB+","AB−"];

// ── Blood type grid ──
function renderBloodTypeGrid() {
  const grid = document.getElementById("blood-type-grid");
  if (!grid) return;

  grid.innerHTML = bloodTypes.map(bt => `
    <div class="blood-cell ${bt === selectedBloodType ? 'selected' : ''}"
         onclick="selectBloodType('${bt}')">
      <div class="bt-label">${bt}</div>
      <div class="bt-sub">${bt.includes('+') ? 'Positive' : 'Negative'}</div>
    </div>
  `).join("");

  renderCompatInfo();
}

function selectBloodType(bt) {
  selectedBloodType = bt;
  renderBloodTypeGrid();
  showToast(`Blood type updated to ${bt}`, "success");
}

function renderCompatInfo() {
  const el = document.getElementById("compat-info");
  if (!el) return;
  const compat = BloodLinkData.compatibility[selectedBloodType];
  if (!compat) return;

  el.innerHTML = `
    <strong style="display:block;margin-bottom:4px;color:var(--blue);">
      ${selectedBloodType} Compatibility
    </strong>
    <span style="color:var(--blue);">
      Can donate to: <strong>${compat.donatesTo.join(", ")}</strong><br/>
      Can receive from: <strong>${compat.receivesFrom.join(", ")}</strong>
    </span>
  `;
}

// ── Donation history ──
function renderDonationHistory() {
  const el = document.getElementById("donation-history");
  if (!el) return;

  if (BloodLinkData.donationHistory.length === 0) {
    el.innerHTML = `<div style="text-align:center;padding:20px;color:var(--gray-400);font-size:13px;">No donations yet.</div>`;
    return;
  }

  el.innerHTML = BloodLinkData.donationHistory.map(h => `
    <div class="history-item">
      <div class="hist-blood">${h.blood}</div>
      <div class="hist-info">
        <div class="hist-hospital">${h.hospital}</div>
        <div class="hist-date">${h.date}</div>
      </div>
      <span class="badge ${h.status === 'verified' ? 'badge-green' : 'badge-amber'}">${h.status}</span>
    </div>
  `).join("");
}

// ── Nearby requests ──
function renderNearbyRequests() {
  const el = document.getElementById("nearby-requests");
  if (!el) return;

  el.innerHTML = BloodLinkData.nearbyRequests.map(r => `
    <div class="nearby-item">
      <div class="nearby-top">
        <span class="nearby-hospital">${r.hospital}</span>
        ${urgencyBadge(r.urgency)}
      </div>
      <div class="nearby-meta">
        Blood type: <strong>${r.blood}</strong> &nbsp;·&nbsp;
        Distance: <strong>${r.dist}</strong> &nbsp;·&nbsp;
        Needed by: <strong>${r.time}</strong>
      </div>
      <button class="btn-danger" style="font-size:12px;padding:6px 14px;"
              onclick="respondToHospital('${r.hospital}', '${r.blood}')">
        Respond
      </button>
    </div>
  `).join("");
}

// ── Respond to request ──
function respondToRequest() {
  showToast("Response sent to AIIMS Raipur! They will contact you shortly.", "success");
}

function respondToHospital(hospital, blood) {
  showToast(`Response sent to ${hospital} for ${blood} donation!`, "success");
}

// ── Save profile ──
function saveProfile() {
  const name  = document.getElementById("d-name").value.trim();
  const phone = document.getElementById("d-phone").value.trim();
  const email = document.getElementById("d-email").value.trim();

  if (!name || !phone || !email) {
    showToast("Please fill in all required fields.", "error");
    return;
  }
  showToast("Profile saved! You are now visible to nearby hospitals.", "success");
}

// ── Availability modal ──
const availOptions = [
  { label: "Available now",      sub: "Hospitals can contact you immediately",   dot: "dot-green" },
  { label: "On weekends",        sub: "Available Saturday & Sunday",             dot: "dot-amber" },
  { label: "On request only",    sub: "You'll decide case by case",              dot: "dot-amber" },
  { label: "Not available",      sub: "Hidden from hospital searches",           dot: "dot-red"   },
];

function toggleAvailability() {
  const opts = document.getElementById("avail-options");
  if (!opts) return;

  opts.innerHTML = availOptions.map((o, i) => `
    <div class="avail-option ${o.label === selectedAvailability ? 'selected' : ''}"
         onclick="pickAvailability(${i})">
      <span class="status-dot ${o.dot}" style="width:9px;height:9px;flex-shrink:0;"></span>
      <div>
        <div class="avail-option-label">${o.label}</div>
        <div class="avail-option-sub">${o.sub}</div>
      </div>
    </div>
  `).join("");

  openModal("avail-modal");
}

function pickAvailability(idx) {
  selectedAvailability = availOptions[idx].label;
  const opts = document.querySelectorAll(".avail-option");
  opts.forEach((el, i) => el.classList.toggle("selected", i === idx));
}

function saveAvailability() {
  closeModal("avail-modal");
  const display = document.getElementById("avail-display");
  const opt = availOptions.find(o => o.label === selectedAvailability);
  if (display && opt) {
    display.innerHTML = `<span class="status-dot ${opt.dot}"></span>${selectedAvailability}`;
  }

  const sel = document.getElementById("d-avail");
  if (sel) {
    for (let opt of sel.options) {
      if (opt.text.toLowerCase().includes(selectedAvailability.toLowerCase().split(" ")[0])) {
        sel.value = opt.value; break;
      }
    }
  }

  showToast(`Availability set to: ${selectedAvailability}`, "success");
}

// ── Init ──
document.addEventListener("DOMContentLoaded", () => {
  renderBloodTypeGrid();
  renderDonationHistory();
  renderNearbyRequests();
});
