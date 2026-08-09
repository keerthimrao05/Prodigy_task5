import React from "react";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, icon }) => (
  <div className="flex items-start gap-3 mb-6">
    {icon && (
      <div className="mt-0.5 p-2 bg-blue-500/10 rounded-lg text-blue-400 shrink-0">
        {icon}
      </div>
    )}
    <div>
      <h2 className="text-xl font-bold text-white">{title}</h2>
      {subtitle && <p className="text-sm text-slate-400 mt-0.5">{subtitle}</p>}
    </div>
  </div>
);
