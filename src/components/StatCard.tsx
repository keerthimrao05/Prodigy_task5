import React from "react";
import {
  Clock,
  Cloud,
  MapPin,
  TrendingUp,
  AlertTriangle,
  Navigation,
} from "lucide-react";

interface StatCardProps {
  icon: string;
  title: string;
  value: string;
  detail: string;
  color: string;
}

const iconMap: Record<string, React.ReactNode> = {
  clock:    <Clock className="w-6 h-6" />,
  cloud:    <Cloud className="w-6 h-6" />,
  road:     <Navigation className="w-6 h-6" />,
  map:      <MapPin className="w-6 h-6" />,
  severity: <AlertTriangle className="w-6 h-6" />,
  trend:    <TrendingUp className="w-6 h-6" />,
};

const colorMap: Record<string, string> = {
  orange: "from-orange-500/20 to-orange-600/10 border-orange-500/30 text-orange-400",
  yellow: "from-yellow-500/20 to-yellow-600/10 border-yellow-500/30 text-yellow-400",
  green:  "from-green-500/20 to-green-600/10 border-green-500/30 text-green-400",
  red:    "from-red-500/20 to-red-600/10 border-red-500/30 text-red-400",
  amber:  "from-amber-500/20 to-amber-600/10 border-amber-500/30 text-amber-400",
  blue:   "from-blue-500/20 to-blue-600/10 border-blue-500/30 text-blue-400",
};

export const StatCard: React.FC<StatCardProps> = ({ icon, title, value, detail, color }) => {
  const colorCls = colorMap[color] ?? colorMap.blue;
  return (
    <div className={`bg-gradient-to-br ${colorCls} border rounded-xl p-5 flex flex-col gap-2 hover:scale-[1.02] transition-transform duration-200`}>
      <div className="flex items-center gap-2 mb-1">
        <span className="opacity-80">{iconMap[icon]}</span>
        <span className="text-sm font-medium text-slate-300 uppercase tracking-wider">{title}</span>
      </div>
      <div className="text-3xl font-bold text-white">{value}</div>
      <div className="text-xs text-slate-400">{detail}</div>
    </div>
  );
};
