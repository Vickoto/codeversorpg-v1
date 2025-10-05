"use client";

import React from "react";
import { Button } from "@/components/ui/button";

export function SanctuarySpirit({ personaje }: { personaje: any }) {
  if (!personaje) {
    return (
      <div className="p-4 text-red-400 bg-black/30 rounded-lg">
        <p>⚠️ No se ha cargado el personaje en el Santuario del Espíritu.</p>
      </div>
    );
  }

  const alma = personaje.soul ?? {};
  const energia = alma.energia ?? 0;
  const fe = alma.fe ?? 0;
  const afinidad = alma.afinidad ?? "Neutral";

  return (
    <div className="p-4 bg-indigo-950/50 rounded-lg border border-indigo-600 shadow-lg">
      <h2 className="text-xl font-bold text-indigo-300 mb-2">
        💠 Santuario del Espíritu
      </h2>
      <p className="text-sm text-indigo-200 mb-3 italic">
        Aquí reside la esencia interior del ser. La pureza del alma define la
        conexión con la energía espiritual.
      </p>

      <div className="space-y-2">
        <p className="text-sm text-indigo-200">
          Energía espiritual: {energia}
        </p>
        <p className="text-sm text-indigo-200">Fe: {fe}</p>
        <p className="text-sm text-indigo-200">Afinidad: {afinidad}</p>

        <div className="flex gap-2 mt-3">
          <Button size="sm" variant="outline">
            Meditar
          </Button>
          <Button size="sm" variant="secondary">
            Canalizar Energía
          </Button>
        </div>
      </div>
    </div>
  );
}

export default SanctuarySpirit;
