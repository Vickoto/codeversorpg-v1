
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

// 🧩 Placeholders (estos se reemplazarán con componentes reales más adelante)
const SanctuarySoul = ({ availableSouls }: any) => (
  <div>🧠 Lista de Almas Equipables (placeholder)</div>
);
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
// 🔱 TRAINING DASHBOARD (v2 - Santuario del Esfuerzo Integrado)
// ===============================
export default function TrainingDashboard() {
  // Datos simulados para la integración inicial
  const personaje = {
    nombre: "Aprendiz",
    nivel: 1,
    nivelJob: 1,
    vidaActual: 100,
    vidaMax: 100,
    manaActual: 50,
    manaMax: 50,
    energiaActual: 30,
    energiaMax: 30,
    almas: [],
  };

  const availableSouls = [
      { id: 'warrior-soul', name: 'Alma del Guerrero', description: 'Fuerza y disciplina' },
      { id: 'mage-soul', name: 'Alma del Sabio', description: 'Conocimiento y serenidad' }
  ];
  
  const breakdown = {};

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
      <Accordion type="multiple" defaultValue={["effort"]} className="space-y-4">

        {/* 🩸 Santuario del Esfuerzo */}
        <AccordionItem
          value="effort"
          className="bg-black/20 border border-white/10 rounded-lg px-4"
        >
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">
            <HeartPulse className="mr-2" /> Santuario del Esfuerzo y Espíritu
          </AccordionTrigger>

          <AccordionContent className="pt-4">
             <SanctuaryEffort
                personaje={personaje}
                availableSouls={availableSouls}
                handleLevelChange={(p) => console.log("handleLevelChange", p)}
                onEquipSoul={(id) => console.log("equipSoul", id)}
                onUnequipSoul={(id) => console.log("unequipSoul", id)}
                onSetResource={(payload) => console.log("setResource", payload)}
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
            <p>Estadísticas físicas, builds y atributos base.</p>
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
            <p>Equipamiento y objetos.</p>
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
            <p>Aprendizaje y mejora de habilidades.</p>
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
            <p>Vista de habilidades activas.</p>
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
            <p>Vista de habilidades pasivas.</p>
          </AccordionContent>
        </AccordionItem>

        {/* 💫 Efectos Activos */}
        <AccordionItem
          value="status"
          className="bg-black/20 border border-white/10 rounded-lg px-4"
        >
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">
            <Activity className="mr-2" /> Santuario de Efectos
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <p>Efectos activos, buffs y debuffs.</p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
