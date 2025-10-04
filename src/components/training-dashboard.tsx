/**
 * @fileOverview El Crisol de Pruebas (v500.0 - La Forja Modular).
 * Reconstruido desde cero siguiendo la nueva arquitectura modular del Arquitecto.
 * Este componente ahora actúa como un orquestador, gestionando el estado
 * y delegando la lógica y la presentación a módulos especializados.
 */

'use client';
import React, { useState, useCallback } from "react";
import AttributesPanel from "./training/modules/AttributesPanel";
import CombatStatsPanel from "./training/modules/CombatStatsPanel";
import EquipmentPanel from "./training/modules/EquipmentPanel";
import SkillAcademy from "./training/modules/SkillAcademy";
import Armory from "./training/modules/Armory";
import BattleArena from "./training/modules/BattleArena";

import { deepCopy } from "@/lib/utils/deepCopy";
import { recalculateStats } from "@/lib/stats/recalculateStats";
import { NOVATO_SKILLS } from "@/lib/data/skills/novato_skills";
import { NovatoSoul } from "@/lib/data/souls/novato_soul";

// Personaje inicial de prueba, como lo tenías en tu `initialCharacter`
const initialCharacter = {
  id: 'player-sim',
  nombre: 'Maniquí de Pruebas',
  vidaLevel: 1,
  atributos: { str: 5, dex: 5, agi: 5, int: 5, vit: 5, con: 5, luk: 5 },
  almaEquipada: 'novato',
  almasProgress: {
    novato: {
      jobLevel: 1,
      skillsLearned: {}
    }
  },
  habilidadesAprendidas: [],
  hp: 100,
  maxHp: 100,
};

export function TrainingDashboard() {
  const [character, setCharacter] = useState(() => recalculateStats(deepCopy(initialCharacter), { novato: NovatoSoul }));
  
  const onUpdate = useCallback((patch: Partial<typeof character>) => {
    const copy = deepCopy({ ...character, ...patch });
    const recalced = recalculateStats(copy, { novato: NovatoSoul });
    setCharacter(recalced);
  }, [character]);

  return (
    <div className="space-y-4 p-4 w-full max-w-7xl mx-auto">
       <h1 className="text-3xl font-bold text-glow-primary">Sala de Guerra (v.Modular)</h1>
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <AttributesPanel character={character} onUpdate={onUpdate} />
          <SkillAcademy personaje={character} skillsLibrary={NOVATO_SKILLS} onUpdate={onUpdate} />
        </div>
        <div className="space-y-4">
          <CombatStatsPanel personaje={character} />
          <EquipmentPanel personaje={character} onUpdate={onUpdate} />
        </div>
      </div>

      <div>
        <Armory personaje={character} onUpdate={onUpdate} />
      </div>

      <BattleArena personaje={character} onUpdate={onUpdate} />
    </div>
  );
}
