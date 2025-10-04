
"use client";

import React, { useState, useCallback } from "react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

import { deepCopy } from "@/lib/utils/deepCopy";
import { recalculateStats } from "@/lib/stats/recalculateStats";
import { NOVATO_SKILLS } from "@/lib/data/skills/novato_skills";
import { NovatoSoul } from "@/lib/data/souls/novato_soul";
import { SimulationMannequin } from "@/lib/core/simulation/mannequin";

import AttributesPanel from "../modules/AttributesPanel";
import CombatStatsPanel from "../modules/CombatStatsPanel";
import EquipmentPanel from "../modules/EquipmentPanel";
import SkillAcademy from "../modules/SkillAcademy";
import Armory from "../modules/Armory";
import BattleArena from "../modules/BattleArena";
import { SanctuaryEffort } from "@/components/sanctuaries/SanctuaryEffort";
import { SanctuarySoul } from "@/components/sanctuaries/SanctuarySoul";
import { EquipmentSanctuary } from "@/components/sanctuaries/EquipmentSanctuary";
import type { Personaje, CharacterSoul, EquipmentItem } from "@/lib/types";

// Mock data for base character and items
const initialCharacter: Personaje = {
  id: 'player-1',
  nombre: 'Arquitecto',
  vidaLevel: 1,
  atributos: { str: 10, dex: 10, agi: 10, int: 10, vit: 10, con: 10, luk: 10, hp: 100, maxHp: 100, mp: 50, attackSpeed: 1, critChance: 5, critMultiplier: 1.5 },
  almaEquipada: 'novato',
  habilidadesAprendidas: [],
  equipo: {},
  hp: 100,
  maxHp: 100,
};

const availableSouls: CharacterSoul[] = [NovatoSoul];
const availableItems: EquipmentItem[] = [
    // Add some test items
    { id: 'test-sword', nombre: 'Espada de Pruebas', tipo: 'arma', stats: { str: 5 } },
    { id: 'test-shield', nombre: 'Escudo de Pruebas', tipo: 'escudo', stats: { con: 5 } },
];


export default function TrainingDashboard() {
  const [maniqui, setManiqui] = useState(() => {
      const m = new SimulationMannequin(initialCharacter);
      m.equipSoul(NovatoSoul);
      return m;
  });

  const [simData, setSimData] = useState(() => maniqui.snapshot);

  const updateManiqui = useCallback((callback: (m: SimulationMannequin) => void) => {
    // Create a new mannequin instance based on the original base character
    const newManiqui = new SimulationMannequin(maniqui.basePersonaje);
    
    // Copy the current simulated state to the new instance
    newManiqui.simulated = deepCopy(maniqui.simulated);
    
    // Apply the changes
    callback(newManiqui);
    
    // Recalculate stats and update state
    newManiqui.refreshStats();
    setManiqui(newManiqui);
    setSimData(newManiqui.snapshot);
  }, [maniqui]);
  
  const handleLevelChange = (type: 'vidaLevel' | 'jobLevel', delta: number) => {
    updateManiqui(m => {
        if (type === 'vidaLevel') {
            m.simulated.vidaLevel = Math.max(1, m.simulated.vidaLevel + delta);
        } else {
            // Assuming jobLevel is part of an 'alma' or similar structure
            // This part might need adjustment based on final Personaje type
            // m.simulated.jobLevel = Math.max(1, m.simulated.jobLevel + delta);
        }
    });
  };

  const handleEquipSoul = (soul: CharacterSoul) => {
    updateManiqui(m => m.equipSoul(soul));
  }

  const handleEquipItem = (item: EquipmentItem) => {
    updateManiqui(m => m.equipItem(item.tipo, item));
  };

  const handleUnequipItem = (slot: keyof Personaje['equipo']) => {
    updateManiqui(m => m.equipItem(slot, null));
  };


  return (
    <div className="space-y-4 p-4">
      <h1 className="text-2xl font-bold text-center">🏛️ Santuario del Entrenamiento</h1>
      
      <Accordion type="multiple" defaultValue={['effort', 'souls', 'armory']} className="space-y-2">
        
        <AccordionItem value="effort" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg">
          <AccordionTrigger className="text-xl font-semibold px-4">Santuario del Esfuerzo</AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
            <SanctuaryEffort personaje={simData} handleLevelChange={handleLevelChange} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="souls" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg">
          <AccordionTrigger className="text-xl font-semibold px-4">Santuario del Espíritu</AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
            <SanctuarySoul 
              personaje={simData} 
              availableSouls={availableSouls} 
              handleEquipSoul={handleEquipSoul} 
            />
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="armory" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg">
          <AccordionTrigger className="text-xl font-semibold px-4">Santuario del Armamento</AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
            <EquipmentSanctuary
              personaje={simData}
              onEquipItem={handleEquipItem}
              onUnequipItem={handleUnequipItem}
              availableItems={availableItems}
            />
          </AccordionContent>
        </AccordionItem>

      </Accordion>
    </div>
  );
}
