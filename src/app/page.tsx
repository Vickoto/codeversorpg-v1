
"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="flex flex-col items-center justify-center h-screen bg-neutral-900 text-white gap-6">
      <h1 className="text-4xl font-bold">⚙️ Codeverso</h1>
      
      <button
        onClick={() => router.push("/chat")}
        className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-2xl transition text-lg font-semibold"
      >
        Abrir Consola de Mando
      </button>

      <button
        onClick={() => router.push("/training")}
        className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-2xl transition"
      >
        Entrar al Crisol de Pruebas
      </button>

      <button
        onClick={() => router.push("/training/battle")}
        className="px-6 py-3 bg-red-700 hover:bg-red-800 rounded-2xl transition"
      >
        Entrar a la Arena de Batalla (Habitación del Tiempo)
      </button>

      <button
        onClick={() => router.push("/test")}
        className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-2xl transition"
      >
        Página de prueba
      </button>
    </main>
  );
}
