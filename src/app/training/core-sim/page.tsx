"use client";

import React, { useState } from "react";
import { testCharacter } from "@/lib/data/test/testCharacter";
import { recalculateStats } from "@/lib/stats";
import AttributesPanel from "@/components/attributes-panel";
import CombatStatsPanel from "@/components/combat-stats-panel";
import DerivedStatsViewer from "@/components/derived-stats-viewer";
import { Button } from "@/components/ui/button";
import type { Personaje, RecalculatedStats } from "@/lib/types";

export default function CoreSimulationPage() {
  const [char, setChar] = useState<Partial<Personaje>>(testCharacter);
  const [breakdown, setBreakdown] = useState<RecalculatedStats>(() => recalculateStats(char));

  const handleRecalculate = () => {
    const updated = recalculateStats(char);
    setBreakdown(updated);
  };

  return (
    <div className="p-8 space-y-4 text-white font-body">
      <h1 className="text-2xl font-bold text-purple-400">🧩 Núcleo de Simulación</h1>

      <AttributesPanel breakdown={breakdown} />
      <CombatStatsPanel derived={breakdown.stats} />

      <div className="flex justify-end">
        <Button onClick={handleRecalculate}>Recalcular</Button>
      </div>

      <DerivedStatsViewer personaje={char as Personaje} />
    </div>
  );
}
