/**
 * ────────────────────────────────────────────────
 *  🌌 Codeverso - Mini Log Temporal del Crisol
 *  Archivo: src/components/HUD/SimulationLog.tsx
 * ────────────────────────────────────────────────
 *  Muestra los últimos snapshots emitidos, simulando
 *  el pulso vital del Crisol. Animado y translúcido.
 */

"use client";

import { useEffect, useState } from "react";
import { simulationCore } from "@/lib/simulation-core";
import { motion, AnimatePresence } from "framer-motion";

interface LogEntry {
  id: number;
  cycle: number;
  message: string;
  timestamp: string;
}

export function SimulationLog() {
  const [entries, setEntries] = useState<LogEntry[]>([]);

  useEffect(() => {
    const handleSnapshot = (snapshot: any) => {
      const entry: LogEntry = {
        id: Date.now(),
        cycle: snapshot.cycle,
        message: `⚡ Ciclo ${snapshot.cycle} → HP ${snapshot.vida?.hp?.toFixed?.(1) ?? "?"} / MP ${snapshot.alma?.mp?.toFixed?.(1) ?? "?"}`,
        timestamp: new Date().toLocaleTimeString(),
      };

      setEntries(prev => {
        const next = [...prev, entry];
        return next.slice(-10); // mantener últimos 10
      });
    };

    simulationCore.on("snapshotUpdated", handleSnapshot);
    return () => simulationCore.off("snapshotUpdated", handleSnapshot);
  }, []);

  return (
    <div className="w-full bg-black/30 rounded-2xl p-2 text-xs font-mono text-green-300 overflow-hidden">
      <p className="text-center text-amber-400 mb-1">🜂 Registro del Crisol</p>
      <div className="flex flex-col gap-1 max-h-32 overflow-y-auto">
        <AnimatePresence>
          {entries.map(entry => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-black/40 px-2 py-1 rounded-lg border border-amber-700/30 shadow-sm"
            >
              <span className="text-amber-200">{entry.timestamp}</span>{" "}
              <span className="text-emerald-400">{entry.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
