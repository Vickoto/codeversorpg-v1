
import React from "react";
import type { Personaje } from "@/lib/types";

export default function BattleArena({ personaje, onUpdate }: { personaje: Personaje; onUpdate: (p:any)=>void }) {
  return (
    <div className="bg-black/20 p-3 rounded mt-4">
      <h4 className="font-bold">Campo de Batalla (Simulación)</h4>
      <p className="text-sm text-muted-foreground">Botones: iniciar combate, seleccionar enemigo, ver log. (Implementar motor de combate conectando calculateSkillDamage)</p>
    </div>
  );
}
