
'use client';
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";

export default function CombatStatsPanel({ derived }: { derived: any }) {
  if (!derived) {
     return <div className="p-4 text-red-500">Error: estadísticas derivadas no disponibles.</div>
  }
  return (
    <Card className="bg-zinc-800/50">
      <CardHeader>
        <CardTitle>Estadísticas de Combate</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
      {Object.entries(derived).map(([k, v]) => (
        <div key={k} className="flex justify-between">
          <span className="capitalize">{k}</span>
          <span>{String(v)}</span>
        </div>
      ))}
      </CardContent>
    </Card>
  );
}
