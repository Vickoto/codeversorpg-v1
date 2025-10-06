"use client";

import React from "react";
import ControlPanel from "./HUD/ControlPanel";

export default function TrainingDashboard() {
  return (
    <section className="w-full h-full flex flex-col items-center justify-center text-white bg-gradient-to-b from-zinc-900 to-black">
      <ControlPanel />
      {/* 🔹 Encabezado */}
      <header className="w-full text-center py-6 border-b border-zinc-800">
        <h1 className="text-4xl font-bold text-amber-400 drop-shadow-md">
          ⚔️ Crisol de Pruebas
        </h1>
        <p className="text-zinc-400 text-sm mt-2">Versión base del panel de entrenamiento</p>
      </header>

      {/* 🔹 Cuerpo del panel */}
      <main className="flex flex-col md:flex-row gap-6 mt-10 px-4 max-w-5xl w-full justify-center">
        {/* Panel izquierdo */}
        <div className="flex-1 bg-zinc-800/60 rounded-2xl p-4 shadow-md border border-zinc-700">
          <h2 className="text-xl font-semibold mb-2 text-amber-300">Estadísticas</h2>
          <p className="text-zinc-400 text-sm">Atributos básicos del maniquí (placeholder).</p>
        </div>

        {/* Panel derecho */}
        <div className="flex-1 bg-zinc-800/60 rounded-2xl p-4 shadow-md border border-zinc-700">
          <h2 className="text-xl font-semibold mb-2 text-amber-300">Diagnóstico</h2>
          <p className="text-zinc-400 text-sm">
            Aquí se mostrará el estado del Crisol y las métricas de entrenamiento.
          </p>
        </div>
      </main>

      {/* 🔹 Pie */}
      <footer className="mt-10 text-zinc-500 text-sm">
        Motor del Crisol inactivo · Esperando activación del bucle
      </footer>
    </section>
  );
}
