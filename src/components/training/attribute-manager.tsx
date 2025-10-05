"use client";
import React, { useState } from "react";
import { recalculateStats } from "@/lib/training/recalculateStats";

export default function AttributeManager({ personaje }: { personaje: any }) {
  const [attrs, setAttrs] = useState(personaje?.atributos || {});

  const handleChange = (key: string, value: string) => {
    const newAttrs = { ...attrs, [key]: Number(value) };
    setAttrs(newAttrs);
  };

  const { total } = recalculateStats(attrs);

  return (
    <div className="space-y-4 p-4 bg-black/20 rounded-lg">
      <h2 className="text-xl font-semibold">Atributos Base</h2>
      <div className="grid grid-cols-2 gap-3">
        {Object.entries(attrs).map(([key, value]) => (
          <div key={key} className="flex justify-between items-center">
            <label className="capitalize">{key}</label>
            <input
              type="number"
              value={value as number}
              onChange={(e) => handleChange(key, e.target.value)}
              className="w-20 text-center bg-black/40 border border-white/10 rounded"
            />
          </div>
        ))}
      </div>

      <div className="mt-4">
        <h3 className="font-semibold text-lg mb-2">Estadísticas derivadas</h3>
        <ul className="space-y-1">
          {Object.entries(total).map(([k, v]) => (
            <li key={k} className="flex justify-between">
              <span className="capitalize">{k}</span>
              <span>{v as number}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
