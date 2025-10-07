"use client";
import React from "react";
import VitalBar from "./VitalBar";
import { useTrainingLoop } from "@/hooks/useTrainingLoop";

export default function DiagnosticPanel({
  snapshot,
  cycle,
}: {
  snapshot: any;
  cycle: number;
}) {
  return (
    <div className="bg-zinc-900 text-white p-4 rounded-2xl w-64 shadow-lg border border-zinc-700">
      <h2 className="text-lg font-semibold mb-2 text-center">
        Panel de Diagnóstico ⚙️
      </h2>
      <p className="text-xs text-zinc-400 mb-3 text-center">Ciclo: {cycle}</p>

      <VitalBar label="HP" value={snapshot.hp} max={100} color="green" />
      <VitalBar label="MP" value={snapshot.mp} max={100} color="blue" />
      <VitalBar
        label={`EXP Vida (Lv ${snapshot.levelLife})`}
        value={snapshot.expLife}
        max={100}
        color="gold"
        showParticles
      />
      <VitalBar
        label={`EXP Alma (Lv ${snapshot.levelJob})`}
        value={snapshot.expJob}
        max={100}
        color="violet"
        showParticles
      />
    </div>
  );
}
