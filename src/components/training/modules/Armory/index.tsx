
import React from "react";
import type { Personaje } from "@/lib/types";

export default function Armory({ personaje, onUpdate }: { personaje: Personaje; onUpdate: (p:any)=>void }) {
  return (
    <div className="bg-black/20 p-3 rounded">
      <h4 className="font-bold">Armería</h4>
      <p className="text-sm text-muted-foreground">Lista de items de prueba y botones para dar set de equipo.</p>
    </div>
  );
}
