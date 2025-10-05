/**
 * @fileOverview El Crisol de Pruebas (v609.0 - El Espejo de Diagnóstico).
 * Se inyecta un script de diagnóstico para detectar importaciones corruptas.
 */

"use client";

import React from "react";
import { 
  Swords, ArrowLeft, HeartPulse, BrainCircuit, Flame, Shield, BookOpen, Star, Sparkles, Moon, Activity 
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { AttributeManager, SavedBuildsViewer } from "@/components/class-builder";
import { SimulationArmory } from "@/components/simulation-armory";
import { SkillAcademy } from "./skill-academy"; 
import { SanctuarySoul } from "./soul-sanctuary";
import { ActiveSkillsViewer } from "./skills-active-viewer";
import PassiveSkillsViewer from "./skills-passive-viewer";
import { StatusEffectsViewer } from "./status-effects-viewer";
import { DerivedStatsViewer } from "./derived-stats-viewer";
import { SanctuaryEffort } from "@/components/sanctuaries/SanctuaryEffort";
import { EquipmentSanctuary } from "@/components/sanctuaries/EquipmentSanctuary";

import { useCharacterLogic } from "@/hooks/useCharacterLogic";
import { useInventoryLogic } from "@/hooks/useInventoryLogic";
import { useSkillLogic } from "@/hooks/useSkillLogic";

import { Loader2 } from "lucide-react";
import { SOULS } from "@/lib/data/test/personajes/souls";
import type { CharacterSoul, EquipmentItem } from "@/lib/types";


// --- DEBUG: Detector de Corrupción de Imports --- //
console.group("🧩 Diagnóstico de Componentes del TrainingDashboard");
const check = (name: string, comp: any) => {
  if (!comp) console.error(`❌ ${name} está undefined — posible import roto.`);
  else console.log(`✅ ${name} cargado correctamente.`);
};

check("SanctuarySoul", SanctuarySoul);
check("SkillAcademy", SkillAcademy);
check("ActiveSkillsViewer", ActiveSkillsViewer);
check("PassiveSkillsViewer", PassiveSkillsViewer);
check("StatusEffectsViewer", StatusEffectsViewer);
check("DerivedStatsViewer", DerivedStatsViewer);
check("EquipmentSanctuary", EquipmentSanctuary);
check("SanctuaryEffort", SanctuaryEffort);
console.groupEnd();
// --- FIN DEBUG --- //


export function TrainingDashboard() {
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
            <h1 className="text-3xl md:text-4xl font-bold text-glow-primary">Crisol del Guerrero</h1>
            <p className="text-lg text-muted-foreground">El alma del héroe se forja a través de sus santuarios.</p>
          </div>
        </div>
        <Link href="/" passHref>
          <Button variant="outline"><ArrowLeft className="mr-2" />Volver</Button>
        </Link>
      </div>

      <Accordion type="multiple" defaultValue={['effort', 'soul', 'body', 'armory', 'academy']} className="space-y-4">
        
        <AccordionItem value="effort" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><HeartPulse /> Santuario del Esfuerzo</AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
            <SanctuaryEffort personaje={personaje} handleLevelChange={handleLevelChange} />
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="soul" className="bg-black/20 border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><BrainCircuit /> Santuario del Espíritu</AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
            <SanctuarySoul 
              personaje={personaje} 
              availableSouls={availableSouls as any} 
              handleEquipSoul={handleClassChange as any} 
            />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="body" className="bg-black/20 border-white/10 rounded-lg px-4">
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

        <AccordionItem value="armory" className="bg-black/20 border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><Shield /> Santuario del Acero</AccordionTrigger>
          <AccordionContent className="pt-4">
            <EquipmentSanctuary 
              personaje={personaje} 
              availableItems={personaje.inventario.equipamiento} 
              onEquipItem={handleEquipItem} 
              onUnequipItem={handleUnequipItem} 
            />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="academy" className="bg-black/20 border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><BookOpen /> Santuario del Saber</AccordionTrigger>
          <AccordionContent className="pt-4">
            <SkillAcademy 
              personaje={personaje}
              onLearnSkill={handleLearnSkill}
              onUpgradeSkill={()=>{}}
              onDowngradeSkill={()=>{}}
              onForgetSkill={()=>{}}
              totalAttributes={totalAttributes}
            />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="active-skills" className="bg-black/20 border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><Sparkles /> Santuario de Habilidades Activas</AccordionTrigger>
          <AccordionContent className="pt-4">
            <ActiveSkillsViewer personaje={personaje} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="passive-skills" className="bg-black/20 border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><Moon /> Santuario de Habilidades Pasivas</AccordionTrigger>
          <AccordionContent className="pt-4">
            <PassiveSkillsViewer personaje={personaje} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="status" className="bg-black/20 border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><Activity /> Santuario de Efectos</AccordionTrigger>
          <AccordionContent className="pt-4">
            <StatusEffectsViewer personaje={personaje} />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

export default TrainingDashboard;
