'use client';
import React from "react";
import type { RecalculatedStats } from "@/lib/types";

export default function AttributesPanel({ breakdown }: { breakdown: RecalculatedStats }) {
  const { base, flats, total } = breakdown.breakdown;
  
  if (!base) {
    return <div className="p-4 text-red-500">Error: desglose de atributos base no disponible.</div>
  }

  return (
    <div className="p-4 rounded-2xl border border-white/10 bg-black/30 backdrop-blur-sm space-y-2">
      <h2 className="text-xl font-semibold text-purple-300">Atributos</h2>
      {Object.keys(base).map((key) => (
        <div key={key} className="flex justify-between">
          <span className="capitalize">{key}</span>
          <span>
            {base[key]} + {flats[key] || 0} → <b>{total[key]}</b>
          </span>
        </div>
      ))}
    </div>
  );
}
