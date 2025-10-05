"use client";
import React from "react";

export default function DerivedStatsViewer({ breakdown }: { breakdown: any }) {
  if (!breakdown) return <p className="text-sm text-muted-foreground">Sin datos de cálculo.</p>;

  return (
    <div className="space-y-2 p-2">
      {Object.entries(breakdown).map(([stat, detail]: [string, any]) => (
        <div key={stat} className="border rounded-lg p-2 bg-black/20">
          <div className="flex justify-between">
            <span className="font-semibold capitalize">{stat}</span>
            <span>{detail.total}</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Base: {detail.base} | Equipo: {detail.equipment} | Bonus: {detail.percent}%
          </p>
        </div>
      ))}
    </div>
  );
}