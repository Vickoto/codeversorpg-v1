"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LevelUpWatcher from "./LevelUpWatcher";
import VitalBar from "./VitalBar";
import { soundEngine } from "@/lib/sound/soundEngine";

type Props = {
  snapshot: any;
  cycle: number;
};

export default function DiagnosticPanel({ snapshot, cycle }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [glowColor, setGlowColor] = useState<string | null>(null);

  if (!snapshot) return null;

  const stats = snapshot.stats ?? {
    hp: snapshot.vida?.hp,
    mp: snapshot.alma?.mp,
    energy: snapshot.energia?.valor,
    hpMax: snapshot.vida?.maxHP,
    mpMax: snapshot.alma?.maxMP,
    energyMax: snapshot.energia?.maxValor,
  };

  const vida = snapshot.vida ?? {
    hp: stats.hp ?? 0,
    maxHP: stats.hpMax ?? 100,
    nivel: snapshot.level ?? 1,
    exp: snapshot.training?.expLife ?? snapshot.exp ?? 0,
    expMax: snapshot.training?.expLifeMax ?? 100,
  };

  const alma = snapshot.alma ?? {
    mp: stats.mp ?? 0,
    maxMP: stats.mpMax ?? 100,
    nivel: snapshot.soulLevel ?? 1,
    exp: snapshot.training?.expSoul ?? 0,
    expMax: snapshot.training?.expSoulMax ?? 100,
  };

  const energia = snapshot.energia ?? {
    valor: stats.energy ?? 0,
    maxValor: stats.energyMax ?? 100,
  };

  // 💡 Efecto Glow
  const glowStyle = useMemo(() => {
    if (!glowColor) return {};
    return {
      boxShadow: `0 0 18px ${glowColor}, inset 0 0 10px ${glowColor}`,
    } as React.CSSProperties;
  }, [glowColor]);

  const handleLevel = (which: "vida" | "alma") => {
    try {
      soundEngine.play("level_up");
    } catch {}
  };

  return (
    <AnimatePresence>
      <motion.div
        layout
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.26 }}
        className="p-4 bg-neutral-800 rounded-2xl shadow-md w-80 border border-gray-700"
        style={glowStyle}
      >
        <LevelUpWatcher
          levelVida={vida.nivel}
          levelAlma={alma.nivel}
          expVida={vida.exp}
          expAlma={alma.exp}
          onGlow={(c) => {
            setGlowColor(c);
            setTimeout(() => setGlowColor(null), 550);
          }}
          onLevel={handleLevel}
        />

        <div className="flex justify-between items-center mb-2">
          <h2 className="text-lg font-bold">📊 Diagnóstico del Crisol</h2>
          <button
            onClick={() => setExpanded((s) => !s)}
            className="px-2 py-1 bg-neutral-700 rounded-md hover:bg-neutral-600 transition text-sm"
            aria-label="Expandir diagnóstico"
          >
            {expanded ? "✕" : "⚙️"}
          </button>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-xs text-neutral-300">
            <div>🔁 Ciclo</div>
            <div className="font-medium">{cycle}</div>
          </div>

          <div className="space-y-2">
            <VitalBar label="Vida" value={vida.hp ?? 0} max={vida.maxHP ?? 100} color="bg-red-500" />
            <VitalBar label="Alma" value={alma.mp ?? 0} max={alma.maxMP ?? 100} color="bg-blue-500" />
            <VitalBar label="Energía" value={energia.valor ?? 0} max={energia.maxValor ?? 100} color="bg-yellow-400" />
          </div>

          {expanded && (
            <div className="mt-3 border-t border-neutral-600 pt-2 space-y-1 text-sm text-neutral-200">
              <div>🧬 Nivel de Vida: <span className="font-medium">{vida.nivel}</span></div>
              <div>✨ EXP Vida: <span className="font-medium">{(vida.exp ?? 0).toFixed(1)} / {vida.expMax ?? "-"}</span></div>
              <div>🔮 Nivel de Alma: <span className="font-medium">{alma.nivel}</span></div>
              <div>✨ EXP Alma: <span className="font-medium">{(alma.exp ?? 0).toFixed(1)} / {alma.expMax ?? "-"}</span></div>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
