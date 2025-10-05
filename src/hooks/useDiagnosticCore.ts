'use client';
import { useEffect, useRef } from 'react';

/**
 * useDiagnosticCore(options)
 * options:
 *  - monitoredComponents?: string[]  // names tracked via useRenderCounter
 *  - thresholdRenders?: number      // renders per interval considered suspicious
 *  - intervalMs?: number
 */
export function useDiagnosticCore({
  monitoredComponents = [],
  thresholdRenders = 10,
  intervalMs = 1000,
} : {
  monitoredComponents?: string[],
  thresholdRenders?: number,
  intervalMs?: number,
} = {}) {
  const lockRef = useRef(false);
  const lastReports = useRef<string[]>([]);

  useEffect(() => {
    // safe helper to push report and broadcast
    function pushReport(msg: string) {
      lastReports.current.push(msg);
      if (lastReports.current.length > 50) lastReports.current.shift();
      // dispatch event for visual panels / Artífice bridge
      try {
        window.dispatchEvent(new CustomEvent('forge-log', { detail: msg }));
      } catch (e) {
        // fail silently
      }
      console.log('[DiagnosticCore]', msg);
    }

    // capture runtime errors and rejected promises
    function onError(event: ErrorEvent) {
      if (lockRef.current) return;
      lockRef.current = true;
      const msg = `❌ Runtime Error: ${event.message} (${event.filename}:${event.lineno})`;
      pushReport(msg);
      setTimeout(() => (lockRef.current = false), 800);
    }
    function onRejection(event: PromiseRejectionEvent) {
      if (lockRef.current) return;
      lockRef.current = true;
      const reason = event.reason instanceof Error ? event.reason.message : String(event.reason);
      const msg = `⚠️ Unhandled Rejection: ${reason}`;
      pushReport(msg);
      setTimeout(() => (lockRef.current = false), 800);
    }

    // intercept console.warn/error (non-destructive)
    const origWarn = console.warn;
    const origError = console.error;
    console.warn = (...args: any[]) => {
      pushReport(`⚠️ Console.warn: ${args.join(' ')}`);
      origWarn(...args);
    };
    console.error = (...args: any[]) => {
      pushReport(`❌ Console.error: ${args.join(' ')}`);
      origError(...args);
    };

    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onRejection);

    // periodic check for high render counts
    const interval = setInterval(() => {
      try {
        const counts = (window as any).__RENDER_COUNTS__ || {};
        monitoredComponents.forEach((name) => {
          const count = counts[name] || 0;
          // if count jumps rapidly we consider it suspicious
          if (count >= thresholdRenders) {
            const msg = `⚠️ High render count detected: ${name} => ${count} renders (threshold ${thresholdRenders})`;
            pushReport(msg);
          }
        });
      } catch (e) {
        // ignore
      }
    }, intervalMs);

    return () => {
      clearInterval(interval);
      window.removeEventListener('error', onError);
      window.removeEventListener('unhandledrejection', onRejection);
      console.warn = origWarn;
      console.error = origError;
    };
  }, [monitoredComponents.join(','), thresholdRenders, intervalMs]);

  // return API for components that want latest reports
  return {
    getRecent: () => lastReports.current.slice(),
  };
}
