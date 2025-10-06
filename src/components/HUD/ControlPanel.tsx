
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSimulation } from "@/hooks/useSimulation";
import SoundDiagnostics from "@/components/sound/SoundDiagnostics";
import { Button } from "../ui/button";
import { Volume, Volume1, Volume2, VolumeX } from "lucide-react";

// Placeholder for the main sound engine toggle
const SoundToggle = () => {
    const [volume, setVolume] = useState(1);
    const getIcon = () => {
        if (volume === 0) return <VolumeX />;
        if (volume < 0.5) return <Volume />;
        if (volume < 1) return <Volume1 />;
        return <Volume2 />;
    }
    return (
        <Button variant="outline" size="icon" onClick={() => setVolume(v => (v + 0.5) % 1.5)}>
           {getIcon()}
        </Button>
    )
};


export default function ControlPanel() {
  const snapshot = useSimulation();

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center w-full px-6 py-3 bg-neutral-900/60 border-b border-neutral-700 backdrop-blur-md">
      {/* 🔊 Controles de sonido */}
      <div className="flex items-center gap-3">
        <SoundToggle />
        <SoundDiagnostics />
      </div>

      {/* 🌐 Indicadores del Crisol */}
      <div className="text-sm text-neutral-400">
        Sistema de Monitoreo Activo ⚙️ {snapshot ? `(Ciclo: ${snapshot.cycle})` : ''}
      </div>
    </div>
  );
}
