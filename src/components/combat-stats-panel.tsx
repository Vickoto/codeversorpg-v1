
"use client";
import React from "react";

export default function CombatStatsPanel({ stats }: { stats: any }) {
  if (!stats) return null;
  return (
    <div className="bg-black/30 backdrop-blur-sm border-white/10 p-4 rounded-lg">
      <h3 className="text-xl font-bold mb-3">Estadísticas de Combate</h3>
      <ul className="space-y-1 text-sm">
        {Object.entries(stats).map(([key, value]) => (
          <li key={key} className="flex justify-between">
            <span className="capitalize text-muted-foreground">{key}</span>
            <span className="font-mono font-bold">{String(value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
