
import React from "react";
import type { Personaje } from "@/lib/types";

export default function CombatStatsPanel({ personaje }: { personaje: Personaje }) {
  return (
    <div className="bg-black/20 p-3 rounded">
      <h4 className="font-bold">Estadísticas de Combate</h4>
      <div className="mt-2 text-sm">
        <div>HP: {personaje.hp ?? personaje.maxHp}/{personaje.maxHp}</div>
        <div>Velocidad de Ataque: {personaje.atributos.attackSpeed ?? 100}</div>
        <div>Prob Crítico: {personaje.atributos.critChance ?? 0}%</div>
      </div>
    </div>
  );
}
