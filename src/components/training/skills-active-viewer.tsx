"use client";
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ActiveSkillsViewer({ skills = [] }: { skills: any[] }) {
  return (
    <Card className="bg-black/40 text-white border border-white/10 rounded-2xl">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Habilidades Activas</CardTitle>
      </CardHeader>
      <CardContent>
        {skills.length === 0 ? (
          <p className="text-sm text-white/50">[Mock: sin habilidades activas]</p>
        ) : (
          <ul className="space-y-2">
            {skills.map((s, i) => (
              <li
                key={i}
                className="flex justify-between bg-black/20 p-2 rounded-lg border border-white/5"
              >
                <span>{s.nombre}</span>
                <span className="text-xs text-white/60">{s.poder}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
