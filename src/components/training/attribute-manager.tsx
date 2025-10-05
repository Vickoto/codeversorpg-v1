"use client";
import React, { useState } from "react";

export default function AttributeManager({ personaje }: { personaje: any }) {
  // Asegurar que los atributos existan aunque sean mock
  const attrs = personaje?.atributos ?? {
    fuerza: 10,
    agilidad: 10,
    destreza: 10,
    inteligencia: 10,
    vitalidad: 10,
    constitucion: 10,
    suerte: 10,
  };

  // La lógica de `setAttrs` ya no es necesaria aquí porque este componente
  // se vuelve de solo lectura hasta que se conecte a un hook.
  // function updateAttr(key: string, value: number) {
  //   setAttrs(prev => ({ ...prev, [key]: value }));
  // }

  return (
    <div className="grid grid-cols-2 gap-3 p-2">
      {Object.entries(attrs).map(([key, value]) => (
        <div
          key={key}
          className="flex justify-between items-center border rounded-lg p-2 bg-black/20"
        >
          <span className="capitalize font-semibold">{key}</span>
          <input
            type="number"
            defaultValue={value as number}
            readOnly
            className="w-20 text-center bg-black/30 border rounded p-1"
          />
        </div>
      ))}
    </div>
  );
}
