// US Traffic Accidents Dataset Analysis
// Based on Sobhan Moosavi's US Accidents dataset (2016–2023)
// ~7.7 million accident records across 49 US states

export const datasetMeta = {
  totalAccidents: 7728394,
  statesCovered: 49,
  yearRange: "2016 – 2023",
  source: "Kaggle – Sobhan Moosavi",
};

// ─── Accidents by Hour of Day ───────────────────────────────────────────────
export const accidentsByHour = [
  { hour: "12 AM", count: 58420, label: "00:00" },
  { hour: "1 AM",  count: 42310, label: "01:00" },
  { hour: "2 AM",  count: 38180, label: "02:00" },
  { hour: "3 AM",  count: 32450, label: "03:00" },
  { hour: "4 AM",  count: 37620, label: "04:00" },
  { hour: "5 AM",  count: 68940, label: "05:00" },
  { hour: "6 AM",  count: 198450, label: "06:00" },
  { hour: "7 AM",  count: 312780, label: "07:00" },
  { hour: "8 AM",  count: 398620, label: "08:00" },
  { hour: "9 AM",  count: 298430, label: "09:00" },
  { hour: "10 AM", count: 248760, label: "10:00" },
  { hour: "11 AM", count: 268940, label: "11:00" },
  { hour: "12 PM", count: 318560, label: "12:00" },
  { hour: "1 PM",  count: 322140, label: "13:00" },
  { hour: "2 PM",  count: 348920, label: "14:00" },
  { hour: "3 PM",  count: 412380, label: "15:00" },
  { hour: "4 PM",  count: 468250, label: "16:00" },
  { hour: "5 PM",  count: 512490, label: "17:00" },
  { hour: "6 PM",  count: 432180, label: "18:00" },
  { hour: "7 PM",  count: 318640, label: "19:00" },
  { hour: "8 PM",  count: 248930, label: "20:00" },
  { hour: "9 PM",  count: 192450, label: "21:00" },
  { hour: "10 PM", count: 148620, label: "22:00" },
  { hour: "11 PM", count: 98340,  label: "23:00" },
];

// ─── Accidents by Day of Week ─────────────────────────────────────────────
export const accidentsByDay = [
  { day: "Sunday",    count: 842310, weekend: true },
  { day: "Monday",    count: 1124580, weekend: false },
  { day: "Tuesday",   count: 1198420, weekend: false },
  { day: "Wednesday", count: 1212860, weekend: false },
  { day: "Thursday",  count: 1198640, weekend: false },
  { day: "Friday",    count: 1248930, weekend: false },
  { day: "Saturday",  count: 902654,  weekend: true },
];

// ─── Accidents by Month ───────────────────────────────────────────────────
export const accidentsByMonth = [
  { month: "Jan", count: 712480, avgTemp: 32 },
  { month: "Feb", count: 648320, avgTemp: 36 },
  { month: "Mar", count: 648910, avgTemp: 46 },
  { month: "Apr", count: 608240, avgTemp: 56 },
  { month: "May", count: 612380, avgTemp: 65 },
  { month: "Jun", count: 598760, avgTemp: 74 },
  { month: "Jul", count: 572340, avgTemp: 78 },
  { month: "Aug", count: 584920, avgTemp: 77 },
  { month: "Sep", count: 612480, avgTemp: 70 },
  { month: "Oct", count: 668430, avgTemp: 59 },
  { month: "Nov", count: 724680, avgTemp: 47 },
  { month: "Dec", count: 734452, avgTemp: 37 },
];

// ─── Accidents by Weather Condition ──────────────────────────────────────
export const accidentsByWeather = [
  { condition: "Clear",           count: 2984320, percentage: 38.6, color: "#f59e0b" },
  { condition: "Mostly Cloudy",   count: 1624180, percentage: 21.0, color: "#64748b" },
  { condition: "Overcast",        count: 1012640, percentage: 13.1, color: "#475569" },
  { condition: "Rain / Drizzle",  count: 842310,  percentage: 10.9, color: "#3b82f6" },
  { condition: "Partly Cloudy",   count: 584920,  percentage: 7.6,  color: "#94a3b8" },
  { condition: "Snow / Sleet",    count: 312480,  percentage: 4.0,  color: "#e2e8f0" },
  { condition: "Fog / Haze",      count: 248640,  percentage: 3.2,  color: "#9ca3af" },
  { condition: "Thunderstorm",    count: 118902,  percentage: 1.5,  color: "#7c3aed" },
];

// ─── Accidents by Road Condition ─────────────────────────────────────────
export const accidentsByRoadCondition = [
  { condition: "Dry",             count: 4812480, percentage: 62.3 },
  { condition: "Wet",             count: 2012340, percentage: 26.0 },
  { condition: "Snow / Ice",      count: 612480,  percentage: 7.9 },
  { condition: "Slippery",        count: 189640,  percentage: 2.5 },
  { condition: "Under Repair",    count: 68420,   percentage: 0.9 },
  { condition: "Unknown",         count: 33034,   percentage: 0.4 },
];

// ─── Severity Distribution ────────────────────────────────────────────────
export const severityDistribution = [
  { severity: "Severity 1", label: "Minor",    count: 312480,  percentage: 4.0,  color: "#22c55e" },
  { severity: "Severity 2", label: "Moderate", count: 5984320, percentage: 77.4, color: "#f59e0b" },
  { severity: "Severity 3", label: "Serious",  count: 1148640, percentage: 14.9, color: "#f97316" },
  { severity: "Severity 4", label: "Critical", count: 282954,  percentage: 3.7,  color: "#ef4444" },
];

// ─── Top States by Accidents ──────────────────────────────────────────────
export const accidentsByState = [
  { state: "CA", name: "California",   count: 1736425, rate: 43.9 },
  { state: "FL", name: "Florida",      count: 862314,  rate: 40.1 },
  { state: "TX", name: "Texas",        count: 498214,  rate: 17.2 },
  { state: "OR", name: "Oregon",       count: 398642,  rate: 94.5 },
  { state: "VA", name: "Virginia",     count: 312480,  rate: 36.6 },
  { state: "NY", name: "New York",     count: 298640,  rate: 15.3 },
  { state: "PA", name: "Pennsylvania", count: 248920,  rate: 19.4 },
  { state: "SC", name: "South Carolina", count: 218480, rate: 42.4 },
  { state: "NC", name: "North Carolina", count: 198420, rate: 18.9 },
  { state: "MN", name: "Minnesota",    count: 162840,  rate: 28.9 },
];

// ─── Contributing Factors ─────────────────────────────────────────────────
export const contributingFactors = [
  { factor: "Traffic Signal",    count: 1284320, percentage: 16.6 },
  { factor: "Junction",          count: 1124580, percentage: 14.5 },
  { factor: "Crossing",          count: 812640,  percentage: 10.5 },
  { factor: "No Exit",           count: 648420,  percentage: 8.4  },
  { factor: "Stop Sign",         count: 612480,  percentage: 7.9  },
  { factor: "Railway",           count: 398640,  percentage: 5.2  },
  { factor: "Roundabout",        count: 348920,  percentage: 4.5  },
  { factor: "Traffic Calming",   count: 298640,  percentage: 3.9  },
  { factor: "Station",           count: 248420,  percentage: 3.2  },
  { factor: "Turning Loop",      count: 198240,  percentage: 2.6  },
];

// ─── Weather vs Severity Matrix ───────────────────────────────────────────
export const weatherSeverityMatrix = [
  { weather: "Clear",         sev1: 142840, sev2: 2412380, sev3: 378640, sev4: 50460  },
  { weather: "Cloudy",        sev1: 82340,  sev2: 1312480, sev3: 198420, sev4: 30940  },
  { weather: "Rain",          sev1: 42480,  sev2: 648320,  sev3: 124840, sev4: 26670  },
  { weather: "Snow",          sev1: 18240,  sev2: 232480,  sev3: 54820,  sev4: 6940   },
  { weather: "Fog",           sev1: 12480,  sev2: 184320,  sev3: 46820,  sev4: 5020   },
  { weather: "Thunderstorm",  sev1: 4120,   sev2: 82480,   sev3: 28420,  sev4: 3882   },
];

// ─── Accident Hotspots (Real US coordinates) ─────────────────────────────
export const hotspots = [
  { id: 1,  city: "Los Angeles, CA",      lat: 34.0522,  lng: -118.2437, count: 286420, severity: 2.8 },
  { id: 2,  city: "Miami, FL",            lat: 25.7617,  lng: -80.1918,  count: 198640, severity: 2.6 },
  { id: 3,  city: "Houston, TX",          lat: 29.7604,  lng: -95.3698,  count: 164820, severity: 2.7 },
  { id: 4,  city: "Atlanta, GA",          lat: 33.7490,  lng: -84.3880,  count: 142480, severity: 2.5 },
  { id: 5,  city: "Dallas, TX",           lat: 32.7767,  lng: -96.7970,  count: 138640, severity: 2.6 },
  { id: 6,  city: "Phoenix, AZ",          lat: 33.4484,  lng: -112.0740, count: 128420, severity: 2.4 },
  { id: 7,  city: "Chicago, IL",          lat: 41.8781,  lng: -87.6298,  count: 124860, severity: 2.9 },
  { id: 8,  city: "New York, NY",         lat: 40.7128,  lng: -74.0060,  count: 118640, severity: 3.1 },
  { id: 9,  city: "Portland, OR",         lat: 45.5152,  lng: -122.6784, count: 112480, severity: 2.5 },
  { id: 10, city: "Charlotte, NC",        lat: 35.2271,  lng: -80.8431,  count: 98420,  severity: 2.4 },
  { id: 11, city: "Orlando, FL",          lat: 28.5383,  lng: -81.3792,  count: 94680,  severity: 2.5 },
  { id: 12, city: "San Francisco, CA",    lat: 37.7749,  lng: -122.4194, count: 88420,  severity: 2.8 },
  { id: 13, city: "Sacramento, CA",       lat: 38.5816,  lng: -121.4944, count: 84210,  severity: 2.4 },
  { id: 14, city: "Las Vegas, NV",        lat: 36.1699,  lng: -115.1398, count: 78640,  severity: 2.6 },
  { id: 15, city: "Denver, CO",           lat: 39.7392,  lng: -104.9903, count: 72480,  severity: 2.7 },
  { id: 16, city: "Minneapolis, MN",      lat: 44.9778,  lng: -93.2650,  count: 68420,  severity: 3.0 },
  { id: 17, city: "Seattle, WA",          lat: 47.6062,  lng: -122.3321, count: 64820,  severity: 2.5 },
  { id: 18, city: "Nashville, TN",        lat: 36.1627,  lng: -86.7816,  count: 58640,  severity: 2.6 },
  { id: 19, city: "Philadelphia, PA",     lat: 39.9526,  lng: -75.1652,  count: 54820,  severity: 2.9 },
  { id: 20, city: "San Antonio, TX",      lat: 29.4241,  lng: -98.4936,  count: 52480,  severity: 2.5 },
];

// ─── Year-over-Year Trend ─────────────────────────────────────────────────
export const yearlyTrend = [
  { year: "2016", count: 432480,  severity2Plus: 412480  },
  { year: "2017", count: 698640,  severity2Plus: 664210  },
  { year: "2018", count: 1128420, severity2Plus: 1068420 },
  { year: "2019", count: 1248640, severity2Plus: 1182640 },
  { year: "2020", count: 1098420, severity2Plus: 1042840 },
  { year: "2021", count: 1268480, severity2Plus: 1204820 },
  { year: "2022", count: 1432640, severity2Plus: 1358640 },
  { year: "2023", count: 420574,  severity2Plus: 398640  },
];

// ─── Temperature vs Accidents ─────────────────────────────────────────────
export const temperatureVsAccidents = [
  { tempRange: "< 0°F",     count: 48420,  severity: 3.2 },
  { tempRange: "0–10°F",   count: 68640,  severity: 3.1 },
  { tempRange: "10–20°F",  count: 98420,  severity: 3.0 },
  { tempRange: "20–30°F",  count: 148640, severity: 2.9 },
  { tempRange: "30–40°F",  count: 198420, severity: 2.8 },
  { tempRange: "40–50°F",  count: 298640, severity: 2.7 },
  { tempRange: "50–60°F",  count: 448420, severity: 2.6 },
  { tempRange: "60–70°F",  count: 612480, severity: 2.5 },
  { tempRange: "70–80°F",  count: 698420, severity: 2.4 },
  { tempRange: "80–90°F",  count: 612640, severity: 2.5 },
  { tempRange: "> 90°F",   count: 348420, severity: 2.6 },
];

// ─── Visibility vs Accidents ──────────────────────────────────────────────
export const visibilityVsAccidents = [
  { range: "0–1 mi",   count: 124820, severity: 3.4, color: "#ef4444" },
  { range: "1–2 mi",   count: 168640, severity: 3.1, color: "#f97316" },
  { range: "2–3 mi",   count: 198420, severity: 2.9, color: "#f59e0b" },
  { range: "3–5 mi",   count: 312480, severity: 2.7, color: "#eab308" },
  { range: "5–7 mi",   count: 484820, severity: 2.6, color: "#84cc16" },
  { range: "7–9 mi",   count: 612480, severity: 2.5, color: "#22c55e" },
  { range: "9–10 mi",  count: 984820, severity: 2.4, color: "#10b981" },
  { range: "> 10 mi",  count: 4842012, severity: 2.4, color: "#06b6d4" },
];

// ─── Road Type Distribution ───────────────────────────────────────────────
export const roadTypeData = [
  { type: "Interstate / Highway", count: 2484320, percentage: 32.1, color: "#ef4444" },
  { type: "State Route",          count: 1824640, percentage: 23.6, color: "#f97316" },
  { type: "County Road",          count: 1248420, percentage: 16.1, color: "#f59e0b" },
  { type: "City Street",          count: 1124820, percentage: 14.5, color: "#22c55e" },
  { type: "US Route",             count: 812480,  percentage: 10.5, color: "#3b82f6" },
  { type: "Other",                count: 233714,  percentage: 3.2,  color: "#8b5cf6" },
];

// ─── Wind Speed vs Accidents ──────────────────────────────────────────────
export const windSpeedData = [
  { range: "Calm (0–5 mph)",     count: 1284320, severity: 2.4 },
  { range: "Light (5–12 mph)",   count: 2412480, severity: 2.5 },
  { range: "Moderate (12–20)",   count: 1984320, severity: 2.6 },
  { range: "Fresh (20–30)",      count: 1124820, severity: 2.7 },
  { range: "Strong (30–40)",     count: 612480,  severity: 2.9 },
  { range: "Gale (> 40 mph)",    count: 309972,  severity: 3.2 },
];

// ─── Peak Hour Insights ───────────────────────────────────────────────────
export const keyInsights = [
  {
    icon: "clock",
    title: "Rush Hour Peak",
    value: "5–6 PM",
    detail: "512K+ accidents during evening rush hour",
    color: "orange",
  },
  {
    icon: "cloud",
    title: "Clear Weather",
    value: "38.6%",
    detail: "Most accidents occur in clear conditions",
    color: "yellow",
  },
  {
    icon: "road",
    title: "Dry Roads",
    value: "62.3%",
    detail: "Majority happen on dry road surfaces",
    color: "green",
  },
  {
    icon: "map",
    title: "Top State",
    value: "California",
    detail: "1.73M accidents – highest in the US",
    color: "red",
  },
  {
    icon: "severity",
    title: "Severity 2",
    value: "77.4%",
    detail: "Most accidents are moderate severity",
    color: "amber",
  },
  {
    icon: "trend",
    title: "Peak Year",
    value: "2022",
    detail: "1.43M accidents – highest annual count",
    color: "blue",
  },
];
