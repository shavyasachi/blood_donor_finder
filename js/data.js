// ─── BloodLink — Shared Data Store ───
// All mock data is defined here and shared across pages.

const BloodLinkData = {

  // Compatibility map: who can donate to whom
  compatibility: {
    "O−":  { donatesTo: ["O−","O+","A−","A+","B−","B+","AB−","AB+"], receivesFrom: ["O−"] },
    "O+":  { donatesTo: ["O+","A+","B+","AB+"],                      receivesFrom: ["O−","O+"] },
    "A−":  { donatesTo: ["A−","A+","AB−","AB+"],                     receivesFrom: ["O−","A−"] },
    "A+":  { donatesTo: ["A+","AB+"],                                 receivesFrom: ["O−","O+","A−","A+"] },
    "B−":  { donatesTo: ["B−","B+","AB−","AB+"],                     receivesFrom: ["O−","B−"] },
    "B+":  { donatesTo: ["B+","AB+"],                                 receivesFrom: ["O−","O+","B−","B+"] },
    "AB−": { donatesTo: ["AB−","AB+"],                                receivesFrom: ["O−","A−","B−","AB−"] },
    "AB+": { donatesTo: ["AB+"],                                      receivesFrom: ["O−","O+","A−","A+","B−","B+","AB−","AB+"] },
  },

  donors: [
    { id: 1, name: "Ankit Sharma",     blood: "O−", dist: 2.1,  avail: "available",   phone: "+91 98001 11234", city: "Raipur" },
    { id: 2, name: "Priya Deshpande",  blood: "A+", dist: 3.4,  avail: "available",   phone: "+91 97002 22345", city: "Raipur" },
    { id: 3, name: "Ravi Kumar",       blood: "O+", dist: 4.8,  avail: "on request",  phone: "+91 96003 33456", city: "Raipur" },
    { id: 4, name: "Sneha Patel",      blood: "B+", dist: 6.1,  avail: "available",   phone: "+91 95004 44567", city: "Raipur" },
    { id: 5, name: "Mohan Das",        blood: "AB+",dist: 7.2,  avail: "unavailable", phone: "+91 94005 55678", city: "Raipur" },
    { id: 6, name: "Kavita Iyer",      blood: "A−", dist: 8.9,  avail: "available",   phone: "+91 93006 66789", city: "Raipur" },
    { id: 7, name: "Deepak Singh",     blood: "B−", dist: 9.4,  avail: "on request",  phone: "+91 92007 77890", city: "Raipur" },
    { id: 8, name: "Sunita Rao",       blood: "O−", dist: 11.2, avail: "available",   phone: "+91 91008 88901", city: "Raipur" },
    { id: 9, name: "Amit Joshi",       blood: "AB−",dist: 12.7, avail: "on request",  phone: "+91 90009 99012", city: "Raipur" },
    { id:10, name: "Leela Nair",       blood: "O+", dist: 13.5, avail: "available",   phone: "+91 89010 10123", city: "Raipur" },
    { id:11, name: "Vikram Tiwari",    blood: "A+", dist: 14.1, avail: "unavailable", phone: "+91 88011 21234", city: "Raipur" },
    { id:12, name: "Pooja Mishra",     blood: "B+", dist: 14.9, avail: "available",   phone: "+91 87012 32345", city: "Raipur" },
  ],

  activeRequests: [
    { id: 1, blood: "O−", units: 2, urgency: "critical", hospital: "AIIMS Raipur",       time: "3:00 PM today",  status: "open" },
    { id: 2, blood: "A+", units: 1, urgency: "urgent",   hospital: "Ram Krishna Care",   time: "Tomorrow 10 AM", status: "open" },
    { id: 3, blood: "B+", units: 3, urgency: "routine",  hospital: "City Hospital",       time: "Apr 20, 2026",   status: "in-progress" },
  ],

  donationHistory: [
    { blood: "O+", hospital: "AIIMS Raipur",    date: "12 Jan 2026", status: "verified" },
    { blood: "O+", hospital: "Ram Krishna Care",date: "4 Sep 2025",  status: "verified" },
    { blood: "O+", hospital: "City Hospital",   date: "18 Mar 2025", status: "verified" },
    { blood: "O+", hospital: "Gupta Medical",   date: "2 Oct 2024",  status: "pending" },
  ],

  nearbyRequests: [
    { hospital: "AIIMS Raipur",    blood: "O−", dist: "2.1 km", urgency: "critical", time: "3:00 PM today"  },
    { hospital: "Ram Krishna Care",blood: "O+", dist: "5.4 km", urgency: "urgent",   time: "Tomorrow 10 AM" },
    { hospital: "City Hospital",   blood: "O+", dist: "8.1 km", urgency: "routine",  time: "Apr 20, 2026"   },
  ],

  bloodDist: [
    { type: "O+",  count: 3200, pct: 82 },
    { type: "A+",  count: 2800, pct: 72 },
    { type: "B+",  count: 2100, pct: 54 },
    { type: "AB+", count:  900, pct: 23 },
    { type: "O−",  count:  700, pct: 18 },
    { type: "A−",  count:  500, pct: 13 },
    { type: "B−",  count:  400, pct: 10 },
    { type: "AB−", count:  180, pct:  5 },
  ],

  shortages: [
    { type: "O−",  level: "critical", pct: 15 },
    { type: "AB−", level: "critical", pct: 22 },
    { type: "B−",  level: "low",      pct: 38 },
    { type: "A−",  level: "low",      pct: 45 },
    { type: "AB+", level: "moderate", pct: 62 },
  ],

  activityLog: [
    { text: "AIIMS Raipur sent urgent O− request", time: "2 min ago",  color: "var(--red)" },
    { text: "Donor Ankit Sharma responded to request #1", time: "5 min ago",  color: "var(--green)" },
    { text: "Ram Krishna Care fulfilled A+ request", time: "18 min ago", color: "var(--green)" },
    { text: "New donor registered: Deepika Verma (B+)", time: "34 min ago", color: "var(--blue)" },
    { text: "City Hospital created routine B+ request", time: "1 hr ago",   color: "var(--gray-400)" },
    { text: "Donor Vikram Tiwari updated status to unavailable", time: "2 hr ago",   color: "var(--amber)" },
    { text: "System sent 14 SMS alerts for O− shortage", time: "3 hr ago",   color: "var(--red)" },
    { text: "Gupta Medical fulfilled 2 units of O+ request", time: "4 hr ago",   color: "var(--green)" },
  ],

  topHospitals: [
    { name: "AIIMS Raipur",         requests: 124, fulfilled: 108, rate: "87%" },
    { name: "Ram Krishna Care Hosp",requests:  89, fulfilled:  71, rate: "80%" },
    { name: "City Hospital",         requests:  67, fulfilled:  59, rate: "88%" },
    { name: "Gupta Medical Centre",  requests:  54, fulfilled:  44, rate: "81%" },
    { name: "Balco Medical Centre",  requests:  41, fulfilled:  32, rate: "78%" },
  ],

  mapDonorPins: [
    // {x, y} are SVG coordinates within 340×220 viewBox, centered at 170,110
    { id:1,  x: 110, y:  70, avail: "available",   blood: "O−"  },
    { id:2,  x: 210, y:  80, avail: "available",   blood: "A+"  },
    { id:3,  x:  90, y: 130, avail: "on request",  blood: "O+"  },
    { id:4,  x: 240, y: 140, avail: "available",   blood: "B+"  },
    { id:5,  x: 150, y: 170, avail: "unavailable", blood: "AB+" },
    { id:6,  x: 270, y:  95, avail: "available",   blood: "A−"  },
    { id:7,  x:  70, y:  90, avail: "on request",  blood: "B−"  },
    { id:8,  x: 190, y: 175, avail: "available",   blood: "O−"  },
  ],
};
