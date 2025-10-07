"use client";
import { useEffect, useRef } from "react";

function playLevelUpSound(type: "vida" | "alma") {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g);
    g.connect(ctx.destination);
    o.type = "square";

    if (type === "vida") {
      o.frequency.setValueAtTime(440, ctx.currentTime);
      o.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.28);
    } else {
      o.frequency.setValueAtTime(330, ctx.currentTime);
      o.frequency.exponentialRampToValueAtTime(660, ctx.currentTime + 0.28);
    }

    g.gain.setValueAtTime(0.18, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    o.start();
    o.stop(ctx.currentTime + 0.45);
  } catch {
    // silent fail on older browsers
  }
}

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
  const last = useRef({ levelVida, levelAlma, expVida, expAlma });

  useEffect(() => {
    const prev = last.current;

    if (levelVida > prev.levelVida) {
      onGlow?.("rgba(0,200,120,0.9)");
      playLevelUpSound("vida");
      onLevel?.("vida");
    }

    if (levelAlma > prev.levelAlma) {
      onGlow?.("rgba(100,150,255,0.95)");
      playLevelUpSound("alma");
      onLevel?.("alma");
    }

    last.current = { levelVida, levelAlma, expVida, expAlma };
  }, [levelVida, levelAlma, expVida, expAlma, onGlow, onLevel]);

  return null;
}
