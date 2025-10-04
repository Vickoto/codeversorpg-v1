
/**
 * @fileOverview El Crisol de Pruebas (v602.0 - Santuario del Espíritu).
 * Se integra el Santuario del Espíritu para gestionar y equipar Almas.
 */

"use client";

import React, { useState, useCallback } from "react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Swords, ArrowLeft, HeartPulse, BrainCircuit } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

import { useCharacterLogic } from '@/hooks/useCharacterLogic';
import { Loader2 } from 'lucide-react';

import { SanctuaryEffort } from '@/components/sanctuaries/SanctuaryEffort';
import { SanctuarySoul } from '@/components/sanctuaries/SanctuarySoul';
import type { CharacterSoul } from "@/lib/types";

// Importar todas las almas disponibles para la simulación
import { SOULS } from '@/lib/data/test/personajes/souls';


export default function TrainingDashboard() {
  const {
    personaje,
    isLoading,
    handleLevelChange,
    handleClassChange, // Usaremos esta función como handleEquipSoul
  } = useCharacterLogic();

  if (isLoading || !personaje) {
    return <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-lg">Cargando Maniquí de Guerra...</p>
    </div>;
  }
  
  const availableSouls: CharacterSoul[] = Object.values(SOULS).map(soulPart => ({
      id: soulPart.clase!.toLowerCase(),
      name: soulPart.clase!,
      description: `El alma arquetípica de un ${soulPart.clase}.`,
      baseAttributes: soulPart.atributos!,
      // Las leyes se definirán en un futuro
  }));

  return (
    <div className="w-full max-w-screen-2xl mx-auto p-4 md:p-6 space-y-6">
      {/* Encabezado */}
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

      {/* Santuarios */}
      <Accordion type="multiple" defaultValue={['effort', 'soul']} className="space-y-4">
        
        <AccordionItem value="effort" className="bg-black/20 border border-white/10 rounded-lg">
          <AccordionTrigger className="text-xl font-semibold px-4 hover:no-underline"><HeartPulse /> Santuario del Esfuerzo</AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
            <SanctuaryEffort personaje={personaje} handleLevelChange={handleLevelChange} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="soul" className="bg-black/20 border-white/10 rounded-lg">
          <AccordionTrigger className="text-xl font-semibold px-4 hover:no-underline"><BrainCircuit /> Santuario del Espíritu</AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
            <SanctuarySoul 
              personaje={personaje} 
              availableSouls={availableSouls} 
              handleEquipSoul={handleClassChange as any} 
            />
          </AccordionContent>
        </AccordionItem>

        {/* Aquí irían los otros santuarios en el futuro */}
        
      </Accordion>
    </div>
  );
}
