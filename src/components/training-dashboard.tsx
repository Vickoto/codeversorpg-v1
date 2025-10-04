/**
 * @fileOverview El Crisol de Pruebas (v611.0 - El Protocolo del Acordeón Roto).
 * Se aísla el componente Accordion para una prueba final de corrupción.
 */

"use client";

import React from "react";
import { 
  Swords, ArrowLeft, HeartPulse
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
            <p className="text-lg text-muted-foreground">Diagnóstico de la Forja.</p>
          </div>
        </div>
        <Link href="/" passHref>
          <Button variant="outline"><ArrowLeft className="mr-2" />Volver</Button>
        </Link>
      </div>

      <div className="my-4 p-4 border border-dashed border-yellow-500 rounded-lg bg-yellow-900/20">
          <h2 className="text-xl font-bold text-yellow-300">Prueba de Vida: Santuario del Esfuerzo (Fuera del Acordeón)</h2>
          <div className="mt-4">
            <SanctuaryEffort personaje={personaje} handleLevelChange={handleLevelChange} />
          </div>
      </div>

      <Accordion type="multiple" defaultValue={['test']} className="space-y-4">
        <AccordionItem value="test" className="bg-black/20 border border-dashed border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><HeartPulse /> Prueba de Acordeón</AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
            <p className="text-center text-muted-foreground">Si puedes ver esto, el componente Accordion funciona.</p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
