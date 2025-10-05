
"use client";
import React, { useState } from "react";
import type { Personaje } from "@/lib/types";

export default function AttributesPanel({
  personaje,
  onUpdate,
}: {
  personaje: Personaje;
  onUpdate: (attrs: any) => void;
}) {
  const [localAttrs, setLocalAttrs] = useState(personaje.atributos);

  const handleChange = (key: string, value: string) => {
    const next = { ...localAttrs, [key]: Number(value) };
    setLocalAttrs(next);
    onUpdate(next);
  };

  return (
    <div className="bg-black/30 backdrop-blur-sm border-white/10 p-4 rounded-lg">
      <h3 className="text-xl font-bold mb-3">Atributos Base</h3>
      <div className="grid grid-cols-2 gap-3">
        {Object.entries(localAttrs).map(([key, value]) => (
          <div key={key} className="flex justify-between items-center">
            <label className="capitalize text-sm">{key}</label>
            <input
              type="number"
              value={value}
              onChange={(e) => handleChange(key, e.target.value)}
              className="w-20 text-center bg-background/50 border border-input rounded-md h-8"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
