
// src/hooks/useTrainingLoop.ts
"use client";
import { useEffect, useRef, useState } from "react";
import { deepCopy } from "@/lib/utils/deepCopy";
import { recalculateStats } from "@/lib/stats";
import { Personaje } from "@/lib/types";

type UseTrainingLoopOpts = {
  entity: any; // input template entity (mock_soul)
  tickMs?: number;
  onSnapshot?: (snapshot: any, tick: number) => void;
};

export function useTrainingLoop({ entity, tickMs = 500, onSnapshot }: UseTrainingLoopOpts) {
  const [running, setRunning] = useState(false);
  const [tick, setTick] = useState(0);
  // internal isolated entity used ONLY by loop
  const entityRef = useRef<any>(deepCopy(entity));
  const intervalRef = useRef<number | null>(null);

  // when the incoming entity template changes, reinitialize the isolated instance
  useEffect(() => {
    entityRef.current = deepCopy(entity);
    setTick(0);
  }, [entity]);

  // main loop effect
  useEffect(() => {
    // If not running, ensure any interval cleared
    if (!running) {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = window.setInterval(() => {
      // Work on a deep clone to respect "Nothing in, nothing out"
      const input = deepCopy(entityRef.current);
      const updated = recalculateStats(input as Personaje);
      // Keep the loop's internal entity updated (still isolated)
      entityRef.current = updated;
      setTick((t) => {
        const next = t + 1;
        if (onSnapshot) onSnapshot(deepCopy(updated), next); // pass a clone for safety
        return next;
      });
    }, tickMs);

    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [running, tickMs, onSnapshot]);

  // step: single-tick advance (for manual mode)
  const step = () => {
    const input = deepCopy(entityRef.current);
    const updated = recalculateStats(input as Personaje);
    entityRef.current = updated;
    setTick((t) => {
      const next = t + 1;
      if (onSnapshot) onSnapshot(deepCopy(updated), next);
      return next;
    });
  };

  // reset to original template or a provided new entity
  const reset = (newEntity?: any) => {
    entityRef.current = deepCopy(newEntity ?? entity);
    setTick(0);
    setRunning(false);
    if (onSnapshot) onSnapshot(entityRef.current, 0);
  };

  return { running, setRunning, tick, step, reset };
}
