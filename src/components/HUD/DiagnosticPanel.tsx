"use client";

import { motion } from "framer-motion";

export function DiagnosticPanel({ snapshot, cycle, onClose }: any) {
  if (!snapshot) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.3 }}
      className="absolute top-0 right-0 h-full w-[360px] bg-black/50 backdrop-blur-md text-green-300 font-mono border-l border-gray-700 shadow-2xl flex flex-col"
    >
      {/* Encabezado */}
      <div className="flex justify-between items-center p-3 border-b border-gray-600 bg-gray-900/60">
        <h2 className="text-lg font-bold text-green-400">🧩 Diagnóstico</h2>
        <button
          onClick={onClose}
          className="text-gray-300 hover:text-red-400 transition-colors"
        >
          ✕
        </button>
      </div>

      {/* Cuerpo */}
      <div className="p-4 overflow-y-auto text-sm space-y-3">
        <div>
          <span className="text-gray-400">Ciclo actual:</span> {cycle ?? 0}
        </div>

        <div className="border-t border-gray-700 pt-2">
          <pre className="whitespace-pre-wrap break-words text-xs text-green-300">
            {JSON.stringify(snapshot, null, 2)}
          </pre>
        </div>
      </div>

      {/* Pie */}
      <div className="mt-auto text-center text-xs text-gray-500 p-2 border-t border-gray-700 bg-gray-900/40">
        Forja del Crisol • Diagnóstico Activo
      </div>
    </motion.div>
  );
}
