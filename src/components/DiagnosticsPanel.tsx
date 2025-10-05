'use client';

import { useState, useEffect } from "react";
import { AlertTriangle, Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";

export default function DiagnosticsPanel({ messages = [] }: { messages: string[] }) {
  const [isVisible, setIsVisible] = useState(false);
  const [isSilent, setIsSilent] = useState(false);
  const [position, setPosition] = useState({ x: 20, y: 80 });
  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [errors, setErrors] = useState(0);

  // Actualiza el número de errores activos
  useEffect(() => {
    const count = messages.filter(m => m.includes("🚫") || m.includes("⚠️")).length;
    setErrors(count);
  }, [messages]);

  // Movimiento del panel
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setDragging(true);
    setOffset({ x: e.clientX - position.x, y: e.clientY - position.y });
  };
  const handleMouseUp = () => setDragging(false);
  const handleMouseMove = (e: MouseEvent) => {
    if (dragging) {
      setPosition({ x: e.clientX - offset.x, y: e.clientY - offset.y });
    }
  };

  useEffect(() => {
    if (dragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [dragging]);

  // Cambia modo silencioso/visual
  const toggleSilent = () => setIsSilent(!isSilent);

  // Si está en modo silencioso, no mostrar panel, solo el ícono
  return (
    <div
      className="fixed z-50"
      style={{ left: position.x, top: position.y }}
    >
      <motion.div
        onMouseDown={handleMouseDown}
        className="relative bg-gray-900 text-white rounded-2xl shadow-lg p-3 cursor-move flex items-center"
        whileHover={{ scale: 1.05 }}
      >
        <button
          onClick={() => setIsVisible(!isVisible)}
          className="relative flex items-center justify-center w-10 h-10 bg-gray-800 rounded-full"
        >
          <AlertTriangle className="text-yellow-400" size={22} />
          {errors > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-600 text-xs font-bold rounded-full px-1.5">
              {errors}
            </span>
          )}
        </button>

        <button
          onClick={toggleSilent}
          className="ml-3 text-gray-400 hover:text-white"
          title={isSilent ? "Modo Visual" : "Modo Silencioso"}
        >
          {isSilent ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </motion.div>

      {!isSilent && isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="mt-2 bg-gray-800 rounded-xl shadow-lg p-3 w-72 max-h-64 overflow-y-auto text-sm"
        >
          <h3 className="font-bold text-yellow-400 mb-2">🔍 Diagnóstico Activo</h3>
          {messages.length > 0 ? (
            messages.map((msg, i) => (
              <p key={i} className={msg.includes("🚫") ? "text-red-400" : "text-gray-300"}>
                {msg}
              </p>
            ))
          ) : (
            <p className="text-gray-500 italic">Sin mensajes registrados.</p>
          )}
        </motion.div>
      )}
    </div>
  );
}
