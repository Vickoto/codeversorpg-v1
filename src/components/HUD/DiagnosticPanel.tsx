
"use client";

import { motion } from "framer-motion";

export default function DiagnosticPanel({ snapshot, cycle, onClose }: any) {
  if (!snapshot) return null;

  const pct = (val: number, max: number) =>
    `${Math.min((val / max) * 100, 100)}%`;

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "100%", opacity: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed top-0 right-0 h-full w-[360px] bg-black/70 backdrop-blur-xl text-white p-6 shadow-2xl border-l border-gray-700 overflow-y-auto z-50"
    >
      {/* 🔘 Cierre */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">📊 Panel de Diagnóstico</h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white text-2xl leading-none"
        >
          ✕
        </button>
      </div>

      {/* 🕒 Info general */}
      <div className="text-sm mb-4">
        <p>
          <span className="font-semibold">Ciclo:</span>{" "}
          {cycle ?? "?"}
        </p>
      </div>

      {/* ❤️ Nivel de Vida */}
      <div className="mb-4">
        <p className="font-semibold text-green-400 mb-1">
          Nivel de Vida: {snapshot.vida?.nivel}
        </p>
        <div className="w-full bg-gray-700 h-3 rounded-xl overflow-hidden mb-1">
          <div
            className="h-full bg-green-500 transition-all duration-500"
            style={{ width: pct(snapshot.vida?.exp || 0, snapshot.vida?.maxExp || 1) }}
          ></div>
        </div>
        <p className="text-xs">
          EXP Vida: {snapshot.vida?.exp.toFixed(2)} / {snapshot.vida?.maxExp.toFixed(2)}
        </p>
      </div>

      {/* 💜 Alma */}
      <div className="mb-4">
        <p className="font-semibold text-purple-400 mb-1">
          Alma (Job) Lv: {snapshot.alma?.nivel}
        </p>
        <div className="w-full bg-gray-700 h-3 rounded-xl overflow-hidden mb-1">
          <div
            className="h-full bg-purple-500 transition-all duration-500"
            style={{ width: pct(snapshot.alma?.exp || 0, snapshot.alma?.maxExp || 1) }}
          ></div>
        </div>
        <p className="text-xs">
          EXP Alma: {snapshot.alma?.exp.toFixed(2)} / {snapshot.alma?.maxExp.toFixed(2)}
        </p>
      </div>

      {/* ❤️ HP */}
      <div className="mb-4">
        <p className="font-semibold text-red-400 mb-1">HP</p>
        <div className="w-full bg-gray-700 h-3 rounded-xl overflow-hidden mb-1">
          <div
            className="h-full bg-red-500 transition-all duration-500"
            style={{ width: pct(snapshot.stats?.hp || 0, snapshot.stats?.maxHp || 1) }}
          ></div>
        </div>
        <p className="text-xs">
          {snapshot.stats?.hp.toFixed(1)} / {snapshot.stats?.maxHp}
        </p>
      </div>

      {/* 🔵 MP */}
      <div className="mb-4">
        <p className="font-semibold text-blue-400 mb-1">MP</p>
        <div className="w-full bg-gray-700 h-3 rounded-xl overflow-hidden mb-1">
          <div
            className="h-full bg-blue-500 transition-all duration-500"
            style={{ width: pct(snapshot.stats?.mp || 0, snapshot.stats?.maxMp || 1) }}
          ></div>
        </div>
        <p className="text-xs">
          {snapshot.stats?.mp.toFixed(1)} / {snapshot.stats?.maxMp}
        </p>
      </div>

      {/* ⚡ Energía */}
      <div className="mb-4">
        <p className="font-semibold text-yellow-400 mb-1">Energía</p>
        <div className="w-full bg-gray-700 h-3 rounded-xl overflow-hidden mb-1">
          <div
            className="h-full bg-yellow-400 transition-all duration-500"
            style={{ width: pct(snapshot.energia || 0, snapshot.maxEnergia || 1) }}
          ></div>
        </div>
        <p className="text-xs">
          {snapshot.energia?.toFixed(1)} / {snapshot.maxEnergia}
        </p>
      </div>

      {/* 📦 Datos Crudos */}
      <details className="mt-6 bg-gray-800/50 rounded-xl p-3 border border-gray-700">
        <summary className="cursor-pointer text-sm font-semibold text-gray-300">
          Ver datos del snapshot
        </summary>
        <pre className="text-xs text-gray-400 mt-2 whitespace-pre-wrap">
          {JSON.stringify(snapshot, null, 2)}
        </pre>
      </details>
    </motion.div>
  );
}
