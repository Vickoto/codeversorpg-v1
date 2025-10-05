'use client';
import { useState, useRef } from "react";
import { useForgeBridge } from "@/hooks/useForgeBridge";
import { Bug, EyeOff, Eye } from "lucide-react";

export default function DiagnosticPanel() {
  const [visible, setVisible] = useState(false);
  const [messages, setMessages] = useState<string[]>([]);
  const [silent, setSilent] = useState(false);
  const [errorCount, setErrorCount] = useState(0);
  const updating = useRef(false);

  useForgeBridge((msg: string) => {
    if (updating.current) return;
    updating.current = true;

    setMessages((prev) => {
      const newMsgs = [...prev, msg];
      setErrorCount(newMsgs.length);
      return newMsgs;
    });

    if (!silent) console.warn(msg);
    setTimeout(() => (updating.current = false), 300);
  });

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 select-none">
      <button
        id="forge-diagnostic-icon"
        onClick={() => setVisible((v) => !v)}
        className="relative bg-neutral-800 text-white rounded-full p-3 shadow-lg hover:bg-neutral-700 transition-all"
      >
        <Bug size={20} />
        {errorCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-600 text-xs font-bold rounded-full px-1.5 py-0.5">
            {errorCount}
          </span>
        )}
      </button>

      {visible && (
        <div className="bg-neutral-900/95 text-white rounded-xl p-4 w-80 max-h-64 overflow-y-auto border border-neutral-700 shadow-xl backdrop-blur-md">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold">Diagnóstico</h3>
            <button
              onClick={() => setSilent((s) => !s)}
              className="text-sm flex items-center gap-1 hover:text-blue-400"
            >
              {silent ? <EyeOff size={16} /> : <Eye size={16} />}
              {silent ? "Silencioso" : "Visible"}
            </button>
          </div>

          {messages.length === 0 ? (
            <p className="text-neutral-400 text-sm">Sin errores detectados.</p>
          ) : (
            messages
              .slice(-10)
              .reverse()
              .map((msg, i) => (
                <p key={i} className="text-xs border-b border-neutral-700 py-1">
                  {msg}
                </p>
              ))
          )}
        </div>
      )}
    </div>
  );
}
