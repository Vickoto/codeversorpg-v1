// src/app/training/core-sim/page.tsx
"use client";

import React, { useState } from "react";
import { testCharacter } from "@/lib/data/test/testCharacter";
import { recalculateStats } from "@/lib/training/recalculateStats";
import AttributesPanel from "@/components/attributes-panel";
import CombatStatsPanel from "@/components/combat-stats-panel";
import DerivedStatsViewer from "@/components/derived-stats-viewer";
import { Button } from "@/components/ui/button";

export default function CoreSimulationPage() {
  const [char, setChar] = useState(testCharacter);
  const [breakdown, setBreakdown] = useState(recalculateStats(char));

  const handleRecalculate = () => {
    const updated = recalculateStats(char);
    setBreakdown(updated);
  };

  return (
    <div className="p-8 space-y-4 text-white font-['Space_Grotesk']">
      <h1 className="text-2xl font-bold text-purple-400">🧩 Núcleo de Simulación</h1>

      <AttributesPanel breakdown={breakdown} />
      <CombatStatsPanel derived={breakdown.derived} />

      <div className="flex justify-end">
        <Button onClick={handleRecalculate}>Recalcular</Button>
      </div>

      <DerivedStatsViewer breakdown={breakdown} />
    </div>
  );
}
