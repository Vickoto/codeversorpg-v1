"use client";

import React from "react";
import { 
  Swords, ArrowLeft, HeartPulse, BrainCircuit, Flame, 
  Shield, BookOpen, Sparkles, Moon, Activity 
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

// ===============================
// 🔱 TRAINING DASHBOARD (Esqueleto General)
// ===============================
export default function TrainingDashboard() {
  return (
    <div className="w-full max-w-screen-2xl mx-auto p-4 md:p-6 space-y-6">
      {/* Encabezado Principal */}
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Swords className="size-10 text-primary" />
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">Crisol del Guerrero</h1>
            <p className="text-muted-foreground">Donde las almas se forjan en el fuego del entrenamiento</p>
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
        <AccordionItem value="effort" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger>
            <HeartPulse className="mr-2" /> Santuario del Esfuerzo
          </AccordionTrigger>
          <AccordionContent className="space-y-4 p-4">
            {/* Nivel de Job y Vida */}
            <div className="space-y-2">
              <p className="font-semibold">Nivel de Job: —</p>
              <p className="font-semibold">Nivel de Vida: —</p>
            </div>

            {/* Barras de Estado */}
            <div className="space-y-3">
              <div className="bg-black/30 rounded-full h-4 overflow-hidden">
                <div className="bg-red-500 h-full w-[60%]" />
              </div>
              <div className="bg-black/30 rounded-full h-4 overflow-hidden">
                <div className="bg-blue-500 h-full w-[80%]" />
              </div>
              <div className="bg-black/30 rounded-full h-4 overflow-hidden">
                <div className="bg-green-500 h-full w-[40%]" />
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* 🧠 Santuario del Espíritu */}
        <AccordionItem value="soul" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger>
            <BrainCircuit className="mr-2" /> Santuario del Espíritu
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <p>Gestión de almas y resonancias.</p>
          </AccordionContent>
        </AccordionItem>

        {/* 🔥 Santuario del Cuerpo */}
        <AccordionItem value="body" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger>
            <Flame className="mr-2" /> Santuario del Cuerpo
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <p>Estadísticas físicas, builds y atributos base.</p>
          </AccordionContent>
        </AccordionItem>

        {/* 🛡️ Santuario del Acero */}
        <AccordionItem value="armory" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger>
            <Shield className="mr-2" /> Santuario del Acero
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <p>Equipamiento y objetos.</p>
          </AccordionContent>
        </AccordionItem>

        {/* 📖 Santuario del Saber */}
        <AccordionItem value="academy" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger>
            <BookOpen className="mr-2" /> Santuario del Saber
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <p>Aprendizaje y mejora de habilidades.</p>
          </AccordionContent>
        </AccordionItem>

        {/* ✨ Santuario de Habilidades Activas */}
        <AccordionItem value="active" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger>
            <Sparkles className="mr-2" /> Santuario de Habilidades Activas
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <p>Vista de habilidades activas.</p>
          </AccordionContent>
        </AccordionItem>

        {/* 🌙 Santuario de Habilidades Pasivas */}
        <AccordionItem value="passive" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger>
            <Moon className="mr-2" /> Santuario de Habilidades Pasivas
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <p>Vista de habilidades pasivas.</p>
          </AccordionContent>
        </AccordionItem>

        {/* 🩶 Santuario de Efectos */}
        <AccordionItem value="status" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger>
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
