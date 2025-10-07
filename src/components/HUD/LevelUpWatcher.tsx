
"use client";
import { useEffect, useRef } from "react";

function playLevelUpSound(type: "vida" | "alma") {
  const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.connect(g);
  g.connect(ctx.destination);

  o.type = "square";

  if (type === "vida") {
    o.frequency.setValueAtTime(330, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(660, ctx.currentTime + 0.3);
  } else {
    o.frequency.setValueAtTime(220, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.3);
  }

  g.gain.setValueAtTime(0.2, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
  o.start();
  o.stop(ctx.currentTime + 0.4);
}

type Props = {
  levelVida?: number;
  levelAlma?: number;
  expVida?: number;
  expAlma?: number;
  onGlow?: (color: string) => void;
};

export default function LevelUpWatcher({
  levelVida = 1,
  levelAlma = 1,
  expVida = 0,
  expAlma = 0,
  onGlow,
}: Props) {
  const last = useRef({ levelVida, levelAlma, expVida, expAlma });

  useEffect(() => {
    const prev = last.current;

    if (levelVida > prev.levelVida) {
      playLevelUpSound("vida");
      onGlow?.("rgba(0,255,128,0.8)");
    }

    if (levelAlma > prev.levelAlma) {
      playLevelUpSound("alma");
      onGlow?.("rgba(120,150,255,0.9)");
    }

    last.current = { levelVida, levelAlma, expVida, expAlma };
  }, [levelVida, levelAlma, expVida, expAlma, onGlow]);

  return null;
}
