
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
// 🔱 TRAINING DASHBOARD (Esqueleto General con Almas)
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
          <AccordionTrigger>
            <HeartPulse className="mr-2" /> Santuario del Esfuerzo y Espíritu
          </AccordionTrigger>

          <AccordionContent className="space-y-6 p-4">
            {/* 🔹 Nivel y Estado */}
            <div className="space-y-2">
              <p className="font-semibold">Nivel de Job: —</p>
              <p className="font-semibold">Nivel de Vida: —</p>
            </div>

            {/* 🔹 Barras de Estado */}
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

            {/* 🔹 Almas Vinculadas */}
            <div className="border border-white/10 bg-black/30 rounded-xl p-4 space-y-3">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <BrainCircuit className="text-primary" /> Almas Vinculadas
              </h3>
              <p className="text-sm text-muted-foreground">
                Aquí aparecerán las almas resonantes activas. Cada una aporta poder, memoria y propósito al guerrero.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {/* Almas de ejemplo visual */}
                <div className="bg-black/40 border border-white/10 rounded-lg p-3 text-center">
                  <p className="font-bold text-primary">Alma del Guerrero</p>
                  <p className="text-xs text-muted-foreground">Fuerza y disciplina</p>
                </div>
                <div className="bg-black/40 border border-white/10 rounded-lg p-3 text-center">
                  <p className="font-bold text-blue-400">Alma del Sabio</p>
                  <p className="text-xs text-muted-foreground">Conocimiento y serenidad</p>
                </div>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* 🔥 Santuario del Cuerpo */}
        <AccordionItem
          value="body"
          className="bg-black/20 border border-white/10 rounded-lg px-4"
        >
          <AccordionTrigger>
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
          <AccordionTrigger>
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
          <AccordionTrigger>
            <BookOpen className="mr-2" /> Santuario del Saber
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <p>Aprendizaje y mejora de habilidades.</p>
          </AccordionContent>
        </AccordionItem>

        {/* ✨ Santuario de Habilidades Activas */}
        <AccordionItem
          value="active"
          className="bg-black/20 border border-white/10 rounded-lg px-4"
        >
          <AccordionTrigger>
            <Sparkles className="mr-2" /> Santuario de Habilidades Activas
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <p>Vista de habilidades activas.</p>
          </AccordionContent>
        </AccordionItem>

        {/* 🌙 Santuario de Habilidades Pasivas */}
        <AccordionItem
          value="passive"
          className="bg-black/20 border border-white/10 rounded-lg px-4"
        >
          <AccordionTrigger>
            <Moon className="mr-2" /> Santuario de Habilidades Pasivas
          </AccordionTrigger>
          <AccordionContent className="p-4">
            <p>Vista de habilidades pasivas.</p>
          </AccordionContent>
        </AccordionItem>

        {/* 🩶 Santuario de Efectos */}
        <AccordionItem
          value="status"
          className="bg-black/20 border border-white/10 rounded-lg px-4"
        >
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

    