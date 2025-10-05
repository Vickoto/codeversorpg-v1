'use client';
import React from "react";
import { HeartPulse, Flame, BrainCircuit } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CrisolHUD({ personaje }: { personaje: any }) {
  // 🧱 Saneamiento de datos para evitar errores de undefined
  const safeStats = {
    hp: personaje?.stats?.hp ?? 0,
    maxHp: personaje?.stats?.maxHp ?? 100,
    energy: personaje?.stats?.energy ?? 0,
    maxEnergy: personaje?.stats?.maxEnergy ?? 100,
    mana: personaje?.stats?.mana ?? 0,
    maxMana: personaje?.stats?.maxMana ?? 100,
  };

  const safeName = personaje?.nombre ?? "Maniquí de Pruebas";

  return (
    <div className="fixed bottom-4 left-4 bg-gray-900/80 text-white p-4 rounded-2xl shadow-lg space-y-3 w-64">
      <div className="text-center">
        <h2 className="text-lg font-semibold">{safeName}</h2>
      </div>

      <div className="space-y-1 text-sm">
        <p><HeartPulse className="inline-block mr-2" />HP: {safeStats.hp} / {safeStats.maxHp}</p>
        <p><Flame className="inline-block mr-2" />Energía: {safeStats.energy} / {safeStats.maxEnergy}</p>
        <p><BrainCircuit className="inline-block mr-2" />Maná: {safeStats.mana} / {safeStats.maxMana}</p>
      </div>

      <Button className="w-full mt-2">Diagnóstico</Button>
    </div>
  );
}
