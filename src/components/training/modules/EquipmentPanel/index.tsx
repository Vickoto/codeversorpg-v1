
import React from "react";
import type { Personaje } from "@/lib/types";

export default function EquipmentPanel({ personaje, onUpdate }: { personaje: Personaje; onUpdate: (p:any)=>void }) {
  return (
    <div className="bg-black/20 p-3 rounded">
      <h4 className="font-bold">Equipo</h4>
      <p className="text-sm text-muted-foreground">Panel de equipo (implementar slots y equip/unequip).</p>
    </div>
  );
}
