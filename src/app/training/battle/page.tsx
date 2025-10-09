
'use client';

import { useState, useRef } from "react";
import FloatingNumber from "@/components/FloatingNumber";
import { Effect, EffectType } from "@/lib/types/effects";

export default function BattleArenaPage() {
  const [floatingEffects, setFloatingEffects] = useState<Omit<Effect, 'id'>[]>([]);
  const [isMobile, setIsMobile] = useState(false); // Placeholder, you should use your useIsMobile hook

  // Refs de héroe, aliados y monstruos
  const heroRef = useRef<HTMLDivElement>(null);
  const allyRef = useRef<HTMLDivElement>(null);
  const monsterRef = useRef<HTMLDivElement>(null);

  const triggerEffect = (effect: Omit<Effect, 'id'>) => {
    const newEffect = { ...effect, id: crypto.randomUUID() };
    setFloatingEffects(prev => [...prev, newEffect]);

    // Eliminar efecto después de animación (~1.5s)
    setTimeout(() => {
      setFloatingEffects(prev => prev.filter(e => e.id !== newEffect.id));
    }, 1500);
  };

  const getPositionRelativeToArena = (targetRef: React.RefObject<HTMLDivElement>) => {
    if (!targetRef.current) return { x: 0, y: 0 };
    const rect = targetRef.current.getBoundingClientRect();
    const arena = document.querySelector(".arena-container")?.getBoundingClientRect();
    
    if (!arena) return { x: rect.left, y: rect.top };

    // Posición aleatoria cerca del centro del objetivo
    const x = rect.left - arena.left + (rect.width / 2) + (Math.random() * 40 - 20);
    const y = rect.top - arena.top + (rect.height / 2) + (Math.random() * 40 - 20);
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
  
    // Ejemplo: enemigo recibe DoT
  const handleMonsterDot = () => {
    const pos = getPositionRelativeToArena(monsterRef);
    triggerEffect({ value: 25, type: EffectType.DOT, source: "Poison", position: pos });
  };

    // Ejemplo: Héroe recibe buff
  const handleHeroBuff = () => {
    const pos = getPositionRelativeToArena(heroRef);
    triggerEffect({ value: 1, type: EffectType.BUFF, source: "Strength Up", position: pos });
  };


  return (
    <div className={`arena-container relative w-full h-screen bg-gray-900 text-white overflow-hidden`}>
        <div className="absolute inset-0 bg-[url('/sprites/training_arena_sim.jpg')] bg-cover bg-center opacity-50" />

      {/* Héroe */}
      <div ref={heroRef} onClick={handleHeroBuff} className="absolute left-[15%] top-[50%] -translate-y-1/2 cursor-pointer z-10 text-6xl">
        🧙‍♂️
      </div>

      {/* Aliado */}
      <div ref={allyRef} onClick={handleAllyHeal} className="absolute left-[30%] top-[60%] -translate-y-1/2 cursor-pointer z-10 text-6xl">
        🧝‍♂️
      </div>

      {/* Monstruo */}
      <div ref={monsterRef} onClick={handleHeroAttack} className="absolute right-[15%] top-[50%] -translate-y-1/2 cursor-pointer z-10 text-8xl">
        👹
      </div>

      {/* Botones de prueba */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4 z-20">
        <button onClick={handleHeroAttack} className="px-4 py-2 bg-red-600 rounded-lg shadow-lg">Ataque de Héroe</button>
        <button onClick={handleAllyHeal} className="px-4 py-2 bg-green-600 rounded-lg shadow-lg">Curar Aliado</button>
        <button onClick={handleMonsterDot} className="px-4 py-2 bg-purple-600 rounded-lg shadow-lg">DoT al Monstruo</button>
        <button onClick={handleHeroBuff} className="px-4 py-2 bg-blue-600 rounded-lg shadow-lg">Buff al Héroe</button>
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

