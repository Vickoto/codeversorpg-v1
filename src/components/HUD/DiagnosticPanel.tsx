"use client";
import React, { useEffect, useState } from "react";
import { getSnapshot, subscribe } from "@/lib/simulation/core";
import VitalBar from "./VitalBar";

export default function DiagnosticPanel() {
  const [snapshot, setSnapshot] = useState(getSnapshot());
  const [cycle, setCycle] = useState(0);
  const [showExpEffect, setShowExpEffect] = useState(false);

  useEffect(() => {
    const unsub = subscribe(setSnapshot);

    const interval = setInterval(() => {
      setCycle((c) => c + 1);
    }, 1000);

    // 🔥 Escucha evento "expGain" emitido por el núcleo del simulador
    const handleExpGain = (e: any) => {
      if (e.detail.vida > 0 || e.detail.alma > 0) {
        setShowExpEffect(true);
        setTimeout(() => setShowExpEffect(false), 600);
      }
    };

    document.addEventListener("expGain", handleExpGain);

    return () => {
      unsub();
      clearInterval(interval);
      document.removeEventListener("expGain", handleExpGain);
    };
  }, []);

  return (
    <div className="p-3 bg-zinc-900/80 rounded-xl text-zinc-100 shadow-lg">
      <h2 className="text-sm font-bold mb-2">📊 Panel de Diagnóstico</h2>
      <p className="text-xs mb-2">Ciclo: {cycle}</p>

      <VitalBar label="HP" value={snapshot.HP.current} max={snapshot.HP.max} color="green" />
      <VitalBar label="MP" value={snapshot.MP.current} max={snapshot.MP.max} color="blue" />

      <VitalBar
        label={`EXP Vida (Lv ${snapshot.EXP_Life.level})`}
        value={snapshot.EXP_Life.current}
        max={100}
        color="yellow"
        showParticles={showExpEffect}
      />

      <VitalBar
        label={`EXP Alma (Lv ${snapshot.EXP_Job.level})`}
        value={snapshot.EXP_Job.current}
        max={100}
        color="violet"
        showParticles={showExpEffect}
      />
    </div>
  );
}
