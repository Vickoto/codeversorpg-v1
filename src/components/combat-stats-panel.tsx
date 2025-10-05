
'use client';
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';

export default function CombatStatsPanel({ data }: { data: any }) {
  if (!data) {
    return <div className="p-4 text-red-500">Error: estadísticas de combate no disponibles.</div>;
  }
  return (
    <Card className="bg-zinc-800/50">
      <CardHeader>
        <CardTitle>Estadísticas de Combate</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {Object.entries(data).map(([k, v]) => (
          <div key={k} className="flex justify-between">
            <span className="capitalize">{k}</span>
            <span>{String(v)}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
