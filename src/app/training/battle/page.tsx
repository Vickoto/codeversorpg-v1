"use client";
import { useEffect, useRef, useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import FloatingNumber from "@/components/FloatingNumber";
import { createEffect } from "@/lib/utils/effects";
import type { FloatingEffect, Effect, EffectType } from "@/lib/types/effects";

type Hero = { id: number; name: string; hp: number; maxHp: number; mp: number; exp: number; level: number };
type Enemy = { id: number; name: string; hp: number; maxHp: number; mp?: number; exp?: number; level?: number };
type ActiveEffect = {
  id: string;
  targetType: "enemy" | "hero";
  targetId: number;
  kind: "dot" | "hot";
  power: number; 
  ticksLeft: number;
  sourceSpellId: string;
};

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

  const [selectedEnemy, setSelectedEnemy] = useState<number | null>(null);
  const [activeHeroId, setActiveHeroId] = useState<number | null>(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const [floatingEffects, setFloatingEffects] = useState<FloatingEffect[]>([]);
  const [activeEffects, setActiveEffects] = useState<ActiveEffect[]>([]);
  const [expGain, setExpGain] = useState(0);
  const [victory, setVictory] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  // Helper para añadir efectos flotantes
  const showFloatingEffect = (targetId: string, effect: Omit<Effect, 'id'>) => {
    const targetElement = document.getElementById(targetId);
    if (!targetElement) return;

    const rect = targetElement.getBoundingClientRect();
    const newEffect: FloatingEffect = {
      ...effect,
      id: `${Date.now()}-${Math.random()}`,
      position: {
        x: rect.left + rect.width / 2 - 20, // Centrado
        y: rect.top,
      },
    };
    setFloatingEffects(prev => [...prev, newEffect]);
  };
  
  const handleAnimationComplete = (id: string) => {
    setFloatingEffects(prev => prev.filter(effect => effect.id !== id));
  };
  
  // Lógica para DOT y HOT
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveEffects(prevEffects => {
        const remainingEffects: ActiveEffect[] = [];
        prevEffects.forEach(effect => {
          if (effect.ticksLeft > 0) {
            if (effect.kind === 'dot') {
              setEnemies(prevEnemies => prevEnemies.map(e => e.id === effect.targetId ? { ...e, hp: Math.max(0, e.hp - effect.power) } : e));
              showFloatingEffect(`enemy-${effect.targetId}`, createEffect(effect.power, "dot", effect.sourceSpellId));
            } else if (effect.kind === 'hot') {
              setHeroes(prevHeroes => prevHeroes.map(h => h.id === effect.targetId ? { ...h, hp: Math.min(h.maxHp, h.hp + effect.power) } : h));
              showFloatingEffect(`hero-${effect.targetId}`, createEffect(effect.power, "hot", effect.sourceSpellId));
            }
            remainingEffects.push({ ...effect, ticksLeft: effect.ticksLeft - 1 });
          }
        });
        return remainingEffects;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const attack = (heroId: number, type: "physical" | "magic" | "heal" | "dot" | "hot", aoe: boolean = false) => {
    // Lógica de ataque y curación
  };
  
  return (
    <div className="battle-arena p-2 bg-gray-900 text-white min-h-screen flex flex-col items-center">
       <h2 className="text-xl mb-3 text-center">BattleArena – Efectos Flotantes</h2>

      <div className={`battle-field relative flex ${isMobile ? "flex-col justify-between" : "flex-row justify-between"} w-full h-[calc(100vh-100px)]`}>
          <div className="enemies flex gap-4 justify-center">
            {enemies.map((enemy) => (
              <div
                key={enemy.id}
                id={`enemy-${enemy.id}`}
                className={`enemy p-2 rounded w-20 sm:w-full text-center cursor-pointer bg-gray-800 ${selectedEnemy === enemy.id ? "selected" : ""}`}
              >
                <div className="enemy-name text-xs">{enemy.name}</div>
                <div className="enemy-stats text-xs mt-1">
                  <div>HP: {enemy.hp} / {enemy.maxHp}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="battle-center flex-1"></div>
          <div className="heroes flex gap-4 justify-center">
            {heroes.map((hero) => (
              <div
                key={hero.id}
                id={`hero-${hero.id}`}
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

        {floatingEffects.map((effect) => (
          <div key={effect.id} style={{ position: 'fixed', left: effect.position.x, top: effect.position.y, zIndex: 100 }}>
             <FloatingNumber effect={effect} onAnimationComplete={() => handleAnimationComplete(effect.id)} />
          </div>
        ))}
      
      <style jsx>{`
        .enemy.selected { box-shadow: 0 0 8px 3px #ff4444; }
      `}</style>
    </div>
  );
}
