
'use client';
import React, { useState, useRef, useEffect } from "react";
import clsx from "clsx";
import CharacterCard from "@/components/CharacterCard";
import StatsHUD from "@/components/StatsHUD";
import SkillsWindow from "@/components/SkillsWindow";
import BattleResultModal from "@/components/BattleResultModal";
import { Effect, EffectType } from "@/lib/types/effects";

// Fallback del componente por si la animación no está en el componente original
const FloatingNumber = ({ effect }: { effect: { position: {x:number, y:number}, type: EffectType, value: number } }) => (
    <>
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(-40px); opacity: 0; }
        }
        .float-bubble {
          position: absolute;
          transform: translate(-50%, -50%);
          font-weight: 700;
          text-shadow: 0 2px 6px rgba(0,0,0,0.6);
          animation: floatUp 1.2s ease-out forwards;
          pointer-events: none;
        }
      `}</style>
      <div
        className="float-bubble"
        style={{ left: `${effect.position.x}px`, top: `${effect.position.y}px`, color: effect.type === "HEAL" ? "#34D399" : "#FB7185" }}
      >
        {effect.type === "HEAL" ? `+${effect.value}` : `-${effect.value}`}
      </div>
    </>
);


export type Character = {
  id: string;
  emoji: string;
  name: string;
  role: string;
  hp: number;
  maxHp: number;
  mp?: number;
  maxMp?: number;
  energy?: number;
  maxEnergy?: number;
  levelLife: number;
  levelJob?: number;
  skills: Skill[];
};

export type Skill = {
  id: string;
  name: string;
  emoji: string;
  damage?: number;
  heal?: number;
  cost?: number;
};

type FloatingLocal = {
  id: string;
  value: number;
  type: EffectType;
  source?: string;
  position: { x: number; y: number };
};

export default function BattleArenaPage() {
  const HERO_DAMAGE = 10; // Daño plano héroe
  const MONSTER_DAMAGE = 8; // Daño plano enemigo
  
  // Refs para héroes y enemigos
  const heroRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const enemyRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const [heroes, setHeroes] = useState<Character[]>([
    { id: "mage", emoji: "🧙‍♂️", name: "Mago", role: "Hechicero", hp: 100, maxHp: 100, mp: 80, maxMp: 80, levelLife: 1, levelJob: 10, skills: [
        { id: "fireball", name: "Bola de Fuego", emoji: "🔥", damage: 120, cost: 20 },
        { id: "heal", name: "Curar", emoji: "💚", heal: 60, cost: 15 },
      ] },
    { id: "warrior", emoji: "⚔️", name: "Guerrero", role: "Combatiente", hp: 120, maxHp: 120, energy: 60, maxEnergy: 60, levelLife: 1, levelJob: 10, skills: [
        { id: "slash", name: "Corte", emoji: "🗡️", damage: 80, cost: 10 },
        { id: "shield", name: "Defensa", emoji: "🛡️", heal: 30, cost: 5 },
      ] },
  ]);

  const [enemies, setEnemies] = useState<Character[]>([
    { id: "monster", emoji: "👹", name: "Bestia", role: "Enemigo", hp: 150, maxHp: 150, levelLife: 1, levelJob: 5, skills: [] },
  ]);

  const [floatingEffects, setFloatingEffects] = useState<FloatingLocal[]>([]);
  const [activeTurnId, setActiveTurnId] = useState<string>(heroes[0].id);
  const [selectedTargetId, setSelectedTargetId] = useState<string | null>(null);
  const [actionView, setActionView] = useState<"main" | "skills" | "items">("main");
  const [battleState, setBattleState] = useState<"running" | "victory" | "defeat">("running");

  const getAvatarSize = (group: Character[]) => {
    const base = 80;
    const size = base / group.length;
    return Math.max(size, 30);
  };

  const getPositionRelativeToTarget = (target: HTMLDivElement | null) => {
    if (!target) return { x: 0, y: 0 };
    const rect = target.getBoundingClientRect();
    const arena = document.querySelector(".arena-container")?.getBoundingClientRect();
    if (!arena) return { x: rect.left, y: rect.top };
    return {
      x: rect.left - arena.left + rect.width / 2,
      y: rect.top - arena.top + rect.height / 2,
    };
  };

  const triggerEffect = (value: number, type: EffectType, source: string | undefined, pos: { x: number; y: number }) => {
    const id = crypto.randomUUID();
    setFloatingEffects(prev => [...prev, { id, value, type, source, position: pos }]);
    setTimeout(() => setFloatingEffects(prev => prev.filter(f => f.id !== id)), 1400);
  };
  
  const handleAttack = () => {
    const attacker = heroes.find(h => h.id === activeTurnId);
    if (!attacker) return;
  
    let target: Character | undefined;
    if (enemies.length === 1) {
      target = enemies[0];
    } else if (selectedTargetId) {
      target = enemies.find(e => e.id === selectedTargetId);
    } else {
      console.warn("Selecciona un objetivo para atacar.");
      return;
    }
  
    if (!target) return;
  
    const targetRef = enemyRefs.current[target.id];
    const pos = getPositionRelativeToTarget(targetRef);
    triggerEffect(HERO_DAMAGE, "DAMAGE", attacker.name, pos);
  
    setEnemies(prev =>
      prev.map(e => e.id === target!.id ? { ...e, hp: Math.max(e.hp - HERO_DAMAGE, 0) } : e)
    );
  
    setSelectedTargetId(null);
    nextTurn();
  };

  const monsterAction = (monster: Character) => {
    const target = heroes.find(h => h.hp > 0);
    if (!target) return;
  
    const targetRef = heroRefs.current[target.id];
    const pos = getPositionRelativeToTarget(targetRef);
    triggerEffect(MONSTER_DAMAGE, "DAMAGE", monster.name, pos);
  
    setHeroes(prev =>
      prev.map(h => h.id === target.id ? { ...h, hp: Math.max(h.hp - MONSTER_DAMAGE, 0) } : h)
    );
  
    // Retraso para que el turno del jugador se sienta más reactivo
    setTimeout(() => {
        nextTurn();
    }, 1000);
  };

  const nextTurn = () => {
    const allCharacters = [...heroes, ...enemies];
    const aliveCharacters = allCharacters.filter(c => c.hp > 0);
    if (aliveCharacters.length === 0) {
        setBattleState("defeat"); // O empate
        return;
    };

    if (aliveCharacters.every(c => enemies.map(e => e.id).includes(c.id))) {
        setBattleState("defeat");
        return;
    }
    if (aliveCharacters.every(c => heroes.map(h => h.id).includes(c.id))) {
        setBattleState("victory");
        return;
    }

    const currentIndex = aliveCharacters.findIndex(c => c.id === activeTurnId);
    const nextIndex = (currentIndex + 1) % aliveCharacters.length;
    const nextChar = aliveCharacters[nextIndex];
    setActiveTurnId(nextChar.id);

    if (enemies.some(e => e.id === nextChar.id)) {
        setTimeout(() => monsterAction(nextChar), 500); // Pequeño delay para el turno del monstruo
    }
  };

  return (
    <div className="arena-container relative w-full h-screen bg-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('/sprites/training_arena_sim.jpg')] bg-cover bg-center opacity-50" />

      {/* Héroes */}
      <div className="absolute left-5 top-20 flex flex-col gap-4">
        {heroes.map(hero => {
          const isActive = hero.id === activeTurnId;
          const isSelectedTarget = hero.id === selectedTargetId;
          return (
            <div
              key={hero.id}
              ref={el => heroRefs.current[hero.id] = el}
              className={clsx("flex flex-col items-center p-1 cursor-pointer", { "turn-active": isActive, "selected": isSelectedTarget })}
              onClick={() => setSelectedTargetId(hero.id)}
            >
              <div className="text-center">{hero.name} (Lvl {hero.levelLife}/{hero.levelJob})</div>
              <div style={{ fontSize: `${getAvatarSize(heroes)}px` }}>{hero.emoji}</div>
              <div className="flex flex-col items-center text-sm mt-1 w-20">
                <div className="bg-red-600 h-2 w-full rounded" style={{ width: `${(hero.hp / hero.maxHp) * 100}%` }} />
                {hero.mp !== undefined && <div className="bg-blue-600 h-2 w-full rounded mt-1" style={{ width: `${(hero.mp / hero.maxMp!) * 100}%` }} />}
                {hero.energy !== undefined && <div className="bg-yellow-500 h-2 w-full rounded mt-1" style={{ width: `${(hero.energy! / hero.maxEnergy!) * 100}%` }} />}
              </div>
            </div>
          );
        })}
      </div>

      {/* Enemigos */}
      <div className="absolute right-5 top-20 flex flex-col gap-4">
        {enemies.map(enemy => {
          const isSelected = enemy.id === selectedTargetId;
          return (
            <div
              key={enemy.id}
              ref={el => enemyRefs.current[enemy.id] = el}
              className={clsx("flex flex-col items-center p-1 cursor-pointer", { "selected": isSelected })}
              onClick={() => setSelectedTargetId(enemy.id)}
            >
              <div className="text-center">{enemy.name} (Lvl {enemy.levelLife})</div>
              <div style={{ fontSize: `${getAvatarSize(enemies)}px` }}>{enemy.emoji}</div>
              <div className="flex flex-col items-center text-sm mt-1 w-20">
                <div className="bg-red-600 h-2 w-full rounded" style={{ width: `${(enemy.hp / enemy.maxHp) * 100}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Bar / Ventanas */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-full max-w-md">
        {actionView === "main" && (
          <div className="flex justify-around bg-slate-700 p-2 rounded-lg">
            <button onClick={handleAttack} disabled={!heroes.some(h => h.id === activeTurnId)}>Atacar</button>
            <button onClick={() => setActionView("skills")} disabled={!heroes.some(h => h.id === activeTurnId)}>Habilidades</button>
            <button disabled={!heroes.some(h => h.id === activeTurnId)}>Objetos</button>
            <button disabled={!heroes.some(h => h.id === activeTurnId)}>Huida</button>
          </div>
        )}
        {actionView === "skills" && (
          <div className="flex flex-col bg-slate-800 p-2 rounded-lg max-h-40 overflow-y-auto">
            <button className="self-start mb-2" onClick={() => setActionView("main")}>← Volver</button>
            {(heroes.find(h => h.id === activeTurnId)?.skills || []).map(skill => (
              <div key={skill.id} className="flex justify-between p-1 hover:bg-slate-700 rounded">
                <span>{skill.emoji} {skill.name}</span>
                <span>{skill.damage ? `Daña ${skill.damage}` : `Cura ${skill.heal}`} | Coste {skill.cost}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating Effects */}
      <div className="floating-layer pointer-events-none absolute inset-0 z-50">
        {floatingEffects.map(effect => (
          <FloatingNumber key={effect.id} effect={effect} />
        ))}
      </div>

      {/* Modal de Resultado */}
      <BattleResultModal
        state={battleState}
        onRetry={() => {
            setHeroes(heroes.map(h => ({...h, hp: h.maxHp})));
            setEnemies(enemies.map(e => ({...e, hp: e.maxHp})));
            setActiveTurnId(heroes[0].id);
            setBattleState("running");
        }}
        onExit={() => console.log("Salir de la arena")}
      />
    </div>
  );
}
