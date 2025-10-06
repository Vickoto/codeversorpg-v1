
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, X } from "lucide-react";
import { soundEngine } from "@/lib/sound/soundEngine";

export default function SoundDiagnostics() {
  const [open, setOpen] = useState(false);

  const handlePlay = (sound: string) => {
    try {
      soundEngine.init();
      soundEngine.play(sound);
    } catch (e) {
      console.warn("[Audio] No se pudo reproducir el sonido:", e);
    }
  };

  return (
    <div className="relative inline-block">
      {/* 🎧 Botón principal */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 bg-neutral-800 text-white px-3 py-2 rounded-lg hover:bg-neutral-700 transition-all shadow-md"
      >
        <Volume2 className="w-5 h-5 text-blue-400" />
        <span className="font-semibold">Diagnóstico</span>
      </button>

      {/* 🎛️ Panel flotante */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 w-56 bg-black/80 backdrop-blur-md border border-neutral-700 rounded-xl shadow-lg p-4 z-50"
          >
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-semibold text-blue-300">
                Panel Sonoro
              </h3>
              <button
                onClick={() => setOpen(false)}
                className="text-neutral-400 hover:text-red-400 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Botones de prueba */}
            <div className="flex flex-col gap-2">
              <button
                onClick={() => handlePlay("exp_gain")}
                className="bg-neutral-700 hover:bg-blue-700 text-white py-1.5 rounded-md transition-all"
              >
                ✨ EXP Gain
              </button>
              <button
                onClick={() => handlePlay("level_up")}
                className="bg-neutral-700 hover:bg-green-700 text-white py-1.5 rounded-md transition-all"
              >
                🧬 Level Up
              </button>
              <button
                onClick={() => handlePlay("error")}
                className="bg-neutral-700 hover:bg-red-700 text-white py-1.5 rounded-md transition-all"
              >
                ❌ Error
              </button>
              <button
                onClick={() => handlePlay("alert")}
                className="bg-neutral-700 hover:bg-yellow-600 text-white py-1.5 rounded-md transition-all"
              >
                ⚠️ Alerta
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
