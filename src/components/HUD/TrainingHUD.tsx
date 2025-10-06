"use client";
import React, { useEffect, useState } from "react";
import { deepClone } from "@/lib/utils/deepCopy";

export default function TrainingHUD({ externalSnapshot, cycle }: any) {
  const [local, setLocal] = useState<any>(null);
  const [diagnostico, setDiagnostico] = useState(false);

  useEffect(() => {
    if (externalSnapshot) setLocal(deepClone(externalSnapshot));
  }, [externalSnapshot]);

  if (!local) return <div className="text-gray-400">Cargando...</div>;

  const pct = (val: number, max: number) =>
    `${Math.min((val / max) * 100, 100)}%`;

  return (
    <div className="relative w-full h-full text-white font-mono">
      {/* 🧩 Botón Diagnóstico */}
      <button
        onClick={() => setDiagnostico(!diagnostico)}
        className="absolute top-4 right-4 px-4 py-2 bg-gray-800/60 hover:bg-gray-700/80 text-sm rounded-lg shadow-lg border border-gray-600"
      >
        🧩 Diagnóstico
      </button>

      {/* HUD principal */}
      <div className="absolute bottom-6 left-6 space-y-3 bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-gray-700 shadow-lg w-[320px]">
        <div className="text-lg font-semibold text-center">HUD del Crisol de Pruebas</div>

        {/* ❤️ HP */}
        <div>
          <div>HP</div>
          <div className="w-full bg-gray-700 h-4 rounded-xl overflow-hidden">
            <div
              className="h-full bg-red-500 transition-all duration-500"
              style={{ width: pct(local.hp, local.maxHp) }}
            ></div>
          </div>
          <div className="text-sm">{local.hp.toFixed(1)} / {local.maxHp}</div>
        </div>

        {/* 🔵 MP */}
        <div>
          <div>MP</div>
          <div className="w-full bg-gray-700 h-4 rounded-xl overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-500"
              style={{ width: pct(local.mp, local.maxMp) }}
            ></div>
          </div>
          <div className="text-sm">{local.mp.toFixed(1)} / {local.maxMp}</div>
        </div>

        {/* ⚡ Energía */}
        <div>
          <div>Energía</div>
          <div className="w-full bg-gray-700 h-4 rounded-xl overflow-hidden">
            <div
              className="h-full bg-yellow-400 transition-all duration-500"
              style={{ width: pct(local.energia, local.maxEnergia) }}
            ></div>
          </div>
          <div className="text-sm">{local.energia.toFixed(1)} / {local.maxEnergia}</div>
        </div>

        {/* 💚 Nivel de Vida */}
        <div>
          <div>Nivel de Vida: Lv. {local.vida?.nivel}</div>
          <div className="w-full bg-gray-700 h-3 rounded-xl overflow-hidden">
            <div
              className="h-full bg-green-500 transition-all duration-500"
              style={{ width: pct(local.vida?.exp, local.vida?.maxExp) }}
            ></div>
          </div>
          <div className="text-sm">
            {local.vida?.exp.toFixed(1)} / {local.vida?.maxExp.toFixed(1)}
          </div>
        </div>

        {/* 💜 Alma (Job) */}
        <div>
          <div>Alma (Job): Lv. {local.alma?.nivel}</div>
          <div className="w-full bg-gray-700 h-3 rounded-xl overflow-hidden">
            <div
              className="h-full bg-purple-500 transition-all duration-500"
              style={{ width: pct(local.alma?.exp, local.alma?.maxExp) }}
            ></div>
          </div>
          <div className="text-sm">
            {local.alma?.exp.toFixed(1)} / {local.alma?.maxExp.toFixed(1)}
          </div>
        </div>
      </div>

      {/* 📊 Panel Diagnóstico */}
      {diagnostico && (
        <div className="absolute top-0 right-0 w-[340px] h-full bg-gray-900/80 backdrop-blur-lg border-l border-gray-700 p-4 overflow-y-auto text-sm">
          <h3 className="text-lg font-semibold mb-2">📊 Diagnóstico del Crisol</h3>
          <div className="text-gray-300 space-y-1">
            <div><b>Ciclo:</b> {cycle}</div>
            <div><b>HP:</b> {local.hp.toFixed(2)} / {local.maxHp}</div>
            <div><b>MP:</b> {local.mp.toFixed(2)} / {local.maxMp}</div>
            <div><b>Energía:</b> {local.energia.toFixed(2)} / {local.maxEnergia}</div>
            <div><b>Vida:</b> Lv {local.vida?.nivel} ({local.vida?.exp.toFixed(2)} / {local.vida?.maxExp.toFixed(2)})</div>
            <div><b>Alma:</b> Lv {local.alma?.nivel} ({local.alma?.exp.toFixed(2)} / {local.alma?.maxExp.toFixed(2)})</div>
          </div>
        </div>
      )}
    </div>
  );
}
