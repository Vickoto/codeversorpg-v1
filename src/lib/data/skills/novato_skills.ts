
import type { Skill } from "@/lib/types";

export const NOVATO_SKILLS: Skill[] = [
  {
    id: "novato_golpe_debil",
    name: "Golpe Débil",
    type: "active",
    description: "Golpe confiable con daga.",
    baseDamage: { 1: 10, 2: 15, 3: 22, 4: 30, 5: 40 },
    scaling: [{ stat: "str", ratio: 1.0 }],
    hits: 1,
    levelRequired: 1
  },
  {
    id: "novato_resistencia_basica",
    name: "Resistencia Básica",
    type: "passive",
    description: "+5% CON (plana por aplicar en motor).",
    flatBonus: { con: 1 },
    levelRequired: 1
  },
  // ... (agrega las demás por nivel tal y como ya teníais)
];
