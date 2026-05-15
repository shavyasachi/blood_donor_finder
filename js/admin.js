// ─── BloodLink — Admin Dashboard Logic ───

// ── Blood type distribution bar chart ──
function renderBloodDistChart() {
  const el = document.getElementById("blood-dist-chart");
  if (!el) return;

  const max = Math.max(...BloodLinkData.bloodDist.map(d => d.pct));

  el.innerHTML = BloodLinkData.bloodDist.map(d => `
    <div class="bar-row">
      <div class="bar-label">${d.type}</div>
      <div class="bar-track">
        <div class="bar-fill" style="width:${(d.pct / max * 100).toFixed(1)}%">
          <span>${d.count.toLocaleString()}</span>
        </div>
      </div>
      <div style="font-size:11px;color:var(--gray-400);width:36px;text-align:right;">${d.pct}%</div>
    </div>
  `).join("");
}

// ── Activity log ──
function renderActivityLog() {
  const el = document.getElementById("activity-log");
  if (!el) return;

  el.innerHTML = BloodLinkData.activityLog.map(a => `
    <div class="activity-item">
      <div class="act-dot" style="background:${a.color}"></div>
      <div class="act-text">${a.text}</div>
      <div class="act-time">${a.time}</div>
    </div>
  `).join("");
}

// ── Shortage list ──
function renderShortages() {
  const el = document.getElementById("shortage-list");
  if (!el) return;

  el.innerHTML = BloodLinkData.shortages.map(s => {
    const color = s.level === "critical" ? "var(--red)" : s.level === "low" ? "var(--amber)" : "var(--blue)";
    const badgeCls = s.level === "critical" ? "badge-red" : s.level === "low" ? "badge-amber" : "badge-blue";
    return `
      <div class="shortage-item">
        <div class="shortage-blood">${s.type}</div>
        <div class="shortage-bar-track">
          <div class="shortage-bar-fill" style="width:${s.pct}%;background:${color}"></div>
        </div>
        <div style="margin-right:6px;">
          <span class="badge ${badgeCls}" style="font-size:10px;">${s.level}</span>
        </div>
        <div class="shortage-label">${s.pct}% stock</div>
      </div>
    `;
  }).join("");
}

// ── Hospital table ──
function renderHospitalTable() {
  const table = document.getElementById("hospital-table");
  if (!table) return;

  table.innerHTML = `
    <thead>
      <tr>
        <th>Hospital</th>
        <th style="text-align:right;">Requests</th>
        <th style="text-align:right;">Fulfilled</th>
        <th style="text-align:right;">Rate</th>
      </tr>
    </thead>
    <tbody>
      ${BloodLinkData.topHospitals.map(h => `
        <tr>
          <td>${h.name}</td>
          <td style="text-align:right;color:var(--gray-600);">${h.requests}</td>
          <td style="text-align:right;color:var(--gray-600);">${h.fulfilled}</td>
          <td style="text-align:right;">
            <span class="badge ${parseInt(h.rate) >= 85 ? 'badge-green' : 'badge-amber'}">${h.rate}</span>
          </td>
        </tr>
      `).join("")}
    </tbody>
  `;
}

// ── Export report ──
function exportReport() {
  const lines = [
    "BloodLink — Admin Report",
    `Generated: ${new Date().toLocaleString()}`,
    "",
    "=== BLOOD TYPE DISTRIBUTION ===",
    ...BloodLinkData.bloodDist.map(d => `${d.type}: ${d.count.toLocaleString()} donors (${d.pct}%)`),
    "",
    "=== SHORTAGE ALERTS ===",
    ...BloodLinkData.shortages.map(s => `${s.type}: ${s.pct}% stock — ${s.level.toUpperCase()}`),
    "",
    "=== TOP HOSPITALS ===",
    ...BloodLinkData.topHospitals.map(h => `${h.name}: ${h.requests} requests, ${h.rate} fulfilled`),
  ];

  const blob = new Blob([lines.join("\n")], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "bloodlink-report.txt";
  a.click();
  showToast("Report exported successfully!", "success");
}

// ── Init ──
document.addEventListener("DOMContentLoaded", () => {
  renderBloodDistChart();
  renderActivityLog();
  renderShortages();
  renderHospitalTable();
});
