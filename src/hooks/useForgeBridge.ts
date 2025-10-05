'use client';
import { useEffect, useRef } from "react";

export function useForgeBridge(onErrorMessage: (message: string) => void) {
  const lockRef = useRef(false);

  useEffect(() => {
    function handleError(event: ErrorEvent) {
      if (lockRef.current) return;
      lockRef.current = true;
      setTimeout(() => (lockRef.current = false), 1000);

      const message = `⚠️ [Forja Error Bridge] ${event.message} (${event.filename}:${event.lineno})`;
      console.warn(message);

      if (typeof onErrorMessage === "function") {
        try {
          onErrorMessage(message);
        } catch (err) {
          console.error("❌ Error interno en ForgeBridge:", err);
        }
      }

      // Efecto visual breve
      const icon = document.getElementById("forge-diagnostic-icon");
      if (icon) {
        icon.classList.add("animate-pulse", "text-red-500");
        setTimeout(() => icon.classList.remove("animate-pulse", "text-red-500"), 1500);
      }
    }

    window.addEventListener("error", handleError);
    return () => window.removeEventListener("error", handleError);
  }, [onErrorMessage]);
}
