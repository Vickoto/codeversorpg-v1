"use client";
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PassiveSkillsViewer({ skills = [] }: { skills: any[] }) {
  return (
    <Card className="bg-black/40 text-white border border-white/10 rounded-2xl">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Habilidades Pasivas</CardTitle>
      </CardHeader>
      <CardContent>
        {skills.length === 0 ? (
          <p className="text-sm text-white/50">[Mock: sin habilidades pasivas]</p>
        ) : (
          <ul className="space-y-2">
            {skills.map((s, i) => (
              <li
                key={i}
                className="flex justify-between bg-black/20 p-2 rounded-lg border border-white/5"
              >
                <span>{s.nombre}</span>
                <span className="text-xs text-white/60">{s.efecto}</span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
