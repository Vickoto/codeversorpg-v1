
/**
 * @fileOverview El Crisol de Pruebas (v610.0 - Reconstrucción Fase 1).
 * Se reintroduce el Santuario del Esfuerzo para iniciar las pruebas de aislamiento.
 */

"use client";

import React from "react";
import { 
  Swords, ArrowLeft, HeartPulse, BrainCircuit, Flame, Shield, BookOpen, Star, Sparkles, Moon, Activity 
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { SanctuaryEffort } from "@/components/sanctuaries/SanctuaryEffort";

import { useCharacterLogic } from "@/hooks/useCharacterLogic";
import { Loader2 } from "lucide-react";

export default function TrainingDashboard() {
  const {
    personaje, isLoading,
    handleLevelChange,
  } = useCharacterLogic();

  if (isLoading || !personaje) {
    return <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-lg">Cargando Maniquí de Guerra...</p>
    </div>;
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

      <Accordion type="multiple" defaultValue={['effort']} className="space-y-4">
        
        <AccordionItem value="effort" className="bg-black/20 border border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><HeartPulse /> Santuario del Esfuerzo</AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
            <SanctuaryEffort personaje={personaje} handleLevelChange={handleLevelChange} />
          </AccordionContent>
        </AccordionItem>
        
      </Accordion>
    </div>
  );
}
