
"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function DerivedStatsViewer({ breakdown }: { breakdown: any }) {
  if (!breakdown) return <p className="text-muted-foreground italic">Sin datos de simulación</p>;

  const { base, equipo, flats, percents, total } = breakdown;

  const renderSection = (title: string, data: Record<string, any>) => {
    if (!data || Object.keys(data).length === 0) return null;

    return (
      <div className="border rounded-lg p-3 bg-black/20 mb-2">
        <h3 className="font-semibold mb-1 text-sm uppercase text-primary">{title}</h3>
        <div className="grid grid-cols-1 gap-1 text-sm">
          {Object.entries(data).map(([k, v]) => (
            <div key={k} className="flex justify-between">
              <span className="capitalize text-muted-foreground">{k}</span>
              <span className="font-mono text-foreground">
                {typeof v === 'object' && v !== null ? JSON.stringify(v) : String(v)}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };


  return (
    <Card className="bg-black/30 backdrop-blur-sm border-white/10 text-foreground">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-center text-glow-primary">
          Desglose de Cálculo
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {renderSection("Base", base)}
        {renderSection("Equipo", equipo)}
        {renderSection("Bonos Planos", flats)}
        {renderSection("Bonos %", percents)}
        <hr className="border-border" />
        {renderSection("Total Final", total)}
      </CardContent>
    </Card>
  );
}

export default DerivedStatsViewer;
