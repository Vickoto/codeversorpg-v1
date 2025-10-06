// src/hooks/useSoundEvent.ts
"use client";

import { useEffect, useRef } from "react";
import { playSound } from "@/lib/soundManager";

export function useSoundEvent(snapshot: any, prevSnapshot: any, cycle: number) {
  const lastCycle = useRef(cycle);

  useEffect(() => {
    if (!snapshot || !prevSnapshot) return;

    // Ciclo del Crisol
    if (cycle !== lastCycle.current) {
      playSound("pulse");
      lastCycle.current = cycle;
    }

    // HP (Vida)
    if (snapshot.hp > prevSnapshot.hp) playSound("heal");
    if (snapshot.hp < prevSnapshot.hp) playSound("ui_blip");

    // MP o Energía
    if (snapshot.mp && snapshot.mp !== prevSnapshot.mp) playSound("ui_blip");
    if (snapshot.energy && snapshot.energy !== prevSnapshot.energy)
      playSound("pulse");
  }, [snapshot, prevSnapshot, cycle]);
}
