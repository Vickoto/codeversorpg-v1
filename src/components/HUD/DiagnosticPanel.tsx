"use client";

import React, { useState, useEffect } from "react";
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
            {vida && (
              <>
                <VitalBar label="Vida" value={vida.hp} max={vida.maxHP} color="bg-red-500" />
                <VitalBar label={`EXP Vida (Nivel ${vida.nivel})`} value={vida.exp} max={vida.expMax} color="bg-green-400" showPercent={false} />
              </>
            )}

            {alma && (
              <>
                <VitalBar label="Alma" value={alma.mp} max={alma.maxMP} color="bg-blue-500" />
                <VitalBar label={`EXP Alma (Nivel ${alma.nivel})`} value={alma.exp} max={alma.expMax} color="bg-purple-400" showPercent={false} />
              </>
            )}

            {energia && <VitalBar label="Energía" value={energia.valor} max={energia.maxValor} color="bg-yellow-400" />}
          </div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
}
