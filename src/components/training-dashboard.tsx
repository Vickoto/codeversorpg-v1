/**
 * @fileOverview El Crisol de Pruebas (v700.0 - La Arena de Duelos).
 * Se añade la vista 'arena' para renderizar el nuevo componente `BattleArena`,
 * sentando las bases para el sistema de combate JRPG.
 */

"use client";

import React, { useState } from "react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Swords, ArrowLeft, HeartPulse, BrainCircuit, Flame, Shield, BookOpen, User, Target, Settings } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

import { useCharacterLogic } from '@/hooks/useCharacterLogic';
import { useInventoryLogic } from "@/hooks/useInventoryLogic";
import { useSkillLogic } from "@/hooks/useSkillLogic";
import { useBattleLogic } from "@/hooks/useBattleLogic";

import { Loader2 } from 'lucide-react';

import { AttributeManager, SavedBuildsViewer } from '@/components/class-builder';
import { SimulationArmory } from '@/components/simulation-armory';
import { SkillAcademyContent } from '@/components/skill-academy-content';
import { DerivedStatsViewer } from './derived-stats-viewer';
import { BattleArena } from "./battle-arena"; // Nueva importación

import type { CharacterSoul, EquipmentItem, Enemy } from "@/lib/types";
import { SOULS } from '@/lib/data/test/personajes/souls';
import { ALL_TEST_MONSTERS } from "@/lib/data/monsters/test";


export default function TrainingDashboard({ 
    view: initialView = 'builder',
    activeZone
}: { 
    view?: 'builder' | 'arena' | 'shop-test' | 'crafting-test' | 'inventory' | 'equipment' | 'travel';
    activeZone?: any;
}) {
  const [view, setView] = useState(initialView);
  const {
    personaje, isLoading, totalAttributes,
    handleAttributeIncrease, handleResetAttributes, handleSaveBuild, handleLoadBuild,
    handleClassChange, updatePersonajeState
  } = useCharacterLogic();
  
  const { 
      handleEquipItem, handleUnequipItem, handleCheatGiveSet, handleUnequipAll, handleClearInventory, handleBuyItem, handleSellItem
  } = useInventoryLogic(updatePersonajeState);

  const {
      handleLearnSkill, handleUpgradeSkill, handleDowngradeSkill, handleForgetSkill, handleEquipSkill, handleUnequipSkill, handleRefundAllPj
  } = useSkillLogic(updatePersonajeState);

  const {
      enemy, setEnemy, battleResult, isBattleArenaOpen, setIsBattleArenaOpen, battleLayouts, setBattleLayouts,
      handleStartBattle, handleFleeBattle, handleSkillExecute, handleItemExecute, handleEnemyTurn, handleBattleEnd
  } = useBattleLogic(personaje, totalAttributes, updatePersonajeState);

  const handleSelectAdversary = (selectedEnemy: Enemy) => {
      setEnemy({ ...selectedEnemy, hp: selectedEnemy.maxHp });
  };
  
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
      };
  }).filter(soul => soul.name !== "Alma Desconocida");

  if (view === 'arena') {
      return <BattleArena 
                isOpen={isBattleArenaOpen}
                onOpenChange={setIsBattleArenaOpen}
                personaje={personaje}
                enemy={enemy}
                onSkillExecute={handleSkillExecute}
                onItemExecute={() => {}}
                onEnemyTurn={handleEnemyTurn}
                onFlee={handleFleeBattle}
                layouts={battleLayouts}
                setLayouts={setBattleLayouts}
             />
  }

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

      <Accordion type="multiple" defaultValue={['attributes']} className="space-y-4">
        
        <AccordionItem value="attributes" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg px-4">
            <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                <div className="flex items-center gap-4"><User />Maniquí del Héroe</div>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                    <div className="flex flex-col gap-6">
                        <AttributeManager personaje={personaje} onAttributeIncrease={handleAttributeIncrease} onResetAttributes={handleResetAttributes} onSaveBuild={handleSaveBuild} onLoadBuild={handleLoadBuild} />
                        <SavedBuildsViewer builds={personaje.buildsGuardadas} />
                    </div>
                    <DerivedStatsViewer personaje={personaje} bonuses={totalAttributes} />
                </div>
            </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="armory" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg px-4">
            <AccordionTrigger className="text-xl font-semibold hover:no-underline"><Shield />Armería de Simulación</AccordionTrigger>
            <AccordionContent className="pt-4">
                <SimulationArmory personaje={personaje} onEquipItem={handleEquipItem} onUnequipItem={handleUnequipItem} onCheatGiveSet={handleCheatGiveSet} onUnequipAll={handleUnequipAll} onClearInventory={handleClearInventory} />
            </AccordionContent>
        </AccordionItem>

        <AccordionItem value="academy" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg px-4">
            <AccordionTrigger className="text-xl font-semibold hover:no-underline"><BookOpen />Academia de Habilidades</AccordionTrigger>
            <AccordionContent className="pt-4">
                <SkillAcademyContent 
                    personaje={personaje}
                    onLearnSkill={handleLearnSkill}
                    onUpgradeSkill={handleUpgradeSkill}
                    onDowngradeSkill={handleDowngradeSkill}
                    onForgetSkill={handleForgetSkill}
                    totalAttributes={totalAttributes}
                />
            </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="combat" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg px-4">
            <AccordionTrigger className="text-xl font-semibold hover:no-underline"><Swords />Arena de Duelos</AccordionTrigger>
            <AccordionContent className="pt-4">
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-12">
                         <Card className="bg-black/30 backdrop-blur-sm border-white/10 h-full flex flex-col">
                            <CardHeader>
                                <CardTitle className="text-2xl text-glow-primary flex items-center gap-2"><Target /> Maniquí del Adversario</CardTitle>
                                <CardDescription>Elige un alma para el maniquí enemigo.</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow flex flex-col gap-4">
                                <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4'>
                                    {ALL_TEST_MONSTERS.map(adv => (
                                        <Button key={adv.id} variant={enemy?.id === adv.id ? 'default' : 'outline'} className="w-full" onClick={() => handleSelectAdversary(adv)}>{adv.name}</Button>
                                    ))}
                                </div>
                                <div className="text-center p-4 border border-dashed rounded-lg">
                                    <p className="font-bold text-xl">{enemy?.name || 'Sin Alma'}</p>
                                </div>
                                <Button className="w-full mt-4" onClick={handleStartBattle}>
                                    <Swords className="mr-2"/>Iniciar Simulación de Combate
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                 </div>
            </AccordionContent>
        </AccordionItem>

      </Accordion>
    </div>
  );
}
