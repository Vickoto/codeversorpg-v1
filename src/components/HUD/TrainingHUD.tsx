"use client";

import { useTrainingLoop } from "@/hooks/useTrainingLoop";
import { useState, useEffect } from "react";
import { Progress } from "@/components/ui/progress";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function TrainingHUD() {
  const { snapshot } = useTrainingLoop();
  const [stats, setStats] = useState<any | null>(null);

  // Sincronización con el snapshot del Maniquí
  useEffect(() => {
    if (snapshot) {
      setStats(snapshot);
    }
  }, [snapshot]);

  if (!stats) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-zinc-400">
        <p>Cargando alma del maniquí...</p>
      </div>
    );
  }

  const vida = stats.combat?.hpActual ?? 0;
  const vidaMax = stats.combat?.hpMax ?? 100;
  const mana = stats.combat?.mpActual ?? 0;
  const manaMax = stats.combat?.mpMax ?? 100;
  const expVida = stats.experience?.vidaExp ?? 0;
  const expVidaMax = stats.experience?.vidaMax ?? 100;
  const expAlma = stats.experience?.almaExp ?? 0;
  const expAlmaMax = stats.experience?.almaMax ?? 100;
  const nivelVida = stats.levels?.vida ?? 1;
  const nivelAlma = stats.levels?.alma ?? 1;

  return (
    <div className="flex flex-col gap-4 p-4 md:p-6 bg-zinc-900/80 rounded-2xl shadow-2xl backdrop-blur-lg border border-zinc-800 text-zinc-100">
      <Card className="bg-zinc-800/60 border border-zinc-700 rounded-xl shadow-inner">
        <CardHeader>
          <CardTitle className="text-center text-xl text-amber-400 font-semibold tracking-wider">
            HUD del Crisol de Pruebas
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">

          {/* Vida */}
          <div>
            <div className="flex justify-between text-sm mb-1 text-zinc-300">
              <span>HP</span>
              <span>{vida.toFixed(0)} / {vidaMax}</span>
            </div>
            <Progress value={(vida / vidaMax) * 100} className="h-3 bg-zinc-700">
              <div className="bg-red-600 h-3 rounded-full transition-all" style={{ width: `${(vida / vidaMax) * 100}%` }}></div>
            </Progress>
          </div>

          {/* Maná */}
          <div>
            <div className="flex justify-between text-sm mb-1 text-zinc-300">
              <span>MP</span>
              <span>{mana.toFixed(0)} / {manaMax}</span>
            </div>
            <Progress value={(mana / manaMax) * 100} className="h-3 bg-zinc-700">
              <div className="bg-blue-600 h-3 rounded-full transition-all" style={{ width: `${(mana / manaMax) * 100}%` }}></div>
            </Progress>
          </div>

          {/* Nivel de Vida */}
          <div>
            <div className="flex justify-between text-sm mb-1 text-zinc-300">
              <span>Nivel de Vida: Lv. {nivelVida}</span>
              <span>{expVida.toFixed(1)} / {expVidaMax}</span>
            </div>
            <Progress value={(expVida / expVidaMax) * 100} className="h-3 bg-zinc-700">
              <div className="bg-emerald-500 h-3 rounded-full transition-all" style={{ width: `${(expVida / expVidaMax) * 100}%` }}></div>
            </Progress>
          </div>

          {/* Nivel de Alma */}
          <div>
            <div className="flex justify-between text-sm mb-1 text-zinc-300">
              <span>Alma (Job) Lv. {nivelAlma}</span>
              <span>{expAlma.toFixed(1)} / {expAlmaMax}</span>
            </div>
            <Progress value={(expAlma / expAlmaMax) * 100} className="h-3 bg-zinc-700">
              <div className="bg-purple-500 h-3 rounded-full transition-all" style={{ width: `${(expAlma / expAlmaMax) * 100}%` }}></div>
            </Progress>
          </div>

        </CardContent>
      </Card>
    </div>
  );
}
