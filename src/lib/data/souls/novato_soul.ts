
import type { CharacterSoul } from "@/lib/types";

export const NovatoSoul: CharacterSoul = {
  id: "novato",
  name: "Novato",
  description: "Alma del prólogo. No puede morir en combate (ley: inmortalidad).",
  baseStats: { str: 5, dex: 5, agi: 5, int: 2, vit: 5, con: 4, luk: 3 },

  laws: [
    {
      id: "immortality",
      description: "Deja al personaje siempre con al menos 1 HP.",
      flags: { immortality: true }
    },
    {
      id: "growth",
      description: "Bono por vidaLevel: +15 a todos los atributos por nivelVida",
      flags: { growthPerLevel: { all: 15 } }
    }
  ],
  restrictions: { maxJobLevel: 10, onlyActives: true }
};
