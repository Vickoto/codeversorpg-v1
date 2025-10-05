"use client";

import React from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  HeartPulse,
  BrainCircuit,
  Flame,
  Shield,
  BookOpen,
  Sparkles,
  Moon,
  Activity,
  Swords,
  ArrowLeft,
  Gauge,
} from "lucide-react";
import Link from 'next/link';
import { Button } from "./ui/button";

// Se importan los componentes reales
import AttributeManager from "@/components/training/attribute-manager";
import DerivedStatsViewer from "@/components/training/derived-stats-viewer";

// Placeholders para los santuarios restantes
const SanctuaryEffort = () => <div>[Mock: SanctuaryEffort]</div>;
const SanctuarySoul = () => <div>[Mock: SanctuarySoul]</div>;
const EquipmentSanctuary = () => <div>[Mock: EquipmentSanctuary]</div>;
const SkillAcademy = () => <div>[Mock: SkillAcademy]</div>;
const ActiveSkillsViewer = () => <div>[Mock: ActiveSkillsViewer]</div>;
const PassiveSkillsViewer = () => <div>[Mock: PassiveSkillsViewer]</div>;
const StatusEffectsViewer = () => <div>[Mock: StatusEffectsViewer]</div>;


// 🧱 Componente principal del Dashboard
export default function TrainingDashboard() {

  // Datos de simulación para el Maniquí, ahora sin 'sabiduria'
  const personaje = {
    nombre: "Aprendiz",
    attributes: {
      fuerza: 5,
      destreza: 5,
      vitalidad: 5,
      inteligencia: 5,
      voluntad: 5,
      suerte: 5,
    },
    // ... otros datos de personaje
  };
  
  // Mock del desglose de estadísticas para `DerivedStatsViewer`
  const breakdown = {
    hp: { total: 100, base: 80, equipment: 20, percent: 0 },
    mp: { total: 50, base: 50, equipment: 0, percent: 0 },
    ataqueFisico: { total: 15, base: 10, equipment: 5, percent: 0 },
    defensaFisica: { total: 8, base: 5, equipment: 3, percent: 0 },
  };

  return (
    <div className="w-full max-w-screen-2xl mx-auto p-4 space-y-6">
       <header className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Swords className="size-10 text-primary" />
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-primary">
              Crisol del Guerrero
            </h1>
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
      
      <Accordion type="multiple" defaultValue={['effort', 'soul', 'body']} className="space-y-4">
        {/* Santuarios del Esfuerzo, Espíritu, Acero, etc. (sin cambios) */}
        <AccordionItem value="effort" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger><HeartPulse /> Santuario del Esfuerzo</AccordionTrigger>
          <AccordionContent className="p-4"><SanctuaryEffort /></AccordionContent>
        </AccordionItem>

        <AccordionItem value="soul" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger><BrainCircuit /> Santuario del Espíritu</AccordionTrigger>
          <AccordionContent className="p-4"><SanctuarySoul /></AccordionContent>
        </AccordionItem>
        
        {/* 🔥 Santuario del Cuerpo (Ahora con componentes reales) */}
        <AccordionItem value="body" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">
            <Gauge /> Santuario del Cuerpo
          </AccordionTrigger>
          <AccordionContent className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <AttributeManager personaje={personaje} />
            <DerivedStatsViewer breakdown={breakdown} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="armory" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger><Shield /> Santuario del Acero</AccordionTrigger>
          <AccordionContent className="p-4"><EquipmentSanctuary /></AccordionContent>
        </AccordionItem>

        <AccordionItem value="academy" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger><BookOpen /> Santuario del Saber</AccordionTrigger>
          <AccordionContent className="p-4"><SkillAcademy /></AccordionContent>
        </AccordionItem>

        <AccordionItem value="active" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger><Sparkles /> Habilidades Activas</AccordionTrigger>
          <AccordionContent className="p-4"><ActiveSkillsViewer /></AccordionContent>
        </AccordionItem>

        <AccordionItem value="passive" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger><Moon /> Habilidades Pasivas</AccordionTrigger>
          <AccordionContent className="p-4"><PassiveSkillsViewer /></AccordionContent>
        </AccordionItem>

        <AccordionItem value="status" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger><Activity /> Santuario de Efectos</AccordionTrigger>
          <AccordionContent className="p-4"><StatusEffectsViewer /></AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}