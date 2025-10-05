"use client";
import { motion } from "framer-motion";
import StatBar from "@/components/HUD/StatBar";

type Snapshot = any;

function readHp(snapshot: Snapshot) {
  return (
    snapshot?.combatStats?.hpActual ??
    snapshot?.derived?.hpActual ??
    snapshot?.combatStats?.total?.hpActual ??
    snapshot?.combatStats?.total?.hp ??
    0
  );
}
function readHpMax(snapshot: Snapshot) {
  return (
    snapshot?.combatStats?.hpMax ??
    snapshot?.derived?.hpMax ??
    snapshot?.combatStats?.total?.hpMax ??
    snapshot?.combatStats?.total?.hpMax ??
    100
  );
}
function readMana(snapshot: Snapshot) {
  return snapshot?.combatStats?.manaActual ?? snapshot?.derived?.manaActual ?? 0;
}
function readManaMax(snapshot: Snapshot) {
  return snapshot?.combatStats?.manaMax ?? snapshot?.derived?.manaMax ?? 50;
}
function readCombatTotal(snapshot: Snapshot) {
  // Prefer structured total if present; else attempt legacy places
  return (
    snapshot?.combatStats?.total ??
    snapshot?.derived ??
    snapshot?.combatStats ??
    {}
  );
}
function readAttributes(snapshot: Snapshot) {
  return snapshot?.attributes ?? snapshot?.attributesDerivadas ?? {};
}

export default function TrainingHUD({ snapshot }: { snapshot: Snapshot }) {
  const name = snapshot?.name ?? "—";
  const className = snapshot?.class ?? snapshot?.clase ?? snapshot?.metadata?.class ?? "Aventurero";
  const level = snapshot?.level ?? snapshot?.lvl ?? 1;
  const exp = snapshot?.exp ?? 0;
  const expToNext = snapshot?.expToNext ?? 100;
  const soul = snapshot?.soul ?? snapshot?.alma ?? 0;

  const hp = readHp(snapshot);
  const hpMax = readHpMax(snapshot);
  const mana = readMana(snapshot);
  const manaMax = readManaMax(snapshot);

  const combat = readCombatTotal(snapshot);
  const attrs = readAttributes(snapshot);

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-5xl mx-auto p-4"
    >
      {/* Card */}
      <div className="bg-gradient-to-br from-zinc-900/90 to-zinc-800/80 border border-zinc-700 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 p-4 border-b border-zinc-700">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-700 flex items-center justify-center border border-zinc-600 shadow-inner">
              {/* Rune / Icon placeholder */}
              <div className="text-2xl text-emerald-300 font-bold">✦</div>
            </div>

            <div>
              <div className="flex items-baseline gap-3">
                <h1 className="text-xl md:text-2xl font-extrabold text-zinc-50">{name}</h1>
                <span className="text-sm md:text-base text-zinc-300 rounded-md px-2 py-0.5 bg-zinc-800/60 border border-zinc-700">
                  {className}
                </span>
              </div>
              <div className="text-xs text-zinc-400 mt-1">Nivel <span className="font-mono">{level}</span></div>
            </div>
          </div>

          {/* EXP + Soul area */}
          <div className="w-full md:w-96">
            <div className="flex items-center justify-between text-xs text-zinc-300 mb-2">
              <span>Progreso</span>
              <span className="font-mono">EXP {exp} / {expToNext}</span>
            </div>
            <StatBar label="Experiencia" value={exp} max={expToNext} colorClass="bg-sky-500" small />
            <div className="flex items-center justify-between mt-2 text-xs text-zinc-300">
              <span>Alma</span>
              <span className="font-mono">{soul}</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Left: Vital bars */}
          <div className="col-span-1 bg-zinc-900/40 p-3 rounded-xl border border-zinc-700">
            <h3 className="text-sm font-semibold text-zinc-200 mb-2">Vital</h3>
            <div className="space-y-3">
              <StatBar label="HP" value={hp} max={hpMax} colorClass="bg-rose-500" />
              <StatBar label="Mana" value={mana} max={manaMax} colorClass="bg-indigo-500" />
            </div>
          </div>

          {/* Center: Attributes */}
          <div className="col-span-1 md:col-span-1 bg-zinc-900/40 p-3 rounded-xl border border-zinc-700">
            <h3 className="text-sm font-semibold text-zinc-200 mb-2">Atributos</h3>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(attrs).length === 0 ? (
                <div className="text-xs text-zinc-400 col-span-2">Sin atributos</div>
              ) : (
                Object.entries(attrs).map(([k, v]) => (
                  <motion.div
                    key={k}
                    layout
                    initial={{ opacity: 0.5 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25 }}
                    className="flex justify-between text-sm text-zinc-200"
                  >
                    <span className="capitalize">{k}</span>
                    <span className="font-mono">{String(v)}</span>
                  </motion.div>
                ))
              )}
            </div>
          </div>

          {/* Right: Combat stats */}
          <div className="col-span-1 bg-zinc-900/40 p-3 rounded-xl border border-zinc-700">
            <h3 className="text-sm font-semibold text-zinc-200 mb-2">Combate</h3>
            <div className="space-y-2">
              {Object.entries(combat).length === 0 ? (
                <div className="text-xs text-zinc-400">Sin datos de combate</div>
              ) : (
                Object.entries(combat).map(([k, v]) => (
                  <motion.div
                    key={k}
                    layout
                    initial={{ x: -6, opacity: 0.6 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 120, damping: 16 }}
                    className="flex justify-between items-center"
                  >
                    <span className="capitalize text-sm text-zinc-200">{k}</span>
                    <span className="font-mono text-sm text-zinc-100">
                      {typeof v === "number" ? (Number(v)).toFixed(1) : String(v)}
                    </span>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-zinc-700 flex items-center justify-between">
          <div className="text-xs text-zinc-400">Forja Viva — Crisol</div>
          <div className="text-xs text-zinc-400">Tema: Oscuro Mágico</div>
        </div>
      </div>
    </motion.div>
  );
}
