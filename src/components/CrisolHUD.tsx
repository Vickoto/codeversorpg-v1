"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RotateCw, HeartPulse, BrainCircuit, Flame } from "lucide-react";
import SanctuaryVitalism from "@/components/training/sanctuary-vitalism";

export default function CrisolHUD({ personaje, onUpdate }: { personaje: any, onUpdate: Function }) {
  const [isUpdating, setIsUpdating] = useState(false);

  const handleUpdate = () => {
    setIsUpdating(true);
    // Simula una llamada asíncrona para actualizar los datos
    setTimeout(() => {
      const newHp = Math.floor(Math.random() * personaje.stats.maxHp);
      onUpdate({ ...personaje, stats: { ...personaje.stats, hp: newHp } });
      setIsUpdating(false);
    }, 500);
  };

  return (
    <Card className="bg-black/20 border-white/10">
      <CardContent className="p-4 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
        <div className="md:col-span-1 flex flex-col items-center justify-center gap-2">
            <img src={personaje?.avatarUrl || "https://picsum.photos/seed/mannequin/128/128"} alt="Avatar" className="w-32 h-32 rounded-full border-4 border-primary" />
            <h3 className="text-xl font-bold">{personaje?.nombre || "Maniquí"}</h3>
        </div>
        <div className="md:col-span-2">
            <SanctuaryVitalism personaje={personaje} />
        </div>
        <div className="md:col-span-1 flex flex-col gap-2">
          <Button onClick={handleUpdate} disabled={isUpdating}>
            <RotateCw className={`mr-2 ${isUpdating ? "animate-spin" : ""}`} />
            Actualizar
          </Button>
          <div className="p-3 bg-black/20 rounded-lg text-sm space-y-1 text-center">
              <p>
                <HeartPulse className="inline-block mr-2" />
                HP: {personaje?.stats?.hp ?? 0} / {personaje?.stats?.maxHp ?? 0}
              </p>
              <p>
                <Flame className="inline-block mr-2" />
                Energía: {personaje?.stats?.energiaActual ?? 0} / {personaje?.stats?.energiaMax ?? 100}
              </p>
              <p>
                <BrainCircuit className="inline-block mr-2" />
                Maná: {personaje?.stats?.manaActual ?? 0} / {personaje?.stats?.manaMax ?? 100}
              </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
