// src/components/training/derived-stats-viewer.tsx
"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function DerivedStatsViewer({ breakdown }: { breakdown: any }) {
  if (!breakdown) return <p className="text-gray-400 italic">Sin datos de simulación</p>;

  const { base, equipo, flats, percents, total } = breakdown;

  const renderSection = (title: string, data: Record<string, any>) => {
    if (!data) return null;

    // Lógica especial para el equipo
    if (title === "Equipo" && typeof data === 'object') {
      return (
        <div className="border rounded-lg p-3 bg-black/20 mb-2">
          <h3 className="font-semibold mb-1 text-sm uppercase text-gray-300">{title}</h3>
          <div className="grid grid-cols-1 gap-1 text-sm">
            {Object.entries(data).map(([slot, item]) => {
              if (!item || typeof item !== 'object') return null;
              const itemName = (item as any).nombre || 'Desconocido';
              const itemStats = Object.entries(item).filter(([key]) => key !== 'nombre').map(([key, value]) => `${key}: ${value}`).join(', ');

              return (
                 <div key={slot} className="flex justify-between">
                    <span className="capitalize text-gray-400">{slot}</span>
                    <span className="font-mono text-gray-100 text-right">{itemName} ({itemStats})</span>
                </div>
              )
            })}
          </div>
        </div>
      );
    }
    
    // Lógica para el resto de las secciones
    return (
      <div className="border rounded-lg p-3 bg-black/20 mb-2">
        <h3 className="font-semibold mb-1 text-sm uppercase text-gray-300">{title}</h3>
        <div className="grid grid-cols-2 gap-1 text-sm">
          {Object.entries(data).map(([k, v]) => (
            <div key={k} className="flex justify-between">
              <span className="capitalize text-gray-400">{k}</span>
              <span className="font-mono text-gray-100">
                {typeof v === 'object' && v !== null ? JSON.stringify(v) : String(v)}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };


  return (
    <Card className="bg-gradient-to-b from-gray-900/80 to-black/60 border-gray-700 text-gray-100">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-center text-amber-400">
          Desglose de Cálculo
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {renderSection("Base", base)}
        {renderSection("Equipo", equipo)}
        {renderSection("Bonos Planos", flats)}
        {renderSection("Bonos %", percents)}
        <hr className="border-gray-700" />
        {renderSection("Total Final", total)}
      </CardContent>
    </Card>
  );
}

export default DerivedStatsViewer;
