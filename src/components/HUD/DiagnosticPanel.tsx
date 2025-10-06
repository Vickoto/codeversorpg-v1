"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface DiagnosticPanelProps {
  snapshot: any;
  cycle: number;
  onClose: () => void;
}

export default function DiagnosticPanel({ snapshot, cycle, onClose }: DiagnosticPanelProps) {
  const [expanded, setExpanded] = useState(false);

  if (!snapshot) return null;

  return (
    <motion.div
      initial={{ x: 400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 400, opacity: 0 }}
      transition={{ type: "spring", stiffness: 80, damping: 15 }}
      className="fixed top-0 right-0 h-full w-80 bg-zinc-900/80 backdrop-blur-xl border-l border-zinc-700 text-zinc-100 shadow-2xl z-50 p-4 overflow-y-auto"
    >
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold text-amber-400">📊 Panel de Diagnóstico</h2>
        <button
          onClick={onClose}
          className="text-zinc-400 hover:text-red-400 transition"
        >
          ✕
        </button>
      </div>

      <div className="text-sm space-y-2">
        <p><span className="text-amber-300">Ciclo:</span> {cycle ?? "?"}</p>
        <p><span className="text-amber-300">Nivel de Vida:</span> {snapshot?.vida?.nivel ?? "?"}</p>
        <p><span className="text-amber-300">EXP Vida:</span> {snapshot?.vida?.exp?.toFixed(2) ?? 0}</p>
        <p><span className="text-amber-300">Alma (Job) Lv:</span> {snapshot?.alma?.nivel ?? "?"}</p>
        <p><span className="text-amber-300">EXP Alma:</span> {snapshot?.alma?.exp?.toFixed(2) ?? 0}</p>
        <p><span className="text-amber-300">HP:</span> {(snapshot?.stats?.hp ?? 0).toFixed(1)} / {snapshot?.stats?.maxHp ?? 0}</p>
        <p><span className="text-amber-300">MP:</span> {(snapshot?.stats?.mp ?? 0).toFixed(1)} / {snapshot?.stats?.maxMp ?? 0}</p>
      </div>

      <div className="mt-4">
        <button
          className="px-3 py-1 rounded-xl bg-zinc-700 hover:bg-zinc-600 text-xs"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Ocultar JSON" : "Ver snapshot completo"}
        </button>

        {expanded && (
          <pre className="mt-2 bg-zinc-800/60 p-2 rounded-xl text-xs overflow-x-auto max-h-[40vh]">
            {JSON.stringify(snapshot, null, 2)}
          </pre>
        )}
      </div>
    </motion.div>
  );
}
