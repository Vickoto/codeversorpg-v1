"use client";
import React, { useState } from "react";

export default function SoulManager({ personaje }: { personaje: any }) {
  const [souls, setSouls] = useState(personaje?.souls || []);

  const removeSoul = (index: number) => {
    const updated = souls.filter((_: any, i: number) => i !== index);
    setSouls(updated);
  };

  return (
    <div className="space-y-2 p-2">
      {souls.length === 0 && (
        <p className="text-sm text-muted-foreground">Ninguna alma equipada.</p>
      )}

      {souls.map((soul: any, index: number) => (
        <div key={index} className="border rounded-lg p-3 flex justify-between items-center">
          <div>
            <p className="font-semibold">{soul.nombre}</p>
            <p className="text-xs text-muted-foreground">
              Tipo: {soul.tipo} | Nivel: {soul.nivel}
            </p>
            <p className="text-xs text-muted-foreground">
              Efecto: {soul.descripcion}
            </p>
          </div>
          <button
            onClick={() => removeSoul(index)}
            className="text-red-500 text-xs hover:underline"
          >
            Retirar
          </button>
        </div>
      ))}

      <button
        onClick={() =>
          setSouls([
            ...souls,
            {
              nombre: "Alma Vacía",
              tipo: "neutra",
              nivel: 1,
              descripcion: "Sin efecto hasta ser infundida.",
            },
          ])
        }
        className="mt-2 w-full text-center border rounded-lg py-1 text-xs hover:bg-accent"
      >
        + Añadir Alma
      </button>
    </div>
  );
}