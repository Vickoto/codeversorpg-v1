/**
 * @fileOverview El Crisol de Pruebas (v801.0 - AutoWatch).
 * Se integra el hook de diagnóstico flotante `useCrisolAutoDiagnostics`
 * para un monitoreo persistente y no intrusivo de la Forja.
 * v802.0: Se integra el nuevo `DiagnosticsPanel` dual.
 */

"use client";

import React, { useState } from "react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Swords, ArrowLeft, HeartPulse, BrainCircuit, Flame, Shield, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

import { useCharacterLogic } from '@/hooks/useCharacterLogic';
import { Loader2 } from 'lucide-react';

import { SanctuarySoul } from '@/components/sanctuaries/SanctuarySoul';
import { SanctuarySpirit } from '@/components/sanctuaries/SanctuarySpirit';

// Importaciones corregidas y centralizadas
import { AttributeManager } from '@/components/class-builder';
import { CrisolHUD } from './CrisolHUD';
import CharacterStatsPanel from './character-stats-panel';
import CombatStatsPanel from './combat-stats-panel';
import AttributesPanel from './attributes-panel';
import { useExportDiagnostics } from "@/hooks/useExportDiagnostics";
import DiagnosticsPanel from "@/components/DiagnosticsPanel";


export default function TrainingDashboard() {
  const {
    personaje, isLoading, breakdown,
    handleAttributeIncrease, handleResetAttributes, handleSaveBuild, handleLoadBuild,
    updatePersonajeState
  } = useCharacterLogic();
  
  const [diagnosticMessages, setDiagnosticMessages] = useState<string[]>([]);

  useExportDiagnostics(
    {
      CrisolHUD,
      CharacterStatsPanel,
      CombatStatsPanel,
      AttributesPanel,
    },
    (message) => {
      setDiagnosticMessages(prev => [...prev, message]);
      if(typeof window !== 'undefined') {
        const event = new CustomEvent('crisol-diagnostic', { detail: { message } });
        window.dispatchEvent(event);
      }
    }
  );

  if (isLoading || !personaje) {
    return <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-lg">Cargando Maniquí de Guerra...</p>
    </div>;
  }

  return (
    <div className="w-full max-w-screen-2xl mx-auto p-4 md:p-6 space-y-6 relative">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Swords className="size-10 text-primary" />
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-glow-primary">Crisol de Pruebas</h1>
            <p className="text-lg text-muted-foreground">Forja al guerrero perfecto en este universo de simulación.</p>
          </div>
        </div>
        <Link href="/" passHref>
          <Button variant="outline"><ArrowLeft className="mr-2" />Volver a la Realidad</Button>
        </Link>
      </div>
      
      <DiagnosticsPanel messages={diagnosticMessages} />

      <Accordion type="multiple" defaultValue={['soul', 'spirit', 'body']} className="space-y-4">
        
        <AccordionItem value="soul" className="bg-black/20 border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><BrainCircuit /> Santuario del Alma</AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
            <SanctuarySoul />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="spirit" className="bg-black/20 border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline">💠 Santuario del Espíritu</AccordionTrigger>
          <AccordionContent className="pt-4 px-4">
            <SanctuarySpirit personaje={personaje} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="body" className="bg-black/20 border-white/10 rounded-lg px-4">
          <AccordionTrigger className="text-xl font-semibold hover:no-underline"><Flame /> Santuario del Cuerpo</AccordionTrigger>
          <AccordionContent className="pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-6">
                <AttributeManager
                  personaje={personaje}
                  onAttributeIncrease={() => {}}
                  onResetAttributes={() => {}}
                  onSaveBuild={() => {}}
                  onLoadBuild={() => {}}
                />
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

      </Accordion>
    </div>
  );
}
