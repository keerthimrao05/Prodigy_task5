import React from "react";
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import {
  accidentsByRoadCondition,
  contributingFactors,
  roadTypeData,
  windSpeedData,
} from "../data/accidentData";
import { SectionTitle } from "./SectionTitle";
import { Navigation } from "lucide-react";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 text-xs shadow-xl">
        <div className="font-bold text-white mb-1">{label}</div>
        {payload.map((p: any, i: number) => (
          <div key={i} style={{ color: p.color || "#94a3b8" }}>
            {p.name}: <span className="font-semibold">{typeof p.value === "number" ? p.value.toLocaleString() : p.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const radarData = contributingFactors.slice(0, 8).map((f) => ({
  factor: f.factor.length > 14 ? f.factor.slice(0, 12) + "…" : f.factor,
  fullFactor: f.factor,
  count: f.count,
  percentage: f.percentage,
}));

export const RoadAnalysis: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Road conditions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl p-6">
          <SectionTitle
            title="Road Surface Conditions"
            subtitle="Surface state at time of accident"
            icon={<Navigation className="w-5 h-5" />}
          />
          <div className="space-y-3">
            {accidentsByRoadCondition.map((item, i) => {
              const colors = ["#3b82f6", "#f97316", "#e2e8f0", "#f59e0b", "#ef4444", "#64748b"];
              return (
                <div key={item.condition}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-slate-300">{item.condition}</span>
                    <span className="text-slate-400 text-xs">{item.count.toLocaleString()} ({item.percentage}%)</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-3">
                    <div
                      className="h-3 rounded-full flex items-center justify-end pr-2 text-[9px] font-bold text-white transition-all duration-700"
                      style={{ width: `${item.percentage}%`, background: colors[i], minWidth: item.percentage > 5 ? "auto" : "2rem" }}
                    >
                      {item.percentage > 10 ? `${item.percentage}%` : ""}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg text-xs text-amber-300">
            🔍 While dry roads account for 62% of accidents, wet/icy roads have 2–3× higher severity rates per accident.
          </div>
        </div>

        {/* Road types */}
        <div className="bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl p-6">
          <SectionTitle
            title="Accidents by Road Type"
            subtitle="Highway vs city road distribution"
            icon={<Navigation className="w-5 h-5" />}
          />
          <div className="space-y-3">
            {roadTypeData.map((item) => (
              <div key={item.type}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-slate-300">{item.type}</span>
                  <span className="text-slate-400 text-xs">{item.count.toLocaleString()} ({item.percentage}%)</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-3">
                  <div
                    className="h-3 rounded-full transition-all duration-700"
                    style={{ width: `${item.percentage}%`, background: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-xs text-red-300">
            🛣️ Interstates & highways account for 32% of accidents with higher severity due to speed.
          </div>
        </div>
      </div>

      {/* Contributing factors radar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl p-6">
          <SectionTitle
            title="Contributing Factors Radar"
            subtitle="Infrastructure & POI-related contributing factors"
            icon={<Navigation className="w-5 h-5" />}
          />
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#1e3a5f" />
              <PolarAngleAxis dataKey="factor" tick={{ fill: "#94a3b8", fontSize: 10 }} />
              <PolarRadiusAxis angle={90} tick={{ fill: "#475569", fontSize: 9 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
              <Radar
                name="Accidents"
                dataKey="count"
                stroke="#6366f1"
                fill="#6366f1"
                fillOpacity={0.35}
                strokeWidth={2}
              />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Wind speed */}
        <div className="bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl p-6">
          <SectionTitle
            title="Wind Speed vs Accidents"
            subtitle="Impact of wind conditions on accident rates"
            icon={<Navigation className="w-5 h-5" />}
          />
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={windSpeedData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="range" tick={{ fill: "#64748b", fontSize: 9 }} angle={-25} textAnchor="end" height={50} />
              <YAxis tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} tick={{ fill: "#64748b", fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" name="Accidents" radius={[6, 6, 0, 0]}>
                {windSpeedData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={entry.severity > 3 ? "#ef4444" : entry.severity > 2.7 ? "#f97316" : entry.severity > 2.5 ? "#f59e0b" : "#22c55e"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-2 space-y-1.5">
            {windSpeedData.map((item) => (
              <div key={item.range} className="flex items-center gap-2 text-xs">
                <span className="text-slate-400 w-32 shrink-0">{item.range}</span>
                <div className="flex gap-1 items-center">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-2 h-2 rounded-full"
                      style={{
                        background: i < Math.round(item.severity) ? (item.severity > 3 ? "#ef4444" : item.severity > 2.7 ? "#f97316" : "#f59e0b") : "#1e293b",
                      }}
                    />
                  ))}
                  <span className="text-slate-400 ml-1">Avg Sev {item.severity.toFixed(1)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contributing factors table */}
      <div className="bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl p-6">
        <SectionTitle
          title="Top Contributing Factors"
          subtitle="Infrastructure & environmental factors most correlated with accidents"
          icon={<Navigation className="w-5 h-5" />}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {contributingFactors.map((item, i) => (
            <div key={item.factor}
              className="flex items-center gap-3 p-3 bg-slate-700/40 rounded-xl border border-slate-600/40 hover:border-blue-500/40 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-sm shrink-0">
                {i + 1}
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-white">{item.factor}</div>
                <div className="text-xs text-slate-400">{item.count.toLocaleString()} accidents</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-orange-400">{item.percentage}%</div>
                <div className="w-16 bg-slate-600 rounded-full h-1.5 mt-1">
                  <div className="h-1.5 rounded-full bg-orange-500" style={{ width: `${(item.percentage / 16.6) * 100}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
