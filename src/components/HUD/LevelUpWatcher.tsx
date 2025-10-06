"use client";

import { useEffect, useRef } from "react";
import { soundEngine } from "@/lib/sound/soundEngine";

type Props = {
  levelVida?: number;
  levelAlma?: number;
  expVida?: number;
  expAlma?: number;
  onGlow?: (color: string) => void;
  onLevel?: (which: "vida" | "alma") => void;
};

export default function LevelUpWatcher({ levelVida = 1, levelAlma = 1, expVida = 0, expAlma = 0, onGlow, onLevel }: Props) {
  const last = useRef({ levelVida, levelAlma, expVida, expAlma });

  useEffect(() => {
    const prev = last.current;

    // ⚡ Detectar subida de nivel
    if (levelVida > prev.levelVida) {
      onGlow?.("hsl(200,100%,60%)");
      onLevel?.("vida");
      soundEngine.play("level_up");
    } else if (levelAlma > prev.levelAlma) {
      onGlow?.("hsl(280,90%,60%)");
      onLevel?.("alma");
      soundEngine.play("level_up");
    } else {
      // 💫 Detectar ganancia de EXP
      if (expVida > prev.expVida || expAlma > prev.expAlma) {
        onGlow?.("hsl(50,100%,60%)");
        soundEngine.play("exp_gain");
      }
    }

    last.current = { levelVida, levelAlma, expVida, expAlma };
  }, [levelVida, levelAlma, expVida, expAlma, onGlow, onLevel]);

  return null; // invisible
}
