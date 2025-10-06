"use client";

import { useState, useEffect } from "react";
import TrainingDashboard from "@/components/TrainingDashboard";

export default function TrainingPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <main className="flex flex-col items-center justify-center h-screen bg-zinc-900 text-white">
        <h1 className="text-2xl font-bold mb-2">⚙️ Iniciando Crisol de Pruebas...</h1>
        <p className="text-sm text-zinc-400">Cargando estructura base...</p>
      </main>
    );
  }

  return (
    <main className="w-full h-screen">
      <TrainingDashboard />
    </main>
  );
}
