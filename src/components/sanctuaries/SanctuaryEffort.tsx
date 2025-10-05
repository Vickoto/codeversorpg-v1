
"use client";

import React, { useState, useEffect } from "react";
import { HeartPulse, BrainCircuit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type MiniSoul = {
  id: string;
  name: string;
  description?: string;
  icon?: React.ReactNode;
};

type MiniPersonaje = {
  nombre?: string;
  nivel?: number;
  nivelJob?: number;
  vidaActual?: number;
  vidaMax?: number;
  manaActual?: number;
  manaMax?: number;
  energiaActual?: number;
  energiaMax?: number;
  almas?: MiniSoul[];
};

type Props = {
  personaje?: MiniPersonaje;
  availableSouls?: MiniSoul[]; // almas disponibles en inventario/codex
  // callbacks (flexibles — el proyecto puede tener otro nombre, se intenta ser tolerante)
  handleLevelChange?: (payload: { nivel?: number; nivelJob?: number }) => void;
  onEquipSoul?: (soulId: string) => void;
  onUnequipSoul?: (soulId: string) => void;
  onSetResource?: (payload: { vida?: number; mana?: number; energia?: number }) => void;
};

export function SanctuaryEffort({
  personaje = {},
  availableSouls = [],
  handleLevelChange,
  onEquipSoul,
  onUnequipSoul,
  onSetResource,
}: Props) {
  // local copy for responsive UI
  const [local, setLocal] = useState<MiniPersonaje>({
    nombre: personaje.nombre || "Maniquí",
    nivel: personaje.nivel ?? 1,
    nivelJob: personaje.nivelJob ?? 1,
    vidaActual: personaje.vidaActual ?? 100,
    vidaMax: personaje.vidaMax ?? 100,
    manaActual: personaje.manaActual ?? 50,
    manaMax: personaje.manaMax ?? 50,
    energiaActual: personaje.energiaActual ?? 30,
    energiaMax: personaje.energiaMax ?? 30,
    almas: personaje.almas ?? [],
  });

  // keep local in sync if personaje changes externally
  useEffect(() => {
    setLocal((prev) => ({
      ...prev,
      nombre: personaje.nombre ?? prev.nombre,
      nivel: personaje.nivel ?? prev.nivel,
      nivelJob: personaje.nivelJob ?? prev.nivelJob,
      vidaActual: personaje.vidaActual ?? prev.vidaActual,
      vidaMax: personaje.vidaMax ?? prev.vidaMax,
      manaActual: personaje.manaActual ?? prev.manaActual,
      manaMax: personaje.manaMax ?? prev.manaMax,
      energiaActual: personaje.energiaActual ?? prev.energiaActual,
      energiaMax: personaje.energiaMax ?? prev.energiaMax,
      almas: personaje.almas ?? prev.almas,
    }));
  }, [personaje]);

  const pct = (cur = 0, max = 1) => {
    if (!max) return 0;
    return Math.max(0, Math.min(100, (cur / max) * 100));
  };

  // actions
  const changeNivel = (delta: number) => {
    const next = Math.max(1, (local.nivel ?? 1) + delta);
    setLocal((s) => ({ ...s, nivel: next }));
    handleLevelChange?.({ nivel: next });
  };

  const changeNivelJob = (delta: number) => {
    const next = Math.max(1, (local.nivelJob ?? 1) + delta);
    setLocal((s) => ({ ...s, nivelJob: next }));
    handleLevelChange?.({ nivelJob: next });
  };

  const setVida = (v: number) => {
    const vida = Math.max(0, Math.min(local.vidaMax ?? 1, Math.round(v)));
    setLocal((s) => ({ ...s, vidaActual: vida }));
    onSetResource?.({ vida });
  };

  const setMana = (m: number) => {
    const mana = Math.max(0, Math.min(local.manaMax ?? 1, Math.round(m)));
    setLocal((s) => ({ ...s, manaActual: mana }));
    onSetResource?.({ mana });
  };

  const setEnergia = (e: number) => {
    const energia = Math.max(0, Math.min(local.energiaMax ?? 1, Math.round(e)));
    setLocal((s) => ({ ...s, energiaActual: energia }));
    onSetResource?.({ energia });
  };

  const equipSoul = (s: MiniSoul) => {
    if (local.almas?.find((a) => a.id === s.id)) return;
    const next = [...(local.almas ?? []), s];
    setLocal((s0) => ({ ...s0, almas: next }));
    onEquipSoul?.(s.id);
  };

  const unequipSoul = (s: MiniSoul) => {
    const next = (local.almas ?? []).filter((a) => a.id !== s.id);
    setLocal((s0) => ({ ...s0, almas: next }));
    onUnequipSoul?.(s.id);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <HeartPulse className="text-red-400" />
          <div>
            <div className="text-sm text-muted-foreground">Personaje</div>
            <div className="font-bold">{local.nombre}</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-xs text-muted-foreground">Nivel (vida)</div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={() => changeNivel(-1)}>-</Button>
            <div className="w-12 text-center font-mono">{local.nivel}</div>
            <Button size="sm" variant="outline" onClick={() => changeNivel(1)}>+</Button>
          </div>

          <div className="ml-3 text-xs text-muted-foreground">Nivel Job</div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={() => changeNivelJob(-1)}>-</Button>
            <div className="w-12 text-center font-mono">{local.nivelJob}</div>
            <Button size="sm" variant="outline" onClick={() => changeNivelJob(1)}>+</Button>
          </div>
        </div>
      </div>

      {/* Barras */}
      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span>HP</span>
            <span className="font-mono">{local.vidaActual}/{local.vidaMax}</span>
          </div>
          <div className="bg-black/20 rounded-full h-4 overflow-hidden">
            <div
              className="h-full bg-red-500 transition-[width] duration-150"
              style={{ width: `${pct(local.vidaActual, local.vidaMax)}%` }}
            />
          </div>
          <input
            className="w-full mt-2"
            type="range"
            min={0}
            max={local.vidaMax ?? 100}
            value={local.vidaActual}
            onChange={(e) => setVida(Number(e.target.value))}
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span>Mana</span>
            <span className="font-mono">{local.manaActual}/{local.manaMax}</span>
          </div>
          <div className="bg-black/20 rounded-full h-4 overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-[width] duration-150"
              style={{ width: `${pct(local.manaActual, local.manaMax)}%` }}
            />
          </div>
          <input
            className="w-full mt-2"
            type="range"
            min={0}
            max={local.manaMax ?? 50}
            value={local.manaActual}
            onChange={(e) => setMana(Number(e.target.value))}
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span>Energía</span>
            <span className="font-mono">{local.energiaActual}/{local.energiaMax}</span>
          </div>
          <div className="bg-black/20 rounded-full h-4 overflow-hidden">
            <div
              className="h-full bg-green-500 transition-[width] duration-150"
              style={{ width: `${pct(local.energiaActual, local.energiaMax)}%` }}
            />
          </div>
          <input
            className="w-full mt-2"
            type="range"
            min={0}
            max={local.energiaMax ?? 30}
            value={local.energiaActual}
            onChange={(e) => setEnergia(Number(e.target.value))}
          />
        </div>
      </div>

      {/* Almas vinculadas */}
      <div className="border border-white/10 rounded-lg p-3 bg-black/10">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <BrainCircuit className="text-primary"/>
            <div>
              <div className="text-sm font-semibold">Almas Vinculadas</div>
              <div className="text-xs text-muted-foreground">Bonos actuales que influyen en tus stats</div>
            </div>
          </div>
          <div className="text-xs text-muted-foreground">{(local.almas ?? []).length} activas</div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {(local.almas ?? []).length === 0 && (
            <div className="text-sm text-muted-foreground col-span-2">Ninguna alma vinculada.</div>
          )}
          {(local.almas ?? []).map((s) => (
            <div key={s.id} className="p-2 border border-white/5 rounded-md bg-black/20 flex flex-col">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{s.name}</div>
                  <div className="text-xs text-muted-foreground">{s.description}</div>
                </div>
                <div className="ml-2">
                  <Button size="sm" variant="ghost" onClick={() => unequipSoul(s)}>
                    Quitar
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Almas disponibles para equipar (desde inventario / codex) */}
        <div className="mt-3 border-t border-white/5 pt-2">
          <div className="text-sm font-semibold mb-2">Almas disponibles</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {availableSouls.length === 0 && <div className="text-xs text-muted-foreground col-span-2">No hay almas en el inventario.</div>}
            {availableSouls.map((s) => (
              <div key={s.id} className="p-2 border border-white/5 rounded-md bg-black/10 flex items-center justify-between">
                <div>
                  <div className="font-medium">{s.name}</div>
                  <div className="text-xs text-muted-foreground">{s.description}</div>
                </div>
                <Button size="sm" onClick={() => equipSoul(s)}>Equipar</Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
