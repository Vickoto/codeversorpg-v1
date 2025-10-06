"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useSimulation } from "@/hooks/useSimulation"; // Importamos el nuevo hook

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
  const percentage = Math.min((value / (max || 1)) * 100, 100);

  const isLow = percentage < 30;
  const isFull = percentage >= 90;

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


export default function DiagnosticPanel({ onClose }: { onClose: () => void }) {
  const { snapshot, cycle } = useSimulation(); // Usamos el hook para obtener los datos

  if (!snapshot) return null;
  
  const stats = snapshot ?? {};

  // 🧩 Normalización segura de datos
  const safe = (n: any, fallback = 0) =>
    typeof n === "number" && !isNaN(n) ? n : fallback;

  const vida = stats.vida ?? stats.life ?? {};
  const mana = stats.mana ?? {};
  const energia = stats.energy ?? stats.energia ?? {};
  const alma = stats.alma ?? stats.job ?? {};

  const vidaActual = safe(vida.current, safe(stats.stats?.hp));
  const vidaMax = safe(vida.max, safe(stats.stats?.maxHp, 100));
  const expVida = safe(vida.exp);
  const maxExpVida = safe(vida.maxExp, 1);

  const manaActual = safe(mana.current, safe(stats.stats?.mp));
  const manaMax = safe(mana.max, safe(stats.stats?.maxMp, 100));

  const energiaActual = safe(energia.current, safe(stats.energia));
  const energiaMax = safe(energia.max, safe(stats.maxEnergia, 100));

  const nivelAlma = safe(alma.level, safe(alma.nivel));
  const expAlma = safe(alma.exp);
  const maxExpAlma = safe(alma.maxExp, 1);

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "100%", opacity: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed top-0 right-0 h-full w-[360px] bg-black/70 backdrop-blur-xl text-white p-6 shadow-2xl border-l border-gray-700 overflow-y-auto z-50"
    >
      {/* 🔘 Cierre */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">📊 Panel de Diagnóstico</h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white text-2xl leading-none"
        >
          ✕
        </button>
      </div>
      
       <div className="text-sm mb-4">
        <p>
          <span className="font-semibold">Ciclo:</span>{" "}
          {cycle ?? "?"}
        </p>
      </div>
      
      <div className="space-y-4">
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
        </div>

      {/* 📦 Datos Crudos */}
      <details className="mt-6 bg-gray-800/50 rounded-xl p-3 border border-gray-700">
        <summary className="cursor-pointer text-sm font-semibold text-gray-300">
          Ver datos del snapshot
        </summary>
        <pre className="text-xs text-gray-400 mt-2 whitespace-pre-wrap">
          {JSON.stringify(snapshot, null, 2)}
        </pre>
      </details>
    </motion.div>
  );
}