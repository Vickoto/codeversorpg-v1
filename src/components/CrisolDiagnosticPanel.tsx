
'use client';
import { useState, useEffect } from 'react';
import { XCircle, Bug, Move } from 'lucide-react';

export default function CrisolDiagnosticPanel() {
  const [visible, setVisible] = useState(false);
  const [drag, setDrag] = useState({ x: 20, y: 80 });
  const [logs, setLogs] = useState<string[]>([]);

  // 🧩 Escucha los mensajes de diagnóstico generados por el Artífice
  useEffect(() => {
    const handler = (event: CustomEvent) => {
      if (event.detail?.message) {
        setLogs((prev) => [...prev, event.detail.message]);
      }
    };
    window.addEventListener('crisol-diagnostic', handler as EventListener);
    return () => window.removeEventListener('crisol-diagnostic', handler as EventListener);
  }, []);

  const startDrag = (e: React.MouseEvent) => {
    const startX = e.clientX;
    const startY = e.clientY;
    const initX = drag.x;
    const initY = drag.y;
    const move = (ev: MouseEvent) => {
      setDrag({
        x: initX + (ev.clientX - startX),
        y: initY + (ev.clientY - startY),
      });
    };
    const stop = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', stop);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', stop);
  };

  return (
    <>
      {/* Botón flotante */}
      <button
        className="fixed z-[10000] px-3 py-2 bg-slate-800 text-white rounded-full shadow-lg hover:bg-slate-700 cursor-move"
        style={{ left: drag.x, top: drag.y }}
        onMouseDown={startDrag}
        onClick={() => setVisible(!visible)}
      >
        <Move className="inline-block mr-1 w-4 h-4" /> ⚙️ Diagnóstico
      </button>

      {/* Panel flotante */}
      {visible && (
        <div className="fixed bottom-5 right-5 bg-black/80 text-white p-4 rounded-2xl shadow-xl w-[400px] max-h-[300px] overflow-y-auto z-[9999]">
          <div className="flex justify-between items-center mb-2">
            <h2 className="font-semibold flex items-center gap-2">
              <Bug className="w-4 h-4" /> Reporte del Crisol
            </h2>
            <button onClick={() => setVisible(false)}>
              <XCircle className="w-5 h-5 text-red-400 hover:text-red-300" />
            </button>
          </div>
          {logs.length === 0 ? (
            <p className="text-gray-400 text-sm">Sin incidencias detectadas.</p>
          ) : (
            <ul className="space-y-1 text-sm">
              {logs.map((log, i) => (
                <li key={i} className="border-b border-gray-700 pb-1">
                  {log}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </>
  );
}
