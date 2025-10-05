// src/components/derived-stats-viewer.tsx
import React from "react";

export default function DerivedStatsViewer({ breakdown }: { breakdown: any }) {
  return (
    <div className="p-4 rounded-2xl border border-white/10 bg-black/30 backdrop-blur-sm">
      <h2 className="text-lg text-purple-300">Diagnóstico Detallado</h2>
      <pre className="text-sm max-h-80 overflow-auto">
        {JSON.stringify(breakdown, null, 2)}
      </pre>
    </div>
  );
}
