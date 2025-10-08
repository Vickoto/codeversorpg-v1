
"use client";
import { useState, useEffect, useRef } from "react";
import FloatingNumber from "@/components/FloatingNumber";
import { Effect, EffectType } from "@/lib/types/effects";

export default function BattleArenaPage() {
  const [floatingEffects, setFloatingEffects] = useState<Effect[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  // Refs de héroe, aliados y monstruos
  const heroRef = useRef<HTMLDivElement>(null);
  const allyRef = useRef<HTMLDivElement>(null);
  const monsterRef = useRef<HTMLDivElement>(null);

  const triggerEffect = (effect: Omit<Effect, 'id'>) => {
    const newEffect = { ...effect, id: `${Date.now()}-${Math.random()}` };
    setFloatingEffects(prev => [...prev, newEffect]);
    setTimeout(() => {
      setFloatingEffects(prev => prev.filter(e => e.id !== newEffect.id));
    }, 1500);
  };

  const getPositionRelativeToArena = (targetRef: React.RefObject<HTMLDivElement>) => {
    if (!targetRef.current) return { x: 0, y: 0 };
    const rect = targetRef.current.getBoundingClientRect();
    const arena = document.querySelector(".arena-container")?.getBoundingClientRect();
    const x = rect.left - (arena?.left ?? 0) + rect.width / 2;
    const y = rect.top - (arena?.top ?? 0);
    return { x, y };
  };

  // Ejemplo: héroe ataca monstruo
  const handleHeroAttack = () => {
    const pos = getPositionRelativeToArena(monsterRef);
    triggerEffect({ value: 120, type: EffectType.DAMAGE, source: "Fireball", crit: true, position: pos });
  };

  // Ejemplo: aliado recibe heal
  const handleAllyHeal = () => {
    const pos = getPositionRelativeToArena(allyRef);
    triggerEffect({ value: 80, type: EffectType.HEAL, source: "Healing Light", position: pos });
  };

  return (
    <div className={`arena-container relative w-full h-screen`}>
      {/* Héroe */}
      <div ref={heroRef} className="hero absolute left-20 top-40 cursor-pointer z-10 text-5xl">
        🧙‍♂️
      </div>

      {/* Aliado */}
      <div ref={allyRef} className="ally absolute left-40 top-40 z-10 text-5xl">
        🧝‍♂️
      </div>

      {/* Monstruo */}
      <div ref={monsterRef} className="monster absolute right-20 top-40 z-10 text-5xl">
        👹
      </div>

      {/* Botones de prueba */}
      <div className="absolute bottom-10 left-10 flex gap-2 z-20">
        <button onClick={handleHeroAttack} className="bg-red-500 p-2 rounded">Héroe ataca</button>
        <button onClick={handleAllyHeal} className="bg-green-500 p-2 rounded">Aliado cura</button>
      </div>

      {/* Capa de números flotantes */}
      <div className="floating-layer pointer-events-none absolute inset-0 z-50">
        {floatingEffects.map((effect) => (
          <FloatingNumber key={effect.id} effect={effect} />
        ))}
      </div>
    </div>
  );
}
