"use client";

import React from "react";

export function SkillAcademy() {
  return (
    <div className="p-4 rounded-xl bg-gray-800 shadow-md text-gray-200">
      <h2 className="text-lg font-semibold text-amber-300 mb-2">
        📘 Santuario de la Academia
      </h2>
      <p className="text-sm mb-4">
        En este santuario puedes aprender o mejorar habilidades según el Job
        de tu alma actual. Usa puntos de Job obtenidos por experiencia de batalla.
      </p>

      <div className="p-3 bg-gray-700 rounded-lg text-sm text-gray-300">
        No hay habilidades disponibles todavía.
      </div>
    </div>
  );
}
