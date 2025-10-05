'use client';
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { useCharacterLogic } from "@/hooks/useCharacterLogic";

export default function NovicePanel() {
  const { personaje } = useCharacterLogic();

  if (!personaje) return null;

  return (
    <Card className="w-full bg-gradient-to-b from-slate-900 to-slate-800 text-white rounded-2xl shadow-lg border border-slate-700">
      <CardHeader>
        <h3 className="text-lg font-semibold">{personaje.nombre || "Novato"}</h3>
        <p className="text-xs text-slate-300">Nivel {personaje.nivel}</p>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-2 text-sm">
        <div><strong>HP:</strong> {personaje.statsDerivadas.hpActual ?? 0} / {personaje.statsDerivadas.hpMax ?? 0}</div>
        <div><strong>MP:</strong> {personaje.statsDerivadas.manaActual ?? 0} / {personaje.statsDerivadas.manaMax ?? 0}</div>
        <div><strong>STR:</strong> {personaje.atributos.fuerza}</div>
        <div><strong>INT:</strong> {personaje.atributos.inteligencia}</div>
      </CardContent>
    </Card>
  );
}
