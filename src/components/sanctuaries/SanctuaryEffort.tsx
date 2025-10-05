"use client";

import React from "react";
import { Button } from "@/components/ui/button";

export function SanctuaryEffort({ personaje }: { personaje: any }) {
  if (!personaje) {
    return (
      <div className="p-4 text-red-400 bg-black/30 rounded-lg">
        <p>⚠️ No se ha cargado el personaje en el Santuario del Esfuerzo.</p>
      </div>
    );
  }

  const alma = personaje.almaActiva ?? {};

  return (
    <div className="p-4 bg-black/30 rounded-lg border border-cyan-700 shadow-lg">
      <h2 className="text-xl font-bold text-cyan-300 mb-2">
        🛠️ Santuario del Esfuerzo
      </h2>
      <p className="text-sm text-cyan-200 mb-3 italic">
        Aquí se mide la dedicación, la constancia y el nivel de maestría en el
        oficio del alma.
      </p>

      <div className="space-y-2">
        <p className="text-sm text-cyan-200">
          Nivel de Vida: {personaje.baseLevel ?? "—"}
        </p>
        <p className="text-sm text-cyan-200">
          Nivel de Job: {alma.jobLevel ?? "—"} ({alma.nombre || 'Sin Alma'})
        </p>

        <div className="flex gap-2 mt-2">
          <Button size="sm" variant="outline">
            Entrenar Job
          </Button>
          <Button size="sm" variant="secondary">
            Ver Progreso
          </Button>
        </div>
      </div>
    </div>
  );
}

export default SanctuaryEffort;
