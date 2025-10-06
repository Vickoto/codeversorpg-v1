"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function TrainingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulamos la carga del entorno del Crisol
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <main className="flex flex-col items-center justify-center h-screen bg-zinc-900 text-white">
        <h1 className="text-2xl font-bold mb-4">⚙️ Iniciando Crisol de Pruebas...</h1>
        <p className="text-sm text-zinc-400">Preparando entorno de simulación...</p>
      </main>
    );
  }

  return (
    <main className="flex flex-col items-center justify-center h-screen bg-zinc-900 text-white">
      <h1 className="text-3xl font-bold text-amber-400 mb-4">🔥 Crisol de Pruebas Activo</h1>
      <p className="text-zinc-300 mb-6">
        Universo de simulación inicializado correctamente.
      </p>

      <button
        onClick={() => router.push("/")}
        className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-2xl transition"
      >
        Volver al Código Base
      </button>
    </main>
  );
}
