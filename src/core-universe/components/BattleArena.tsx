/**
 * @fileOverview La Arena de Batalla.
 * Componente principal que renderiza toda la escena de combate.
 */
'use client';
import React, { useState, useRef, useEffect } from "react";
import clsx from "clsx";
import CharacterCard from "./CharacterCard";
import FloatingNumber from "./FloatingNumber";
import BattleResultModal from "./BattleResultModal";
import type { Character, EffectType, Effect } from "../types";

type FloatingLocal = {
  id: string;
  value: number;
  type: EffectType;
  source?: string;
  position: { x: number; y: number };
};

export default function BattleArena() {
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
    triggerEffect(MONSTER_DAMAGE, EffectType.DAMAGE, monster.name, pos);
  
    setHeroes(prev =>
      prev.map(h =>
        h.id === target.id ? { ...h, hp: Math.max(h.hp - MONSTER_DAMAGE, 0) } : h
      )
    );
    setTimeout(() => { nextTurn(); }, 800);
  };
  
  const nextTurn = () => {
    const aliveHeroes = heroes.filter(h => h.hp > 0);
    const aliveEnemies = enemies.filter(e => e.hp > 0);
  
    if (aliveEnemies.length === 0) {
      setBattleState("victory");
      return;
    }
    if (aliveHeroes.length === 0) {
      setBattleState("defeat");
      return;
    }
  
    const allCharacters = [...aliveHeroes, ...aliveEnemies];
    const currentIndex = allCharacters.findIndex(c => c.id === activeTurnId);
    const nextIndex = (currentIndex + 1) % allCharacters.length;
    const nextChar = allCharacters[nextIndex];
  
    setActiveTurnId(nextChar.id);
  
    if (aliveEnemies.some(e => e.id === nextChar.id)) {
      setTimeout(() => { monsterAction(nextChar); }, 600);
    }
  };

  const handleAttack = () => {
    const attacker = heroes.find(h => h.id === activeTurnId);
    if (!attacker) return;

    let target: Character | undefined = selectedTargetId ? enemies.find(e => e.id === selectedTargetId) : enemies[0];
    if (!target) return;

    const pos = getPositionRelativeToTarget(enemyRefs.current[target.id]);
    triggerEffect(HERO_DAMAGE, EffectType.DAMAGE, attacker.name, pos);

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
      return;
    }

    let target: Character | undefined = selectedTargetId ? enemies.find(e => e.id === selectedTargetId) : enemies[0];
    if (!target) return;
    
    const pos = getPositionRelativeToTarget(enemyRefs.current[target.id]);
    triggerEffect(skill.damage!, EffectType.DAMAGE, skill.name, pos);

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
    triggerEffect(skill.heal, EffectType.HEAL, skill.name, pos);
  
    setHeroes(prev => prev.map(h => h.id === target.id ? { ...h, hp: Math.min(h.hp + skill.heal!, h.maxHp) } : h));
  
    setPendingSkill(null);
    setIsSelectingTarget(false);
    setSelectedTargetId(null);
    nextTurn();
  };

  return (
    <div className="arena-container relative w-full h-screen bg-gray-900 text-white overflow-hidden">
        {/* ... (resto del JSX de renderizado) ... */}
    </div>
  );
}
