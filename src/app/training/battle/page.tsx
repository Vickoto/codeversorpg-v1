'use client';
import React, { useState, useRef, useEffect, useCallback } from "react";
import clsx from "clsx";
import CharacterCard from "@/components/CharacterCard";
import StatsHUD from "@/components/StatsHUD";
import SkillsWindow from "@/components/SkillsWindow";
import BattleResultModal from "@/components/BattleResultModal";
import FloatingNumber from "@/components/FloatingNumber";
import { Effect, EffectType } from "@/lib/types/effects";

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
  target: 'enemy' | 'ally';
};

export default function BattleArenaPage() {
  // Refs para calcular la posición de los efectos
  const heroRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const enemyRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const [heroes, setHeroes] = useState<Character[]>([
    { id: "mage", emoji: "🧙‍♂️", name: "Mago", role: "Hechicero", hp: 100, maxHp: 100, mp: 80, maxMp: 80, levelLife: 1, levelJob: 10, skills: [
        { id: "fireball", name: "Bola de Fuego", emoji: "🔥", damage: 120, cost: 20, target: 'enemy' },
        { id: "heal", name: "Curar", emoji: "💚", heal: 60, cost: 15, target: 'ally' },
      ] },
    { id: "warrior", emoji: "⚔️", name: "Guerrero", role: "Combatiente", hp: 120, maxHp: 120, energy: 60, maxEnergy: 60, levelLife: 1, levelJob: 10, skills: [
        { id: "slash", name: "Corte", emoji: "🗡️", damage: 80, cost: 10, target: 'enemy' },
        { id: "shield", name: "Defensa", emoji: "🛡️", heal: 30, cost: 5, target: 'ally' },
      ] },
  ]);

  const [enemies, setEnemies] = useState<Character[]>([
    { id: "monster1", emoji: "👹", name: "Bestia", role: "Enemigo", hp: 150, maxHp: 150, levelLife: 1, skills: [] },
    { id: "monster2", emoji: "🐉", name: "Dragón", role: "Enemigo", hp: 200, maxHp: 200, levelLife: 1, skills: [] },
  ]);

  const [turnOrder, setTurnOrder] = useState<string[]>(() => [...heroes.map(h => h.id), ...enemies.map(e => e.id)]);
  const [turnIndex, setTurnIndex] = useState(0);
  const activeTurnId = turnOrder[turnIndex];

  const [floatingEffects, setFloatingEffects] = useState<Effect[]>([]);
  const [actionView, setActionView] = useState<"main" | "skills" | "items" | "targeting">("main");
  const [battleState, setBattleState] = useState<"running" | "victory" | "defeat">("running");
  const [pendingSkill, setPendingSkill] = useState<Skill | null>(null);

  const getPositionRelativeToTarget = (targetRef: HTMLDivElement | null) => {
    if (!targetRef) return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const rect = targetRef.getBoundingClientRect();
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

  const applyDamage = (targetId: string, damage: number) => {
    setEnemies(prev => prev.map(e => e.id === targetId ? {...e, hp: Math.max(0, e.hp - damage)} : e));
    setHeroes(prev => prev.map(h => h.id === targetId ? {...h, hp: Math.max(0, h.hp - damage)} : h));
  };

  const applyHeal = (targetId: string, heal: number) => {
    setHeroes(prev => prev.map(h => h.id === targetId ? {...h, hp: Math.min(h.maxHp, h.hp + heal)} : h));
  };

  const nextTurn = useCallback(() => {
    setTurnIndex(prev => (prev + 1) % turnOrder.length);
  }, [turnOrder.length]);

  useEffect(() => {
    const activeCharacter = enemies.find(e => e.id === activeTurnId);
    if(activeCharacter) {
      // Turno del enemigo
      setTimeout(() => {
        const targetHero = heroes[Math.floor(Math.random() * heroes.length)];
        const damage = 20; // Daño de ejemplo
        const targetRef = heroRefs.current[targetHero.id];
        const pos = getPositionRelativeToTarget(targetRef);
        
        triggerEffect({ value: damage, type: "DAMAGE", source: "Golpe Monstruoso", position: pos });
        applyDamage(targetHero.id, damage);
        
        console.log(`[Artífice Log] El enemigo ${activeCharacter.name} ataca a ${targetHero.name}.`);
        nextTurn();
      }, 1000);
    }
  }, [activeTurnId, enemies, heroes, nextTurn]);

  const handleSkillSelection = (skill: Skill) => {
    setPendingSkill(skill);
    setActionView("targeting");
  };

  const handleTargetSelection = (target: Character) => {
    if (!pendingSkill) return;

    const { damage, heal, target: skillTargetType } = pendingSkill;
    const isHeroTarget = heroes.some(h => h.id === target.id);

    if ((skillTargetType === 'enemy' && isHeroTarget) || (skillTargetType === 'ally' && !isHeroTarget)) {
      console.log(`[Artífice Log] Acción inválida: No se puede usar ${pendingSkill.name} en ${target.name}.`);
      return;
    }

    const targetRef = isHeroTarget ? heroRefs.current[target.id] : enemyRefs.current[target.id];
    const pos = getPositionRelativeToTarget(targetRef);

    if (damage) {
      triggerEffect({ value: damage, type: "DAMAGE", source: pendingSkill.name, position: pos });
      applyDamage(target.id, damage);
    } else if (heal) {
      triggerEffect({ value: heal, type: "HEAL", source: pendingSkill.name, position: pos });
      applyHeal(target.id, heal);
    }

    setPendingSkill(null);
    setActionView("main");
    nextTurn();
  };

  const activeCharacter = heroes.find(h => h.id === activeTurnId);

  return (
    <div className="arena-container relative w-full h-screen bg-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('/sprites/training_arena_sim.jpg')] bg-cover bg-center opacity-50" />

      {/* Héroes */}
      <div className="absolute left-5 top-1/2 -translate-y-1/2 flex flex-col gap-6">
        {heroes.map((hero) => (
          <div key={hero.id} ref={el => (heroRefs.current[hero.id] = el)} onClick={() => actionView === 'targeting' && handleTargetSelection(hero)}>
            <CharacterCard {...hero} selected={activeTurnId === hero.id} />
          </div>
        ))}
      </div>

      {/* Enemigos */}
      <div className="absolute right-5 top-1/2 -translate-y-1/2 flex flex-col gap-6">
        {enemies.map((enemy) => (
          <div key={enemy.id} ref={el => (enemyRefs.current[enemy.id] = el)} onClick={() => actionView === 'targeting' && handleTargetSelection(enemy)}>
            <CharacterCard {...enemy} />
          </div>
        ))}
      </div>

      {/* Bottom Bar / Ventanas */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-full max-w-lg">
        {actionView === "main" && (
          <div className="flex justify-around bg-slate-800/80 p-3 rounded-xl backdrop-blur-sm border border-slate-700">
            <button className="px-4 py-2 rounded-lg hover:bg-slate-700 disabled:opacity-50" disabled={!activeCharacter}>Atacar</button>
            <button onClick={() => setActionView("skills")} className="px-4 py-2 rounded-lg hover:bg-slate-700 disabled:opacity-50" disabled={!activeCharacter}>Habilidades</button>
            <button className="px-4 py-2 rounded-lg hover:bg-slate-700 disabled:opacity-50" disabled={!activeCharacter}>Objetos</button>
            <button className="px-4 py-2 rounded-lg hover:bg-slate-700">Huida</button>
          </div>
        )}
        {actionView === "skills" && (
          <SkillsWindow
            visible={true}
            characterName={activeCharacter?.name || ""}
            skills={activeCharacter?.skills || []}
            onSkillSelect={handleSkillSelection}
            onClose={() => setActionView("main")}
          />
        )}
        {actionView === "targeting" && (
          <div className="text-center bg-slate-800/80 p-3 rounded-xl backdrop-blur-sm border border-primary">
            <p>Selecciona un objetivo para <span className="font-bold text-primary">{pendingSkill?.name}</span></p>
            <button onClick={() => setActionView('skills')} className="text-xs text-muted-foreground mt-1">Cancelar</button>
          </div>
        )}
      </div>

      {/* Efectos Flotantes */}
      <div className="floating-layer pointer-events-none absolute inset-0 z-50">
        {floatingEffects.map((effect) => (
          <FloatingNumber key={effect.id} effect={effect} />
        ))}
      </div>

      {/* Modal de Resultado */}
      <BattleResultModal state={battleState} onRetry={() => setBattleState("running")} onExit={() => console.log("Salir de la arena")} />
    </div>
  );
}
