'use client';
import { useEffect } from "react";

export function useForgeDiagnostics() {
  useEffect(() => {
    const handler = (event: ErrorEvent) => {
      console.log("⚠️ [Forge Error Detected]:", event.message, event.filename, event.lineno);
      alert("⚠️ Corrupción detectada en la Forja:\n" + event.message);
    };
    window.addEventListener("error", handler);
    return () => window.removeEventListener("error", handler);
  }, []);
}
