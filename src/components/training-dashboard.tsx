/**
 * @fileOverview El Crisol de Pruebas (v610.0 - Santuarios Estabilizados).
 * Se purgan los imports rotos y se reemplazan por los nuevos mocks.
 * Se integra el Santuario del Esfuerzo.
 */

"use client";

import React from "react";
import { 
  Swords, ArrowLeft, HeartPulse, BrainCircuit, Flame, Shield, BookOpen, Star, Sparkles, Moon, Activity, Skull
} from "lucide-react";
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import AttributeManager from "@/components/training/attribute-manager";
import SanctuaryEffort from "@/components/sanctuaries/SanctuaryEffort";
import SanctuarySoul from "@/components/sanctuaries/SanctuarySoul";
import { ActiveSkillsViewer } from "./training/skills-active-viewer";
import PassiveSkillsViewer from "./training/skills-passive-viewer";
import { StatusEffectsViewer } from "./training/status-effects-viewer";
import DerivedStatsViewer from "@/components/training/derived-stats-viewer";
import EquipmentSanctuary from "@/components/sanctuaries/EquipmentSanctuary";

import { useCharacterLogic } from "@/hooks/useCharacterLogic";
import { useInventoryLogic } from "@/hooks/useInventoryLogic";
import { useSkillLogic } from "@/hooks/useSkillLogic";

import { Loader2 } from "lucide-react";
import { SOULS } from "@/lib/data/test/personajes/souls";
import type { CharacterSoul, EquipmentItem, Personaje as PersonajeType } from "@/lib/types";
import { mock_soul } from "@/lib/data/test/mock_soul"; // Importamos el alma de prueba
import { recalculateStats } from "@/lib/simulation/recalculateStats"; // Importamos el motor de cálculo
import { cambiarAlma } from "@/lib/simulation/player";


function TrainingDashboard() {
  const [personaje, setPersonaje] = React.useState(mock_soul as any);
  
  if (!personaje) return <div>Cargando...</div>;
  
  const breakdown = recalculateStats({
    base: personaje.atributos,
  });

  function handleChangeSoul(almaId: string) {
    const actualizado = cambiarAlma(personaje, almaId);
    setPersonaje(actualizado);
  }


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

      <Accordion type="multiple" defaultValue={['body', 'effort', 'soul']} className="space-y-4">
        
        <AccordionItem value="body" className="bg-black/20 border border-white/10 rounded-lg">
          <AccordionTrigger className="text-xl font-semibold px-4 hover:no-underline"><Flame /> Santuario del Cuerpo</AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
              <AttributeManager personaje={personaje} />
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="effort" className="bg-black/20 border-white/10 rounded-lg">
          <AccordionTrigger className="text-xl font-semibold px-4 hover:no-underline"><HeartPulse /> Santuario del Esfuerzo</AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
            <SanctuaryEffort personaje={personaje} />
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="soul" className="bg-black/20 border-white/10 rounded-lg">
          <AccordionTrigger className="text-xl font-semibold px-4 hover:no-underline"><BrainCircuit /> Santuario del Espíritu</AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
            <SanctuarySoul personaje={personaje} onChangeSoul={handleChangeSoul} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="armory" className="bg-black/20 border-white/10 rounded-lg">
          <AccordionTrigger className="text-xl font-semibold px-4 hover:no-underline"><Shield /> Santuario del Acero</AccordionTrigger>
          <AccordionContent className="pt-4">
            <EquipmentSanctuary 
              personaje={personaje as any} 
              availableItems={[]} 
              onEquipItem={() => {}} 
              onUnequipItem={() => {}} 
            />
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="active-skills">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">🌀 Santuario de las Habilidades Activas</AccordionTrigger>
          <AccordionContent className="p-4">
            <ActiveSkillsViewer skills={personaje.habilidades_activas || []} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="passive-skills">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">🌙 Santuario de las Habilidades Pasivas</AccordionTrigger>
          <AccordionContent className="p-4">
            <PassiveSkillsViewer skills={personaje.habilidades_pasivas || []} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="status-effects">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">💀 Santuario de los Efectos de Estado</AccordionTrigger>
          <AccordionContent className="p-4">
            <StatusEffectsViewer effects={personaje.efectos_estado || []} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="harmony" className="bg-black/20 border-white/10 rounded-lg">
          <AccordionTrigger className="text-xl font-semibold px-4 hover:no-underline"><Sparkles /> Santuario de la Armonía</AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
             <DerivedStatsViewer breakdown={breakdown} />
          </AccordionContent>
        </AccordionItem>

      </Accordion>
    </div>
  );
}

export default TrainingDashboard;
