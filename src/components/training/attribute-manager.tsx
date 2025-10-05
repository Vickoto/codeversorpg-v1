"use client";
import React, { useState } from "react";

export default function AttributeManager({ personaje }: { personaje: any }) {
  const [attrs, setAttrs] = useState(personaje.attributes);

  function updateAttr(key: string, value: number) {
    setAttrs((prev: any) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="grid grid-cols-2 gap-3 p-2">
      {Object.entries(attrs).map(([key, value]) => (
        <div key={key} className="flex justify-between items-center border rounded-lg p-2 bg-black/20">
          <span className="capitalize font-semibold">{key}</span>
          <input
            type="number"
            value={value as number}
            onChange={(e) => updateAttr(key, Number(e.target.value))}
            className="w-16 text-center border rounded-md bg-transparent"
          />
        </div>
      ))}
    </div>
  );
}
