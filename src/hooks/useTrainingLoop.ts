"use client";

import { useEffect, useRef, useState } from "react";
import { deepCopy as safeCopy } from "@/lib/utils";

// 🧬 Copia segura
const deepCopy =
  typeof safeCopy === "function"
    ? safeCopy
    : (obj: any) => JSON.parse(JSON.stringify(obj));

export function useTrainingLoop() {
  const [stats, setStats] = useState<any>({
    levelVida: 1,
    levelAlma: 1,
    expVida: 0,
    expAlma: 0,
    expMaxVida: 100,
    expMaxAlma: 100,
    hp: 100,
    maxHp: 100,
    mp: 50,
    maxMp: 50,
  });

  const snapshotRef = useRef(stats);
  useEffect(() => {
    snapshotRef.current = stats;
  }, [stats]);

  useEffect(() => {
    const interval = setInterval(() => {
      const snapshot = snapshotRef.current;
      const updated = deepCopy(snapshot ?? {});

      // 🔄 Simulación de EXP progresiva
      updated.expVida = (updated.expVida ?? 0) + Math.random() * 3.2;
      updated.expAlma = (updated.expAlma ?? 0) + Math.random() * 2.1;

      // ⬆️ Subida de nivel automática
      if (updated.expVida >= updated.expMaxVida) {
        updated.levelVida++;
        updated.expVida = 0;
      }
      if (updated.expAlma >= updated.expMaxAlma) {
        updated.levelAlma++;
        updated.expAlma = 0;
      }

      // ⚡ Regeneración ligera
      updated.hp = Math.min(updated.maxHp, updated.hp + Math.random() * 1.5);
      updated.mp = Math.min(updated.maxMp, updated.mp + Math.random() * 1.2);

      setStats(updated);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return { stats };
}
