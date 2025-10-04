
"use client";

import React from "react";
import { 
  Swords, ArrowLeft, HeartPulse, BrainCircuit, Flame, 
  Shield, BookOpen, Sparkles, Moon, Activity 
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { AttributeManager, SavedBuildsViewer } from "@/components/class-builder";
import { EquipmentSanctuary } from "@/components/sanctuaries/EquipmentSanctuary";
import { SkillAcademy } from "./skill-academy";
import { SanctuarySoul } from "./soul-sanctuary";
import { ActiveSkillsViewer } from "./skills-active-viewer";
import PassiveSkillsViewer from "./skills-passive-viewer";
import { StatusEffectsViewer } from "./status-effects-viewer";
import { DerivedStatsViewer } from "./derived-stats-viewer";
import { SanctuaryEffort } from "@/components/sanctuaries/SanctuaryEffort";


import { useCharacterLogic } from "@/hooks/useCharacterLogic";
import { useInventoryLogic } from "@/hooks/useInventoryLogic";
import { useSkillLogic } from "@/hooks/useSkillLogic";

import { Loader2 } from "lucide-react";
import { SOULS } from "@/lib/data/test/personajes/souls";
import type { CharacterSoul, EquipmentItem } from "@/lib/types";

// ===============================
// 🔱 TRAINING DASHBOARD (v700.0 - Crisol Funcional)
// ===============================
export default function TrainingDashboard() {
  const {
    personaje, isLoading, breakdown, totalAttributes,
    handleAttributeIncrease, handleResetAttributes, handleSaveBuild, handleLoadBuild,
    handleLevelChange, updatePersonajeState, handleClassChange
  } = useCharacterLogic();

  const {
    handleEquipItem, handleUnequipItem, handleCheatGiveSet, handleClearInventory, handleUnequipAll
  } = useInventoryLogic(updatePersonajeState);
  
  const {
    handleLearnSkill, handleUpgradeSkill, handleDowngradeSkill, handleForgetSkill,
    handleEquipSkill, handleUnequipSkill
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
      {/* Encabezado Principal */}
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Swords className="size-10 text-primary" />
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-glow-primary">Crisol del Guerrero</h1>
            <p className="text-lg text-muted-foreground">
              Donde las almas se forjan en el fuego del entrenamiento.
            </p>
          </div>
        </div>
        <Link href="/" passHref>
          <Button variant="outline">
            <ArrowLeft className="mr-2" /> Volver
          </Button>
        </Link>
      </header>

      {/* Acordeones (Santuarios) */}
      <Accordion type="multiple" defaultValue={["effort", "body"]} className="space-y-4">

        {/* 🩸 Santuario del Esfuerzo y Espíritu */}
        <AccordionItem
          value="effort"
          className="bg-black/20 border border-white/10 rounded-lg px-4"
        >
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">
            <HeartPulse className="mr-2 text-red-400" /> Santuario del Esfuerzo y Espíritu
          </AccordionTrigger>

          <AccordionContent className="space-y-6 p-4">
            <SanctuaryEffort personaje={personaje} handleLevelChange={handleLevelChange} />
            <SanctuarySoul 
              personaje={personaje} 
              availableSouls={availableSouls as any} 
              handleEquipSoul={handleClassChange as any} 
            />
          </AccordionContent>
        </AccordionItem>

        {/* 🔥 Santuario del Cuerpo */}
        <AccordionItem
          value="body"
          className="bg-black/20 border border-white/10 rounded-lg px-4"
        >
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">
            <Flame className="mr-2" /> Santuario del Cuerpo
          </AccordionTrigger>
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

        {/* 🛡️ Santuario del Acero */}
        <AccordionItem
          value="armory"
          className="bg-black/20 border border-white/10 rounded-lg px-4"
        >
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">
            <Shield className="mr-2" /> Santuario del Acero
          </AccordionTrigger>
          <AccordionContent className="pt-4">
            <EquipmentSanctuary 
              personaje={personaje} 
              availableItems={personaje.inventario.equipamiento} 
              onEquipItem={handleEquipItem} 
              onUnequipItem={handleUnequipItem} 
              onCheatGiveSet={handleCheatGiveSet}
              onClearInventory={handleClearInventory}
              onUnequipAll={handleUnequipAll}
            />
          </AccordionContent>
        </AccordionItem>

        {/* 📖 Santuario del Saber */}
        <AccordionItem
          value="academy"
          className="bg-black/20 border border-white/10 rounded-lg px-4"
        >
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">
            <BookOpen className="mr-2" /> Santuario del Saber
          </AccordionTrigger>
           <AccordionContent className="pt-4">
            <SkillAcademy
                personaje={personaje}
                onLearnSkill={handleLearnSkill}
                onUpgradeSkill={handleUpgradeSkill}
                onDowngradeSkill={handleDowngradeSkill}
                onForgetSkill={handleForgetSkill}
                onEquipSkill={handleEquipSkill}
                onUnequipSkill={handleUnequipSkill}
                totalAttributes={totalAttributes}
            />
          </AccordionContent>
        </AccordionItem>

        {/* ✨ Santuario de Habilidades Activas */}
        <AccordionItem
          value="active"
          className="bg-black/20 border border-white/10 rounded-lg px-4"
        >
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">
            <Sparkles className="mr-2" /> Santuario de Habilidades Activas
          </AccordionTrigger>
          <AccordionContent className="p-4">
             <ActiveSkillsViewer personaje={personaje} onEquipSkill={handleEquipSkill} onUnequipSkill={handleUnequipSkill} />
          </AccordionContent>
        </AccordionItem>

        {/* 🌙 Santuario de Habilidades Pasivas */}
        <AccordionItem
          value="passive"
          className="bg-black/20 border border-white/10 rounded-lg px-4"
        >
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">
            <Moon className="mr-2" /> Santuario de Habilidades Pasivas
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <PassiveSkillsViewer personaje={personaje} />
          </AccordionContent>
        </AccordionItem>

        {/* 🩶 Santuario de Efectos */}
        <AccordionItem
          value="status"
          className="bg-black/20 border border-white/10 rounded-lg px-4"
        >
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">
            <Activity className="mr-2" /> Santuario de Efectos
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <StatusEffectsViewer personaje={personaje} />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
