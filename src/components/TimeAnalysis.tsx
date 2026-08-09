import React, { useState } from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from "recharts";
import { accidentsByHour, accidentsByDay, accidentsByMonth } from "../data/accidentData";
import { SectionTitle } from "./SectionTitle";
import { Clock } from "lucide-react";

type Tab = "hour" | "day" | "month";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 text-xs shadow-xl">
        <div className="font-bold text-white mb-1">{label}</div>
        {payload.map((p: any, i: number) => (
          <div key={i} className="text-slate-300">
            {p.name}: <span style={{ color: p.color }} className="font-semibold">
              {Number(p.value).toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export const TimeAnalysis: React.FC = () => {
  const [tab, setTab] = useState<Tab>("hour");

  const peakHour = accidentsByHour.reduce((a, b) => a.count > b.count ? a : b);
  const peakDay  = accidentsByDay.reduce((a, b) => a.count > b.count ? a : b);
  const peakMonth = accidentsByMonth.reduce((a, b) => a.count > b.count ? a : b);

  return (
    <div className="bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl p-6">
      <SectionTitle
        title="Temporal Accident Patterns"
        subtitle="Distribution of accidents across hours, days, and months"
        icon={<Clock className="w-5 h-5" />}
      />

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {(["hour", "day", "month"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              tab === t
                ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                : "bg-slate-700 text-slate-400 hover:text-white hover:bg-slate-600"
            }`}
          >
            By {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Hour chart */}
      {tab === "hour" && (
        <>
          <div className="mb-3 flex items-center gap-4 text-xs text-slate-400">
            <span>Peak: <span className="text-orange-400 font-semibold">{peakHour.hour}</span> ({peakHour.count.toLocaleString()} accidents)</span>
            <span className="hidden sm:block">|</span>
            <span className="hidden sm:block">Morning rush: 7–9 AM &nbsp;|&nbsp; Evening rush: 4–6 PM</span>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={accidentsByHour} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="hourGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#f97316" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="hour" tick={{ fill: "#64748b", fontSize: 10 }} interval={2} />
              <YAxis tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} tick={{ fill: "#64748b", fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine x="5 PM" stroke="#ef4444" strokeDasharray="4 4" label={{ value: "Peak", fill: "#ef4444", fontSize: 10 }} />
              <ReferenceLine x="8 AM" stroke="#f59e0b" strokeDasharray="4 4" label={{ value: "AM Rush", fill: "#f59e0b", fontSize: 10 }} />
              <Area
                type="monotone"
                dataKey="count"
                name="Accidents"
                stroke="#f97316"
                strokeWidth={2.5}
                fill="url(#hourGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </>
      )}

      {/* Day chart */}
      {tab === "day" && (
        <>
          <div className="mb-3 text-xs text-slate-400">
            Peak: <span className="text-orange-400 font-semibold">{peakDay.day}</span> ({peakDay.count.toLocaleString()} accidents)
            &nbsp;|&nbsp; Weekends see 30–40% fewer accidents
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={accidentsByDay} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 11 }} />
              <YAxis tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} tick={{ fill: "#64748b", fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" name="Accidents" radius={[6, 6, 0, 0]}>
                {accidentsByDay.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={entry.weekend ? "#6366f1" : "#3b82f6"}
                    opacity={entry.weekend ? 0.7 : 1}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-2 text-xs">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-blue-500 inline-block" /> Weekday</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-indigo-500 inline-block" /> Weekend</span>
          </div>
        </>
      )}

      {/* Month chart */}
      {tab === "month" && (
        <>
          <div className="mb-3 text-xs text-slate-400">
            Peak month: <span className="text-orange-400 font-semibold">{peakMonth.month}</span> ({peakMonth.count.toLocaleString()} accidents)
            &nbsp;|&nbsp; Winter months show higher accident rates
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={accidentsByMonth} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="monthGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} />
              <YAxis tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} tick={{ fill: "#64748b", fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" name="Accidents" fill="url(#monthGrad)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </>
      )}
    </div>
  );
};
