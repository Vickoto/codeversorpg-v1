
"use client";
import { useState, useEffect, useRef } from "react";
import FloatingNumber from "@/components/FloatingNumber";
import { Effect, EffectType } from "@/lib/types/effects";
import { useIsMobile } from "@/hooks/use-mobile";
import { createEffect } from "@/lib/utils/effects";


type Hero = { id: number; name: string; hp: number; maxHp: number; mp: number; exp: number; level: number };
type Enemy = { id: number; name: string; hp: number; maxHp: number; mp?: number; exp?: number; level?: number };

export default function BattleArenaFinalDarkGlow() {
  const [heroes, setHeroes] = useState<Hero[]>([
    { id: 1, name: "Hero 1", hp: 100, maxHp: 100, mp: 50, exp: 0, level: 1 },
    { id: 2, name: "Hero 2", hp: 120, maxHp: 120, mp: 30, exp: 0, level: 1 },
    { id: 3, name: "Hero 3", hp: 90, maxHp: 90, mp: 40, exp: 0, level: 1 },
  ]);

  const [enemies, setEnemies] = useState<Enemy[]>([
    { id: 1, name: "Enemy 1", hp: 80, maxHp: 80 },
    { id: 2, name: "Enemy 2", hp: 60, maxHp: 60 },
    { id: 3, name: "Enemy 3", hp: 70, maxHp: 70 },
  ]);
  
  const [floatingEffects, setFloatingEffects] = useState<Omit<Effect, 'id'>[]>([]);
  const arenaRef = useRef<HTMLDivElement>(null);
  const targetRefs = useRef<Map<string, HTMLDivElement | null>>(new Map());
  const isMobile = useIsMobile();
  
  const [expGain, setExpGain] = useState(0);
  const [victory, setVictory] = useState(false);

  // Función para disparar efecto, ahora usa el ID del objetivo
  const triggerEffect = (targetId: string, value: number, type: EffectType, crit = false) => {
    const targetElement = targetRefs.current.get(targetId);
    const arenaElement = arenaRef.current;
    if (!targetElement || !arenaElement) return;

    const targetRect = targetElement.getBoundingClientRect();
    const arenaRect = arenaElement.getBoundingClientRect();
    
    const x = targetRect.left + targetRect.width / 2 - arenaRect.left;
    const y = targetRect.top + targetRect.height / 2 - arenaRect.top;

    const effect = createEffect(value, type, "Spell", crit);

    setFloatingEffects(prev => [...prev, { ...effect, position: { x, y } }]);
  };
  
  const handleAttack = () => {
    triggerEffect('enemy-2', 120, EffectType.DAMAGE, true);
    triggerEffect('hero-1', 50, EffectType.HOT, false);
  };


  return (
    <div ref={arenaRef} className={`arena-container relative overflow-visible flex flex-col items-center justify-between min-h-screen bg-gray-900 text-white p-2`}>
      <h2 className="text-xl mb-3 text-center">BattleArena – Efectos Flotantes</h2>

      <div className={`battle-field relative flex w-full flex-grow ${isMobile ? "flex-col justify-between" : "flex-row justify-between"}`}>
          {/* Enemigos */}
          <div className={`enemies flex gap-4 ${isMobile ? "justify-center order-1" : "flex-col w-1/4 justify-start items-end"}`}>
            {enemies.map(enemy => (
              <div
                key={enemy.id}
                id={`enemy-${enemy.id}`}
                ref={el => targetRefs.current.set(`enemy-${enemy.id}`, el)}
                className={`enemy p-2 rounded w-20 sm:w-full text-center cursor-pointer bg-gray-800`}
              >
                <div className="enemy-name text-xs">{enemy.name}</div>
                <div className="enemy-stats text-xs mt-1">
                  <div>HP: {enemy.hp} / {enemy.maxHp}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="battle-center flex-1"></div>

          {/* Héroes */}
          <div className={`heroes flex gap-4 ${isMobile ? "justify-center order-2" : "flex-col w-1/4 justify-start items-start"}`}>
            {heroes.map((hero) => (
              <div
                key={hero.id}
                id={`hero-${hero.id}`}
                ref={el => targetRefs.current.set(`hero-${hero.id}`, el)}
                className="hero relative p-2 bg-gray-800 rounded w-20 sm:w-full cursor-pointer"
              >
                <div className="hero-name text-center text-xs">{hero.name} (Lv {hero.level})</div>
                <div className="hero-stats text-xs mt-1">
                   <div>HP: {hero.hp} / {hero.maxHp}</div>
                   <div>MP: {hero.mp}</div>
                </div>
              </div>
            ))}
          </div>
      </div>
      
      <button onClick={handleAttack} className="my-4 bg-blue-600 px-4 py-2 rounded">Disparar Efecto de Prueba</button>

      {/* Renderizar efectos flotantes */}
      {floatingEffects.map((effect, index) => (
        <FloatingNumber key={index} effect={effect} />
      ))}

      {/* Estilos para los números flotantes y glows */}
      <style jsx>{`
        @keyframes floatUp { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(-70px); opacity: 0; } }
        @keyframes glow { 0% { text-shadow: 0 0 5px #fff, 0 0 10px currentColor; } 100% { text-shadow: 0 0 15px #fff, 0 0 20px currentColor; } }

        .float-damage { color: #aa1111; text-shadow: 0 0 5px #ff5555, 0 0 10px #cc3333, 0 0 15px #aa1111; font-weight: bold; animation: floatUp 1.5s ease-out, glow 1.5s ease-in-out infinite alternate; }
        .float-magic { color: #5511aa; text-shadow: 0 0 5px #8855ff, 0 0 10px #7733cc, 0 0 15px #5511aa; font-weight: bold; animation: floatUp 1.5s ease-out, glow 1.5s ease-in-out infinite alternate; }
        .float-heal { color: #11aa11; text-shadow: 0 0 5px #55ff55, 0 0 10px #33cc33, 0 0 15px #11aa11; font-weight: bold; animation: floatUp 1.5s ease-out, glow 1.5s ease-in-out infinite alternate; }
      `}</style>
    </div>
  );
}

