'use client';
import React, { useState, useRef, useEffect } from "react";
import clsx from "clsx";
import CharacterCard from "@/components/CharacterCard";
import StatsHUD from "@/components/StatsHUD";
import SkillsWindow from "@/components/SkillsWindow";
import BattleResultModal from "@/components/BattleResultModal";
import { Effect, EffectType } from "@/lib/types/effects";
import FloatingNumber from "@/components/FloatingNumber";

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

  const [floatingEffects, setFloatingEffects] = useState<Effect[]>([]);
  const [activeTurnId, setActiveTurnId] = useState<string>(heroes[0].id);
  const [selectedTargetId, setSelectedTargetId] = useState<string | null>(null);
  const [actionView, setActionView] = useState<"main" | "skills" | "items">("main");
  const [battleState, setBattleState] = useState<"running" | "victory" | "defeat">("running");
  const [isProcessingTurn, setIsProcessingTurn] = useState(false);

  const getAvatarSize = (group: Character[]) => Math.max(80 / group.length, 30);

  const getPositionRelativeToTarget = (target: HTMLDivElement | null) => {
    if (!target) return { x: 0, y: 0 };
    const rect = target.getBoundingClientRect();
    const arena = document.querySelector(".arena-container")?.getBoundingClientRect();
    if (!arena) return { x: rect.left, y: rect.top };
    return { x: rect.left - arena.left + rect.width / 2, y: rect.top - arena.top + rect.height / 2 };
  };

  const triggerEffect = (value: number, type: EffectType, source: string | undefined, pos: { x: number; y: number }) => {
    const id = crypto.randomUUID();
    setFloatingEffects(prev => [...prev, { id, value, type, source, position: pos }]);
    setTimeout(() => setFloatingEffects(prev => prev.filter(f => f.id !== id)), 1400);
  };
  
  const nextTurn = () => {
    if (isProcessingTurn) return;
    setIsProcessingTurn(true);

    const aliveCharacters = [...heroes, ...enemies].filter(c => c.hp > 0);

    if (aliveCharacters.every(c => enemies.map(e => e.id).includes(c.id))) {
      setBattleState("defeat");
      setIsProcessingTurn(false);
      return;
    }
    if (aliveCharacters.every(c => heroes.map(h => h.id).includes(c.id))) {
      setBattleState("victory");
      setIsProcessingTurn(false);
      return;
    }

    const currentIndex = aliveCharacters.findIndex(c => c.id === activeTurnId);
    const nextIndex = (currentIndex + 1) % aliveCharacters.length;
    const nextChar = aliveCharacters[nextIndex];
    setActiveTurnId(nextChar.id);

    if (enemies.some(e => e.id === nextChar.id)) {
      setTimeout(() => {
        monsterAction(nextChar);
        setIsProcessingTurn(false);
      }, 1000);
    } else {
      setIsProcessingTurn(false);
    }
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

    const pos = getPositionRelativeToTarget(enemyRefs.current[target.id]);
    triggerEffect(HERO_DAMAGE, "DAMAGE", attacker.name, pos);

    setEnemies(prev => prev.map(e => e.id === target!.id ? { ...e, hp: Math.max(e.hp - HERO_DAMAGE, 0) } : e));
    setSelectedTargetId(null);
    nextTurn();
  };

  const handleSkill = (skillId: string) => {
    const caster = heroes.find(h => h.id === activeTurnId);
    if (!caster) return;

    const skill = caster.skills.find(s => s.id === skillId);
    if (!skill) return;

    let target: Character | undefined;
    if (skill.heal) {
      target = selectedTargetId ? heroes.find(h => h.id === selectedTargetId) : caster;
      if (!target || !heroes.some(h => h.id === target.id)) {
          console.warn("Objetivo inválido para curación.");
          return;
      }
    } else {
      target = selectedTargetId ? enemies.find(e => e.id === selectedTargetId) : enemies[0];
      if (!target || !enemies.some(e => e.id === target.id)) {
          console.warn("Objetivo inválido para ataque.");
          return;
      }
    }
    if (!target) return;

    const targetRef = skill.heal ? heroRefs.current[target.id] : enemyRefs.current[target.id];
    const pos = getPositionRelativeToTarget(targetRef);

    triggerEffect(skill.damage || skill.heal || 0, skill.damage ? "DAMAGE" : "HEAL", skill.name, pos);

    if (skill.damage) {
      setEnemies(prev => prev.map(e => e.id === target!.id ? { ...e, hp: Math.max(e.hp - skill.damage!, 0) } : e));
    } else if (skill.heal) {
      setHeroes(prev => prev.map(h => h.id === target!.id ? { ...h, hp: Math.min(h.hp + skill.heal!, h.maxHp) } : h));
    }

    setSelectedTargetId(null);
    setActionView("main");
    nextTurn();
  };

  const monsterAction = (monster: Character) => {
    const target = heroes.find(h => h.hp > 0);
    if (!target) return;

    const pos = getPositionRelativeToTarget(heroRefs.current[target.id]);
    triggerEffect(MONSTER_DAMAGE, "DAMAGE", monster.name, pos);

    setHeroes(prev => prev.map(h => h.id === target.id ? { ...h, hp: Math.max(h.hp - MONSTER_DAMAGE, 0) } : h));
    
    // El turno ahora es manejado por el flujo principal de nextTurn
  };

  const handleItemUse = () => { console.log("Lógica para usar objetos (pendiente).") };
  const handleRunAway = () => { console.log("Lógica para huir (pendiente).") };

  return (
    <div className="arena-container relative w-full h-screen bg-gray-900 text-white overflow-hidden">
        <style>{`
            .turn-active {
              box-shadow: 0 0 0 3px rgba(96,165,250,0.8), 0 4px 12px rgba(0,0,0,0.6);
              border-radius: 8px;
            }
            .selected {
              outline: 2px solid rgba(250,204,21,0.9);
              border-radius: 8px;
            }
        `}</style>

      <div className="absolute inset-0 bg-[url('/sprites/training_arena_sim.jpg')] bg-cover bg-center opacity-50" />

      <div className="absolute left-5 top-20 flex flex-col gap-4">
        {heroes.map(h => (
          <div key={h.id} ref={el=>heroRefs.current[h.id]=el} className={clsx("flex flex-col items-center p-1 cursor-pointer", { "turn-active": h.id===activeTurnId, "selected": h.id===selectedTargetId })} onClick={()=>actionView!=='main' && setSelectedTargetId(h.id)}>
            <div className="text-center">{h.name} (Lvl {h.levelLife}/{h.levelJob})</div>
            <div style={{fontSize: `${getAvatarSize(heroes)}px`}}>{h.emoji}</div>
            <div className="flex flex-col items-center text-sm mt-1 w-20">
              <div className="bg-red-600 h-2 w-full rounded" style={{width: `${(h.hp/h.maxHp)*100}%`}} />
              {h.mp!==undefined&&<div className="bg-blue-600 h-2 w-full rounded mt-1" style={{width: `${(h.mp/h.maxMp!)*100}%`}} />}
              {h.energy!==undefined&&<div className="bg-yellow-500 h-2 w-full rounded mt-1" style={{width: `${(h.energy!/h.maxEnergy!)*100}%`}} />}
            </div>
          </div>
        ))}
      </div>

      <div className="absolute right-5 top-20 flex flex-col gap-4">
        {enemies.map(e => (
          <div key={e.id} ref={el=>enemyRefs.current[e.id]=el} className={clsx("flex flex-col items-center p-1 cursor-pointer", { "selected": e.id===selectedTargetId })} onClick={()=>setSelectedTargetId(e.id)}>
            <div className="text-center">{e.name} (Lvl {e.levelLife})</div>
            <div style={{fontSize: `${getAvatarSize(enemies)}px`}}>{e.emoji}</div>
            <div className="flex flex-col items-center text-sm mt-1 w-20">
              <div className="bg-red-600 h-2 w-full rounded" style={{width: `${(e.hp/e.maxHp)*100}%`}} />
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-full max-w-md">
        {actionView === "main" && (
          <div className="flex flex-wrap justify-around bg-slate-700 p-2 rounded-lg gap-2">
            <button onClick={handleAttack} disabled={!heroes.some(h => h.id === activeTurnId) || isProcessingTurn}>Atacar</button>
            <button onClick={() => setActionView("skills")} disabled={!heroes.some(h => h.id === activeTurnId) || isProcessingTurn}>Habilidades</button>
            <button onClick={handleItemUse} disabled={!heroes.some(h => h.id === activeTurnId) || isProcessingTurn}>Objetos</button>
            <button onClick={handleRunAway} disabled={!heroes.some(h => h.id === activeTurnId) || isProcessingTurn}>Huida</button>
          </div>
        )}
        {actionView === "skills" && (
          <div className="flex flex-col bg-slate-800 p-2 rounded-lg max-h-40 overflow-y-auto">
            <button className="self-start mb-2" onClick={() => setActionView("main")}>← Volver</button>
            {(heroes.find(h => h.id === activeTurnId)?.skills || []).map(skill => (
              <div
                key={skill.id}
                className="flex justify-between p-1 hover:bg-slate-700 rounded cursor-pointer"
                onClick={() => handleSkill(skill.id)}
              >
                <span>{skill.emoji} {skill.name}</span>
                <span>{skill.damage ? `Daña ${skill.damage}` : `Cura ${skill.heal}`} | Coste {skill.cost}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="floating-layer pointer-events-none absolute inset-0 z-50">
        {floatingEffects.map(f=> <FloatingNumber key={f.id} effect={f as Effect} />)}
      </div>

      <BattleResultModal state={battleState} onRetry={()=>setBattleState("running")} onExit={()=>console.log("Salir de la arena")} />
    </div>
  );
}