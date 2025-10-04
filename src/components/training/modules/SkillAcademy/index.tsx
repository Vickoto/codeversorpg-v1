
import React from "react";
import SkillCard from "../SkillCard";
import type { Personaje, Skill } from "@/lib/types";

export default function SkillAcademy({ personaje, skillsLibrary, onUpdate }: { personaje: Personaje; skillsLibrary: Skill[]; onUpdate: (p:any)=>void }) {
  const learnedIds = (personaje.habilidadesAprendidas || []).map(h => h.habilidadId);

  return (
    <div className="bg-black/20 p-3 rounded-lg">
      <h3 className="font-bold text-lg mb-2">Academia de Habilidades</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {skillsLibrary.map(skill => (
          <SkillCard key={skill.id} habilidad={skill} personaje={personaje} onLearn={() => {
            // ejemplo simple: añadir la skill con masterLevel 1
            const next = { ...personaje, habilidadesAprendidas: [...(personaje.habilidadesAprendidas||[]), { habilidadId: skill.id, nivelMaestria: 1 }]};
            onUpdate(next);
          }} />
        ))}
      </div>
    </div>
  );
}
