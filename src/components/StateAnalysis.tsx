import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";
import { accidentsByState, yearlyTrend, severityDistribution } from "../data/accidentData";
import { SectionTitle } from "./SectionTitle";
import { MapPin, TrendingUp } from "lucide-react";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 text-xs shadow-xl">
        <div className="font-bold text-white mb-1">{label}</div>
        {payload.map((p: any, i: number) => (
          <div key={i} style={{ color: p.color || "#94a3b8" }}>
            {p.name}: <span className="font-semibold">{Number(p.value).toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const stateColors = [
  "#ef4444","#f97316","#f59e0b","#eab308","#84cc16",
  "#22c55e","#10b981","#14b8a6","#06b6d4","#3b82f6",
];

export const StateAnalysis: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Top states bar */}
      <div className="bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl p-6">
        <SectionTitle
          title="Top 10 States by Accident Count"
          subtitle="Total accidents 2016–2023"
          icon={<MapPin className="w-5 h-5" />}
        />
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={accidentsByState} layout="vertical" margin={{ top: 0, right: 40, left: 30, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
            <XAxis type="number" tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} tick={{ fill: "#64748b", fontSize: 10 }} />
            <YAxis type="category" dataKey="state" tick={{ fill: "#94a3b8", fontSize: 12, fontWeight: 600 }} width={30} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="count" name="Accidents" radius={[0, 6, 6, 0]}>
              {accidentsByState.map((_, i) => (
                <Cell key={i} fill={stateColors[i % stateColors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        {/* State cards */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mt-4">
          {accidentsByState.map((s, i) => (
            <div key={s.state}
              className="p-2 bg-slate-700/50 rounded-lg border border-slate-600/40 text-center hover:border-blue-500/40 transition-colors">
              <div className="text-base font-bold" style={{ color: stateColors[i] }}>{s.state}</div>
              <div className="text-xs text-slate-300 truncate">{s.name}</div>
              <div className="text-xs text-slate-400">{(s.count / 1000).toFixed(0)}K</div>
            </div>
          ))}
        </div>
      </div>

      {/* Yearly trend */}
      <div className="bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl p-6">
        <SectionTitle
          title="Year-over-Year Accident Trend"
          subtitle="Annual accident volume and severity-2+ incidents (2016–2023)"
          icon={<TrendingUp className="w-5 h-5" />}
        />
        <div className="mb-3 flex flex-wrap gap-4 text-xs text-slate-400">
          <span>📈 Overall trend: <span className="text-green-400 font-semibold">+231% from 2016 to 2022</span></span>
          <span>📉 2020 drop: <span className="text-blue-400 font-semibold">COVID-19 lockdowns</span></span>
          <span>⚠️ 2023: <span className="text-amber-400 font-semibold">Partial year data</span></span>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={yearlyTrend} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="year" tick={{ fill: "#64748b", fontSize: 11 }} />
            <YAxis tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} tick={{ fill: "#64748b", fontSize: 10 }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11, color: "#94a3b8" }} />
            <Line
              type="monotone"
              dataKey="count"
              name="Total Accidents"
              stroke="#6366f1"
              strokeWidth={3}
              dot={{ fill: "#6366f1", r: 5 }}
              activeDot={{ r: 7 }}
            />
            <Line
              type="monotone"
              dataKey="severity2Plus"
              name="Severity 2+ Accidents"
              stroke="#f97316"
              strokeWidth={2.5}
              strokeDasharray="6 3"
              dot={{ fill: "#f97316", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Severity distribution */}
      <div className="bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl p-6">
        <SectionTitle
          title="Overall Severity Distribution"
          subtitle="Scale: 1 (minor impact on traffic) → 4 (significant long-term impact)"
          icon={<TrendingUp className="w-5 h-5" />}
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {severityDistribution.map((item) => (
            <div
              key={item.severity}
              className="p-5 rounded-2xl border text-center"
              style={{
                background: `${item.color}15`,
                borderColor: `${item.color}40`,
              }}
            >
              <div className="text-3xl font-black mb-1" style={{ color: item.color }}>
                {item.percentage}%
              </div>
              <div className="text-sm font-bold text-white mb-1">{item.label}</div>
              <div className="text-xs text-slate-400">{item.count.toLocaleString()}</div>
              <div className="mt-3 w-full bg-slate-700 rounded-full h-2">
                <div
                  className="h-2 rounded-full"
                  style={{ width: `${item.percentage}%`, background: item.color }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg text-green-300">
            <strong>Severity 1–2:</strong> Minor to moderate traffic impact. Typically resolved within a few hours.
          </div>
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-300">
            <strong>Severity 3–4:</strong> Serious to critical impact. Long-term road closures and major injuries.
          </div>
        </div>
      </div>
    </div>
  );
};
