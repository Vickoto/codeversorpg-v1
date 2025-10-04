
import React, { useMemo } from "react";
import { calculateSkillDamage } from "@/lib/combat/calculateSkillDamage";
import type { Skill, Personaje } from "@/lib/types";

export default function SkillCard({ habilidad, personaje, onLearn }: { habilidad: Skill; personaje: Personaje; onLearn?: ()=>void }) {
  const skillLevel = (personaje.habilidadesAprendidas?.find(h => h.habilidadId === habilidad.id)?.nivelMaestria) || 1;
  const preview = useMemo(() => {
    if (habilidad.type !== "active") return null;
    return calculateSkillDamage(habilidad, skillLevel, personaje);
  }, [habilidad, personaje, skillLevel]);

  return (
    <div className="p-3 border rounded bg-black/30">
      <div className="flex justify-between">
        <strong>{habilidad.name}</strong>
        <span className="text-sm text-muted-foreground">Lv {skillLevel}</span>
      </div>
      <div className="text-sm text-gray-300 mt-1">{habilidad.description}</div>

      {habilidad.type === "active" && preview && (
        <div className="mt-2 text-xs">
          <div>Base (Lv): {habilidad.baseDamage?.[skillLevel] ?? 0}</div>
          <div>Escalado: {habilidad.scaling?.map(s => `${s.ratio*100}% ${s.stat}`).join(", ") || "—"}</div>
          <div className="font-bold text-green-300 mt-1">Daño estimado: {preview.total}</div>
          <div className="text-xs text-muted-foreground">Golpes: {preview.golpes.length}</div>
        </div>
      )}

      <div className="flex justify-end mt-2">
        {onLearn && <button className="p-2 bg-primary text-primary-foreground rounded" onClick={onLearn}>Aprender</button>}
      </div>
    </div>
  );
}
