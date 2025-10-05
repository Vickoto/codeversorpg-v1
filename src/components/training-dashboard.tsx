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
  Zap,
} from "lucide-react";
import Link from 'next/link';
import { Button } from "./ui/button";

import AttributeManager from "@/components/training/attribute-manager";
import DerivedStatsViewer from "@/components/training/derived-stats-viewer";
import SoulManager from "@/components/training/soul-manager";
import SkillManager from "@/components/training/skill-manager";
import SanctuaryVitalism from "@/components/training/sanctuary-vitalism";
import EquipmentSanctuary from "@/components/sanctuaries/EquipmentSanctuary";

// Placeholders para los santuarios restantes
const SkillAcademy = () => <div className="p-2 border border-white/10 rounded-lg">[Mock: SkillAcademy]</div>;
const ActiveSkillsViewer = () => <div className="p-2 border border-white/10 rounded-lg">[Mock: ActiveSkillsViewer]</div>;
const PassiveSkillsViewer = () => <div className="p-2 border border-white/10 rounded-lg">[Mock: PassiveSkillsViewer]</div>;
const StatusEffectsViewer = () => <div className="p-2 border border-white/10 rounded-lg">[Mock: StatusEffectsViewer]</div>;
const SanctuarySoul = ({ availableSouls, onEquipSoul, personaje }: any) => <div className="p-2 border border-white/10 rounded-lg">[Mock: SanctuarySoul]</div>;
const SanctuaryEffort = ({ personaje, handleLevelChange }: any) => <div className="p-2 border border-white/10 rounded-lg">[Mock: SanctuaryEffort]</div>;


// 🧱 Componente principal del Dashboard
export default function TrainingDashboard() {

  // Datos de simulación para el Maniquí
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
    skillsActivas: [],
    skillsPasivas: [],
    statusEffects: [],
    atributos: {
        fuerza: 5,
        agilidad: 5,
        destreza: 5,
        inteligencia: 5,
        vitalidad: 5,
        constitucion: 5,
        suerte: 5,
    },
    equipo: {},
    inventario: { equipamiento: [] },
  };
  
  const breakdown = {};
  const availableItems = [];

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
      
      <Accordion type="multiple" defaultValue={['body']} className="space-y-4">
        
        <AccordionItem value="effort" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger><HeartPulse /> Santuario del Esfuerzo</AccordionTrigger>
          <AccordionContent className="p-4"><SanctuaryEffort personaje={personaje} /></AccordionContent>
        </AccordionItem>

        <AccordionItem value="soul" className="bg-black/20 border-white/10 rounded-lg px-4">
          <AccordionTrigger><BrainCircuit /> Santuario del Espíritu</AccordionTrigger>
          <AccordionContent className="p-4"><SanctuarySoul personaje={personaje} /></AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="body" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger><Gauge /> Santuario del Cuerpo</AccordionTrigger>
          <AccordionContent className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <AttributeManager personaje={personaje} />
            <DerivedStatsViewer breakdown={breakdown} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="armory" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger><Shield /> Santuario del Acero</AccordionTrigger>
          <AccordionContent className="p-4">
            <EquipmentSanctuary 
              personaje={personaje} 
              availableItems={personaje.inventario.equipamiento}
              onEquipItem={() => {}}
              onUnequipItem={() => {}}
            />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="academy" className="bg-black/20 border-white/10 rounded-lg px-4">
          <AccordionTrigger><BookOpen /> Santuario del Saber</AccordionTrigger>
          <AccordionContent className="p-4"><SkillAcademy personaje={personaje} /></AccordionContent>
        </AccordionItem>

        <AccordionItem value="instinct" className="bg-black/20 border-white/10 rounded-lg px-4">
          <AccordionTrigger><Zap /> Santuario del Instinto</AccordionTrigger>
          <AccordionContent className="p-4">
            <SkillManager personaje={personaje} />
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="vitalism" className="bg-black/20 border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">
            <HeartPulse /> Santuario del Vitalismo
          </AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
            <SanctuaryVitalism personaje={personaje} />
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="status" className="bg-black/20 border-white/10 rounded-lg px-4">
          <AccordionTrigger><Activity /> Santuario de Efectos</AccordionTrigger>
          <AccordionContent className="p-4"><StatusEffectsViewer /></AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
