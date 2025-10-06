
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { soundEngine } from "@/lib/sound/soundEngine";
import { simulationCore } from "@/lib/simulation-core";
import { useSimulation } from "@/hooks/useSimulation";

export default function ControlPanel() {
  const [open, setOpen] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState<boolean>(() => {
    try {
      if (typeof window === 'undefined') return true;
      const v = localStorage.getItem("crisol_audio");
      return v === null ? true : v === "true";
    } catch {
      return true;
    }
  });
  const [hudScale, setHudScale] = useState<number>(() => {
    try {
      if (typeof window === 'undefined') return 1;
      const v = localStorage.getItem("crisol_hud_scale");
      return v ? Number(v) : 1;
    } catch {
      return 1;
    }
  });
  const [themeDark, setThemeDark] = useState<boolean>(() => {
    try {
      if (typeof window === 'undefined') return true;
      const v = localStorage.getItem("crisol_theme_dark");
      return v === null ? true : v === "true";
    } catch {
      return true;
    }
  });
  const ref = useRef<HTMLDivElement | null>(null);
  const snapshot = useSimulation();
  const cycle = snapshot?.cycle ?? 0;
  const isSimRunning = snapshot?.running ?? true;

  // FPS estimate
  const [fps, setFps] = useState(60);
  useEffect(() => {
    let frame = 0;
    let last = performance.now();
    let raf = 0;
    const loop = () => {
      frame++;
      const now = performance.now();
      if (now - last >= 1000) {
        setFps(frame);
        frame = 0;
        last = now;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Apply saved HUD scale + theme + audio
  useEffect(() => {
    try {
      localStorage.setItem("crisol_audio", String(audioEnabled));
      localStorage.setItem("crisol_hud_scale", String(hudScale));
      localStorage.setItem("crisol_theme_dark", String(themeDark));
    } catch {}
    // toggle audio engine
    soundEngine.setEnabled(audioEnabled);
    try {
      simulationCore?.emit?.("log", `[Audio] ${audioEnabled ? "Ecos activados." : "Ecos desactivados."}`);
    } catch {}
  }, [audioEnabled, hudScale, themeDark]);

  // Close on outside click or touch
  useEffect(() => {
    function onDoc(e: MouseEvent | TouchEvent) {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    }
    if (open) {
      document.addEventListener("mousedown", onDoc);
      document.addEventListener("touchstart", onDoc); // 👈 soporte móvil
    }
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("touchstart", onDoc);
    };
  }, [open]);

  // Pause/Resume simulation
  function toggleSimulation() {
    if (!simulationCore) return;
    const running = simulationCore.getSnapshot()?.running ?? true;
    if (running) simulationCore.stop?.();
    else simulationCore.start?.();
  }

  return (
    <div className="fixed top-4 right-4 z-50" ref={ref}>
      {/* Floating button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Abrir control del Crisol"
        className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-800/80 to-slate-700/70 border border-slate-600 shadow-lg flex items-center justify-center"
      >
        <span className="text-white text-lg">
          {audioEnabled ? "🔊" : "🔇"}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.86, y:10 }}
            animate={{ opacity: 1, scale: 1, y:0 }}
            exit={{ opacity: 0, scale: 0.96, y:10 }}
            transition={{ duration: 0.22 }}
            className="mt-2 w-72 bg-black/80 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl p-3"
            style={{ transformOrigin: "top right" }}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-2">
              <div className="text-sm font-semibold text-white">Control del Crisol</div>
              <div className="text-xs text-slate-400">v1.6 · TAPCLOSE</div>
            </div>

            {/* Sections */}
            <div className="space-y-3 text-sm text-slate-200">

              {/* Audio */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <div className="font-medium">Audio</div>
                  <div className="text-xs text-slate-400">{audioEnabled ? "Activado" : "Silenciado"}</div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setAudioEnabled((a) => !a)}
                    className="px-2 py-1 bg-slate-700/60 rounded-md text-xs"
                  >
                    {audioEnabled ? "Silenciar" : "Activar"}
                  </button>
                  <button
                    onClick={() => {
                      if (audioEnabled) soundEngine.play("exp_gain");
                    }}
                    className="px-2 py-1 bg-slate-700/40 rounded-md text-xs"
                  >
                    Probar
                  </button>
                </div>
              </div>

              {/* Pantalla */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <div className="font-medium">Pantalla</div>
                  <div className="text-xs text-slate-400">Escala: {hudScale.toFixed(1)}x</div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min={0.7}
                    max={1.4}
                    step={0.1}
                    value={hudScale}
                    onChange={(e) => setHudScale(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <label className="text-xs text-slate-400">Tema</label>
                  <button
                    onClick={() => setThemeDark((d) => !d)}
                    className="px-2 py-1 bg-slate-700/40 rounded-md text-xs"
                  >
                    {themeDark ? "Oscuro" : "Claro"}
                  </button>
                </div>
              </div>

              {/* Crisol */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <div className="font-medium">Crisol</div>
                  <div className="text-xs text-slate-400">{isSimRunning ? 'Activo' : 'Pausado'}</div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={toggleSimulation}
                    className="px-2 py-1 bg-slate-700/60 rounded-md text-xs"
                  >
                   {isSimRunning ? 'Pausar' : 'Reanudar'}
                  </button>
                  <button
                    onClick={() => simulationCore.reset?.()}
                    className="px-2 py-1 bg-slate-700/40 rounded-md text-xs"
                  >
                    Reiniciar
                  </button>
                </div>
              </div>

              {/* Sistema */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <div className="font-medium">Sistema</div>
                  <div className="text-xs text-slate-400">Estadísticas</div>
                </div>
                <div className="text-xs text-slate-400 space-y-0.5">
                  <div>FPS (estim.): <span className="text-white font-medium">{fps}</span></div>
                  <div>Ciclo: <span className="text-white font-medium">{cycle}</span></div>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

    