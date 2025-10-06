
"use client";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import TrainingBar from "./TrainingBar";
import { deepCopy } from "@/lib/utils/deepCopy";
import mockSoulJson from "@/lib/data/test/mock_soul.json";
import { roadmap as initialRoadmap, getProgressSummary, updateTaskState, type RoadmapTask, TaskState } from "@/lib/simulation/meta/roadmap";
import { Check, History, Loader } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from "@/components/ui/scroll-area";


type Snapshot = any;

function safeRead<T = any>(fn: () => T, fallback: T) {
  try {
    const v = fn();
    return v === undefined ? fallback : v;
  } catch {
    return fallback;
  }
}

const RoadmapPanel = () => {
    const [tasks, setTasks] = useState<RoadmapTask[]>(initialRoadmap);
    const [summary, setSummary] = useState(getProgressSummary());

    useEffect(() => {
        console.log("🧭 Roadmap synced with HUD successfully");
    }, []);

    const handleUpdateTask = (id: string, newState: TaskState) => {
        const updatedTasks = updateTaskState(id, newState);
        setTasks([...updatedTasks]); 
        setSummary(getProgressSummary());
    };

    const stateIcons: Record<TaskState, React.ReactNode> = {
        'completado': <Check className="text-green-500" />,
        'en progreso': <Loader className="text-yellow-500 animate-spin" />,
        'pendiente': <History className="text-gray-500" />,
    };

    const isComplete = summary.porcentajeProgreso === 100;

    return (
        <div className={`col-span-1 bg-zinc-900/40 p-3 rounded-xl border border-zinc-700 ${isComplete ? 'bg-green-900/40 border-green-500/50' : ''}`}>
             <h3 className="text-sm font-semibold text-zinc-200 mb-2 flex items-center gap-2">🜂 Estado del Proyecto</h3>
             {isComplete ? (
                 <div className="text-center py-8">
                     <p className="text-2xl font-bold text-green-400">🌟 “La Forja ha cumplido su propósito. Fase completada.”</p>
                 </div>
             ) : (
                <ScrollArea className="h-48">
                    <div className="space-y-2 pr-4">
                        {tasks.map(task => (
                            <div key={task.id} className="flex items-center justify-between text-xs p-1 bg-black/20 rounded">
                                <div className="flex items-center gap-2">
                                    {stateIcons[task.estado]}
                                    <span>{task.nombre}</span>
                                </div>
                                <div className="flex gap-1">
                                    <Button size="icon" variant="ghost" className="size-5" onClick={() => handleUpdateTask(task.id, 'en progreso')} disabled={task.estado === 'en progreso'}>⚙️</Button>
                                    <Button size="icon" variant="ghost" className="size-5" onClick={() => handleUpdateTask(task.id, 'completado')} disabled={task.estado === 'completado'}>✅</Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
             )}
             <div className="mt-3">
                 <div className="flex justify-between text-xs text-muted-foreground mb-1">
                     <span>Progreso Global</span>
                     <span>{summary.tareasCompletadas} / {summary.totalTareas}</span>
                 </div>
                <TrainingBar label="" value={summary.porcentajeProgreso} max={100} color="bg-purple-500" small showNumbers={false} />
                <p className="text-center text-xs mt-1 font-mono">{summary.summaryString}</p>
             </div>
        </div>
    );
};


export default function TrainingHUD({ snapshot, onTick, tick }: { snapshot?: Snapshot, onTick: () => void, tick: number }) {
  // Use provided snapshot (from loop) or local cloned demo soul
  const baseSnapshot = useMemo(() => {
    if (snapshot && typeof snapshot === "object") return snapshot;
    // deep clone to avoid mutating the JSON file
    return deepCopy(mockSoulJson);
  }, [snapshot]);

  // Local transient state for demo auto-gain (does NOT mutate file)
  const [local, setLocal] = useState(() => deepCopy(baseSnapshot));

  useEffect(() => {
    // if parent provides snapshot, mirror it; else keep local demo soul
    if (snapshot && typeof snapshot === "object") {
      setLocal(deepCopy(snapshot));
      return;
    }
    setLocal((s) => deepCopy(baseSnapshot));
  }, [snapshot, baseSnapshot]);

  // Optional demo auto-progress (can be toggled here)
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setLocal((prev: any) => {
        const next = deepCopy(prev);
        // demo: gain small exp per tick without touching original file
        next.exp = (next.exp ?? 0) + 4;
        // level up loop
        while (next.exp >= (next.expToNext ?? 100)) {
          next.exp = next.exp - (next.expToNext ?? 100);
          next.level = (next.level ?? 1) + 1;
          next.expToNext = Math.round((next.expToNext ?? 100) * 1.15);
          next.soul = (next.soul ?? 0) + 1;
        }
        return next;
      });
    }, 900);
    return () => clearInterval(t);
  }, [running]);

  // Safe readers (many versions/locations handled)
  const name = safeRead(() => local.name ?? local.nombre ?? "Maniquí", "Maniquí");
  const className = safeRead(() => local.class ?? local.clase ?? local.metadata?.class ?? "Aventurero", "Aventurero");
  const level = safeRead(() => Number(local.level ?? local.lvl ?? 1), 1);
  const exp = safeRead(() => Number(local.exp ?? 0), 0);
  const expToNext = safeRead(() => Number(local.expToNext ?? 100), 100);
  const soul = safeRead(() => Number(local.soul ?? local.alma ?? 0), 0);

  const hp = safeRead(() => Number(local.combatStats?.total?.attack ? 0 : local.combatStats?.hpActual ?? local.derived?.hpActual ?? 0), 0);
  const hpMax = safeRead(() => Number(local.combatStats?.hpMax ?? local.derived?.hpMax ?? 100), 100);

  const mana = safeRead(() => Number(local.combatStats?.manaActual ?? local.derived?.manaActual ?? 0), 0);
  const manaMax = safeRead(() => Number(local.combatStats?.manaMax ?? local.derived?.manaMax ?? 50), 50);

  const attributes = safeRead(() => local.attributes ?? local.attributesDerivadas ?? {}, {});

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-5xl mx-auto p-4"
    >
      <div className="bg-gradient-to-br from-zinc-900/90 to-zinc-800/80 border border-zinc-700 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 p-4 border-b border-zinc-700">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-700 flex items-center justify-center border border-zinc-600 shadow-inner">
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

          {/* EXP + Soul */}
          <div className="w-full md:w-96">
            <div className="flex items-center justify-between text-xs text-zinc-300 mb-2">
              <span>Progreso</span>
              <span className="font-mono">EXP {Math.round(exp)} / {Math.round(expToNext)}</span>
            </div>
            <div className="mb-2">
              <TrainingBar label="Experiencia" value={exp} max={expToNext} color="bg-sky-500" small />
            </div>
            <div className="flex items-center justify-between mt-2 text-xs text-zinc-300">
              <span>Alma</span>
              <span className="font-mono">{soul}</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Vital */}
          <div className="col-span-1 bg-zinc-900/40 p-3 rounded-xl border border-zinc-700">
            <h3 className="text-sm font-semibold text-zinc-200 mb-2">Vital</h3>
            <div className="space-y-3">
              <TrainingBar label="HP" value={hp} max={hpMax} color="bg-rose-500" />
              <TrainingBar label="Mana" value={mana} max={manaMax} color="bg-indigo-500" />
            </div>
             <div className="mt-3 flex gap-2">
              <button
                onClick={() => setRunning((r) => !r)}
                className={`px-3 py-1 rounded-xl ${running ? "bg-red-600" : "bg-green-600"}`}
              >
                {running ? "Pausar demo" : "Iniciar demo"}
              </button>
              <button
                onClick={() => setLocal((s: any) => deepCopy(baseSnapshot))}
                className="px-3 py-1 bg-zinc-700 rounded-xl"
              >
                Reset demo
              </button>
            </div>
          </div>
          
          <RoadmapPanel />

          {/* Combat */}
          <div className="col-span-1 bg-zinc-900/40 p-3 rounded-xl border border-zinc-700">
            <h3 className="text-sm font-semibold text-zinc-200 mb-2">Combate</h3>
            <div className="space-y-2">
              {Object.entries(safeRead(() => local.combatStats?.total ?? local.derived ?? local.combatStats ?? {}, {})).length === 0 ? (
                <div className="text-xs text-zinc-400">Sin datos de combate</div>
              ) : (
                Object.entries(safeRead(() => local.combatStats?.total ?? local.derived ?? local.combatStats ?? {}, {})).map(([k, v]) => (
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
          <div className="text-xs text-zinc-400">
             Ciclo del Crisol: <span className="text-emerald-400 font-mono">{tick}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
