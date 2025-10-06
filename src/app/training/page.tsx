"use client";

import { TrainingHUD } from "@/components/HUD/TrainingHUD";
import { useSimulation } from "@/hooks/useSimulation"; // Se mantiene por si se necesita el ciclo en el futuro

export default function TrainingPage() {
  // El hook useSimulation se llama aquí, pero sus resultados ya no se pasan como props.
  // TrainingHUD ahora es autónomo y obtiene los datos por sí mismo.
  const { snapshot, cycle } = useSimulation(); 

  return (
    <div className="w-full h-full flex items-center justify-center">
      {snapshot ? (
        <TrainingHUD />
      ) : (
        <div className="text-center text-white">
          <p>Cargando...</p>
          <p>Ciclo: {cycle}</p>
        </div>
      )}
    </div>
  );
}
