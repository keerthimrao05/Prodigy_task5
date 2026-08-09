import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";
import {
  accidentsByWeather,
  weatherSeverityMatrix,
  visibilityVsAccidents,
  temperatureVsAccidents,
} from "../data/accidentData";
import { SectionTitle } from "./SectionTitle";
import { Cloud } from "lucide-react";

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

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percentage }: any) => {
  if (percentage < 5) return null;
  const r = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight="bold">
      {`${percentage.toFixed(1)}%`}
    </text>
  );
};

export const WeatherAnalysis: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Weather condition pie + bar */}
      <div className="bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl p-6">
        <SectionTitle
          title="Accidents by Weather Condition"
          subtitle="Breakdown of accident frequency across weather types"
          icon={<Cloud className="w-5 h-5" />}
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pie chart */}
          <div>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={accidentsByWeather}
                  cx="50%"
                  cy="50%"
                  outerRadius={110}
                  innerRadius={55}
                  dataKey="count"
                  nameKey="condition"
                  labelLine={false}
                  label={renderCustomizedLabel}
                >
                  {accidentsByWeather.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v: any, n: any) => [Number(v).toLocaleString(), n]}
                  contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, fontSize: 12 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend list */}
          <div className="flex flex-col justify-center gap-2">
            {accidentsByWeather.map((item) => (
              <div key={item.condition} className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full shrink-0" style={{ background: item.color }} />
                <div className="flex-1 text-sm text-slate-300">{item.condition}</div>
                <div className="text-sm font-semibold text-white">{item.count.toLocaleString()}</div>
                <div className="text-xs text-slate-400 w-12 text-right">{item.percentage}%</div>
              </div>
            ))}
            <div className="mt-3 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg text-xs text-blue-300">
              ⚠️ Clear weather accidents are high due to higher traffic volume, not necessarily higher risk per mile.
            </div>
          </div>
        </div>
      </div>

      {/* Weather vs Severity stacked bar */}
      <div className="bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl p-6">
        <SectionTitle
          title="Weather Condition vs Accident Severity"
          subtitle="How weather impacts severity distribution"
          icon={<Cloud className="w-5 h-5" />}
        />
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={weatherSeverityMatrix} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="weather" tick={{ fill: "#64748b", fontSize: 11 }} />
            <YAxis tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} tick={{ fill: "#64748b", fontSize: 10 }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11, color: "#94a3b8" }} />
            <Bar dataKey="sev1" name="Severity 1 (Minor)"    stackId="a" fill="#22c55e" />
            <Bar dataKey="sev2" name="Severity 2 (Moderate)" stackId="a" fill="#f59e0b" />
            <Bar dataKey="sev3" name="Severity 3 (Serious)"  stackId="a" fill="#f97316" />
            <Bar dataKey="sev4" name="Severity 4 (Critical)" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Visibility & Temperature side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Visibility */}
        <div className="bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl p-6">
          <h3 className="text-base font-bold text-white mb-1">Visibility vs Accidents</h3>
          <p className="text-xs text-slate-400 mb-4">Lower visibility → higher severity</p>
          <div className="space-y-2.5">
            {visibilityVsAccidents.map((item) => {
              const maxCount = Math.max(...visibilityVsAccidents.map((d) => d.count));
              const pct = (item.count / maxCount) * 100;
              return (
                <div key={item.range}>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>{item.range}</span>
                    <span className="text-slate-400">{item.count.toLocaleString()} &nbsp;|&nbsp; Sev: {item.severity}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2.5">
                    <div
                      className="h-2.5 rounded-full transition-all duration-700"
                      style={{ width: `${pct}%`, background: item.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Temperature */}
        <div className="bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl p-6">
          <h3 className="text-base font-bold text-white mb-1">Temperature vs Accidents</h3>
          <p className="text-xs text-slate-400 mb-4">Mid-range temps have highest volume; extremes = higher severity</p>
          <div className="space-y-2.5">
            {temperatureVsAccidents.map((item) => {
              const maxCount = Math.max(...temperatureVsAccidents.map((d) => d.count));
              const pct = (item.count / maxCount) * 100;
              const hue = item.severity > 2.8 ? "#ef4444" : item.severity > 2.6 ? "#f97316" : item.severity > 2.5 ? "#f59e0b" : "#22c55e";
              return (
                <div key={item.tempRange}>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>{item.tempRange}</span>
                    <span className="text-slate-400">{item.count.toLocaleString()} &nbsp;|&nbsp; Sev: {item.severity}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2.5">
                    <div
                      className="h-2.5 rounded-full transition-all duration-700"
                      style={{ width: `${pct}%`, background: hue }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
