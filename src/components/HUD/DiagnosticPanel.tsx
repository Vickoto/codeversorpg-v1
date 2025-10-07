"use client";
import React from "react";
import VitalBar from "./VitalBar";

type Props = {
  snapshot: any;
  cycle: number;
};

export function DiagnosticPanel({ snapshot, cycle }: Props) {
  const { HP, MP, EXP_Life, EXP_Job } = snapshot || {};

  return (
    <div className="bg-zinc-900/80 p-4 rounded-2xl w-72 text-white border border-zinc-700 shadow-lg">
      <h2 className="text-sm mb-3 font-semibold">📊 Panel de Diagnóstico</h2>
      <p className="text-xs mb-2">Ciclo: {cycle}</p>

      <VitalBar label="HP" value={HP.current} max={HP.max} color="green" />
      <VitalBar label="MP" value={MP.current} max={MP.max} color="blue" />
      <VitalBar
        label={`EXP Vida (Lv ${EXP_Life.level})`}
        value={EXP_Life.current}
        max={EXP_Life.required}
        color="yellow"
        showParticles
      />
      <VitalBar
        label={`EXP Alma (Lv ${EXP_Job.level})`}
        value={EXP_Job.current}
        max={EXP_Job.required}
        color="violet"
        showParticles
      />
    </div>
  );
}
