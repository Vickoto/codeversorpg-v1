// src/hooks/usePulse.ts
"use client";
import { useEffect, useState } from "react";
import { pulseManager } from "@/lib/pulseManager";

export function usePulse() {
  const [pulse, setPulse] = useState({ intensity: 1, cycle: 0 });

  useEffect(() => {
    pulseManager.start();
    const handler = (data: { intensity: number; cycle: number }) => {
      setPulse(data);
    };
    pulseManager.on(handler);
    return () => {
      pulseManager.off(handler);
    };
  }, []);

  return pulse;
}
