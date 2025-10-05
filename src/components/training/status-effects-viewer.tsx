"use client";
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function StatusEffectsViewer({ effects = [] }: { effects: any[] }) {
  return (
    <Card className="bg-black/40 text-white border border-white/10 rounded-2xl">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Efectos de Estado</CardTitle>
      </CardHeader>
      <CardContent>
        {effects.length === 0 ? (
          <p className="text-sm text-white/50">[Mock: sin efectos activos]</p>
        ) : (
          <ul className="space-y-2">
            {effects.map((e, i) => (
              <li
                key={i}
                className="flex justify-between bg-black/20 p-2 rounded-lg border border-white/5"
              >
                <span>{e.nombre}</span>
                <span className="text-xs text-white/60">{e.duracion}t</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
