"use client";

import React from "react";

export function SanctuarySoul() {
  return (
    <div className="p-4 rounded-xl bg-gray-800 shadow-md text-gray-200">
      <h2 className="text-lg font-semibold text-cyan-300 mb-2">
        🜂 Santuario del Alma
      </h2>
      <p className="text-sm mb-4">
        Aquí reside el alma activa de tu personaje — la piedra que define su Job.
        Solo puedes tener un alma equipada a la vez.
      </p>

      <div className="space-y-2">
        <div className="p-3 bg-gray-700 rounded-lg">
          <p className="text-sm text-gray-300">
            Alma actual: <span className="font-semibold text-white">No equipada</span>
          </p>
        </div>
        <button className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg text-white font-medium transition">
          Cambiar alma
        </button>
      </div>
    </div>
  );
}
