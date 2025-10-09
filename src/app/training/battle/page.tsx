"use client";
import { useState, useRef } from "react";
import StatsHUD from "@/components/StatsHUD";
import SkillsWindow from "@/components/SkillsWindow";
import BattleResultModal from "@/components/BattleResultModal";
import FloatingNumber from "@/components/FloatingNumber";
import { Effect, EffectType } from "@/lib/types/effects";

export default function BattleArenaPage() {
  const [floatingEffects, setFloatingEffects] = useState<Effect[]>([]);
  const [battleState, setBattleState] = useState<"running" | "victory" | "defeat">("running");
  const [isMobile] = useState(false);
  const [selectedId, setSelectedId] = useState<string | undefined>();
  const [skillsVisible, setSkillsVisible] = useState(false);

  // personajes
  const [heroes, setHeroes] = useState([
    { id: "mage", emoji: "🧙‍♂️", name: "Mago", role: "Hechicero", hp: 100, maxHp: 100, mp: 80, maxMp: 80 },
    { id: "warrior", emoji: "⚔️", name: "Guerrero", role: "Combatiente", hp: 120, maxHp: 120, energy: 60, maxEnergy: 60 },
  ]);
  const [enemies, setEnemies] = useState([
    { id: "monster", emoji: "👹", name: "Bestia", role: "Enemigo", hp: 150, maxHp: 150 },
  ]);

  const triggerEffect = (newEffect: Omit<Effect, "id">) => {
    const effectWithId = { ...newEffect, id: crypto.randomUUID() };
    setFloatingEffects(prev => [...prev, effectWithId]);
    setTimeout(() => setFloatingEffects(prev => prev.filter(e => e.id !== effectWithId.id)), 1500);
  };

  const handleSkill = (skillId: string) => {
    if (!selectedId) return;
    // This is placeholder logic. A real implementation would get the target ref.
    if (skillId === "fireball") triggerEffect({ value: 100, type: EffectType.DAMAGE, source: "Fireball", position: { x: 500, y: 300 } });
    if (skillId === "heal") triggerEffect({ value: 60, type: EffectType.HEAL, source: "Heal", position: { x: 300, y: 400 } });
    setSkillsVisible(false);
  };

  return (
    <div className="arena-container relative w-full h-screen bg-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('/sprites/training_arena_sim.jpg')] bg-cover bg-center opacity-50" />

      <StatsHUD heroes={heroes} enemies={enemies} selectedId={selectedId} onSelect={id => setSelectedId(id)} isMobile={isMobile} />

      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-40">
        <button onClick={() => setSkillsVisible(true)} className="bg-slate-700 px-4 py-2 rounded-lg">Mostrar Habilidades</button>
      </div>

      <SkillsWindow
        visible={skillsVisible}
        characterName={selectedId ? heroes.find(h => h.id === selectedId)?.name || "" : ""}
        skills={[
          { id: "fireball", name: "Bola de Fuego", emoji: "🔥", onClick: () => handleSkill("fireball") },
          { id: "heal", name: "Curar", emoji: "💚", onClick: () => handleSkill("heal") },
        ]}
        onClose={() => setSkillsVisible(false)}
      />

      <BattleResultModal
        state={battleState}
        onRetry={() => setBattleState("running")}
        onExit={() => console.log("Salir de la arena")}
      />

      <div className="floating-layer pointer-events-none absolute inset-0 z-50">
        {floatingEffects.map(effect => (
          <FloatingNumber key={effect.id} effect={effect} />
        ))}
      </div>
    </div>
  );
}
