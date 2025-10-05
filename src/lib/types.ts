// tipos compartidos básicos (ajusta las claves STR/str según vuestro proyecto)
export type AttrKey = "fuerza" | "agilidad" | "destreza" | "inteligencia" | "vitalidad" | "constitucion" | "suerte";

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

export interface CharacterSoul {
  id: string;
  name: string;
  description?: string;
  baseAttributes: Record<AttrKey, number>;
  laws?: {
    [key: string]: any;
  };
  skillsByJobLevel?: Record<string, { active: any; passive: any }>;
}

export interface Alma {
  id: string;
  nombre: string;
  descripcion: string;
  jobLevel: number;
  jobExp: number;
  jobExpToNext: number;
  jobPoints: number;
  skillsActivas: Skill[];
  skillsPasivas: Skill[];
  restriccionesEquip: string[];
}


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
  baseLevel: number;
  baseExp: number;
  baseExpToNext: number;
  puntosAtributo: number;
  atributos: Record<AttrKey, number>;
  crecimientoBase: Record<AttrKey, number>;

  almaActiva: Alma | null;
  almasPoseidas: Record<string, Alma>;

  habilidadesAprendidas?: { habilidadId: string; nivelMaestria: number }[];
  inventario?: any;
  equipo?: any;
  hp?: number;
  maxHp?: number;
};