/**
 * @fileOverview El Crisol de Pruebas (v610.0 - Unificación del Núcleo).
 * Se purgan las importaciones rotas y se integra la lógica de los santuarios
 * directamente para restaurar la estabilidad de la Forja.
 */

"use client";

import React, { useState } from "react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Swords, ArrowLeft, HeartPulse, BrainCircuit, Flame, Shield, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

import { useCharacterLogic } from '@/hooks/useCharacterLogic';
import { useInventoryLogic } from "@/hooks/useInventoryLogic";
import { useSkillLogic } from "@/hooks/useSkillLogic";
import { Loader2 } from 'lucide-react';

import { SanctuaryEffort } from '@/components/sanctuaries/SanctuaryEffort';
import { SanctuarySoul } from '@/components/sanctuaries/SanctuarySoul';
import { SanctuarySpirit } from '@/components/sanctuaries/SanctuarySpirit';

// Importaciones corregidas y centralizadas
import { AttributeManager, SavedBuildsViewer } from '@/components/class-builder';
import { SimulationArmory } from '@/components/simulation-armory';
import { SkillAcademy } from './skill-academy';
import { ActiveSkillsViewer } from './skills-active-viewer';
import PassiveSkillsViewer from './skills-passive-viewer';
import { StatusEffectsViewer } from './status-effects-viewer';
import { DerivedStatsViewer } from './derived-stats-viewer';
import { EquipmentSanctuary } from '@/components/sanctuaries/EquipmentSanctuary';

import type { CharacterSoul, EquipmentItem } from "@/lib/types";
import { SOULS } from '@/lib/data/test/personajes/souls';


export default function TrainingDashboard() {
  const {
    personaje, isLoading, breakdown, totalAttributes,
    handleAttributeIncrease, handleResetAttributes, handleSaveBuild, handleLoadBuild,
    handleLevelChange, updatePersonajeState, handleClassChange
  } = useCharacterLogic();
  
    const {
    handleEquipItem, handleUnequipItem, handleCheatGiveSet,
  } = useInventoryLogic(updatePersonajeState);
  
  const {
    handleLearnSkill,
  } = useSkillLogic(updatePersonajeState);
  
  if (isLoading || !personaje) {
    return <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-lg">Cargando Maniquí de Guerra...</p>
    </div>;
  }

  const allPlayerCodex = Array.from(new Map([
      ...(personaje.inventario?.equipamiento?.filter((i: EquipmentItem) => i.type === 'codex') || []), 
      ...(personaje.equipo.codex ? [personaje.equipo.codex] : [])
  ].map((item: any) => [item.id, item])).values());

  const availableSouls: CharacterSoul[] = (Array.from(allPlayerCodex) as EquipmentItem[]).map(codex => {
      const soulData = SOULS[codex.id];
      return {
          id: soulData?.clase?.toLowerCase() || codex.id,
          name: soulData?.clase || "Alma Desconocida",
          description: `El alma arquetípica de un ${soulData?.clase}.`,
          baseAttributes: soulData?.atributos || {},
          codex,
      };
  }).filter(soul => soul.name !== "Alma Desconocida");

  return (
    <div className="w-full max-w-screen-2xl mx-auto p-4 md:p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Swords className="size-10 text-primary" />
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-glow-primary">Crisol de Pruebas</h1>
            <p className="text-lg text-muted-foreground">Forja al guerrero perfecto en este universo de simulación.</p>
          </div>
        </div>
        <Link href="/" passHref>
          <Button variant="outline"><ArrowLeft className="mr-2" />Volver a la Realidad</Button>
        </Link>
      </div>

      <Accordion type="multiple" defaultValue={['effort', 'soul', 'spirit', 'body', 'armory', 'academy']} className="space-y-4">
        
        <AccordionItem value="effort" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><HeartPulse /> Santuario del Esfuerzo</AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
            <SanctuaryEffort personaje={personaje} />
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="soul" className="bg-black/20 border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><BrainCircuit /> Santuario del Alma</AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
            <SanctuarySoul />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="spirit" className="bg-black/20 border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">💠 Santuario del Espíritu</AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
            <SanctuarySpirit personaje={personaje} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="body" className="bg-black/20 border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><Flame /> Santuario del Cuerpo</AccordionTrigger>
          <AccordionContent className="pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-6">
                <AttributeManager
                  personaje={personaje}
                  onAttributeIncrease={() => {}}
                  onResetAttributes={() => {}}
                  onSaveBuild={() => {}}
                  onLoadBuild={() => {}}
                />
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

      </Accordion>
    </div>
  );
}
