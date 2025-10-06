
"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useEffect, useState } from "react";

function CycleIndicator({ state }: { state: string }) {
  let label = "Reposo";
  let color = "text-green-400";
  let emoji = "🟢";

  switch (state?.toLowerCase()) {
    case "recalculating":
    case "recalculando":
      label = "Recalculando";
      color = "text-orange-400";
      emoji = "🟠";
      break;
    case "training":
    case "entrenando":
      label = "Entrenando";
      color = "text-blue-400";
      emoji = "🔵";
      break;
    case "error":
    case "broken":
      label = "Error";
      color = "text-red-400";
      emoji = "🔴";
      break;
  }

  return (
    <motion.div
      className={`flex items-center gap-1 text-xs ${color}`}
      animate={{ opacity: [0.6, 1, 0.6] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <span>{emoji}</span>
      <span className="font-medium">{label}</span>
    </motion.div>
  );
}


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
          <div className="flex justify-between items-center">
            <CardTitle className="text-lg font-semibold text-white/90">
              📊 Panel de Diagnóstico
            </CardTitle>

            {/* Indicador de estado del ciclo */}
            <CycleIndicator state={stats.state ?? stats.cycleState ?? "reposo"} />
          </div>

          <p className="text-sm text-center text-white/50 mt-1">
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

  // Determinar estado visual
  const isLow = percentage < 30;
  const isMedium = percentage >= 30 && percentage < 70;
  const isFull = percentage >= 90;

  // Animación reactiva
  const motionProps = {
    animate: {
      scale: isLow ? [1, 1.03, 1] : 1,
      opacity: isLow ? [1, 0.7, 1] : 1,
      boxShadow: isFull
        ? `0 0 10px 2px rgba(255, 220, 40, 0.6)`
        : isLow
        ? `0 0 8px 2px rgba(255, 80, 80, 0.5)`
        : "none",
    },
    transition: {
      duration: isLow ? 1.2 : isFull ? 2 : 0.6,
      repeat: isLow || isFull ? Infinity : 0,
      ease: "easeInOut",
    },
  };

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-white/70">
        <span>{label}</span>
        <span>
          {value.toFixed(1)} / {max}
        </span>
      </div>

      <motion.div {...motionProps}>
        <Progress
          value={percentage}
          className="h-2 bg-white/10 overflow-hidden rounded-full transition-all duration-300"
          style={{
            "--progress-bg": color,
            filter:
              isFull || isLow
                ? "brightness(1.3) saturate(1.2)"
                : "brightness(1)",
          } as any}
        />
      </motion.div>
    </div>
  );
}
