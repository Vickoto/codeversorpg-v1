
"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function SimEntryProbe() {
  const router = useRouter();
  const [overlayDetected, setOverlayDetected] = useState(false);

  useEffect(() => {
    // 🔍 Verifica si hay un overlay bloqueando clicks
    const elements = document.elementsFromPoint(window.innerWidth / 2, window.innerHeight / 2);
    const blocking = elements.some((el) => {
      const styles = window.getComputedStyle(el);
      return (
        styles.position === "fixed" &&
        styles.pointerEvents !== "none" &&
        parseFloat(styles.opacity) > 0.2 &&
        el !== document.body
      );
    });
    setOverlayDetected(blocking);
  }, []);

  const handleEnter = () => {
    console.log("Intentando entrar a /training...");
    router.push("/training");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-950 text-zinc-100">
      <h1 className="text-2xl font-bold mb-6">🧩 Diagnóstico: Entrada al Crisol</h1>

      <button
        onClick={handleEnter}
        className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 transition-all text-lg font-semibold shadow-lg"
      >
        Entrar a la Simulación
      </button>

      <div className="mt-6 text-sm text-zinc-400">
        {overlayDetected ? (
          <p>⚠️ Overlay detectado sobre el área interactiva (posible bloqueo táctil)</p>
        ) : (
          <p>✅ No se detectan capas obstructivas</p>
        )}
      </div>
    </div>
  );
}
