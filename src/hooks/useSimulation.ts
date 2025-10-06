/**
 * @fileOverview El Oído del Arquitecto.
 * Este hook se suscribe al Corazón del Crisol (`simulationCore`) y provee
 * el estado más reciente del universo de simulación a cualquier componente que lo necesite.
 */
"use client";

import { useEffect, useState } from "react";
import { simulationCore, getCurrentSnapshot } from "@/lib/simulation-core";

export function useSimulation() {
  const [snapshot, setSnapshot] = useState<any>(() => getCurrentSnapshot());
  const [cycle, setCycle] = useState<number>(0);

  useEffect(() => {
    // 🔗 La función que reacciona al latido del Corazón.
    function handleSnapshot(snap: any) {
      setSnapshot(snap);
      setCycle((c) => c + 1);
    }

    // Nos suscribimos al evento 'snapshotUpdated'.
    simulationCore.on("snapshotUpdated", handleSnapshot);

    // 🧹 Limpieza al desmontar: nos desuscribimos para evitar fugas de memoria.
    return () => {
      simulationCore.off("snapshotUpdated", handleSnapshot);
    };
  }, []);

  return { snapshot, cycle };
}
