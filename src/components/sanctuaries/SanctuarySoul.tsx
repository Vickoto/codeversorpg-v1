"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { almasDisponibles } from "@/lib/simulation/souls";

export default function SanctuarySoul({ personaje, onChangeSoul }: any) {
  const [seleccion, setSeleccion] = useState(personaje.almaActiva?.id || "");

  return (
    <div className="p-4 space-y-4 bg-gradient-to-b from-purple-900/30 to-black/40 rounded-xl">
      <h2 className="text-lg font-bold text-purple-300">Santuario del Alma</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {almasDisponibles.map(alma => (
          <div
            key={alma.id}
            className={`p-3 rounded-xl border ${
              seleccion === alma.id ? "border-purple-400 bg-purple-900/30" : "border-gray-700 bg-black/20"
            }`}
          >
            <h3 className="text-purple-200 font-semibold">{alma.nombre}</h3>
            <p className="text-sm text-gray-400 mb-2">{alma.descripcion}</p>
            <Button
              size="sm"
              onClick={() => {
                setSeleccion(alma.id);
                onChangeSoul(alma.id);
              }}
            >
              {seleccion === alma.id ? "Equipada" : "Equipar"}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
