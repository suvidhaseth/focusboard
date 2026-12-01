import React from 'react';

const StatCard = ({ label, value, accent, icon: Icon }) => (
  <div className="flex items-center gap-3 rounded-xl border border-ink-700 bg-ink-900 p-4">
    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${accent}`}>
      <Icon className="h-5 w-5" />
    </div>
    <div>
      <p className="font-display text-2xl font-bold leading-none text-white">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{label}</p>
    </div>
  </div>
);

export default StatCard;
