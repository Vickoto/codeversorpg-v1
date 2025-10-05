'use client';
import { useEffect } from 'react';

export function useCrisolAutoDiagnostics(components: Record<string, any> = {}, data: Record<string, any> = {}) {
  useEffect(() => {
    const report: string[] = [];

    // --- Validar componentes importados ---
    Object.entries(components).forEach(([name, component]) => {
      if (component === undefined) {
        report.push(`🚫 [Export Error] El componente "${name}" está llegando como undefined. Revisa su import/export.`);
      }
    });

    // --- Validar propiedades internas ---
    Object.entries(data).forEach(([key, value]) => {
      if (value === undefined || value === null) {
        report.push(`⚠️ [Prop Error] La propiedad "${key}" no tiene valor válido (undefined o null).`);
      }
    });

    // --- Reportar resultados ---
    if (report.length > 0) {
      const fullReport = `[Reporte del Crisol Silente]:\n${report.join('\n')}`;
      console.log(fullReport);
      window.dispatchEvent(
        new CustomEvent('crisol-diagnostic', {
          detail: { message: `⚠️ Corrupción detectada:\n${report.join('\n')}` },
        })
      );
    } else {
        const successMessage = '✅ Crisol estable – Sin incidencias detectadas.';
        console.log(successMessage);
        window.dispatchEvent(
            new CustomEvent('crisol-diagnostic', {
              detail: { message: successMessage },
            })
        );
    }
  }, [components, data]);
}
