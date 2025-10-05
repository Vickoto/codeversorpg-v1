'use client';
import React from 'react';
import type { Personaje } from '@/lib/types';
import { recalculateStats } from '@/lib/stats';

export default function DerivedStatsViewer({ personaje }: { personaje?: Personaje | null }) {
  const result = recalculateStats(personaje || undefined);
  return (
    <div className="p-4 rounded-2xl border border-white/10 bg-black/30 backdrop-blur-sm">
      <h2 className="text-lg text-purple-300">Diagnóstico Detallado</h2>
      <pre className="text-sm max-h-80 overflow-auto">
        {JSON.stringify(result, null, 2)}
      </pre>
    </div>
  );
}
