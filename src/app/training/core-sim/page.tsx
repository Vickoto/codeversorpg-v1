
"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import AttributesPanel from "@/components/attributes-panel";
import CombatStatsPanel from "@/components/combat-stats-panel";
import DerivedStatsViewer from "@/components/derived-stats-viewer";
import { Button } from "@/components/ui/button";
import { testCharacter } from "@/lib/data/test/testCharacter";
import { recalculateStats } from "@/lib/training/recalculateStats";
import type { Personaje } from "@/lib/types";

export default function CoreSimulationPage() {
  const [characterData, setCharacterData] = useState<Personaje>(() => {
    const initialStats = recalculateStats(testCharacter.atributos);
    return { ...testCharacter, statsDerivadas: initialStats.total } as Personaje;
  });

  const breakdown = useMemo(() => recalculateStats(characterData.atributos), [characterData.atributos]);

  const handleRecalculate = () => {
    const newStats = recalculateStats(characterData.atributos);
    setCharacterData(prev => ({...prev, statsDerivadas: newStats.total}));
  };
  
  const handleAttributeUpdate = (newAttrs: any) => {
    setCharacterData(prev => ({
        ...prev,
        atributos: newAttrs
    }));
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold text-glow-primary text-center mb-2">Simulación Núcleo</h1>
        <p className="text-lg text-muted-foreground text-center mb-8">
          Entorno de diagnóstico para el motor `recalculateStats`.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 space-y-6">
            <AttributesPanel personaje={characterData} onUpdate={handleAttributeUpdate} />
            <Button onClick={handleRecalculate} className="w-full">Recalcular</Button>
          </div>
          <div className="md:col-span-1">
            <CombatStatsPanel stats={characterData.statsDerivadas} />
          </div>
          <div className="md:col-span-1">
            <DerivedStatsViewer breakdown={breakdown} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
