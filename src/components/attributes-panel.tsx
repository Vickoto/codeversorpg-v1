// src/components/attributes-panel.tsx
import React from "react";

export default function AttributesPanel({ breakdown }: { breakdown: any }) {
  const { base, flats, total } = breakdown;
  return (
    <div className="p-4 rounded-2xl border border-white/10 bg-black/30 backdrop-blur-sm space-y-2">
      <h2 className="text-xl font-semibold text-purple-300">Atributos</h2>
      {Object.keys(base).map((key) => (
        <div key={key} className="flex justify-between">
          <span className="capitalize">{key}</span>
          <span>
            {base[key]} + {flats[key]} → <b>{total[key]}</b>
          </span>
        </div>
      ))}
    </div>
  );
}
