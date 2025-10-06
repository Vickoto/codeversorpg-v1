/**
 * ────────────────────────────────────────────────
 *  🧠 Codeverso - Bucle de Simulación del Crisol
 *  Archivo: src/hooks/useTrainingLoop.ts
 * ────────────────────────────────────────────────
 *  Controla el ritmo del entrenamiento y recalcula
 *  las estadísticas del personaje a intervalos regulares.
 *  Emite los snapshots al Corazón del Crisol.
 */

"use client";

import { useEffect, useRef, useCallback } from "react";
import { recalculateStats } from "@/lib/training/recalculateStats";
import { emitSnapshot, emitCycleTick } from "@/lib/simulation-core";
import { deepClone } from "@/lib/utils/deepCopy";
import { mock_soul } from "@/lib/data/test/mock_soul"; // ← personaje base de prueba

/**
 * Hook principal del ciclo de simulación.
 * No devuelve nada: el HUD escucha los eventos del Corazón.
 */
export function useTrainingLoop() {
  const cycleRef = useRef(0);
  const soulRef = useRef(deepClone(mock_soul));

  /** 🔄 Ejecuta un ciclo de simulación */
  const runCycle = useCallback(() => {
    const soul = soulRef.current;
    const nextCycle = cycleRef.current + 1;

    // 🧮 Recalcular estadísticas con el motor principal
    const snapshot = recalculateStats(soul, nextCycle);

    // 📤 Emitir los eventos del Crisol
    emitSnapshot(snapshot);
    emitCycleTick(nextCycle);

    // 🔁 Actualizar contadores internos
    cycleRef.current = nextCycle;
    soulRef.current = deepClone(snapshot.character ?? soul);
  }, []);

  /** 🕒 Inicia el loop del Crisol */
  useEffect(() => {
    const interval = setInterval(runCycle, 1000); // 1 ciclo por segundo
    return () => clearInterval(interval);
  }, [runCycle]);
}
