// tipos compartidos básicos (ajusta las claves STR/str según vuestro proyecto)
export type AttrKey = "str" | "dex" | "agi" | "int" | "vit" | "con" | "luk";

export type CharacterStats = {
  // atributos primarios
  str: number;
  dex: number;
  agi: number;
  int: number;
  vit: number;
  con: number;
  luk: number;

  // stats derivados
  hp?: number;
  maxHp?: number;
  mp?: number;
  attackSpeed?: number;
  critChance?: number; // % (ej: 10 === 10%)
  critMultiplier?: number; // ej: 1.5
  [key: string]: any;
};

export type SoulLawFn = (character: Personaje, ctx?: any) => void;

export type CharacterSoul = {
  id: string;
  name: string;
  description?: string;
  baseStats: Partial<CharacterStats>;
  laws?: {
    id: string;
    description?: string;
    fn?: SoulLawFn; // opcional — el motor puede interpretar flags en lugar de ejecutar Fs
    flags?: Record<string, any>;
  }[];
  skills?: string[]; // ids
  restrictions?: { maxJobLevel?: number; onlyActives?: boolean };
};

export type SkillScaling = { stat: keyof CharacterStats; ratio: number };
export type SkillBaseDamage = Record<number, number>; // level -> base
export type Skill = {
  id: string;
  name: string;
  type: "active" | "passive" | "ultimate";
  description?: string;
  baseDamage?: SkillBaseDamage;    // para activas
  scaling?: SkillScaling[];        // escalados por stat
  hits?: number;                   // multi-hit
  dot?: { duration: number; tickInterval?: number }; // DoT
  flatBonus?: Partial<CharacterStats>;   // pasiva plana
  percentBonus?: Record<string, number>; // pasiva % (ej: { physicalDamage: 0.1 })
  levelRequired?: number;
};

export type Personaje = {
  id: string;
  nombre: string;
  vidaLevel: number; // nivel de vida global
  atributos: CharacterStats; // atributos actuales (ya con equipo/pasivas aplicadas)
  almaEquipada?: string;
  almasProgress?: Record<string, { jobLevel: number; skillsLearned: Record<string, number> }>;
  habilidadesAprendidas?: { habilidadId: string; nivelMaestria: number }[];
  inventario?: any;
  equipo?: any;
  hp?: number;
  maxHp?: number;
};
