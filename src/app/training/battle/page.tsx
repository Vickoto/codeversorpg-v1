'use client';
import React, { useState, useRef, useEffect } from "react";
import clsx from "clsx";
import CharacterCard from "@/components/CharacterCard";
import SkillsWindow from "@/components/SkillsWindow";
import BattleResultModal from "@/components/BattleResultModal";
import { Effect, EffectType } from "@/lib/types/effects";
import FloatingNumber from "@/components/FloatingNumber";
import { Button } from "@/components/ui/button";

// Tipos de datos locales para la Arena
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
  const HERO_DAMAGE = 10;
  const MONSTER_DAMAGE = 8;

  // Refs para calcular la posición de los efectos visuales
  const heroRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const enemyRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Estado de los combatientes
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

  // Estado de la UI y del combate
  const [floatingEffects, setFloatingEffects] = useState<FloatingLocal[]>([]);
  const [activeTurnId, setActiveTurnId] = useState<string>(heroes[0].id);
  const [selectedTargetId, setSelectedTargetId] = useState<string | null>(null);
  const [actionView, setActionView] = useState<"main" | "skills" | "items">("main");
  const [battleState, setBattleState] = useState<"running" | "victory" | "defeat">("running");

  // --- LÓGICA DE COMBATE ---

  const getPositionRelativeToTarget = (target: HTMLDivElement | null) => {
    if (!target) return { x: 0, y: 0 };
    const rect = target.getBoundingClientRect();
    const arena = document.querySelector(".arena-container")?.getBoundingClientRect();
    if (!arena) return { x: rect.left, y: rect.top };
    return { x: rect.left - arena.left + rect.width / 2, y: rect.top - arena.top + rect.height / 2 };
  };

  const triggerEffect = (value: number, type: EffectType, source: string | undefined, pos: {x:number, y:number}) => {
    const id = crypto.randomUUID();
    setFloatingEffects(prev => [...prev, {id, value, type, source, position: pos}]);
    setTimeout(() => setFloatingEffects(prev => prev.filter(f => f.id !== id)), 1400);
  };
  
  const applyDamageToEnemy = (enemyId: string, damage: number) => {
    setEnemies(prev => prev.map(e => e.id === enemyId ? { ...e, hp: Math.max(0, e.hp - damage) } : e));
  };
  
  const applyHealToHero = (heroId: string, heal: number) => {
    setHeroes(prev => prev.map(h => h.id === heroId ? { ...h, hp: Math.min(h.maxHp, h.hp + heal) } : h));
  };

  const handleAttack = () => {
    const attacker = heroes.find(h => h.id === activeTurnId);
    if (!attacker) return;

    let target: Character | undefined;
    if (enemies.length === 1) target = enemies[0];
    else if (selectedTargetId) target = enemies.find(e => e.id === selectedTargetId);
    if (!target) { console.warn("Selecciona un objetivo enemigo."); return; }

    const pos = getPositionRelativeToTarget(enemyRefs.current[target.id]);
    triggerEffect(HERO_DAMAGE, "DAMAGE", attacker.name, pos);
    applyDamageToEnemy(target.id, HERO_DAMAGE);
    setSelectedTargetId(null);
    nextTurn();
  };

  const handleSkill = (skillId: string) => {
    const hero = heroes.find(h => h.id === activeTurnId);
    if (!hero) return;
    const skill = hero.skills.find(s => s.id === skillId);
    if (!skill) return;

    if (skill.heal) {
      const targetHero = heroes.find(h => h.id === selectedTargetId);
      if (!targetHero) { console.warn("Selecciona un héroe para curar."); return; }
      const pos = getPositionRelativeToTarget(heroRefs.current[targetHero.id]);
      triggerEffect(skill.heal, "HEAL", skill.name, pos);
      applyHealToHero(targetHero.id, skill.heal);
    } else if (skill.damage) {
      let targetEnemy: Character | undefined;
      if (enemies.length === 1) targetEnemy = enemies[0];
      else if (selectedTargetId) targetEnemy = enemies.find(e => e.id === selectedTargetId);
      if (!targetEnemy) { console.warn("Selecciona un enemigo para atacar."); return; }
      const pos = getPositionRelativeToTarget(enemyRefs.current[targetEnemy.id]);
      triggerEffect(skill.damage, "DAMAGE", skill.name, pos);
      applyDamageToEnemy(targetEnemy.id, skill.damage);
    }

    setActionView("main");
    setSelectedTargetId(null);
    nextTurn();
  };

  const monsterAction = (monster: Character) => {
    const target = heroes.find(h => h.hp > 0);
    if (!target) return;

    const pos = getPositionRelativeToTarget(heroRefs.current[target.id]);
    triggerEffect(MONSTER_DAMAGE, "DAMAGE", monster.name, pos);
    applyHealToHero(target.id, -MONSTER_DAMAGE); // Daño es curación negativa

    setTimeout(() => nextTurn(), 1000);
  };

  const nextTurn = () => {
    const allCharacters = [...heroes, ...enemies].filter(c => c.hp > 0);
    if (allCharacters.every(c => enemies.map(e => e.id).includes(c.id))) setBattleState("defeat");
    else if (allCharacters.every(c => heroes.map(h => h.id).includes(c.id))) setBattleState("victory");
    else {
      const idx = allCharacters.findIndex(c => c.id === activeTurnId);
      const nextChar = allCharacters[(idx + 1) % allCharacters.length];
      setActiveTurnId(nextChar.id);
      if (enemies.some(e => e.id === nextChar.id)) setTimeout(() => monsterAction(nextChar), 500);
    }
  };

  return (
    <div className="arena-container relative w-full h-screen bg-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('/sprites/training_arena_sim.jpg')] bg-cover bg-center opacity-50" />

      {/* --- Combatientes --- */}
      <div className="absolute left-5 top-20 flex flex-col gap-4">
        {heroes.map(hero => (
          <div key={hero.id} ref={el => (heroRefs.current[hero.id] = el)}>
            <CharacterCard {...hero} selected={hero.id === selectedTargetId || hero.id === activeTurnId} onClick={() => setSelectedTargetId(hero.id)} />
          </div>
        ))}
      </div>

      <div className="absolute right-5 top-20 flex flex-col gap-4">
        {enemies.map(enemy => (
          <div key={enemy.id} ref={el => (enemyRefs.current[enemy.id] = el)}>
            <CharacterCard {...enemy} selected={enemy.id === selectedTargetId} onClick={() => setSelectedTargetId(enemy.id)} />
          </div>
        ))}
      </div>

      {/* --- HUD de Acciones --- */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-full max-w-lg">
        {actionView === "main" ? (
          <div className="flex justify-around bg-slate-700/80 backdrop-blur-sm p-2 rounded-lg">
            <Button onClick={handleAttack} disabled={!heroes.some(h => h.id === activeTurnId)}>Atacar</Button>
            <Button onClick={() => setActionView("skills")} disabled={!heroes.some(h => h.id === activeTurnId)}>Habilidades</Button>
            <Button disabled={!heroes.some(h => h.id === activeTurnId)}>Objetos</Button>
            <Button disabled={!heroes.some(h => h.id === activeTurnId)}>Huida</Button>
          </div>
        ) : (
          <SkillsWindow
            visible={true}
            characterName={heroes.find(h => h.id === activeTurnId)?.name || "Habilidades"}
            skills={heroes.find(h => h.id === activeTurnId)?.skills || []}
            onSkillSelect={handleSkill}
            onClose={() => setActionView("main")}
          />
        )}
      </div>

      {/* --- Efectos y Modales --- */}
      <div className="floating-layer pointer-events-none absolute inset-0 z-50">
        {floatingEffects.map(f => <FloatingNumber key={f.id} effect={f} />)}
      </div>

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
