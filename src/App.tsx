import React, { useState } from "react";
import {
  AlertTriangle,
  Clock,
  Cloud,
  Navigation,
  MapPin,
  TrendingUp,
  Database,
  ExternalLink,
  ChevronRight,
  BarChart2,
} from "lucide-react";
import { StatCard } from "./components/StatCard";
import { TimeAnalysis } from "./components/TimeAnalysis";
import { WeatherAnalysis } from "./components/WeatherAnalysis";
import { RoadAnalysis } from "./components/RoadAnalysis";
import { StateAnalysis } from "./components/StateAnalysis";
import { HotspotMap } from "./components/HotspotMap";
import { keyInsights, datasetMeta } from "./data/accidentData";

type Section = "overview" | "time" | "weather" | "road" | "state";

const navItems: { id: Section; label: string; icon: React.ReactNode }[] = [
  { id: "overview", label: "Overview",     icon: <BarChart2 className="w-4 h-4" /> },
  { id: "time",     label: "Time Patterns", icon: <Clock className="w-4 h-4" /> },
  { id: "weather",  label: "Weather",       icon: <Cloud className="w-4 h-4" /> },
  { id: "road",     label: "Road Conditions", icon: <Navigation className="w-4 h-4" /> },
  { id: "state",    label: "Geographic",    icon: <MapPin className="w-4 h-4" /> },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>("overview");

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* ── Header ──────────────────────────────────────────────── */}
      <header className="relative overflow-hidden border-b border-slate-800">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(/images/hero-bg.jpg)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-900/60" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-red-500/20 border border-red-500/30 rounded-2xl">
                <AlertTriangle className="w-7 h-7 text-red-400" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                  US Traffic Accident Analytics
                </h1>
                <p className="text-slate-400 text-sm mt-0.5">
                  Comprehensive analysis of {datasetMeta.totalAccidents.toLocaleString()} accident records · {datasetMeta.yearRange}
                </p>
              </div>
            </div>
            <div className="sm:ml-auto flex items-center gap-3">
              <a
                href="https://www.kaggle.com/datasets/sobhanmoosavi/us-accidents"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-blue-600/20 border border-blue-500/30 rounded-lg text-blue-400 text-sm hover:bg-blue-600/30 transition-colors"
              >
                <Database className="w-4 h-4" />
                Dataset
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Dataset badges */}
          <div className="flex flex-wrap gap-2 mt-5">
            {[
              { label: "7.7M+ Accidents", color: "bg-red-500/20 text-red-300 border-red-500/30" },
              { label: "49 US States",    color: "bg-blue-500/20 text-blue-300 border-blue-500/30" },
              { label: "2016 – 2023",     color: "bg-purple-500/20 text-purple-300 border-purple-500/30" },
              { label: "47 Attributes",   color: "bg-green-500/20 text-green-300 border-green-500/30" },
              { label: "Moosavi et al.",  color: "bg-amber-500/20 text-amber-300 border-amber-500/30" },
            ].map((b) => (
              <span key={b.label} className={`px-3 py-1 rounded-full text-xs font-medium border ${b.color}`}>
                {b.label}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* ── Navigation ──────────────────────────────────────────── */}
      <nav className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur border-b border-slate-800 shadow-lg shadow-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-none">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  activeSection === item.id
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/25"
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ── Main content ─────────────────────────────────────────── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">

        {/* ── OVERVIEW ─────────────────────────────────────────── */}
        {activeSection === "overview" && (
          <div className="space-y-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>Dashboard</span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-slate-300">Overview</span>
            </div>

            {/* Key stat cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {keyInsights.map((insight) => (
                <StatCard key={insight.title} {...insight} />
              ))}
            </div>

            {/* Hotspot Map */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-red-400" />
                <h2 className="text-xl font-bold text-white">Accident Hotspot Map</h2>
              </div>
              <HotspotMap />
            </div>

            {/* Quick-view charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Dataset overview */}
              <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6">
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  <Database className="w-4 h-4 text-blue-400" />
                  Dataset Overview
                </h3>
                <div className="space-y-3">
                  {[
                    { label: "Total Accident Records",   value: "7,728,394",  color: "text-red-400" },
                    { label: "States Covered",           value: "49 / 50",    color: "text-blue-400" },
                    { label: "Data Collection Period",   value: "Feb 2016 – Dec 2023", color: "text-purple-400" },
                    { label: "Data Attributes",          value: "47 columns", color: "text-green-400" },
                    { label: "Data Providers",           value: "MapQuest, Bing Maps APIs", color: "text-amber-400" },
                    { label: "Primary Source",           value: "Moosavi et al. (OSU)", color: "text-cyan-400" },
                    { label: "Most Common Severity",     value: "Severity 2 (77.4%)", color: "text-orange-400" },
                    { label: "Peak Accident Year",       value: "2022 (1.43M)", color: "text-yellow-400" },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between items-center py-2 border-b border-slate-700/50">
                      <span className="text-sm text-slate-400">{row.label}</span>
                      <span className={`text-sm font-semibold ${row.color}`}>{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key findings */}
              <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6">
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  Key Findings & Insights
                </h3>
                <div className="space-y-3">
                  {[
                    {
                      icon: "🕔",
                      title: "Rush Hour is Deadlier",
                      desc: "5–6 PM sees the highest accident volume (512K+). Evening fatigue + traffic density = peak risk.",
                      color: "border-orange-500/30 bg-orange-500/5",
                    },
                    {
                      icon: "☀️",
                      title: "Clear Weather ≠ Safe",
                      desc: "38.6% of accidents occur in clear conditions due to overconfidence and higher traffic volume.",
                      color: "border-yellow-500/30 bg-yellow-500/5",
                    },
                    {
                      icon: "🛣️",
                      title: "Dry Roads, High Volume",
                      desc: "62% happen on dry roads. Wet/icy roads have far fewer accidents but 2–3× higher severity.",
                      color: "border-green-500/30 bg-green-500/5",
                    },
                    {
                      icon: "🚦",
                      title: "Traffic Signals Top Risk Factor",
                      desc: "16.6% of accidents involve traffic signals — intersections remain the #1 hotspot.",
                      color: "border-red-500/30 bg-red-500/5",
                    },
                    {
                      icon: "🌫️",
                      title: "Low Visibility = High Severity",
                      desc: "Accidents in 0–1 mile visibility average Severity 3.4, the highest of any visibility band.",
                      color: "border-blue-500/30 bg-blue-500/5",
                    },
                    {
                      icon: "📅",
                      title: "COVID-19 Impact",
                      desc: "2020 saw a 12% drop in accidents, likely due to pandemic-related traffic reductions.",
                      color: "border-purple-500/30 bg-purple-500/5",
                    },
                  ].map((f) => (
                    <div key={f.title} className={`p-3 rounded-xl border ${f.color} flex gap-3 items-start`}>
                      <span className="text-lg shrink-0">{f.icon}</span>
                      <div>
                        <div className="text-sm font-semibold text-white">{f.title}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{f.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA to explore sections */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {navItems.slice(1).map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className="flex items-center gap-3 p-4 bg-slate-800/60 border border-slate-700 rounded-xl hover:border-blue-500/50 hover:bg-slate-800 transition-all group text-left"
                >
                  <span className="text-blue-400 group-hover:scale-110 transition-transform">{item.icon}</span>
                  <div>
                    <div className="text-sm font-semibold text-white">{item.label}</div>
                    <div className="text-xs text-slate-400">Explore →</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── TIME PATTERNS ────────────────────────────────────── */}
        {activeSection === "time" && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>Dashboard</span><ChevronRight className="w-3 h-3" /><span className="text-slate-300">Time Patterns</span>
            </div>
            <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl text-sm text-blue-300">
              <strong>Analysis:</strong> Accident timing reveals two major patterns — a sharp morning rush (7–9 AM) and a broader, higher-volume evening rush (4–7 PM). Weekdays see 30–40% more accidents than weekends. Winter months (Nov–Jan) have the highest monthly counts.
            </div>
            <TimeAnalysis />
          </div>
        )}

        {/* ── WEATHER ──────────────────────────────────────────── */}
        {activeSection === "weather" && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>Dashboard</span><ChevronRight className="w-3 h-3" /><span className="text-slate-300">Weather Analysis</span>
            </div>
            <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl text-sm text-amber-300">
              <strong>Analysis:</strong> While clear weather has the highest absolute accident count (38.6%), adverse conditions like fog, snow, and thunderstorms dramatically increase per-accident severity. Low visibility (0–1 mi) correlates with an average severity of 3.4/4.
            </div>
            <WeatherAnalysis />
          </div>
        )}

        {/* ── ROAD CONDITIONS ──────────────────────────────────── */}
        {activeSection === "road" && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>Dashboard</span><ChevronRight className="w-3 h-3" /><span className="text-slate-300">Road Conditions</span>
            </div>
            <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-sm text-green-300">
              <strong>Analysis:</strong> Dry roads account for 62% of accidents, but wet/icy surfaces carry significantly higher severity ratings. Traffic signals, junctions, and crossings are the top infrastructure-related contributing factors to accidents.
            </div>
            <RoadAnalysis />
          </div>
        )}

        {/* ── GEOGRAPHIC ───────────────────────────────────────── */}
        {activeSection === "state" && (
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>Dashboard</span><ChevronRight className="w-3 h-3" /><span className="text-slate-300">Geographic Analysis</span>
            </div>
            <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl text-sm text-purple-300">
              <strong>Analysis:</strong> California leads with 1.73M accidents (22.4% of total), driven by its massive population and extensive freeway network. The 2016–2022 trend shows a 231% increase in reported accidents, partly due to improved data collection. COVID-19 caused a notable 2020 dip.
            </div>
            <HotspotMap />
            <StateAnalysis />
          </div>
        )}
      </main>

      {/* ── Footer ───────────────────────────────────────────────── */}
      <footer className="mt-12 border-t border-slate-800 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            Dataset: <a href="https://www.kaggle.com/datasets/sobhanmoosavi/us-accidents" target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">US Accidents (2016–2023)</a> by Sobhan Moosavi · Kaggle
          </div>
          <div className="text-center">
            Moosavi et al., "A Countrywide Traffic Accident Dataset", 2019 · CC BY-NC-SA 4.0
          </div>
          <div>
            Visualized with React + Recharts
          </div>
        </div>
      </footer>
    </div>
  );
}
