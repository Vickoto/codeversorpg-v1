
"use client";
import React, { useState, useRef, useEffect } from "react";
import clsx from "clsx";

type EffectType = "damage" | "heal" | "buff" | "debuff" | "dot" | "hot";
interface Effect {
  id: number;
  value: number;
  type: EffectType;
  position: { x: number; y: number };
}

export default function BattleArenaFinalDarkGlow() {
  const [isMobile, setIsMobile] = useState(false);
  const [effects, setEffects] = useState<Effect[]>([]);
  const [selectedTarget, setSelectedTarget] = useState<HTMLElement | null>(null);

  const arenaRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const allyRef = useRef<HTMLDivElement>(null);
  const monster1Ref = useRef<HTMLDivElement>(null);
  const monster2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const triggerEffect = (value: number, type: EffectType, target: HTMLElement | null) => {
    if (!arenaRef.current || !target) return;
    const arenaRect = arenaRef.current.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const pos = {
      x: targetRect.left - arenaRect.left + targetRect.width / 2,
      y: targetRect.top - arenaRect.top,
    };
    const id = Date.now();
    const newEffect: Effect = { id, value, type, position: pos };
    setEffects((prev) => [...prev, newEffect]);
    setTimeout(() => setEffects((prev) => prev.filter((e) => e.id !== id)), 1500);
  };

  const handleAttack = () => {
    if (selectedTarget) triggerEffect(-Math.floor(Math.random() * 100 + 50), "damage", selectedTarget);
  };
  const handleHeal = () => {
    if (selectedTarget) triggerEffect(Math.floor(Math.random() * 80 + 30), "heal", selectedTarget);
  };

  const FloatingNumber = ({ effect }: { effect: Effect }) => (
    <div
      className={clsx(
        "absolute text-xl font-bold transition-all duration-1000 ease-out pointer-events-none",
        effect.type === "damage" && "text-red-400 drop-shadow-[0_0_8px_#ff0000]",
        effect.type === "heal" && "text-green-400 drop-shadow-[0_0_8px_#00ff66]",
        effect.type === "buff" && "text-blue-400 drop-shadow-[0_0_8px_#00ccff]",
        effect.type === "debuff" && "text-purple-400 drop-shadow-[0_0_8px_#aa00ff]"
      )}
      style={{
        left: effect.position.x,
        top: effect.position.y,
        transform: "translate(-50%, -50%)",
        animation: "floatUp 1.5s ease-out forwards",
      }}
    >
      {effect.type === "damage" ? effect.value : `+${effect.value}`}
    </div>
  );

  return (
    <div
      ref={arenaRef}
      className="relative w-full h-screen bg-gradient-to-b from-gray-900 to-black overflow-hidden flex flex-col items-center justify-center"
    >
      {/* FONDO */}
      <div className="absolute inset-0 bg-[url('/sprites/training_arena_sim.jpg')] bg-cover bg-center opacity-30" />

      {/* MONSTRUOS ARRIBA */}
      <div className="flex gap-12 absolute top-24">
        <div
          ref={monster1Ref}
          onClick={() => !isMobile && setSelectedTarget(monster1Ref.current)}
          className={clsx(
            "cursor-pointer text-6xl transition-all",
            selectedTarget === monster1Ref.current && "drop-shadow-[0_0_10px_#ff3333]"
          )}
        >
          👹
        </div>
        <div
          ref={monster2Ref}
          onClick={() => !isMobile && setSelectedTarget(monster2Ref.current)}
          className={clsx(
            "cursor-pointer text-6xl transition-all",
            selectedTarget === monster2Ref.current && "drop-shadow-[0_0_10px_#ff3333]"
          )}
        >
          🐉
        </div>
      </div>

      {/* HÉROES ABAJO */}
      <div className="flex gap-12 absolute bottom-24">
        <div
          ref={heroRef}
          onClick={() => !isMobile && setSelectedTarget(heroRef.current)}
          className={clsx(
            "cursor-pointer text-6xl transition-all",
            selectedTarget === heroRef.current && "drop-shadow-[0_0_10px_#00ff66]"
          )}
        >
          🧙‍♂️
        </div>
        <div
          ref={allyRef}
          onClick={() => !isMobile && setSelectedTarget(allyRef.current)}
          className={clsx(
            "cursor-pointer text-6xl transition-all",
            selectedTarget === allyRef.current && "drop-shadow-[0_0_10px_#00ff66]"
          )}
        >
          🧝‍♂️
        </div>
      </div>

      {/* EFECTOS FLOTANTES */}
      <div className="absolute inset-0 pointer-events-none z-50">
        {effects.map((effect) => (
          <FloatingNumber key={effect.id} effect={effect} />
        ))}
      </div>

      {/* HUD HÍBRIDO */}
      <div className="absolute bottom-6 flex flex-col items-center gap-3">
        {isMobile && (
          <div className="flex gap-2 mb-2">
            <button
              onClick={() => setSelectedTarget(heroRef.current)}
              className={clsx(
                "px-2 py-1 bg-emerald-700 text-white rounded",
                selectedTarget === heroRef.current && "ring-2 ring-lime-400"
              )}
            >
              🧙 Héroe
            </button>
            <button
              onClick={() => setSelectedTarget(allyRef.current)}
              className={clsx(
                "px-2 py-1 bg-emerald-700 text-white rounded",
                selectedTarget === allyRef.current && "ring-2 ring-lime-400"
              )}
            >
              🧝 Aliado
            </button>
            <button
              onClick={() => setSelectedTarget(monster1Ref.current)}
              className={clsx(
                "px-2 py-1 bg-red-700 text-white rounded",
                selectedTarget === monster1Ref.current && "ring-2 ring-red-400"
              )}
            >
              👹 Enemigo 1
            </button>
            <button
              onClick={() => setSelectedTarget(monster2Ref.current)}
              className={clsx(
                "px-2 py-1 bg-red-700 text-white rounded",
                selectedTarget === monster2Ref.current && "ring-2 ring-red-400"
              )}
            >
              🐉 Enemigo 2
            </button>
          </div>
        )}

        <div className="flex gap-4">
          <button
            onClick={handleAttack}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-md active:scale-95 transition-all"
          >
            ⚔️ Atacar
          </button>
          <button
            onClick={handleHeal}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-md active:scale-95 transition-all"
          >
            💚 Curar
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes floatUp {
          0% {
            opacity: 1;
            transform: translate(-50%, 0);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -80px);
          }
        }
      `}</style>
    </div>
  );
}
