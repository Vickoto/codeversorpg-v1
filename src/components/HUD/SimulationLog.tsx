"use client";
import { useEffect, useState } from "react";
import { onSnapshot } from "@/lib/simulation-core";

export default function SimulationLog() {
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    // 🟢 Escucha los snapshots reales del Corazón del Crisol
    const unsubscribe = onSnapshot(({ snapshot, cycle }) => {
      const vida = snapshot?.hp?.actual?.toFixed?.(1) ?? "—";
      const mp = snapshot?.mp?.actual?.toFixed?.(1) ?? "—";
      const energia = snapshot?.energia?.actual?.toFixed?.(1) ?? "—";

      setLogs((prev) => [
        `[Ciclo ${cycle}] HP:${vida} MP:${mp} EN:${energia}`,
        ...prev.slice(0, 9), // 🔹 Mantiene últimos 10 eventos
      ]);
    });

    return () => {
      unsubscribe(); // 🧹 Limpieza segura
    };
  }, []);

  return (
    <div className="mt-4 p-2 bg-black/40 rounded-lg text-xs text-white/80 border border-white/10 max-h-40 overflow-y-auto">
      <p className="text-[10px] uppercase tracking-wider mb-1 text-white/50">
        Registro del Crisol
      </p>
      {logs.length > 0 ? (
        logs.map((line, i) => <p key={i}>{line}</p>)
      ) : (
        <p className="text-white/40 italic">Sin actividad registrada…</p>
      )}
    </div>
  );
}
