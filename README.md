# BloodLink — Blood Donor Finder
### College Project Prototype | Frontend Web Application

---

## Project Overview

BloodLink is a GPS-powered blood donor finder that connects hospitals with
nearby compatible donors in real time. Built as a multi-page frontend prototype
for college presentation.

---

## Features

### Hospital Portal (`pages/hospital.html`)
- View nearby donors filtered by blood type, distance & availability
- GPS map visualization showing donor locations
- Send urgent alerts to all compatible donors
- Create and manage blood requests with urgency levels
- Contact individual donors with one click

### Donor Portal (`pages/donor.html`)
- Register profile with blood type, GPS location & availability
- Interactive blood type selector with full compatibility chart
- View nearby hospital blood requests and respond instantly
- Track full donation history with verification status
- Set availability (available now / weekends / on request / unavailable)

### Admin Dashboard (`pages/admin.html`)
- System-wide metrics: total donors, hospitals, fulfilment rate
- Blood type distribution bar chart
- Real-time shortage alerts by blood type
- Live activity log
- Top hospitals by request volume & fulfilment rate
- Export text report

---

## Project Structure

```
bloodlink/
├── index.html              ← Landing page
├── pages/
│   ├── hospital.html       ← Hospital portal
│   ├── donor.html          ← Donor portal
│   └── admin.html          ← Admin dashboard
├── css/
│   ├── style.css           ← Shared styles & design system
│   ├── landing.css         ← Landing page styles
│   └── portal.css          ← Portal-specific styles
└── js/
    ├── data.js             ← All mock data (donors, requests, etc.)
    ├── app.js              ← Shared utilities (toast, modal helpers)
    ├── hospital.js         ← Hospital portal logic
    ├── donor.js            ← Donor portal logic
    └── admin.js            ← Admin dashboard logic
```

---

## How to Run

No server or installation required. Simply open `index.html` in any browser.

**Option 1 — Direct open:**
Double-click `index.html` in your file manager.

**Option 2 — VS Code Live Server:**
1. Install the "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"

**Option 3 — Python server:**
```bash
cd bloodlink/
python -m http.server 8000
# Then open http://localhost:8000
```

---

## Technologies Used

- **HTML5** — Semantic markup
- **CSS3** — Custom design system, CSS variables, animations, responsive grid
- **Vanilla JavaScript** — No frameworks, no dependencies
- **SVG** — GPS map visualization

---

## Key Design Decisions

1. **No backend required** — All data is in `js/data.js` as a shared data store,
   making it easy to run anywhere and easy for professors to review the code.

2. **Modular JS** — Each page has its own JS file; shared utilities live in `app.js`.

3. **Blood type compatibility engine** — The `BloodLinkData.compatibility` map
   in `data.js` encodes all 8 blood type donation rules correctly.

4. **GPS simulation** — Real GPS coordinates for Raipur, CG are used. In a
   production app, `navigator.geolocation.getCurrentPosition()` would replace
   the static values.

---

## Team / Author

Project for: [Your Subject / Course Name]
Submitted to: [Professor's Name]
Date: April 2026
