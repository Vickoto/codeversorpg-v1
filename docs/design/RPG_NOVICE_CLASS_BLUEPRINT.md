# Papiro de Diseño: El Alma del Novato (Refundado)

Arquitecto, este es el grimorio que consolida la nueva visión para la clase Novato, forjada a partir de la sabiduría combinada de nuestra Forja y una inteligencia externa. Este documento es la única fuente de verdad para la implementación del héroe del prólogo.

---

## 1. El Concepto del Alma (`CharacterSoul`)

Toda clase se define por su "Alma", un plano canónico que encapsula su esencia.

```typescript
// src/lib/types.ts
export type AttrKey = "fuerza" | "agilidad" | "destreza" | "inteligencia" | "vitalidad" | "constitucion" | "suerte";

export type CharacterSoul = {
  id: string;
  name: string;
  description?: string;
  baseAttributes: Record<AttrKey, number>;
  baseStats: { hpBase:number; mpBase:number; atkBase:number; defBase:number; atkSpeed?:number; critChance?:number };
  laws?: { id:string; description?:string; fn: LawFn }[];
  restrictions?: { maxJobLevel?: number; allowPassives?: boolean };
};

export type LawFn = (character: any, context: { stage?: string, payload?: any }) => void;
```

## 2. El Alma del Novato (`novato_soul.ts`)

Este es el plano completo y definitivo para el Alma del Novato.

```typescript
// src/lib/data/souls/novato_soul.ts
import { CharacterSoul } from "@/lib/types";

export const NovatoSoul: CharacterSoul = {
  id: "novato",
  name: "Novato",
  description: "Un aprendiz que inicia su viaje. No muere, solo aprende.",

  baseAttributes: {
    fuerza: 3,
    agilidad: 3,
    constitucion: 3,
    inteligencia: 2,
    destreza: 2, // Mapeado desde WIS
    suerte: 1,
    vitalidad: 5, // Añadido para consistencia
  },

  laws: {
    immortality: true, // Siempre queda a 1 HP
    growthPerLevel: {
      fuerza: 15,
      agilidad: 15,
      constitucion: 15,
      inteligencia: 15,
      destreza: 15,
      suerte: 15,
      vitalidad: 15,
    },
    onlyActives: true,
    noUltimates: true,
    transitionOnJobChange: true,
  },

  skillsByJobLevel: {
    1: {
      active: {
        id: "novato_golpe_debil",
        name: "Golpe Débil",
        type: "active",
        description: "Ataca con la daga, causando daño bajo basado en STR.",
        scaling: { STR: 1.0 },
      },
      passive: {
        id: "novato_instinto_defensivo",
        name: "Instinto Defensivo",
        type: "passive",
        description: "Incrementa la Constitución en +5%.",
        modifiers: { CON: { percent: 0.05 } },
      },
    },
    2: {
      active: {
        id: "novato_estocada_rapida",
        name: "Estocada Rápida",
        type: "active",
        description: "Una estocada veloz que escala con AGI.",
        scaling: { AGI: 1.2 },
      },
      passive: {
        id: "novato_reflejos",
        name: "Reflejos de Principiante",
        type: "passive",
        description: "Aumenta la Velocidad de Ataque un 5%.",
        modifiers: { attackSpeed: { percent: 0.05 } },
      },
    },
    3: {
      active: {
        id: "novato_golpe_fuerte",
        name: "Golpe Fuerte",
        type: "active",
        description: "Un ataque pesado que usa la fuerza bruta.",
        scaling: { STR: 1.5 },
      },
      passive: {
        id: "novato_resistencia_basica",
        name: "Resistencia Básica",
        type: "passive",
        description: "Reduce en 3% el daño recibido.",
        modifiers: { damageTaken: { percent: -0.03 } },
      },
    },
    4: {
      active: {
        id: "novato_corte_diagonal",
        name: "Corte Diagonal",
        type: "active",
        description: "Un tajo diagonal que hiere al enemigo y puede causar sangrado.",
        scaling: { STR: 1.3, AGI: 0.5 },
        effects: [{ type: "bleed", chance: 0.2, duration: 2 }],
      },
      passive: {
        id: "novato_piel_dura",
        name: "Piel Dura",
        type: "passive",
        description: "Otorga +5% a la defensa física.",
        modifiers: { physicalDefense: { percent: 0.05 } },
      },
    },
    5: {
      active: {
        id: "novato_golpe_concentrado",
        name: "Golpe Concentrado",
        type: "active",
        description: "El Novato concentra su fuerza para infligir un golpe crítico.",
        scaling: { STR: 1.0 },
        effects: [{ type: "critBoost", chance: 0.25, multiplier: 1.5 }],
      },
      passive: {
        id: "novato_suerte_inocente",
        name: "Suerte Inocente",
        type: "passive",
        description: "Incrementa la probabilidad de crítico en +3%.",
        modifiers: { critChance: { flat: 0.03 } },
      },
    },
    6: {
      active: {
        id: "novato_empalamiento",
        name: "Empalamiento",
        type: "active",
        description: "Ataca con la daga intentando perforar la armadura.",
        scaling: { STR: 1.1, AGI: 0.8 },
        effects: [{ type: "armorPenetration", value: 0.15 }],
      },
      passive: {
        id: "novato_curiosidad_magica",
        name: "Curiosidad Mágica",
        type: "passive",
        description: "Incrementa +5% el poder mágico (preview del Mago).",
        modifiers: { magicPower: { percent: 0.05 } },
      },
    },
    7: {
      active: {
        id: "novato_golpe_doble",
        name: "Golpe Doble",
        type: "active",
        description: "Dos ataques consecutivos con la daga.",
        scaling: { STR: 0.9, AGI: 0.9 },
        multiHit: 2,
      },
      passive: {
        id: "novato_endurecido",
        name: "Endurecido",
        type: "passive",
        description: "Incrementa la resistencia a efectos de control en +10%.",
        modifiers: { ccResistance: { flat: 0.1 } },
      },
    },
    8: {
      active: {
        id: "novato_patada_rompe_guardia",
        name: "Patada Rompe Guardia",
        type: "active",
        description: "Rompe la guardia del enemigo, reduciendo su DEF temporalmente.",
        scaling: { STR: 1.2 },
        effects: [{ type: "debuff", target: "enemy", stat: "DEF", percent: -0.1, duration: 2 }],
      },
      passive: {
        id: "novato_equilibrio",
        name: "Equilibrio",
        type: "passive",
        description: "Incrementa +5% la evasión.",
        modifiers: { evasion: { percent: 0.05 } },
      },
    },
    9: {
      active: {
        id: "novato_tajo_giratorio",
        name: "Tajo Giratorio",
        type: "active",
        description: "Un tajo en área que golpea a todos los enemigos cercanos.",
        scaling: { STR: 1.2 },
        area: "allEnemies",
      },
      passive: {
        id: "novato_instinto_combate",
        name: "Instinto de Combate",
        type: "passive",
        description: "Al inicio del combate obtiene +10% de Velocidad por 1 turno.",
        triggers: [{ on: "battleStart", modifiers: { speed: { percent: 0.1, duration: 1 } } }],
      },
    },
    10: {
      active: {
        id: "novato_fin_del_prologo",
        name: "Fin del Prólogo",
        type: "active",
        description: "Un último ataque simbólico que marca el fin del camino del Novato.",
        scaling: { STR: 2.0 },
      },
      passive: {
        id: "novato_destino",
        name: "Destino",
        type: "passive",
        description: "El Novato se prepara para heredar un alma real. +5 a todos los stats.",
        modifiers: {
          STR: { flat: 5 },
          AGI: { flat: 5 },
          CON: { flat: 5 },
          INT: { flat: 5 },
          WIS: { flat: 5 },
          LCK: { flat: 5 },
        },
      },
    },
  },
};
```
  </change>
  <change>
    <file>src/lib/data/souls/novato_soul.ts</file>
    <content><![CDATA[/**
 * @fileOverview Plano del Alma del Novato.
 * Contiene la definición canónica del Alma del Novato, sus estadísticas base,
 * sus leyes especiales y su árbol de habilidades completo.
 */

import { CharacterSoul } from "@/lib/types";

export const NovatoSoul: CharacterSoul = {
  id: "novato",
  name: "Novato",
  description: "Un aprendiz que inicia su viaje. No muere, solo aprende.",

  baseAttributes: {
    fuerza: 3,
    agilidad: 3,
    constitucion: 3,
    inteligencia: 2,
    destreza: 2,
    suerte: 1,
    vitalidad: 5,
  },

  laws: {
    immortality: true,
    growthPerLevel: {
      fuerza: 15,
      agilidad: 15,
      constitucion: 15,
      inteligencia: 15,
      destreza: 15,
      suerte: 15,
      vitalidad: 15,
    },
    onlyActives: true,
    noUltimates: true,
    transitionOnJobChange: true,
  },

  skillsByJobLevel: {
    1: {
      active: {
        id: "novato_golpe_debil",
        name: "Golpe Débil",
        type: "active",
        description: "Ataca con la daga, causando daño bajo basado en STR.",
        scaling: { STR: 1.0 },
      },
      passive: {
        id: "novato_instinto_defensivo",
        name: "Instinto Defensivo",
        type: "passive",
        description: "Incrementa la Constitución en +5%.",
        modifiers: { CON: { percent: 0.05 } },
      },
    },
    2: {
      active: {
        id: "novato_estocada_rapida",
        name: "Estocada Rápida",
        type: "active",
        description: "Una estocada veloz que escala con AGI.",
        scaling: { AGI: 1.2 },
      },
      passive: {
        id: "novato_reflejos",
        name: "Reflejos de Principiante",
        type: "passive",
        description: "Aumenta la Velocidad de Ataque un 5%.",
        modifiers: { attackSpeed: { percent: 0.05 } },
      },
    },
    3: {
      active: {
        id: "novato_golpe_fuerte",
        name: "Golpe Fuerte",
        type: "active",
        description: "Un ataque pesado que usa la fuerza bruta.",
        scaling: { STR: 1.5 },
      },
      passive: {
        id: "novato_resistencia_basica",
        name: "Resistencia Básica",
        type: "passive",
        description: "Reduce en 3% el daño recibido.",
        modifiers: { damageTaken: { percent: -0.03 } },
      },
    },
    4: {
      active: {
        id: "novato_corte_diagonal",
        name: "Corte Diagonal",
        type: "active",
        description: "Un tajo diagonal que hiere al enemigo y puede causar sangrado.",
        scaling: { STR: 1.3, AGI: 0.5 },
        effects: [{ type: "bleed", chance: 0.2, duration: 2 }],
      },
      passive: {
        id: "novato_piel_dura",
        name: "Piel Dura",
        type: "passive",
        description: "Otorga +5% a la defensa física.",
        modifiers: { physicalDefense: { percent: 0.05 } },
      },
    },
    5: {
      active: {
        id: "novato_golpe_concentrado",
        name: "Golpe Concentrado",
        type: "active",
        description: "El Novato concentra su fuerza para infligir un golpe crítico.",
        scaling: { STR: 1.0 },
        effects: [{ type: "critBoost", chance: 0.25, multiplier: 1.5 }],
      },
      passive: {
        id: "novato_suerte_inocente",
        name: "Suerte Inocente",
        type: "passive",
        description: "Incrementa la probabilidad de crítico en +3%.",
        modifiers: { critChance: { flat: 0.03 } },
      },
    },
    6: {
      active: {
        id: "novato_empalamiento",
        name: "Empalamiento",
        type: "active",
        description: "Ataca con la daga intentando perforar la armadura.",
        scaling: { STR: 1.1, AGI: 0.8 },
        effects: [{ type: "armorPenetration", value: 0.15 }],
      },
      passive: {
        id: "novato_curiosidad_magica",
        name: "Curiosidad Mágica",
        type: "passive",
        description: "Incrementa +5% el poder mágico (preview del Mago).",
        modifiers: { magicPower: { percent: 0.05 } },
      },
    },
    7: {
      active: {
        id: "novato_golpe_doble",
        name: "Golpe Doble",
        type: "active",
        description: "Dos ataques consecutivos con la daga.",
        scaling: { STR: 0.9, AGI: 0.9 },
        multiHit: 2,
      },
      passive: {
        id: "novato_endurecido",
        name: "Endurecido",
        type: "passive",
        description: "Incrementa la resistencia a efectos de control en +10%.",
        modifiers: { ccResistance: { flat: 0.1 } },
      },
    },
    8: {
      active: {
        id: "novato_patada_rompe_guardia",
        name: "Patada Rompe Guardia",
        type: "active",
        description: "Rompe la guardia del enemigo, reduciendo su DEF temporalmente.",
        scaling: { STR: 1.2 },
        effects: [{ type: "debuff", target: "enemy", stat: "DEF", percent: -0.1, duration: 2 }],
      },
      passive: {
        id: "novato_equilibrio",
        name: "Equilibrio",
        type: "passive",
        description: "Incrementa +5% la evasión.",
        modifiers: { evasion: { percent: 0.05 } },
      },
    },
    9: {
      active: {
        id: "novato_tajo_giratorio",
        name: "Tajo Giratorio",
        type: "active",
        description: "Un tajo en área que golpea a todos los enemigos cercanos.",
        scaling: { STR: 1.2 },
        area: "allEnemies",
      },
      passive: {
        id: "novato_instinto_combate",
        name: "Instinto de Combate",
        type: "passive",
        description: "Al inicio del combate obtiene +10% de Velocidad por 1 turno.",
        triggers: [{ on: "battleStart", modifiers: { speed: { percent: 0.1, duration: 1 } } }],
      },
    },
    10: {
      active: {
        id: "novato_fin_del_prologo",
        name: "Fin del Prólogo",
        type: "active",
        description: "Un último ataque simbólico que marca el fin del camino del Novato.",
        scaling: { STR: 2.0 },
      },
      passive: {
        id: "novato_destino",
        name: "Destino",
        type: "passive",
        description: "El Novato se prepara para heredar un alma real. +5 a todos los stats.",
        modifiers: {
          STR: { flat: 5 },
          AGI: { flat: 5 },
          CON: { flat: 5 },
          INT: { flat: 5 },
          WIS: { flat: 5 },
          LCK: { flat: 5 },
        },
      },
    },
  },
};
