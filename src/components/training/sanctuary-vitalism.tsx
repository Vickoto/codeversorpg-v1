
"use client";
import React from "react";
import { Progress } from "@/components/ui/progress";

export default function SanctuaryVitalism({ personaje }: { personaje: any }) {
  const { stats } = personaje;

  // Calcular valores actuales y máximos
  const hp = stats?.hp ?? 0;
  const maxHP = stats?.maxHp ?? 100;
  const energia = stats?.Energía ?? 0;
  const maxEnergia = stats?.MaxEnergía ?? 100;
  const mana = stats?.Maná ?? 0;
  const maxMana = stats?.MaxManá ?? 100;

  // Calcular porcentajes
  const hpPct = Math.min((hp / maxHP) * 100, 100);
  const energiaPct = Math.min((energia / maxEnergia) * 100, 100);
  const manaPct = Math.min((mana / maxMana) * 100, 100);

  return (
    <div className="p-4 space-y-4 bg-black/20 rounded-lg">
      <h3 className="font-semibold text-lg text-center text-primary">
        Estado Vital
      </h3>

      {/* HP */}
      <div>
        <div className="flex justify-between text-sm mb-1 text-red-300">
          <span>Salud</span>
          <span>{hp} / {maxHP}</span>
        </div>
        <Progress value={hpPct} className="h-4 bg-red-900/50 [&>div]:bg-red-500" />
      </div>

      {/* Energía */}
      <div>
        <div className="flex justify-between text-sm mb-1 text-yellow-300">
          <span>Energía</span>
          <span>{energia} / {maxEnergia}</span>
        </div>
        <Progress value={energiaPct} className="h-4 bg-yellow-900/50 [&>div]:bg-yellow-500" />
      </div>

      {/* Maná */}
      <div>
        <div className="flex justify-between text-sm mb-1 text-blue-300">
          <span>Maná</span>
          <span>{mana} / {maxMana}</span>
        </div>
        <Progress value={manaPct} className="h-4 bg-blue-900/50 [&>div]:bg-blue-500" />
      </div>
    </div>
  );
}
