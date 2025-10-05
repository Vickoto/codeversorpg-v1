'use client';
import { useEffect } from "react";

// 🧩 Comprobador de Exportaciones del Crisol (v2.0-TXT)
export function useExportDiagnostics(components: Record<string, any> = {}, callback: (message: string) => void) {
  useEffect(() => {
    const report: string[] = [];

    Object.entries(components).forEach(([name, component]) => {
      if (component === undefined) {
        report.push(`🚫 [Export Error] El componente "${name}" está llegando como undefined. Verifica su exportación/importación.`);
      }
    });

    if (report.length === 0) {
      callback?.("✅ Todas las exportaciones son válidas. Ningún componente llegó como undefined.");
    } else {
      callback?.(`⚠️ Se detectaron errores de exportación:\n${report.join("\n")}`);
    }
  }, [components, callback]);
}
