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
import { SanctuaryVitalism } from "@/components/training/sanctuary-vitalism";

// Placeholders para los santuarios restantes
const EquipmentSanctuary = () => <div className="p-2 border border-white/10 rounded-lg">[Mock: EquipmentSanctuary]</div>;
const SkillAcademy = () => <div className="p-2 border border-white/10 rounded-lg">[Mock: SkillAcademy]</div>;
const StatusEffectsViewer = () => <div className="p-2 border border-white/10 rounded-lg">[Mock: StatusEffectsViewer]</div>;

// 🧱 Componente principal del Dashboard
export default function TrainingDashboard() {

  // Datos de simulación para el Maniquí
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
    stats: {
      HP: 60,
      MaxHP: 100,
      Energía: 40,
      MaxEnergía: 100,
      Maná: 80,
      MaxManá: 100,
      fuerza: 5,
      destreza: 5,
      vitalidad: 5,
      inteligencia: 5,
      voluntad: 5,
      suerte: 5,
    },
    souls: [
      { id: 'warrior-soul', nombre: "Alma del Guerrero", tipo: "Ofensiva", nivel: 3, descripcion: "+10 Fuerza" }
    ],
    skills: [
        { nombre: 'Corte Rápido', tipo: 'activa', nivel: 2, descripcion: 'Un ataque veloz.', baseDamage: 10, escala: 'fuerza', ratio: 0.5 },
        { nombre: 'Piel de Hierro', tipo: 'pasiva', nivel: 1, descripcion: 'Aumenta la defensa.', efecto: '+5 Defensa' }
    ]
  };
  
  const breakdown = {};
  const availableSouls = [];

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
        
        <AccordionItem value="body" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger><Gauge /> Santuario del Cuerpo</AccordionTrigger>
          <AccordionContent className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <AttributeManager personaje={personaje} />
            <DerivedStatsViewer breakdown={breakdown} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="spirit" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger><BrainCircuit /> Santuario del Espíritu</AccordionTrigger>
          <AccordionContent className="p-4">
            <SoulManager personaje={personaje} />
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="instinct" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger><Zap /> Santuario del Instinto</AccordionTrigger>
          <AccordionContent className="p-4">
            <SkillManager personaje={personaje} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="vitalism" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">
            <HeartPulse /> Santuario del Vitalismo
          </AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
            <SanctuaryVitalism personaje={personaje} />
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

        <AccordionItem value="status" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger><Activity /> Santuario de Efectos</AccordionTrigger>
          <AccordionContent className="p-4"><StatusEffectsViewer /></AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}