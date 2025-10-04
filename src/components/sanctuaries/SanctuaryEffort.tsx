
/**
 * @file SanctuaryEffort.tsx
 * @description Santuario del Esfuerzo: Control de niveles, HP y energía/mana.
 */

'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Flame, Zap, HeartPulse, Minus, Plus } from 'lucide-react';
import type { Personaje } from '@/lib/types';

type SanctuaryEffortProps = {
  personaje: Personaje;
  handleLevelChange: (type: 'nivel' | 'jobLevel', delta: number) => void;
};

export const SanctuaryEffort: React.FC<SanctuaryEffortProps> = ({ personaje, handleLevelChange }) => {
  const isMagical = personaje.clase?.toLowerCase().includes('mago') || personaje.clase?.toLowerCase().includes('sacerdote');
  const energyLabel = isMagical ? 'Maná' : 'Energía';
  const currentEnergy = isMagical ? personaje.statsDerivadas.manaActual : personaje.statsDerivadas.energiaActual;
  const maxEnergy = isMagical ? personaje.statsDerivadas.manaMax : personaje.statsDerivadas.energiaMax;
  const hpPercentage = (personaje.statsDerivadas.hpActual / personaje.statsDerivadas.hpMax) * 100;
  const energyPercentage = maxEnergy > 0 ? (currentEnergy / maxEnergy) * 100 : 0;


  return (
    <Card className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl font-semibold text-glow-primary">
          <HeartPulse className="text-red-400" /> Santuario del Esfuerzo
        </CardTitle>
        <CardDescription>Controla los niveles y vitalidad del alma en simulación.</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* ─── NIVELES GENERALES ───────────────────────────── */}
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-semibold">Nivel:</span>
            <Button size="sm" variant="outline" onClick={() => handleLevelChange('nivel', -1)}><Minus/></Button>
            <span className="w-10 text-center">{personaje.nivel}</span>
            <Button size="sm" variant="outline" onClick={() => handleLevelChange('nivel', 1)}><Plus/></Button>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-semibold">Job Level:</span>
            <Button size="sm" variant="outline" onClick={() => handleLevelChange('jobLevel', -1)}><Minus/></Button>
            <span className="w-10 text-center">{personaje.job.nivelJob}</span>
            <Button size="sm" variant="outline" onClick={() => handleLevelChange('jobLevel', 1)}><Plus/></Button>
          </div>
        </div>

        {/* ─── BARRA DE VIDA ─────────────────────────────── */}
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-red-300 font-semibold flex items-center gap-2"><HeartPulse className="size-4 text-red-400" /> HP</span>
            <span className="font-mono text-sm">{Math.ceil(personaje.statsDerivadas.hpActual)} / {personaje.statsDerivadas.hpMax}</span>
          </div>
          <Progress value={hpPercentage} className="h-3" />
        </div>

        {/* ─── BARRA DE ENERGÍA / MANA ───────────────────── */}
        <div>
          <div className="flex justify-between mb-1">
            <span className={`font-semibold flex items-center gap-2 ${isMagical ? 'text-sky-300' : 'text-lime-300'}`}>
              {isMagical ? <Flame className="size-4 text-sky-400" /> : <Zap className="size-4 text-lime-400" />} {energyLabel}
            </span>
            <span className="font-mono text-sm">{Math.ceil(currentEnergy)} / {maxEnergy}</span>
          </div>
          <Progress value={energyPercentage} className={`h-3 [&>div]:${isMagical ? 'bg-sky-500' : 'bg-lime-500'}`} />
        </div>
      </CardContent>
    </Card>
  );
};
