"use client";

import { useSimulation } from "@/hooks/useSimulation";
import SoundPanel from "@/components/hud/SoundPanel";

export default function ControlPanel() {
  const snapshot = useSimulation();

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center w-full px-6 py-3 bg-neutral-900/60 border-b border-neutral-700 backdrop-blur-md">
      {/* 🔊 Controles de sonido */}
      <div className="flex items-center gap-3">
        <SoundPanel />
      </div>

      {/* 🌐 Indicadores del Crisol */}
      <div className="text-sm text-neutral-400">
        Sistema de Monitoreo Activo ⚙️ {snapshot ? `(Ciclo: ${snapshot.cycle})` : ''}
      </div>
    </div>
  );
}
