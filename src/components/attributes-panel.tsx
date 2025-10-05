
'use client';
import React from "react";
import type { RecalculatedStats } from "@/lib/types";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";

export default function AttributesPanel({ breakdown }: { breakdown: RecalculatedStats['breakdown'] }) {
  const { base, pasivas, total } = breakdown || {};
  
  if (!base) {
    return <div className="p-4 text-red-500">Error: desglose de atributos base no disponible.</div>
  }

  return (
    <Card className="bg-zinc-800/50">
      <CardHeader>
        <CardTitle>Atributos</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {Object.keys(base).map((key) => (
            <div key={key} className="flex justify-between">
              <span className="capitalize">{key}</span>
              <span>
                { (base as any)[key] } + { (pasivas?.flats as any)?.[key] || 0 } → <b>{ (total as any)?.[key] || (base as any)[key] }</b>
              </span>
            </div>
        ))}
      </CardContent>
    </Card>
  );
}
