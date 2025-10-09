"use client";
import React, { useState, useEffect } from "react";
import clsx from "clsx";
import CharacterCard from "@/components/CharacterCard";
import StatsHUD from "@/components/StatsHUD";
import SkillsWindow from "@/components/SkillsWindow";
import BattleResultModal from "@/components/BattleResultModal";
import FloatingNumber from "@/components/FloatingNumber";
import { Effect, EffectType } from "@/lib/types/effects";

interface Character {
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
}

export default function BattleArenaPage() {
  const [floatingEffects, setFloatingEffects] = useState<Effect[]>([]);
  const [battleState, setBattleState] = useState<"running" | "victory" | "defeat">("running");
  const [isMobile, setIsMobile] = useState(false);
  const [selectedId, setSelectedId] = useState<string | undefined>();
  const [skillsVisible, setSkillsVisible] = useState(false);

  const [heroes, setHeroes] = useState<Character[]>([
    { id: "mage", emoji: "🧙‍♂️", name: "Mago", role: "Hechicero", hp: 100, maxHp: 100, mp: 80, maxMp: 80 },
    { id: "warrior", emoji: "⚔️", name: "Guerrero", role: "Combatiente", hp: 120, maxHp: 120, energy: 60, maxEnergy: 60 },
  ]);

  const [enemies, setEnemies] = useState<Character[]>([
    { id: "monster", emoji: "👹", name: "Bestia", role: "Enemigo", hp: 150, maxHp: 150 },
  ]);

  // Detectar tamaño de pantalla
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const triggerEffect = (newEffect: Omit<Effect, "id" | "position">, targetRef: React.RefObject<HTMLDivElement>) => {
    if (!targetRef.current) return;
    
    const arena = document.querySelector(".arena-container")?.getBoundingClientRect();
    if (!arena) return;

    const targetRect = targetRef.current.getBoundingClientRect();
    const position = {
      x: targetRect.left - arena.left + targetRect.width / 2 + (Math.random() * 40 - 20),
      y: targetRect.top - arena.top + (Math.random() * 20 - 10),
    };

    const effectWithId = { ...newEffect, id: crypto.randomUUID(), position };
    setFloatingEffects(prev => [...prev, effectWithId]);
    setTimeout(() => setFloatingEffects(prev => prev.filter(e => e.id !== effectWithId.id)), 1500);
  };

  const handleSkill = (skillId: string) => {
    if (!selectedId) return;
    const targetHero = heroes.find(h => h.id === selectedId);
    if (!targetHero) return;

    const position = { x: targetHero ? 200 : 100, y: 300 }; // placeholder, puede ajustarse dinámicamente
    if (skillId === "fireball") triggerEffect({ value: 100, type: EffectType.DAMAGE, source: "Fireball", crit: true}, null as any);
    if (skillId === "heal") triggerEffect({ value: 60, type: EffectType.HEAL, source: "Heal" }, null as any);
    setSkillsVisible(false);
  };

  return (
    <div className="arena-container relative w-full h-screen bg-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('/sprites/training_arena_sim.jpg')] bg-cover bg-center opacity-50" />

      {/* Renderizado de héroes */}
      {heroes.map((hero, index) => {
        const topPosition = isMobile
          ? `${20 + index * 25}%` // escala vertical en móvil
          : `${20 + index * 15}%`; // escala PC
        return (
          <div
            key={hero.id}
            className={clsx(
              "absolute cursor-pointer text-6xl z-10",
              isMobile ? "left-5" : "left-[15%]"
            )}
            style={{ top: topPosition }}
            onClick={() => setSelectedId(hero.id)}
          >
            {hero.emoji}
          </div>
        );
      })}

      {/* Renderizado de enemigos */}
      {enemies.map((enemy, index) => {
        const topPosition = isMobile
          ? `${20 + index * 25}%`
          : `${20 + index * 15}%`;
        return (
          <div
            key={enemy.id}
            className={clsx(
              "absolute text-8xl z-10",
              isMobile ? "right-5" : "right-[15%]"
            )}
            style={{ top: topPosition }}
          >
            {enemy.emoji}
          </div>
        );
      })}

      {/* Cuadro de acciones */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 flex flex-col gap-2">
        <button className="bg-red-600 px-4 py-2 rounded-lg shadow-lg">Atacar</button>
        <button onClick={() => setSkillsVisible(true)} className="bg-slate-700 px-4 py-2 rounded-lg shadow-lg">Habilidades</button>
        <button className="bg-green-600 px-4 py-2 rounded-lg shadow-lg">Objetos</button>
        <button className="bg-yellow-600 px-4 py-2 rounded-lg shadow-lg">Huida</button>
      </div>

      {/* Ventana de habilidades */}
      <SkillsWindow
        visible={skillsVisible}
        characterName={selectedId ? heroes.find(h => h.id === selectedId)?.name || "" : ""}
        skills={[
          { id: "fireball", name: "Bola de Fuego", emoji: "🔥", onClick: () => handleSkill("fireball") },
          { id: "heal", name: "Curar", emoji: "💚", onClick: () => handleSkill("heal") },
        ]}
        onClose={() => setSkillsVisible(false)}
      />

      {/* Modal de resultado */}
      <BattleResultModal
        state={battleState}
        onRetry={() => setBattleState("running")}
        onExit={() => console.log("Salir de la arena")}
      />

      {/* Capa de números flotantes */}
      <div className="floating-layer pointer-events-none absolute inset-0 z-50">
        {floatingEffects.map(effect => (
          <FloatingNumber key={effect.id} effect={effect} />
        ))}
      </div>
    </div>
  );
}
