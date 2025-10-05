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
} from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import AttributeManager from "@/components/training/attribute-manager";

// Placeholders (estos se reemplazarán con componentes reales más adelante)
const SanctuaryEffort = () => <div>[Mock: SanctuaryEffort]</div>;
const SanctuarySoul = () => <div>[Mock: SanctuarySoul]</div>;
const EquipmentSanctuary = () => <div>[Mock: EquipmentSanctuary]</div>;
const SkillAcademy = () => <div>[Mock: SkillAcademy]</div>;
const ActiveSkillsViewer = () => <div>[Mock: ActiveSkillsViewer]</div>;
const PassiveSkillsViewer = () => <div>[Mock: PassiveSkillsViewer]</div>;
const StatusEffectsViewer = () => <div>[Mock: StatusEffectsViewer]</div>;

// 🧱 Componente principal del Dashboard
export default function TrainingDashboard() {
  // Datos de simulación para el Maniquí
  const personaje = {
    nombre: "Maniquí de Pruebas",
    attributes: {
      fuerza: 5,
      destreza: 5,
      vitalidad: 5,
      inteligencia: 5,
      sabiduria: 5, // Aún existe en el mock, se purgará
      voluntad: 5,
      suerte: 5,
    },
    // ... otros datos de personaje
  };

  return (
    <div className="w-full max-w-screen-2xl mx-auto p-4 md:p-6 space-y-6">
      {/* Encabezado Principal */}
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
        {/* 🩸 Santuario del Esfuerzo */}
        <AccordionItem value="effort" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger>
            <HeartPulse className="mr-2" /> Santuario del Esfuerzo
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <SanctuaryEffort />
          </AccordionContent>
        </AccordionItem>

        {/* 🧠 Santuario del Espíritu */}
        <AccordionItem value="soul" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger>
            <BrainCircuit className="mr-2" /> Santuario del Espíritu
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <SanctuarySoul />
          </AccordionContent>
        </AccordionItem>

        {/* 🔥 Santuario del Cuerpo */}
        <AccordionItem value="body" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger>
            <Flame className="mr-2" /> Santuario del Cuerpo
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <AttributeManager personaje={personaje} />
          </AccordionContent>
        </AccordionItem>

        {/* 🛡️ Santuario del Acero */}
        <AccordionItem value="armory" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger>
            <Shield className="mr-2" /> Santuario del Acero
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <EquipmentSanctuary />
          </AccordionContent>
        </AccordionItem>

        {/* 📘 Santuario del Saber */}
        <AccordionItem value="academy" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger>
            <BookOpen className="mr-2" /> Santuario del Saber
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <SkillAcademy />
          </AccordionContent>
        </AccordionItem>

        {/* ✨ Habilidades Activas */}
        <AccordionItem value="active" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger>
            <Sparkles className="mr-2" /> Habilidades Activas
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <ActiveSkillsViewer />
          </AccordionContent>
        </AccordionItem>

        {/* 🌙 Habilidades Pasivas */}
        <AccordionItem value="passive" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger>
            <Moon className="mr-2" /> Habilidades Pasivas
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <PassiveSkillsViewer />
          </AccordionContent>
        </AccordionItem>

        {/* 💫 Efectos Activos */}
        <AccordionItem value="status" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger>
            <Activity className="mr-2" /> Santuario de Efectos
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <StatusEffectsViewer />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
