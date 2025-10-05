// src/components/combat-stats-panel.tsx
import React from "react";

export default function CombatStatsPanel({ derived }: { derived: any }) {
  return (
    <div className="p-4 rounded-2xl border border-white/10 bg-black/30 backdrop-blur-sm space-y-2">
      <h2 className="text-xl font-semibold text-purple-300">Estadísticas de Combate</h2>
      {Object.entries(derived).map(([k, v]) => (
        <div key={k} className="flex justify-between">
          <span className="capitalize">{k}</span>
          <span>{v as any}</span>
        </div>
      ))}
    </div>
  );
}
