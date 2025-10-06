"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { simulationCore } from "@/lib/simulation-core";
import { useSimulation } from "@/hooks/useSimulation";

/* 🎵 Mini motor de sonido retro (8-bit style) */
const soundEngine = {
  enabled: true,
  context: typeof window !== "undefined" ? new (window.AudioContext || (window as any).webkitAudioContext)() : null,

  play(type: "level_up" | "exp_gain" | "toggle_on" | "toggle_off" | "button_click") {
    if (!this.enabled || !this.context) return;
    const ctx = this.context;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    let freq = 440;
    switch (type) {
      case "level_up": freq = 660; break;
      case "exp_gain": freq = 880; break;
      case "toggle_on": freq = 240; break;
      case "toggle_off": freq = 160; break;
      case "button_click": freq = 500; break;
    }

    osc.type = "square";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  },

  setEnabled(state: boolean) {
    this.enabled = state;
  }
};

export default function ControlPanel() {
  const [open, setOpen] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState<boolean>(() => {
    try {
      if (typeof window === "undefined") return true;
      const v = localStorage.getItem("crisol_audio");
      return v === null ? true : v === "true";
    } catch {
      return true;
    }
  });
  const [hudScale, setHudScale] = useState<number>(() => {
    try {
      if (typeof window === "undefined") return 1;
      const v = localStorage.getItem("crisol_hud_scale");
      return v ? Number(v) : 1;
    } catch {
      return 1;
    }
  });
  const [themeDark, setThemeDark] = useState<boolean>(() => {
    try {
      if (typeof window === "undefined") return true;
      const v = localStorage.getItem("crisol_theme_dark");
      return v === null ? true : v === "true";
    } catch {
      return true;
    }
  });
  const [showGlow, setShowGlow] = useState(false);

  const ref = useRef<HTMLDivElement | null>(null);
  const startY = useRef<number | null>(null);

  const snapshot = useSimulation();
  const cycle = snapshot?.cycle ?? 0;
  const isSimRunning = snapshot?.running ?? true;

  // ⚙️ FPS tracker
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

  // 🎛️ Persist settings + toggle audio
  useEffect(() => {
    try {
      localStorage.setItem("crisol_audio", String(audioEnabled));
      localStorage.setItem("crisol_hud_scale", String(hudScale));
      localStorage.setItem("crisol_theme_dark", String(themeDark));
    } catch {}
    soundEngine.setEnabled(audioEnabled);
  }, [audioEnabled, hudScale, themeDark]);

  // 🖐️ Cerrar por click afuera o swipe down
  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onTouchStart(e: TouchEvent) {
      startY.current = e.touches[0].clientY;
    }
    function onTouchMove(e: TouchEvent) {
      if (startY.current !== null) {
        const delta = e.touches[0].clientY - startY.current;
        if (delta > 60) setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("mousedown", onDoc);
      document.addEventListener("touchstart", onTouchStart);
      document.addEventListener("touchmove", onTouchMove);
    }
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("touchmove", onTouchMove);
    };
  }, [open]);

  // 🧠 Control principal
  function toggleSimulation() {
    if (!simulationCore) return;
    const running = simulationCore.getSnapshot()?.running ?? true;
    if (running) {
      simulationCore.stop?.();
    } else {
      simulationCore.start?.();
      soundEngine.play("toggle_on");
    }
  }

  // 🎵 Feedback sonoro
  function playSound(s: any) {
    if (audioEnabled) {
      soundEngine.play(s);
      setShowGlow(true);
      setTimeout(() => setShowGlow(false), 200);
    }
  }

  return (
    <div className="fixed top-4 right-4 z-50" ref={ref}>
      {/* 🔘 Botón flotante */}
      <motion.button
        onClick={() => {
          setOpen((o) => !o);
          playSound("button_click");
        }}
        animate={{ scale: showGlow ? 1.2 : 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 15 }}
        aria-label="Abrir control del Crisol"
        className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-800/80 to-slate-700/70 border border-slate-600 shadow-lg flex items-center justify-center"
      >
        <span className="text-white text-lg">
          {audioEnabled ? "🔊" : "🔇"}
        </span>
      </motion.button>

      {/* 🧩 Panel desplegable */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.86, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22 }}
            className="mt-2 w-72 bg-black/80 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl p-3 text-white"
            style={{ transformOrigin: "top right" }}
          >
            <div className="flex justify-between items-center mb-2">
              <div className="text-sm font-semibold">Control del Crisol</div>
              <div className="text-xs text-slate-400">v2.3 · RETRO-ECHO</div>
            </div>

            <div className="space-y-3 text-sm text-slate-200">
              {/* 🎧 Audio */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <div className="font-medium">Audio</div>
                  <div className="text-xs text-slate-400">{audioEnabled ? "Activado" : "Silenciado"}</div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setAudioEnabled((a) => !a);
                      playSound(audioEnabled ? "toggle_off" : "toggle_on");
                    }}
                    className="px-2 py-1 bg-slate-700/60 rounded-md text-xs"
                  >
                    {audioEnabled ? "Silenciar" : "Activar"}
                  </button>
                  <button
                    onClick={() => playSound("exp_gain")}
                    className="px-2 py-1 bg-slate-700/40 rounded-md text-xs"
                  >
                    Probar
                  </button>
                </div>
              </div>

              {/* 🧪 Crisol */}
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
                    onClick={() => {
                      simulationCore.reset?.();
                      playSound("level_up");
                    }}
                    className="px-2 py-1 bg-slate-700/40 rounded-md text-xs"
                  >
                    Reiniciar
                  </button>
                </div>
              </div>

              {/* 📊 Sistema */}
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
