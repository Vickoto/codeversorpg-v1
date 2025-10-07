"use client";
import React, { useEffect, useState } from "react";
import VitalBar from "./VitalBar";
import { getSnapshot, subscribe, tickSimulation, Stats } from "@/lib/simulation/core";

export default function DiagnosticPanel() {
  const [snapshot, setSnapshot] = useState<Stats | null>(null);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    setSnapshot(getSnapshot());
    const unsub = subscribe(setSnapshot);
    const interval = setInterval(() => {
      tickSimulation();
      setCycle((c) => c + 1);
    }, 1000);
    return () => {
      unsub();
      clearInterval(interval);
    };
  }, []);

  if (!snapshot) return <div>Cargando simulación...</div>;

  return (
    <div className="bg-black text-white p-4 rounded-md w-48">
      <p className="text-xs mb-2">Ciclo: {cycle}</p>
      <VitalBar label="HP" value={snapshot.hp} max={snapshot.maxHp} color="green" />
      <VitalBar label="MP" value={snapshot.mp} max={snapshot.maxMp} color="blue" />
      <VitalBar
        label={`EXP Vida (Lv ${snapshot.levelVida})`}
        value={snapshot.expVida}
        max={100}
        color="cyan"
        showParticles={true}
      />
      <VitalBar
        label={`EXP Alma (Lv ${snapshot.levelAlma})`}
        value={snapshot.expAlma}
        max={100}
        color="violet"
        showParticles={true}
      />
    </div>
  );
}
