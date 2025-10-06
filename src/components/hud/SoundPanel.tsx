"use client";
import { useState, useEffect } from "react";
import { soundEngine } from "@/lib/sound/soundEngine";

export default function SoundPanel() {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    soundEngine.init();
  }, []);

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    soundEngine.setEnabled(next);
  };

  const btn = "px-3 py-2 rounded-lg text-sm font-bold text-white transition-all";

  return (
    <div className="p-3 bg-neutral-900 rounded-2xl text-white flex flex-col gap-3 w-fit border border-neutral-700">
      <div className="flex items-center justify-between">
        <span className="text-lg font-semibold">🎛️ Panel Sonoro</span>
        <button
          onClick={toggle}
          className={`${btn} ${enabled ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"}`}
        >
          {enabled ? "ON" : "OFF"}
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button onClick={() => soundEngine.play("exp_gain")} className={`${btn} bg-blue-600 hover:bg-blue-700`}>
          EXP
        </button>
        <button onClick={() => soundEngine.play("level_up")} className={`${btn} bg-green-600 hover:bg-green-700`}>
          Level Up
        </button>
        <button onClick={() => soundEngine.play("error")} className={`${btn} bg-red-600 hover:bg-red-700`}>
          Error
        </button>
        <button onClick={() => soundEngine.play("alert")} className={`${btn} bg-yellow-600 hover:bg-yellow-700`}>
          Alert
        </button>
        <button onClick={() => soundEngine.play("click")} className={`${btn} bg-purple-600 hover:bg-purple-700`}>
          Click
        </button>
        <button onClick={() => soundEngine.play("test")} className={`${btn} bg-neutral-600 hover:bg-neutral-700`}>
          Test
        </button>
      </div>
    </div>
  );
}
