"use client";
import React, { useState, useRef, useEffect } from "react";
import clsx from "clsx";
import FloatingNumber from "@/components/FloatingNumber";
import StatsHUD from "@/components/StatsHUD";
import SkillsWindow from "@/components/SkillsWindow";
import BattleResultModal from "@/components/BattleResultModal";
import { Effect, EffectType } from "@/lib/types/effects";

export default function BattleArenaPage() {
  const [floatingEffects, setFloatingEffects] = useState<Effect[]>([]);
  const [battleState, setBattleState] = useState<"running" | "victory" | "defeat">("running");
  const [isMobile, setIsMobile] = useState(false);
  const [selectedId, setSelectedId] = useState<string | undefined>();
  const [skillsVisible, setSkillsVisible] = useState(false);

  // 🔹 Refs de personajes para calcular posición de efectos
  const mageRef = useRef<HTMLDivElement>(null);
  const warriorRef = useRef<HTMLDivElement>(null);
  const monsterRef = useRef<HTMLDivElement>(null);

  // 🔹 Datos de personajes
  const [heroes, setHeroes] = useState([
    { id: "mage", emoji: "🧙‍♂️", name: "Mago", role: "Hechicero", hp: 100, maxHp: 100, mp: 80, maxMp: 80 },
    { id: "warrior", emoji: "⚔️", name: "Guerrero", role: "Combatiente", hp: 120, maxHp: 120, energy: 60, maxEnergy: 60 },
  ]);
  const [enemies, setEnemies] = useState([
    { id: "monster", emoji: "👹", name: "Bestia", role: "Enemigo", hp: 150, maxHp: 150 },
  ]);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // 🔹 Función para efectos visuales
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

  // 🔹 Manejo de habilidades
  const handleSkill = (skillId: string) => {
    if (!selectedId) return;

    let casterRef: React.RefObject<HTMLDivElement> | null = null;
    let targetRef: React.RefObject<HTMLDivElement> | null = null;

    if (selectedId === "mage") casterRef = mageRef;
    if (selectedId === "warrior") casterRef = warriorRef;

    if (skillId === "fireball") targetRef = monsterRef;
    if (skillId === "heal") targetRef = selectedId === "mage" ? mageRef : warriorRef;
    
    if (!targetRef) return;

    if (skillId === "fireball")
      triggerEffect({ value: 100, type: EffectType.DAMAGE, source: "Fireball"}, targetRef);
    if (skillId === "heal")
      triggerEffect({ value: 60, type: EffectType.HEAL, source: "Heal" }, targetRef);

    setSkillsVisible(false);
  };

  return (
    <div className="arena-container relative w-full h-screen bg-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('/sprites/training_arena_sim.jpg')] bg-cover bg-center opacity-50" />

      {/* 🔹 Héroes */}
      <div ref={mageRef} onClick={() => setSelectedId("mage")}
        className="absolute left-[15%] bottom-[25%] cursor-pointer text-6xl z-20">
      </div>
      <div ref={warriorRef} onClick={() => setSelectedId("warrior")}
        className="absolute left-[30%] bottom-[25%] cursor-pointer text-6xl z-20">
      </div>

      {/* 🔹 Enemigo */}
      <div ref={monsterRef} className="absolute right-[20%] top-[25%] text-8xl z-20">
      </div>

      {/* 🔹 HUD de estadísticas */}
      <StatsHUD heroes={heroes} enemies={enemies} selectedId={selectedId} onSelect={setSelectedId} isMobile={isMobile} />

      {/* 🔹 Botón de habilidades */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30">
        <button onClick={() => { if(selectedId) setSkillsVisible(true) }} disabled={!selectedId} className="bg-slate-700 disabled:bg-slate-800/50 px-4 py-2 rounded-lg">
          Habilidades de {selectedId ? heroes.find(h => h.id === selectedId)?.name || '...' : '...'}
        </button>
      </div>

      {/* 🔹 Ventana de habilidades */}
      <SkillsWindow
        visible={skillsVisible}
        characterName={selectedId ? heroes.find(h => h.id === selectedId)?.name || "" : ""}
        skills={[
          { id: "fireball", name: "Bola de Fuego", emoji: "🔥", onClick: () => handleSkill("fireball") },
          { id: "heal", name: "Curar", emoji: "💚", onClick: () => handleSkill("heal") },
        ]}
        onClose={() => setSkillsVisible(false)}
      />

      {/* 🔹 Modal de resultado */}
      <BattleResultModal
        state={battleState}
        onRetry={() => setBattleState("running")}
        onExit={() => console.log("Salir de la arena")}
      />

      {/* 🔹 Efectos visuales */}
      <div className="floating-layer pointer-events-none absolute inset-0 z-50">
        {floatingEffects.map(effect => (
          <FloatingNumber key={effect.id} effect={effect} />
        ))}
      </div>
    </div>
  );
}
