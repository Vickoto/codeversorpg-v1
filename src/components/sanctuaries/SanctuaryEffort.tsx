"use client";
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

export default function SanctuaryEffort({ personaje, handleLevelChange }: { personaje: any, handleLevelChange: any }) {
  const vida = personaje?.statsDerivadas?.hpActual ?? 0;
  const maxVida = personaje?.statsDerivadas?.hpMax ?? 100;
  const energia = personaje?.statsDerivadas?.energiaActual ?? 0;
  const maxEnergia = personaje?.statsDerivadas?.energiaMax ?? 100;
  const mana = personaje?.statsDerivadas?.manaActual ?? 0;
  const maxMana = personaje?.statsDerivadas?.manaMax ?? 100;

  // Calcular porcentajes
  const hpPct = Math.min((vida / (maxVida || 1)) * 100, 100);
  const energiaPct = Math.min((energia / (maxEnergia || 1)) * 100, 100);
  const manaPct = Math.min((mana / (maxMana || 1)) * 100, 100);

  return (
    <Card className="bg-black/40 border-cyan-400/30 shadow-lg rounded-2xl">
      <CardHeader>
        <CardTitle className="text-cyan-300 font-bold uppercase tracking-wide">
          Santuario del Esfuerzo
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-cyan-200">Nivel de Vida: {personaje.nivel}</p>
            <div className="flex gap-2 mt-1">
              <Button
                size="sm"
                onClick={() => handleLevelChange('nivel', -1)}
              >
                -
              </Button>
              <Button size="sm" onClick={() => handleLevelChange('nivel', 1)}>
                +
              </Button>
            </div>
          </div>

          <div>
            <p className="text-sm text-cyan-200">Nivel de Job: {personaje.job.nivelJob}</p>
            <div className="flex gap-2 mt-1">
              <Button
                size="sm"
                onClick={() => handleLevelChange('jobLevel', -1)}
              >
                -
              </Button>
              <Button size="sm" onClick={() => handleLevelChange('jobLevel', 1)}>
                +
              </Button>
            </div>
          </div>
        </div>

        <div className="pt-2 space-y-3">
          <div>
            <p className="text-sm text-cyan-300 flex justify-between">
              <span>HP</span>
              <span>{Math.ceil(vida)} / {maxVida}</span>
            </p>
            <Progress value={hpPct} className="h-2 bg-red-900/50 [&>div]:bg-red-500" />
          </div>
          <div>
            <p className="text-sm text-cyan-300 flex justify-between">
              <span>Energía</span>
              <span>{Math.ceil(energia)} / {maxEnergia}</span>
            </p>
            <Progress value={energiaPct} className="h-2 bg-yellow-900/50 [&>div]:bg-yellow-500" />
          </div>
          <div>
            <p className="text-sm text-cyan-300 flex justify-between">
              <span>Maná</span>
               <span>{Math.ceil(mana)} / {maxMana}</span>
            </p>
            <Progress value={manaPct} className="h-2 bg-blue-900/50 [&>div]:bg-blue-500" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
