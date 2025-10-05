'use client';
import { useEffect } from 'react';

// 🧩 Crisol AutoWatch v2.5 — Panel Flotante de Diagnóstico Total
export function useCrisolAutoDiagnostics(components: Record<string, any> = {}, props: Record<string, any> = {}) {
  useEffect(() => {
    const panel = document.createElement('div');
    panel.id = 'crisol-diagnostic-panel';
    panel.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 9999;
      background: rgba(0,0,0,0.85);
      color: #0ff;
      padding: 12px 16px;
      border-radius: 12px;
      font-family: monospace;
      font-size: 13px;
      width: 320px;
      max-height: 300px;
      overflow-y: auto;
      box-shadow: 0 0 10px #0ff;
      cursor: grab;
    `;
    panel.innerHTML = `<b>🧠 Crisol Diagnostic Panel</b><br/><span style="color:#aaa;">Monitoreando el flujo...</span>`;
    document.body.appendChild(panel);

    // 🌀 Permite arrastrar el panel
    let isDragging = false, offsetX = 0, offsetY = 0;
    panel.addEventListener('mousedown', e => {
      isDragging = true;
      const rect = panel.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
    });
    document.addEventListener('mouseup', () => isDragging = false);
    document.addEventListener('mousemove', e => {
      if (!isDragging) return;
      panel.style.left = e.pageX - offsetX + 'px';
      panel.style.top = e.pageY - offsetY + 'px';
      panel.style.bottom = 'auto';
      panel.style.right = 'auto';
    });

    const log = (msg: string) => {
      const entry = document.createElement('div');
      entry.style.marginTop = '6px';
      entry.innerHTML = msg;
      panel.appendChild(entry);
      panel.scrollTop = panel.scrollHeight;
    };

    // 🧩 Detección de errores globales
    const handleError = (event: ErrorEvent) => {
      log(`<span style="color:#f55;">❌ ${event.message}</span><br/>
           <span style="color:#888;">${event.filename}:${event.lineno}</span>`);
    };
    window.addEventListener('error', handleError);
    const handleRejection = (e: PromiseRejectionEvent) => {
      log(`<span style="color:#f55;">⚠️ Promesa rechazada:</span> ${e.reason}`);
    };
    window.addEventListener('unhandledrejection', handleRejection);

    // 🧩 Detección de componentes undefined
    Object.entries(components).forEach(([name, comp]) => {
      if (comp === undefined)
        log(`<span style="color:#ff0;">🚫 Componente "${name}" no definido o mal exportado.</span>`);
    });

    // 🧩 Detección de props nulos o indefinidos
    Object.entries(props).forEach(([key, value]) => {
      if (value === undefined || value === null)
        log(`<span style="color:#fa0;">⚠️ Prop "${key}" está vacío (${value}).</span>`);
    });

    log(`<span style="color:#0f0;">✅ Sistema AutoWatch activo.</span>`);

    return () => {
      window.removeEventListener('error', handleError);
      window.removeEventListener('unhandledrejection', handleRejection);
      if (document.body.contains(panel)) {
        document.body.removeChild(panel);
      }
    };
  }, [components, props]);
}
