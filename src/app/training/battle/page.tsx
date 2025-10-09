
'use client';
import React, { useState, useRef, useEffect } from "react";
import clsx from "clsx";
import FloatingNumber from "@/components/FloatingNumber";
import BattleResultModal from "@/components/BattleResultModal";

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

export type Effect = {
  id: string;
  value: number;
  type: "DAMAGE" | "HEAL" | "BUFF" | "DOT";
  source: string;
  position: { x: number; y: number };
};

export default function BattleArenaPage() {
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
    { id: "monster", emoji: "👹", name: "Bestia", role: "Enemigo", hp: 150, maxHp: 150, levelLife: 1, skills: [] },
  ]);

  const [floatingEffects, setFloatingEffects] = useState<Effect[]>([]);
  const [activeTurnId, setActiveTurnId] = useState<string>(heroes[0].id); // Primer héroe
  const [actionView, setActionView] = useState<"main" | "skills" | "items">("main");
  const [battleState, setBattleState] = useState<"running" | "victory" | "defeat">("running");

  // Escalado dinámico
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

  const triggerEffect = (newEffect: Omit<Effect, "id">) => {
    const effectWithId = { ...newEffect, id: crypto.randomUUID() };
    setFloatingEffects(prev => [...prev, effectWithId]);
    setTimeout(() => setFloatingEffects(prev => prev.filter(e => e.id !== effectWithId.id)), 1500);
  };

  const handleSkill = (skillId: string) => {
    const hero = heroes.find(h => h.id === activeTurnId);
    if (!hero) return;
    const skill = hero.skills.find(s => s.id === skillId);
    if (!skill) return;

    // Ejemplo: aplicar al primer enemigo
    const targetRef = enemyRefs.current[enemies[0].id];
    const pos = getPositionRelativeToTarget(targetRef);

    triggerEffect({
      value: skill.damage || skill.heal || 0,
      type: skill.damage ? "DAMAGE" : "HEAL",
      source: skill.name,
      position: pos,
    });

    setActionView("main");
  };

  return (
    <div className="arena-container relative w-full h-screen bg-gray-900 text-white overflow-hidden">

      <div className="absolute inset-0 bg-[url('/sprites/training_arena_sim.jpg')] bg-cover bg-center opacity-50" />

      {/* Héroes */}
      <div className="absolute left-5 top-20 flex flex-col gap-4">
        {heroes.map((hero, idx) => (
          <div key={hero.id} ref={el => heroRefs.current[hero.id] = el} className="flex flex-col items-center">
            <div className="text-center">{hero.name} (Lvl {hero.levelLife}/{hero.levelJob})</div>
            <div style={{ fontSize: `${getAvatarSize(heroes)}px` }}>{hero.emoji}</div>
            <div className="flex flex-col items-center text-sm mt-1 w-20">
              <div className="bg-red-600 h-2 w-full rounded" style={{ width: `${(hero.hp / hero.maxHp) * 100}%` }} />
              {hero.mp !== undefined && <div className="bg-blue-600 h-2 w-full rounded mt-1" style={{ width: `${(hero.mp / hero.maxMp) * 100}%` }} />}
              {hero.energy !== undefined && <div className="bg-yellow-500 h-2 w-full rounded mt-1" style={{ width: `${(hero.energy / hero.maxEnergy) * 100}%` }} />}
            </div>
          </div>
        ))}
      </div>

      {/* Enemigos */}
      <div className="absolute right-5 top-20 flex flex-col gap-4">
        {enemies.map(enemy => (
          <div key={enemy.id} ref={el => enemyRefs.current[enemy.id] = el} className="flex flex-col items-center">
            <div className="text-center">{enemy.name} (Lvl {enemy.levelLife})</div>
            <div style={{ fontSize: `${getAvatarSize(enemies)}px` }}>{enemy.emoji}</div>
            <div className="flex flex-col items-center text-sm mt-1 w-20">
              <div className="bg-red-600 h-2 w-full rounded" style={{ width: `${(enemy.hp / enemy.maxHp) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Bar / Ventanas */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-full max-w-md">
        {actionView === "main" && (
          <div className="flex justify-around bg-slate-700 p-2 rounded-lg">
            <button>Atacar</button>
            <button onClick={() => setActionView("skills")}>Habilidades</button>
            <button>Objetos</button>
            <button>Huida</button>
          </div>
        )}
        {actionView === "skills" && (
          <div className="flex flex-col bg-slate-800 p-2 rounded-lg max-h-40 overflow-y-auto">
            <button className="self-start mb-2" onClick={() => setActionView("main")}>← Volver</button>
            {heroes.find(h => h.id === activeTurnId)?.skills.map(skill => (
              <div key={skill.id} className="flex justify-between p-1 hover:bg-slate-700 rounded" onClick={() => handleSkill(skill.id)}>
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
        onRetry={() => setBattleState("running")}
        onExit={() => console.log("Salir de la arena")}
      />
    </div>
  );
}
