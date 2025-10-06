"use client";

import { useEffect, useState } from "react";

// ✅ Clon profundo local (ya no se importa desde utils)
function deepClone(obj: any) {
  return JSON.parse(JSON.stringify(obj));
}

export function TrainingHUD({ externalSnapshot }: { externalSnapshot: any }) {
  const [local, setLocal] = useState<any>(null);
  const [ciclo, setCiclo] = useState(0);

  useEffect(() => {
    if (externalSnapshot) {
      setLocal(deepClone(externalSnapshot));
    }
  }, [externalSnapshot]);

  if (!local) return <div className="text-center">Cargando...</div>;

  const hp = local.stats?.hp ?? 0;
  const maxHp = local.stats?.maxHp ?? 100;
  const mp = local.stats?.mp ?? 0;
  const maxMp = local.stats?.maxMp ?? 100;

  const vidaNivel = local.vida?.nivel ?? 1;
  const vidaExp = local.vida?.exp ?? 0;
  const vidaMaxExp = local.vida?.maxExp ?? 1;

  const almaNivel = local.alma?.nivel ?? 1;
  const almaExp = local.alma?.exp ?? 0;
  const almaMaxExp = local.alma?.maxExp ?? 1;

  return (
    <div className="p-4 bg-gray-900 text-white rounded-2xl shadow-md w-full max-w-md mx-auto font-mono">
      <h2 className="text-xl font-bold mb-2 text-center">HUD del Crisol de Pruebas</h2>

      <div className="flex flex-col gap-1">
        <div>❤️ HP: {hp.toFixed(1)} / {maxHp}</div>
        <div>💧 MP: {mp.toFixed(1)} / {maxMp}</div>
        <div>🧬 Nivel de Vida: Lv. {vidaNivel}</div>
        <div>🌌 Alma (Job): Lv. {almaNivel}</div>
        <div className="text-sm text-gray-400">
          EXP Vida: {vidaExp.toFixed(2)} / {vidaMaxExp}
        </div>
        <div className="text-sm text-gray-400">
          EXP Alma: {almaExp.toFixed(1)} / {almaMaxExp}
        </div>
      </div>

      <div className="mt-3 text-center text-gray-500 text-sm">
        Ciclo: {ciclo}
      </div>
    </div>
  );
}
