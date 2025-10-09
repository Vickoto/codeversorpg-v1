'use client';
import React, { useState, useRef, useEffect } from "react";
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
  levelJob: number;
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

  // Floating effects locales con animación garantizada
  const [floatingEffects, setFloatingEffects] = useState<FloatingLocal[]>([]);

  // Turnos / vistas / selección
  const [activeTurnId, setActiveTurnId] = useState<string>(heroes[0].id); // Primer héroe
  const [selectedAttackerId, setSelectedAttackerId] = useState<string | null>(heroes[0].id);
  const [selectedTargetId, setSelectedTargetId] = useState<string | null>(null);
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

  // Floating effects helper (local, con @keyframes en JSX)
  const triggerEffect = (value: number, type: EffectType, source: string | undefined, pos: { x: number; y: number }) => {
    const id = crypto.randomUUID();
    setFloatingEffects(prev => [...prev, { id, value, type, source, position: pos }]);
    setTimeout(() => setFloatingEffects(prev => prev.filter(f => f.id !== id)), 1400);
  };

  // Aplicar daño a enemigo
  const applyDamageToEnemy = (enemyId: string, damage: number) => {
    setEnemies(prev => prev.map(e => e.id === enemyId ? { ...e, hp: Math.max(0, e.hp - damage) } : e));
  };

  // Aplicar curación a héroe
  const applyHealToHero = (heroId: string, heal: number) => {
    setHeroes(prev => prev.map(h => h.id === heroId ? { ...h, hp: Math.min(h.maxHp, h.hp + heal) } : h));
  };

  const DAMAGE_VALUE = 10; // Daño plano

  // Función simple para avanzar el turno
  const nextTurn = () => {
    const allCharacters = [...heroes, ...enemies];
    const aliveCharacters = allCharacters.filter(c => c.hp > 0);
    if (aliveCharacters.length === 0) return;

    const currentIndex = aliveCharacters.findIndex(c => c.id === activeTurnId);
    const nextIndex = (currentIndex + 1) % aliveCharacters.length;
    setActiveTurnId(aliveCharacters[nextIndex].id);
  };

  // Manejo de ataque
  const handleAttack = () => {
    const attacker = heroes.find(h => h.id === activeTurnId);
    if (!attacker) return;

    let target: Character | undefined;
    if (enemies.length === 1) {
      target = enemies[0];
      setSelectedTargetId(target.id);
    } else if (selectedTargetId) {
      target = enemies.find(e => e.id === selectedTargetId);
    } else {
      console.warn("Por favor, selecciona un objetivo enemigo.");
      return; // Esperar selección si hay varios enemigos
    }

    if (!target) return;

    const targetRef = enemyRefs.current[target.id];
    const pos = getPositionRelativeToTarget(targetRef);
    triggerEffect(
      DAMAGE_VALUE,
      "DAMAGE",
      attacker.name,
      pos,
    );

    applyDamageToEnemy(target.id, DAMAGE_VALUE);

    setSelectedTargetId(null);
    nextTurn();
  };

  // Manejador de skill (ahora recibe skillId y usa selectedTargetId)
  const handleSkill = (skillId: string) => {
    const hero = heroes.find(h => h.id === activeTurnId);
    if (!hero) return;
    const skill = hero.skills.find(s => s.id === skillId);
    if (!skill) return;

    // Determinar target: si cura -> target debe ser héroe; si daña -> enemigo
    if (skill.heal) {
      const targetHeroId = selectedTargetId || hero.id; // si no eligió, cura al emisor por defecto
      const targetHero = heroes.find(h => h.id === targetHeroId);
      if (!targetHero) {
        console.warn("Selecciona un héroe para curar.");
        return;
      }
      const pos = getPositionRelativeToTarget(heroRefs.current[targetHero.id]);
      triggerEffect(skill.heal, "HEAL", skill.name, pos);
      applyHealToHero(targetHero.id, skill.heal);
    } else if (skill.damage) {
      const targetEnemyId = selectedTargetId || (enemies.length > 0 ? enemies[0].id : null);
      if (!targetEnemyId) {
        console.warn("No hay enemigos a los que atacar.");
        return;
      }
      const targetEnemy = enemies.find(e => e.id === targetEnemyId);
      if (!targetEnemy) {
        console.warn("El objetivo seleccionado no es un enemigo válido.");
        return;
      }
      const pos = getPositionRelativeToTarget(enemyRefs.current[targetEnemy.id]);
      triggerEffect(skill.damage, "DAMAGE", skill.name, pos);
      applyDamageToEnemy(targetEnemy.id, skill.damage);
    }

    // Cerrar la vista de habilidades, limpiar selección y avanzar turno
    setActionView("main");
    setSelectedTargetId(null);
    nextTurn();
  };

  // Helpers UI: seleccionar atacante / target desde click
  const onSelectAttacker = (id: string) => {
    // Permitir seleccionar solo si es el turno de ese personaje
    if (id === activeTurnId) {
       setSelectedAttackerId(id);
    }
  };

  const onSelectTargetEnemy = (id: string) => {
    setSelectedTargetId(id);
  };

  const onSelectTargetHero = (id: string) => {
    setSelectedTargetId(id);
  };

  return (
    <div className="arena-container relative w-full h-screen bg-gray-900 text-white overflow-hidden">

      {/* Estilos locales para animación floatUp y resaltes */}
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
        .turn-active {
          box-shadow: 0 0 0 3px rgba(96,165,250,0.5), 0 4px 12px rgba(0,0,0,0.6);
          border-radius: 8px;
        }
        .selected {
          outline: 2px solid rgba(250,204,21,0.9);
          border-radius: 8px;
        }
      `}</style>

      <div className="absolute inset-0 bg-[url('/sprites/training_arena_sim.jpg')] bg-cover bg-center opacity-50" />

      {/* Héroes */}
      <div className="absolute left-5 top-20 flex flex-col gap-4">
        {heroes.map(hero => {
          const isActive = hero.id === activeTurnId;
          const isSelected = hero.id === selectedTargetId;
          return (
            <div
              key={hero.id}
              ref={el => heroRefs.current[hero.id] = el}
              className={clsx("flex flex-col items-center p-1 cursor-pointer", { "turn-active": isActive, "selected": isSelected })}
              onClick={() => onSelectTargetHero(hero.id)}
            >
              <div className="text-center">{hero.name} (Lvl {hero.levelLife}/{hero.levelJob})</div>
              <div style={{ fontSize: `${getAvatarSize(heroes)}px` }}>{hero.emoji}</div>
              <div className="flex flex-col items-center text-sm mt-1 w-20">
                <div className="bg-red-600 h-2 w-full rounded" style={{ width: `${(hero.hp / hero.maxHp) * 100}%` }} />
                {hero.mp !== undefined && <div className="bg-blue-600 h-2 w-full rounded mt-1" style={{ width: `${(hero.mp! / hero.maxMp!) * 100}%` }} />}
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
              onClick={() => onSelectTargetEnemy(enemy.id)}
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
            <button onClick={handleAttack}>Atacar</button>
            <button onClick={() => setActionView("skills")}>Habilidades</button>
            <button onClick={() => setActionView("items")}>Objetos</button>
            <button onClick={() => { console.log("Intentar huir"); }}>Huida</button>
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
            <div className="text-xs mt-2 opacity-80">Selecciona un objetivo en pantalla antes de ejecutar la acción si deseas atacar/curar a un objetivo específico.</div>
          </div>
        )}
        {actionView === "items" && (
          <div className="flex justify-around bg-slate-800 p-2 rounded-lg">
            <div>Items (pendiente)</div>
            <button onClick={() => setActionView("main")}>← Volver</button>
          </div>
        )}
      </div>

      {/* Floating Effects (render localizado con animación garantizada) */}
      <div className="floating-layer pointer-events-none absolute inset-0 z-50">
        {floatingEffects.map(effect => (
          <div
            key={effect.id}
            className="float-bubble"
            style={{ left: `${effect.position.x}px`, top: `${effect.position.y}px`, color: effect.type === "HEAL" ? "#34D399" : "#FB7185" }}
          >
            {effect.type === "HEAL" ? `+${effect.value}` : `-${effect.value}`}
          </div>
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
