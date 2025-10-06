
"use client";
import { useEffect, useRef } from "react";
import { soundEngine } from "@/lib/simulation/soundEngine";

interface LevelUpWatcherProps {
  levelVida: number;
  levelAlma: number;
  expVida: number;
  expAlma: number;
  onGlow?: (color: string) => void;
}

/**
 * 🎺 LevelUpWatcher
 * Detecta incrementos de EXP o nivel y reproduce sonidos y efectos visuales.
 */
export function LevelUpWatcher({
  levelVida,
  levelAlma,
  expVida,
  expAlma,
  onGlow,
}: LevelUpWatcherProps) {
  const prevVida = useRef({ nivel: levelVida, exp: expVida });
  const prevAlma = useRef({ nivel: levelAlma, exp: expAlma });

  useEffect(() => {
    // Sonido corto al ganar EXP
    if (expVida > prevVida.current.exp || expAlma > prevAlma.current.exp) {
      soundEngine.playEcho("exp_gain");
    }

    // Fanfarria al subir de nivel
    if (levelVida > prevVida.current.nivel) {
      soundEngine.playEcho("levelup_vida");
      onGlow?.("gold");
    }
    if (levelAlma > prevAlma.current.nivel) {
      soundEngine.playEcho("levelup_alma");
      onGlow?.("cyan");
    }

    prevVida.current = { nivel: levelVida, exp: expVida };
    prevAlma.current = { nivel: levelAlma, exp: expAlma };
  }, [levelVida, levelAlma, expVida, expAlma, onGlow]);

  return null; // componente invisible, solo escucha
}
