"use client";

import { useEffect, useRef } from "react";

type Props = {
  levelVida?: number;
  levelAlma?: number;
  expVida?: number;
  expAlma?: number;
  onGlow?: (color: string) => void;
  onLevel?: (which: "vida" | "alma") => void;
};

export default function LevelUpWatcher({
  levelVida = 1,
  levelAlma = 1,
  expVida = 0,
  expAlma = 0,
  onGlow,
  onLevel,
}: Props) {
  const last = useRef({ levelVida, levelAlma });

  useEffect(() => {
    if (levelVida > last.current.levelVida) {
      onGlow?.("#facc15");
      onLevel?.("vida");
    }
    if (levelAlma > last.current.levelAlma) {
      onGlow?.("#c084fc");
      onLevel?.("alma");
    }
    last.current = { levelVida, levelAlma };
  }, [levelVida, levelAlma, onGlow, onLevel]);

  return null;
}
