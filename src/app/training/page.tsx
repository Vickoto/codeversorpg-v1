"use client";

import { TrainingHUD } from "@/components/HUD/TrainingHUD";
import { useSimulation } from "@/hooks/useSimulation"; // Importamos el nuevo hook

export default function TrainingPage() {
  const { snapshot, cycle } = useSimulation(); // Obtenemos el estado desde el Corazón del Crisol

  return (
    <div className="w-full h-full flex items-center justify-center">
      {snapshot ? (
        <TrainingHUD externalSnapshot={snapshot} cycle={cycle} />
      ) : (
        <div className="text-center text-white">
          <p>Cargando...</p>
          <p>Ciclo: {cycle}</p>
        </div>
      )}
    </div>
  );
}
