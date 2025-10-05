"use client";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { useCharacterLogic } from "@/hooks/useCharacterLogic";
import { useState, useEffect } from "react";

export default function NovicePanel() {
  const { personaje } = useCharacterLogic();
  const [snapshot, setSnapshot] = useState<any>(null);

  // 🔒 Captura segura: evita actualizaciones infinitas
  useEffect(() => {
    if (personaje) {
      setSnapshot({
        nombre: personaje.nombre || "Novato",
        nivel: personaje.nivel,
        stats: { ...personaje.statsDerivadas },
        atributos: { ...personaje.atributos },
      });
    }
  }, [
      personaje?.nombre, 
      personaje?.nivel, 
      personaje?.statsDerivadas.hpActual, 
      personaje?.statsDerivadas.manaActual
  ]);

  if (!snapshot) return null;

  return (
    <Card className="w-full bg-gradient-to-b from-slate-900 to-slate-800 text-white rounded-2xl shadow-lg border border-slate-700">
      <CardHeader>
        <h3 className="text-lg font-semibold">{snapshot.nombre}</h3>
        <p className="text-xs text-slate-300">Nivel {snapshot.nivel}</p>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-2 text-sm">
        <div><strong>HP:</strong> {snapshot.stats.hpActual} / {snapshot.stats.hpMax}</div>
        <div><strong>MP:</strong> {snapshot.stats.manaActual} / {snapshot.stats.manaMax}</div>
        <div><strong>STR:</strong> {snapshot.atributos.fuerza}</div>
        <div><strong>INT:</strong> {snapshot.atributos.inteligencia}</div>
      </CardContent>
    </Card>
  );
}
