"use client";
import React from "react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { HeartPulse, BrainCircuit, Flame, Shield, BookOpen, Sparkles, Moon, Activity } from "lucide-react";
import SanctuaryEffort from "@/components/sanctuaries/SanctuaryEffort";
import EquipmentSanctuary from "@/components/sanctuaries/EquipmentSanctuary";
import SanctuarySoul from "@/components/sanctuaries/SanctuarySoul";
import AttributeManager from "@/components/class-builder/AttributeManager";
import SavedBuildsViewer from "@/components/class-builder/SavedBuildsViewer";
import DerivedStatsViewer from "@/components/derived-stats-viewer";
import SkillAcademy from "@/components/skill-academy";
import ActiveSkillsViewer from "@/components/skills-active-viewer";
import PassiveSkillsViewer from "@/components/skills-passive-viewer";
import StatusEffectsViewer from "@/components/status-effects-viewer";

export default function TrainingDashboard() {
  return (
    <div className="w-full max-w-screen-2xl mx-auto p-4 space-y-6">
      <h1 className="text-3xl font-bold text-primary">Crisol del Guerrero</h1>
      <p className="text-muted-foreground">El alma se forja a través de sus santuarios.</p>

      <Accordion type="multiple" defaultValue={['effort', 'soul', 'body']} className="space-y-4">
        <AccordionItem value="effort">
          <AccordionTrigger><HeartPulse /> Santuario del Esfuerzo</AccordionTrigger>
          <AccordionContent><SanctuaryEffort /></AccordionContent>
        </AccordionItem>

        <AccordionItem value="soul">
          <AccordionTrigger><BrainCircuit /> Santuario del Espíritu</AccordionTrigger>
          <AccordionContent><SanctuarySoul /></AccordionContent>
        </AccordionItem>

        <AccordionItem value="body">
          <AccordionTrigger><Flame /> Santuario del Cuerpo</AccordionTrigger>
          <AccordionContent>
            <AttributeManager />
            <DerivedStatsViewer />
            <SavedBuildsViewer />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="armory">
          <AccordionTrigger><Shield /> Santuario del Acero</AccordionTrigger>
          <AccordionContent><EquipmentSanctuary /></AccordionContent>
        </AccordionItem>

        <AccordionItem value="academy">
          <AccordionTrigger><BookOpen /> Santuario del Saber</AccordionTrigger>
          <AccordionContent><SkillAcademy /></AccordionContent>
        </AccordionItem>

        <AccordionItem value="active">
          <AccordionTrigger><Sparkles /> Santuario de Habilidades Activas</AccordionTrigger>
          <AccordionContent><ActiveSkillsViewer /></AccordionContent>
        </AccordionItem>

        <AccordionItem value="passive">
          <AccordionTrigger><Moon /> Santuario de Habilidades Pasivas</AccordionTrigger>
          <AccordionContent><PassiveSkillsViewer /></AccordionContent>
        </AccordionItem>

        <AccordionItem value="status">
          <AccordionTrigger><Activity /> Santuario de Efectos</AccordionTrigger>
          <AccordionContent><StatusEffectsViewer /></AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}