"use client";

import { useState, useEffect } from "react";
import TrainingHUD from "@/components/HUD/TrainingHUD";

export default function TrainingPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  if (loading) {
    return (
      <main className="flex items-center justify-center h-screen bg-zinc-950 text-zinc-300">
        <div className="text-center">
          <h1 className="text-xl font-semibold mb-2 animate-pulse">⏳ Preparando Crisol...</h1>
          <p className="text-sm">Cargando HUD místico...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-4 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-zinc-950 to-zinc-900">
      <div className="max-w-6xl mx-auto">
        <TrainingHUD />
      </div>
    </main>
  );
}
