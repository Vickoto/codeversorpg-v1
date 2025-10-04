/**
 * @fileOverview El Crisol de Pruebas (v600.0 - Los Siete Santuarios).
 * Reconstruido bajo la visión del Arquitecto para ser un templo modular
 * donde cada aspecto del poder del héroe reside en su propio santuario.
 * v601.0: Se integra el Santuario del Esfuerzo.
 */

'use client';

import React from 'react';
import { 
  Swords, ArrowLeft, Flame, Shield, BookOpen, Star, Sparkles, Moon, Activity, HeartPulse 
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { AttributeManager, SavedBuildsViewer } from '@/components/class-builder';
import { SimulationArmory } from '@/components/simulation-armory';
import { SkillAcademy } from './skill-academy';
import { SoulSanctuary } from './soul-sanctuary';
import { ActiveSkillsViewer } from './skills-active-viewer';
import { PassiveSkillsViewer } from './skills-passive-viewer';
import { StatusEffectsViewer } from './status-effects-viewer';
import { DerivedStatsViewer } from './derived-stats-viewer';
import { SanctuaryEffort } from '@/components/sanctuaries/SanctuaryEffort';
import { useCharacterLogic } from '@/hooks/useCharacterLogic';
import { Loader2 } from 'lucide-react';

export function TrainingDashboard() {
  const {
    personaje,
    isLoading,
    breakdown,
    totalAttributes,
    handleAttributeIncrease,
    handleResetAttributes,
    handleSaveBuild,
    handleLoadBuild,
    updatePersonajeState,
    handleLevelChange,
  } = useCharacterLogic();

   // Hooks de lógica vacíos por ahora
   const handleEquipItem = () => {};
   const handleUnequipItem = () => {};
   const handleUnequipAll = () => {};
   const handleClearInventory = () => {};
   const handleCheatGiveSet = () => {};
   const handleLearnSkill = () => {};
   const handleUpgradeSkill = () => {};
   const handleDowngradeSkill = () => {};
   const handleForgetSkill = () => {};


  if (isLoading || !personaje) {
    return <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-lg">Cargando Maniquí de Guerra...</p>
    </div>;
  }

  return (
    <div className="w-full max-w-screen-2xl mx-auto p-4 md:p-6 space-y-6">
      {/* Encabezado */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Swords className="size-10 text-primary" />
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-glow-primary">Crisol del Guerrero</h1>
            <p className="text-lg text-muted-foreground">El alma del héroe se forja a través de sus santuarios.</p>
          </div>
        </div>
        <Link href="/" passHref>
          <Button variant="outline"><ArrowLeft className="mr-2" />Volver</Button>
        </Link>
      </div>

      {/* Santuarios */}
      <Accordion type="multiple" defaultValue={['body', 'effort']} className="space-y-4">
        
        {/* Santuario del Esfuerzo */}
        <AccordionItem value="effort" className="bg-black/20 border border-white/10 rounded-lg">
          <AccordionTrigger className="text-xl font-semibold px-4 hover:no-underline"><HeartPulse /> Santuario del Esfuerzo</AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
            <SanctuaryEffort personaje={personaje} handleLevelChange={handleLevelChange} />
          </AccordionContent>
        </AccordionItem>
        
        {/* 🜂 Santuario del Cuerpo */}
        <AccordionItem value="body" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><Flame /> Santuario del Cuerpo</AccordionTrigger>
          <AccordionContent className="pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-6">
                <AttributeManager
                  personaje={personaje}
                  onAttributeIncrease={handleAttributeIncrease}
                  onResetAttributes={handleResetAttributes}
                  onSaveBuild={handleSaveBuild}
                  onLoadBuild={handleLoadBuild}
                />
                <SavedBuildsViewer builds={personaje.buildsGuardadas} />
              </div>
              <DerivedStatsViewer breakdown={breakdown} personaje={personaje} totalAttributes={totalAttributes} />
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* ⚔️ Santuario del Acero */}
        <AccordionItem value="armory" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><Shield /> Santuario del Acero</AccordionTrigger>
          <AccordionContent className="pt-4">
            <SimulationArmory 
              personaje={personaje} 
              onEquipItem={handleEquipItem} 
              onUnequipItem={handleUnequipItem} 
              onCheatGiveSet={handleCheatGiveSet} 
              onUnequipAll={handleUnequipAll}
              onClearInventory={handleClearInventory}
            />
          </AccordionContent>
        </AccordionItem>

        {/* 📜 Santuario del Saber */}
        <AccordionItem value="academy" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><BookOpen /> Santuario del Saber</AccordionTrigger>
          <AccordionContent className="pt-4">
            <SkillAcademy 
              personaje={personaje} 
              onLearnSkill={handleLearnSkill}
              onUpgradeSkill={handleUpgradeSkill}
              onDowngradeSkill={handleDowngradeSkill}
              onForgetSkill={handleForgetSkill}
              totalAttributes={totalAttributes}
            />
          </AccordionContent>
        </AccordionItem>

        {/* 🌌 Santuario del Alma */}
        <AccordionItem value="soul" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><Star /> Santuario del Alma</AccordionTrigger>
          <AccordionContent className="pt-4">
            <SoulSanctuary personaje={personaje} updatePersonajeState={updatePersonajeState} />
          </AccordionContent>
        </AccordionItem>

        {/* 💫 Santuario de Habilidades Activas */}
        <AccordionItem value="active-skills" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><Sparkles /> Santuario de Habilidades Activas</AccordionTrigger>
          <AccordionContent className="pt-4">
            <ActiveSkillsViewer personaje={personaje} />
          </AccordionContent>
        </AccordionItem>

        {/* 🌙 Santuario de Habilidades Pasivas */}
        <AccordionItem value="passive-skills" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><Moon /> Santuario de Habilidades Pasivas</AccordionTrigger>
          <AccordionContent className="pt-4">
            <PassiveSkillsViewer personaje={personaje} />
          </AccordionContent>
        </AccordionItem>

        {/* 🔥 Santuario de Efectos */}
        <AccordionItem value="status" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><Activity /> Santuario de Efectos</AccordionTrigger>
          <AccordionContent className="pt-4">
            <StatusEffectsViewer personaje={personaje} />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
