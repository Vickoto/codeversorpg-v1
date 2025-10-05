"use client";
import React, { useMemo } from "react";

export default function SanctuaryVitalism({ personaje }: { personaje: any }) {
  const { stats } = personaje;

  // Calcular valores actuales y máximos
  const hp = stats?.HP ?? 0;
  const maxHP = stats?.MaxHP ?? 100;
  const energia = stats?.Energía ?? 0;
  const maxEnergia = stats?.MaxEnergía ?? 100;
  const mana = stats?.Maná ?? 0;
  const maxMana = stats?.MaxManá ?? 100;

  // Calcular porcentajes
  const hpPct = Math.min((hp / maxHP) * 100, 100);
  const energiaPct = Math.min((energia / maxEnergia) * 100, 100);
  const manaPct = Math.min((mana / maxMana) * 100, 100);

  return (
    <div className="p-4 space-y-6">
      <h3 className="font-semibold text-xl text-center mb-4">
        Estado Vital del Guerrero
      </h3>

      {/* HP */}
      <div>
        <div className="flex justify-between text-sm mb-1">
          <span>Salud</span>
          <span>{hp} / {maxHP}</span>
        </div>
        <div className="w-full bg-black/30 rounded-full h-3 overflow-hidden">
          <div
            className="h-3 bg-red-600 transition-all duration-500"
            style={{ width: `${hpPct}%` }}
          />
        </div>
      </div>

      {/* Energía */}
      <div>
        <div className="flex justify-between text-sm mb-1">
          <span>Energía</span>
          <span>{energia} / {maxEnergia}</span>
        </div>
        <div className="w-full bg-black/30 rounded-full h-3 overflow-hidden">
          <div
            className="h-3 bg-yellow-500 transition-all duration-500"
            style={{ width: `${energiaPct}%` }}
          />
        </div>
      </div>

      {/* Maná */}
      <div>
        <div className="flex justify-between text-sm mb-1">
          <span>Maná</span>
          <span>{mana} / {maxMana}</span>
        </div>
        <div className="w-full bg-black/30 rounded-full h-3 overflow-hidden">
          <div
            className="h-3 bg-blue-600 transition-all duration-500"
            style={{ width: `${manaPct}%` }}
          />
        </div>
      </div>
    </div>
  );
}