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

  const [floatingEffects, setFloatingEffects] = useState<FloatingLocal[]>([]);
  const [activeTurnId, setActiveTurnId] = useState<string>(heroes[0].id);
  const [selectedTargetId, setSelectedTargetId] = useState<string | null>(null);
  const [actionView, setActionView] = useState<"main" | "skills" | "items">("main");
  const [battleState, setBattleState] = useState<"running" | "victory" | "defeat">("running");
  const [isProcessingTurn, setIsProcessingTurn] = useState(false);
  const [isSelectingTarget, setIsSelectingTarget] = useState(false);
  const [pendingSkill, setPendingSkill] = useState<string | null>(null);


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
  
  const monsterAction = (monster: Character) => {
    const target = heroes.find(h => h.hp > 0);
    if (!target) return;
  
    const pos = getPositionRelativeToTarget(heroRefs.current[target.id]);
    triggerEffect(MONSTER_DAMAGE, "DAMAGE", monster.name, pos);
  
    setHeroes(prev =>
      prev.map(h =>
        h.id === target.id ? { ...h, hp: Math.max(h.hp - MONSTER_DAMAGE, 0) } : h
      )
    );
  
    // Esperar un breve momento y luego ceder turno
    setTimeout(() => {
      nextTurn();
    }, 800);
  };
  
  const nextTurn = () => {
    const aliveHeroes = heroes.filter(h => h.hp > 0);
    const aliveEnemies = enemies.filter(e => e.hp > 0);
  
    // Verificar condiciones de victoria o derrota
    if (aliveEnemies.length === 0) {
      setBattleState("victory");
      return;
    }
    if (aliveHeroes.length === 0) {
      setBattleState("defeat");
      return;
    }
  
    // Secuencia circular de turnos
    const allCharacters = [...aliveHeroes, ...aliveEnemies];
    const currentIndex = allCharacters.findIndex(c => c.id === activeTurnId);
    const nextIndex = (currentIndex + 1) % allCharacters.length;
    const nextChar = allCharacters[nextIndex];
  
    setActiveTurnId(nextChar.id);
  
    // Si el siguiente en actuar es enemigo → atacar automáticamente
    if (aliveEnemies.some(e => e.id === nextChar.id)) {
      setTimeout(() => {
        monsterAction(nextChar);
      }, 600);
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
        // Podríamos poner un toast aquí para que el jugador seleccione un objetivo
        console.warn("Selecciona un objetivo enemigo.");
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

    if (skill.heal) {
      setPendingSkill(skillId);
      setIsSelectingTarget(true);
      setActionView("main");
      // No avanza el turno, espera la selección de objetivo
      return;
    }

    // Lógica para skills de daño
    let target: Character | undefined;
    if (enemies.length === 1) {
      target = enemies[0];
    } else if (selectedTargetId) {
      target = enemies.find(e => e.id === selectedTargetId);
    }
    
    if (!target) {
        console.warn("Selecciona un objetivo para la habilidad de daño.");
        return;
    }
    
    const pos = getPositionRelativeToTarget(enemyRefs.current[target.id]);
    triggerEffect(skill.damage!, "DAMAGE", skill.name, pos);

    setEnemies(prev => prev.map(e => e.id === target!.id ? { ...e, hp: Math.max(e.hp - skill.damage!, 0) } : e));
    
    setSelectedTargetId(null);
    setActionView("main");
    nextTurn();
  };

  const handleTargetSelect = (targetId: string) => {
    if (!pendingSkill || !isSelectingTarget) return;
  
    const caster = heroes.find(h => h.id === activeTurnId);
    const skill = caster?.skills.find(s => s.id === pendingSkill);
    if (!skill || !skill.heal) return;
  
    const target = heroes.find(h => h.id === targetId);
    if (!target) return;
  
    const pos = getPositionRelativeToTarget(heroRefs.current[target.id]);
    triggerEffect(skill.heal, "HEAL", skill.name, pos);
  
    setHeroes(prev =>
      prev.map(h =>
        h.id === target.id
          ? { ...h, hp: Math.min(h.hp + skill.heal!, h.maxHp) }
          : h
      )
    );
  
    setPendingSkill(null);
    setIsSelectingTarget(false);
    setSelectedTargetId(null);
    nextTurn();
  };


  return (
    <div className="arena-container relative w-full h-screen bg-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('/sprites/training_arena_sim.jpg')] bg-cover bg-center opacity-50" />

      {isSelectingTarget && (
          <div className="absolute top-5 left-1/2 -translate-x-1/2 z-40 bg-cyan-800/80 text-white p-2 rounded-lg animate-pulse">
              Selecciona un aliado para curar
          </div>
      )}

      <div className="absolute left-5 top-20 flex flex-col gap-4">
        {heroes.map(h => (
          <div key={h.id} ref={el => heroRefs.current[h.id] = el} className={clsx("flex flex-col items-center p-1 cursor-pointer transition-all duration-300", { "ring-4 ring-cyan-400 rounded-lg": isSelectingTarget, "turn-active": h.id === activeTurnId, "selected": h.id === selectedTargetId })} onClick={() => isSelectingTarget && handleTargetSelect(h.id)}>
              <CharacterCard character={h} />
          </div>
        ))}
      </div>

      <div className="absolute right-5 top-20 flex flex-col gap-4">
        {enemies.map(e => (
          <div key={e.id} ref={el => enemyRefs.current[e.id] = el} className={clsx("flex flex-col items-center p-1 cursor-pointer transition-all duration-300", { "selected": e.id === selectedTargetId })} onClick={() => !isSelectingTarget && setSelectedTargetId(e.id)}>
            <CharacterCard character={e} />
          </div>
        ))}
      </div>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-full max-w-md">
        {actionView === "main" && (
          <div className="flex flex-wrap justify-around bg-slate-700 p-2 rounded-lg gap-2">
            <button onClick={handleAttack} disabled={!heroes.some(h => h.id === activeTurnId)}>Atacar</button>
            <button onClick={() => setActionView("skills")} disabled={!heroes.some(h => h.id === activeTurnId)}>Habilidades</button>
            <button onClick={() => console.log("Usar objeto")} disabled={!heroes.some(h => h.id === activeTurnId)}>Objetos</button>
            <button onClick={() => console.log("Intentar huida")} disabled={!heroes.some(h => h.id === activeTurnId)}>Huida</button>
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
        {floatingEffects.map(f => <FloatingNumber key={f.id} effect={f as any} />)}
      </div>

      <BattleResultModal state={battleState} onRetry={() => setBattleState("running")} onExit={() => console.log("Salir de la arena")} />
    </div>
  );
}
