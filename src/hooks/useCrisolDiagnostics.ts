'use client';
import { useEffect, useState } from 'react';
import { diagnosticoPermitido } from '@/core/diagnosticControl';

// 🧩 Módulo de Diagnóstico del Crisol (v3.3.9-Ícono)
export function useCrisolDiagnostics(components: Record<string, any> = {}, callback: (message: string) => void) {
  const [status, setStatus] = useState<'ok' | 'warn' | 'error'>('ok');
  const [lastReport, setLastReport] = useState('🧩 Crisol iniciado correctamente.');

  useEffect(() => {
    if (!diagnosticoPermitido()) return;

    const report: string[] = [];

    Object.entries(components).forEach(([name, component]) => {
      if (component === undefined) {
        report.push(`🚫 El componente "${name}" está llegando como undefined. Revisa su exportación/importación.`);
      }
    });

    if (report.length > 0) {
      setStatus('error');
      const msg = `⚠️ [Reporte del Crisol] Se detectaron errores:\n${report.join('\n')}`;
      setLastReport(msg);
      if (callback) callback(msg);
    } else {
      setStatus('ok');
      const msg = `✅ [Reporte del Crisol] Todas las exportaciones son válidas.`;
      setLastReport(msg);
      if (callback) callback(msg);
    }

    // Capturar errores globales
    const handleError = (event: ErrorEvent) => {
      if (!diagnosticoPermitido()) return;
      setStatus('warn');
      const errMsg = `⚡ [Crisol] Error en ejecución: ${event.message}`;
      setLastReport(errMsg);
      if (callback) callback(errMsg);
    };

    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, [components, callback]);

  return { status, lastReport };
}
