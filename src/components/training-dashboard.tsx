
"use client";

import React from "react";
import { 
  Swords, ArrowLeft, HeartPulse, BrainCircuit, Flame, 
  Shield, BookOpen, Sparkles, Moon, Activity 
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { SanctuaryEffort } from "@/components/sanctuaries/SanctuaryEffort";
import { SanctuarySoul } from "@/components/sanctuaries/SanctuarySoul";
import { useCharacterLogic } from "@/hooks/useCharacterLogic";
import { Loader2 } from "lucide-react";
import type { CharacterSoul, EquipmentItem } from "@/lib/types";
import { SOULS } from "@/lib/data/test/personajes/souls";

// Placeholders para los santuarios restantes
const AttributeManager = ({ personaje }: any) => (
  <div>🔥 Atributos Base (placeholder)</div>
);
const DerivedStatsViewer = ({ breakdown }: any) => (
  <div>📊 Breakdown de Stats (placeholder)</div>
);
const EquipmentSanctuary = ({ personaje }: any) => (
  <div>🛡️ Equipamiento (placeholder)</div>
);
const SkillAcademy = ({ personaje }: any) => (
  <div>📘 Aprendizaje de Habilidades (placeholder)</div>
);
const ActiveSkillsViewer = ({ skills }: any) => (
  <div>✨ Habilidades Activas (placeholder)</div>
);
const PassiveSkillsViewer = ({ skills }: any) => (
  <div>🌙 Habilidades Pasivas (placeholder)</div>
);
const StatusEffectsViewer = ({ statusEffects }: any) => (
  <div>💫 Efectos Activos (placeholder)</div>
);

// ===============================
// 🔱 TRAINING DASHBOARD (v601 - Espíritu Integrado)
// ===============================
export default function TrainingDashboard() {
  const {
    personaje, isLoading,
    handleLevelChange,
    handleClassChange,
  } = useCharacterLogic();
  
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
            <h1 className="text-3xl md:text-4xl font-bold">Crisol del Guerrero</h1>
            <p className="text-muted-foreground">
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
      <Accordion type="multiple" defaultValue={["effort", "soul"]} className="space-y-4">

        {/* 🩸 Santuario del Esfuerzo */}
        <AccordionItem
          value="effort"
          className="bg-black/20 border border-white/10 rounded-lg px-4"
        >
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">
            <HeartPulse className="mr-2" /> Santuario del Esfuerzo
          </AccordionTrigger>

          <AccordionContent className="pt-4 px-4">
             <SanctuaryEffort
                personaje={personaje}
                availableSouls={availableSouls as any}
                handleLevelChange={handleLevelChange}
                onEquipSoul={(soul) => handleClassChange(soul.codex)}
                onUnequipSoul={(soul) => console.log("unequipSoul", soul.id)}
                onSetResource={(payload) => console.log("setResource", payload)}
            />
          </AccordionContent>
        </AccordionItem>

        {/* 🧠 Santuario del Espíritu */}
        <AccordionItem value="soul" className="bg-black/20 border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">
            <BrainCircuit /> Santuario del Espíritu
          </AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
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
          <AccordionContent className="p-4">
            <AttributeManager personaje={personaje} />
            <DerivedStatsViewer breakdown={breakdown} />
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
          <AccordionContent className="p-4">
            <EquipmentSanctuary personaje={personaje} />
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
          <AccordionContent className="p-4">
            <SkillAcademy personaje={personaje} />
          </AccordionContent>
        </AccordionItem>

        {/* ✨ Habilidades Activas */}
        <AccordionItem
          value="active"
          className="bg-black/20 border border-white/10 rounded-lg px-4"
        >
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">
            <Sparkles className="mr-2" /> Santuario de Habilidades Activas
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <ActiveSkillsViewer skills={personaje.skillsActivas} />
          </AccordionContent>
        </AccordionItem>

        {/* 🌙 Habilidades Pasivas */}
        <AccordionItem
          value="passive"
          className="bg-black/20 border border-white/10 rounded-lg px-4"
        >
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">
            <Moon className="mr-2" /> Santuario de Habilidades Pasivas
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <PassiveSkillsViewer skills={personaje.skillsPasivas} />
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
            <StatusEffectsViewer statusEffects={personaje.statusEffects} />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
