
'use client';
import { useEffect, useRef } from "react";

export function useForgeBridge(onErrorMessage: (message: string) => void) {
  const lockRef = useRef(false); // 🔒 evita loops infinitos

  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      if (lockRef.current) return;
      lockRef.current = true;
      setTimeout(() => (lockRef.current = false), 1000);

      const message = `⚠️ [Forja Error Bridge] ${event.message} (${event.filename}:${event.lineno})`;
      console.log(message);
      if (typeof onErrorMessage === "function") {
        onErrorMessage(message);
      }

      // efecto visual en el ícono del diagnóstico
      const icon = document.getElementById("forge-diagnostic-icon");
      if (icon) {
        icon.classList.add("animate-pulse", "text-red-500");
        setTimeout(() => icon.classList.remove("animate-pulse", "text-red-500"), 2000);
      }
    };

    window.addEventListener("error", handleError);
    return () => window.removeEventListener("error", handleError);
  }, [onErrorMessage]);
}
