
"use client";
import React, { useEffect, useState, useMemo } from "react";
import VitalBar from "./VitalBar";
import LevelUpWatcher from "./LevelUpWatcher";
import { getCurrentDate } from "@/lib/utils";
import EndBattleScreen from "./EndBattleScreen"; // Importación del nuevo componente
import { Button } from "../ui/button";

export default function DiagnosticPanel({ snapshot, cycle }: { snapshot: any; cycle: number }) {
  const [glowColor, setGlowColor] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [showLogPanel, setShowLogPanel] = useState(false);

  const [showEndBattle, setShowEndBattle] = useState(false);
  const [expGained, setExpGained] = useState({ vida: 0, alma: 0 });
  const [levelUps, setLevelUps] = useState({ vida: false, alma: false });
  const [loot, setLoot] = useState<{ codex: number; items: { name: string; icon: string; }[] } | undefined>(undefined);

  const addLog = (entry: string) => setLogs(prev => [entry, ...prev].slice(0, 8));

  const openEndBattleScreen = (vidaGained: number, almaGained: number, vidaLevelUp: boolean, almaLevelUp: boolean) => {
    setExpGained({ vida: vidaGained, alma: almaGained });
    setLevelUps({ vida: vidaLevelUp, alma: almaLevelUp });
    setLoot({
        codex: 200,
        items: [
            { name: "Daga de Novato", icon: "🗡️" },
            { name: "Poción", icon: "🧪" }
        ]
    });
    setShowEndBattle(true);
  };

  useEffect(() => {
    if (!snapshot) return;
    if (snapshot.expVida === 0 && snapshot.levelVida > 1) {
      addLog(`🩸 Vida +${snapshot.levelVida} — ${getCurrentDate()}`);
    }
    if (snapshot.expAlma === 0 && snapshot.levelAlma > 1) {
      addLog(`🔮 Alma +${snapshot.levelAlma} — ${getCurrentDate()}`);
    }
  }, [snapshot?.levelVida, snapshot?.levelAlma]);

  const glowStyle = useMemo(() => glowColor ? {
    boxShadow: `0 0 12px ${glowColor}, inset 0 0 6px ${glowColor}`,
    transition: "box-shadow 0.6s ease"
  } : {}, [glowColor]);

  if (!snapshot) return null;

  return (
    <>
      <div className="fixed top-6 right-6 z-50" style={{ width: 320 }}>
        <div
          id="diagnostic-panel"
          className="p-4 rounded-2xl bg-zinc-900/85 border border-zinc-700 text-white shadow-xl"
          style={glowStyle}
        >
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-base font-semibold">📊 Diagnóstico</h3>
            <button
              onClick={() => setShowLogPanel((s) => !s)}
              className="text-sm px-2 py-1 bg-zinc-800/60 rounded"
              aria-label="Toggle bitácora"
            >
              📜
            </button>
          </div>

          <div className="space-y-2">
            <VitalBar label="HP" value={snapshot.hp} max={snapshot.maxHp} color="green" />
            <VitalBar label="MP" value={snapshot.mp} max={snapshot.maxMp} color="blue" />
            <VitalBar label={`EXP Vida (Lv ${snapshot.levelVida})`} value={snapshot.expVida} max={100} color="cyan" showParticles={true} />
            <VitalBar label={`EXP Alma (Lv ${snapshot.levelAlma})`} value={snapshot.expAlma} max={100} color="violet" showParticles={true} />
          </div>

          <div className="text-xs text-zinc-400 mt-3 text-center">Ciclo: {cycle}</div>
          
          <Button className="w-full mt-2" size="sm" variant="secondary" onClick={() => openEndBattleScreen(120, 80, snapshot.levelVida > 1, false)}>
            Simular Fin de Batalla
          </Button>

          {showLogPanel && (
            <div className="mt-3 border-t border-zinc-700 pt-2 text-[12px] text-zinc-300 max-h-40 overflow-y-auto">
              {logs.length === 0
                ? <div className="text-zinc-500">Sin eventos relevantes</div>
                : logs.map((l, i) => (
                    <div key={i} className="py-1 border-b border-zinc-800 last:border-b-0">{l}</div>
                  ))}
            </div>
          )}
        </div>

        <LevelUpWatcher
          levelVida={snapshot.levelVida}
          levelAlma={snapshot.levelAlma}
          expVida={snapshot.expVida}
          expAlma={snapshot.expAlma}
          onGlow={(color) => {
            setGlowColor(color);
            setTimeout(() => setGlowColor(null), 1100);
          }}
        />
      </div>

      <EndBattleScreen
        show={showEndBattle}
        expVidaGained={expGained.vida}
        expAlmaGained={expGained.alma}
        levelUpVida={levelUps.vida}
        levelUpAlma={levelUps.alma}
        loot={loot}
        onClose={() => setShowEndBattle(false)}
      />
    </>
  );
}
