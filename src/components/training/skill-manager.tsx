"use client";
import React, { useState, useMemo } from "react";

export default function SkillManager({ personaje }: { personaje: any }) {
  const [skills, setSkills] = useState(personaje?.skills || []);

  // Calcular daño dinámico según los atributos del personaje
  const calcularDaño = (skill: any, stats: any) => {
    const base = (skill.baseDamage || 0) + (skill.nivel || 1) * 5;
    const escalar =
      stats && stats[skill.escala] ? Math.floor(stats[skill.escala] * skill.ratio) : 0;
    return base + escalar;
  };

  const categorized = useMemo(() => {
    return {
      activas: skills.filter((s: any) => s.tipo === "activa"),
      pasivas: skills.filter((s: any) => s.tipo === "pasiva"),
    };
  }, [skills]);

  return (
    <div className="space-y-6 p-2">
      {/* Habilidades Activas */}
      <section>
        <h3 className="font-semibold text-lg mb-2">Habilidades Activas</h3>
        {categorized.activas.length === 0 && (
          <p className="text-sm text-muted-foreground">No hay habilidades activas aprendidas.</p>
        )}
        {categorized.activas.map((skill, index) => (
          <div key={index} className="border rounded-lg p-3 mb-2">
            <div className="flex justify-between">
              <p className="font-semibold">{skill.nombre}</p>
              <span className="text-xs text-muted-foreground">Nivel {skill.nivel}</span>
            </div>
            <p className="text-xs text-muted-foreground italic">{skill.descripcion}</p>
            <p className="text-xs mt-1">
              Daño estimado:{" "}
              <span className="font-semibold">
                {calcularDaño(skill, personaje.stats)} pts
              </span>
            </p>
          </div>
        ))}
      </section>

      {/* Habilidades Pasivas */}
      <section>
        <h3 className="font-semibold text-lg mb-2">Habilidades Pasivas</h3>
        {categorized.pasivas.length === 0 && (
          <p className="text-sm text-muted-foreground">No hay habilidades pasivas activas.</p>
        )}
        {categorized.pasivas.map((skill, index) => (
          <div key={index} className="border rounded-lg p-3 mb-2">
            <div className="flex justify-between">
              <p className="font-semibold">{skill.nombre}</p>
              <span className="text-xs text-muted-foreground">Nivel {skill.nivel}</span>
            </div>
            <p className="text-xs text-muted-foreground italic">{skill.descripcion}</p>
            <p className="text-xs mt-1 text-green-600">
              Efecto: {skill.efecto}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}