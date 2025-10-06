// src/hooks/useTrainingLoop.ts
// ──────────────────────────────────────────────────────────────
// Hook principal del Crisol: ejecuta ciclos, recalcula stats reales
// y los emite al Corazón del Crisol (simulation-core).

"use client";
import { useEffect, useState, useRef } from "react";
import { emitSnapshot } from "@/lib/simulation-core";
import { recalculateStats } from "@/lib/training/recalculateStats";
import { deepClone } from "@/lib/utils/deepCopy";
import { mock_soul } from "@/lib/data/test/mock_soul";

export function useTrainingLoop() {
  const [snapshot, setSnapshot] = useState<any>(deepClone(mock_soul));
  const [cycle, setCycle] = useState(0);
  const loopRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!loopRef.current) {
      loopRef.current = setInterval(() => {
        setCycle((prev) => {
          const next = prev + 1;

          // 🧮 Recalcula estadísticas reales del personaje
          const newSnapshot = recalculateStats(snapshot, next);

          // ⚙️ Emite snapshot al Corazón del Crisol
          emitSnapshot(newSnapshot, next);

          // ♻️ Actualiza estado local
          setSnapshot(deepClone(newSnapshot));

          return next;
        });
      }, 1000); // 🔁 Intervalo de simulación (1 segundo)
    }

    return () => {
      if (loopRef.current) clearInterval(loopRef.current);
      loopRef.current = null;
    };
  }, [snapshot]);

  return { snapshot, cycle };
}
