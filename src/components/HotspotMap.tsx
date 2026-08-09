import React, { useState } from "react";
import { hotspots } from "../data/accidentData";
import { MapPin } from "lucide-react";

// SVG-based US map with accident hotspot bubbles
// Uses approximate normalized coordinates for major metro areas

const US_VIEWBOX = "0 0 960 600";

// Simplified US state paths (outline only, approximated)
const US_OUTLINE = `M 50,100 L 180,80 L 320,70 L 460,65 L 600,70 L 720,90
  L 820,120 L 880,160 L 900,220 L 880,300 L 840,370 L 780,420
  L 720,460 L 640,490 L 560,510 L 480,520 L 400,515 L 320,510
  L 240,500 L 170,480 L 110,450 L 70,410 L 45,360 L 35,300
  L 40,230 L 50,160 Z`;

// Map lat/lng → SVG x,y  (rough Mercator-ish projection)
function latLngToXY(lat: number, lng: number): [number, number] {
  const xMin = -125, xMax = -66;
  const yMin = 24, yMax = 50;
  const x = ((lng - xMin) / (xMax - xMin)) * 860 + 50;
  const y = ((yMax - lat) / (yMax - yMin)) * 500 + 50;
  return [x, y];
}

function getSeverityColor(severity: number): string {
  if (severity >= 3.0) return "#ef4444";
  if (severity >= 2.7) return "#f97316";
  if (severity >= 2.5) return "#f59e0b";
  return "#22c55e";
}

function getRadius(count: number): number {
  const max = 286420;
  return Math.max(8, Math.sqrt(count / max) * 45);
}

export const HotspotMap: React.FC = () => {
  const [tooltip, setTooltip] = useState<{ spot: typeof hotspots[0]; x: number; y: number } | null>(null);

  return (
    <div className="relative w-full bg-slate-900 rounded-2xl overflow-hidden border border-slate-700">
      {/* Legend */}
      <div className="absolute top-4 right-4 z-10 bg-slate-800/90 backdrop-blur rounded-lg p-3 border border-slate-700 text-xs">
        <div className="font-semibold text-slate-300 mb-2 flex items-center gap-1">
          <MapPin className="w-3 h-3" /> Avg Severity
        </div>
        {[
          { label: "≥ 3.0 (Critical)", color: "#ef4444" },
          { label: "2.7–3.0 (High)",   color: "#f97316" },
          { label: "2.5–2.7 (Medium)", color: "#f59e0b" },
          { label: "< 2.5 (Low)",      color: "#22c55e" },
        ].map((l) => (
          <div key={l.label} className="flex items-center gap-2 mt-1">
            <div className="w-3 h-3 rounded-full" style={{ background: l.color }} />
            <span className="text-slate-400">{l.label}</span>
          </div>
        ))}
        <div className="mt-3 border-t border-slate-600 pt-2 text-slate-400">
          Bubble size = accident volume
        </div>
      </div>

      {/* Title overlay */}
      <div className="absolute top-4 left-4 z-10">
        <div className="text-base font-bold text-white drop-shadow">US Accident Hotspots</div>
        <div className="text-xs text-slate-400">Top 20 metropolitan areas · 2016–2023</div>
      </div>

      <svg
        viewBox={US_VIEWBOX}
        className="w-full h-auto"
        style={{ minHeight: 340 }}
      >
        {/* Background gradient */}
        <defs>
          <radialGradient id="bgGrad" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect width="960" height="600" fill="url(#bgGrad)" />

        {/* Grid lines (latitude/longitude feel) */}
        {[100, 200, 300, 400, 500].map((y) => (
          <line key={`h${y}`} x1="50" y1={y} x2="910" y2={y} stroke="#1e3a5f" strokeWidth="0.5" strokeDasharray="4,6" />
        ))}
        {[150, 300, 450, 600, 750].map((x) => (
          <line key={`v${x}`} x1={x} y1="50" x2={x} y2="570" stroke="#1e3a5f" strokeWidth="0.5" strokeDasharray="4,6" />
        ))}

        {/* US border rough fill */}
        <path d={US_OUTLINE} fill="#1e293b" stroke="#334155" strokeWidth="1" />

        {/* Florida peninsula */}
        <path d="M 680,430 L 700,480 L 690,530 L 670,550 L 655,540 L 660,490 L 665,450 Z"
          fill="#1e293b" stroke="#334155" strokeWidth="1" />

        {/* State grid dividers (simplified) */}
        <line x1="390" y1="65" x2="375" y2="510" stroke="#334155" strokeWidth="0.8" strokeDasharray="2,8" />
        <line x1="580" y1="68" x2="568" y2="460" stroke="#334155" strokeWidth="0.8" strokeDasharray="2,8" />
        <line x1="50" y1="280" x2="900" y2="280" stroke="#334155" strokeWidth="0.8" strokeDasharray="2,8" />

        {/* Accident hotspot bubbles */}
        {hotspots.map((spot) => {
          const [x, y] = latLngToXY(spot.lat, spot.lng);
          const r = getRadius(spot.count);
          const color = getSeverityColor(spot.severity);
          return (
            <g key={spot.id}
              onMouseEnter={(e) => setTooltip({ spot, x: e.clientX, y: e.clientY })}
              onMouseLeave={() => setTooltip(null)}
              style={{ cursor: "pointer" }}
            >
              {/* Pulse ring */}
              <circle cx={x} cy={y} r={r + 4} fill={color} opacity={0.12} />
              <circle cx={x} cy={y} r={r + 8} fill={color} opacity={0.06} />
              {/* Main bubble */}
              <circle
                cx={x} cy={y} r={r}
                fill={color}
                opacity={0.75}
                filter="url(#glow)"
              />
              {/* Inner highlight */}
              <circle cx={x - r * 0.25} cy={y - r * 0.25} r={r * 0.3}
                fill="white" opacity={0.15} />
              {/* Label for large cities */}
              {r > 20 && (
                <text x={x} y={y + r + 12} textAnchor="middle"
                  fontSize="9" fill="#94a3b8" fontFamily="sans-serif">
                  {spot.city.split(",")[0]}
                </text>
              )}
            </g>
          );
        })}

        {/* Alaska/Hawaii labels */}
        <text x="100" y="555" fontSize="9" fill="#475569" fontFamily="sans-serif">* Alaska & Hawaii excluded</text>
        <text x="820" y="555" fontSize="9" fill="#475569" fontFamily="sans-serif" textAnchor="end">
          US Accidents Dataset · Moosavi et al.
        </text>
      </svg>

      {/* Hover Tooltip */}
      {tooltip && (
        <div
          className="fixed z-50 pointer-events-none bg-slate-800 border border-slate-600 rounded-lg p-3 shadow-xl text-xs"
          style={{ left: tooltip.x + 12, top: tooltip.y - 60 }}
        >
          <div className="font-bold text-white mb-1">{tooltip.spot.city}</div>
          <div className="text-slate-300">Accidents: <span className="text-orange-400 font-semibold">{tooltip.spot.count.toLocaleString()}</span></div>
          <div className="text-slate-300">Avg Severity: <span className="text-red-400 font-semibold">{tooltip.spot.severity.toFixed(1)} / 4</span></div>
        </div>
      )}
    </div>
  );
};
