'use client';
import { useState } from 'react';
import { Move, AlertTriangle, CheckCircle, Zap } from 'lucide-react';

export function CrisolIcon({ status, lastReport, onExamine }: { status: 'ok' | 'warn' | 'error', lastReport: string, onExamine: () => void }) {
  const [pos, setPos] = useState({ x: 20, y: 20 });
  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [expanded, setExpanded] = useState(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    setDragging(true);
    setOffset({ x: e.clientX - pos.x, y: e.clientY - pos.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (dragging) setPos({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handleMouseUp = () => setDragging(false);

  const colors = {
    ok: 'bg-green-500 animate-pulse',
    error: 'bg-red-600 animate-pulse',
    warn: 'bg-yellow-500 animate-pulse',
  };

  const Icon = status === 'error' ? AlertTriangle : status === 'warn' ? Zap : CheckCircle;

  return (
    <div
      className="fixed z-50 cursor-move"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      style={{ left: pos.x, top: pos.y }}
    >
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg ${colors[status]}`}
        onClick={() => setExpanded(!expanded)}
        title="Crisol de Diagnóstico"
      >
        <Icon size={24} />
      </div>

      {expanded && (
        <div className="absolute mt-2 w-80 p-3 bg-neutral-900 text-white rounded-2xl shadow-xl border border-gray-700">
          <p className="text-sm whitespace-pre-line">{lastReport}</p>
          <button
            className="mt-2 px-3 py-1 bg-blue-600 rounded-lg hover:bg-blue-500"
            onClick={onExamine}
          >
            Examinar
          </button>
        </div>
      )}
    </div>
  );
}
