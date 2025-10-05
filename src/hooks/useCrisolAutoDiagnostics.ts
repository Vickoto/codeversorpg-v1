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
      console.log('[Reporte del Crisol Silente]:\n' + report.join('\n'));
      alert('⚠️ Corrupción detectada en la Forja:\n' + report.join('\n'));
    } else {
      console.log('✅ Crisol estable – Sin incidencias detectadas.');
    }
  }, [components, data]);
}
