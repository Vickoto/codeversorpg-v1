
"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useEffect, useState } from "react";

export default function DiagnosticPanel({ snapshot, cycle }: any) {
  const [stats, setStats] = useState(snapshot ?? {});

  useEffect(() => {
    if (snapshot) setStats(snapshot);
  }, [snapshot]);

  // 🧩 Normalización segura de datos
  const safe = (n: any, fallback = 0) =>
    typeof n === "number" && !isNaN(n) ? n : fallback;

  const vida = stats.vida ?? stats.life ?? {};
  const mana = stats.mana ?? {};
  const energia = stats.energy ?? stats.energia ?? {};
  const alma = stats.alma ?? stats.job ?? {};

  const vidaActual = safe(vida.current);
  const vidaMax = safe(vida.max, 100);
  const expVida = safe(vida.exp);
  const maxExpVida = safe(vida.maxExp, 1);

  const manaActual = safe(mana.current);
  const manaMax = safe(mana.max, 100);

  const energiaActual = safe(energia.current);
  const energiaMax = safe(energia.max, 100);

  const nivelAlma = safe(alma.level, 1);
  const expAlma = safe(alma.exp);
  const maxExpAlma = safe(alma.maxExp, 1);

  return (
    <motion.div
      className="fixed top-4 right-4 w-[320px] backdrop-blur-md bg-black/40 border border-white/10 rounded-2xl shadow-xl text-white p-3 z-50"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="bg-transparent border-none shadow-none">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-center text-white/90">
            📊 Panel de Diagnóstico
          </CardTitle>
          <p className="text-sm text-center text-white/50">
            Ciclo: {cycle ?? "?"}
          </p>
        </CardHeader>

        <CardContent className="space-y-4">
          <StatBar
            label="Nivel de Vida"
            value={vidaActual}
            max={vidaMax}
            color="bg-green-500"
          />

          <StatBar
            label="Maná"
            value={manaActual}
            max={manaMax}
            color="bg-blue-500"
          />

          <StatBar
            label="Energía"
            value={energiaActual}
            max={energiaMax}
            color="bg-yellow-400"
          />

          <div className="text-sm space-y-1 pt-2">
            <p>Alma (Job) Lv: {nivelAlma}</p>
            <p>
              EXP Vida: {expVida.toFixed(2)} / {maxExpVida.toFixed(2)}
            </p>
            <p>
              EXP Alma: {expAlma.toFixed(2)} / {maxExpAlma.toFixed(2)}
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function StatBar({
  label,
  value,
  max,
  color,
}: {
  label: string;
  value: number;
  max: number;
  color: string;
}) {
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-white/70">
        <span>{label}</span>
        <span>
          {value.toFixed(1)} / {max}
        </span>
      </div>
      <Progress
        value={percentage}
        className="h-2 bg-white/10 overflow-hidden"
        style={{ "--progress-bg": color } as any}
      />
    </div>
  );
}
