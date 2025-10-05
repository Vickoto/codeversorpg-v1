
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
  [key: string]: any;
};

export type Bonus = {
    stat: string;
    value: string | number;
    icon: React.ReactNode;
};

export type Habilidad = {
    id: string;
    nombre: string;
    descripcion: string;
    tipo: 'Daño Físico' | 'Daño Mágico' | 'Curación' | 'Buff' | 'Debuff' | 'Pasiva' | 'Ultimate';
    objetivo: 'Enemigo' | 'Aliado' | 'Propio' | 'Todos los Enemigos' | 'Todos los Aliados';
    clase: 'Novato' | 'Guerrero' | 'Mago' | 'Sacerdote' | 'Guardabosques' | 'Asesino' | 'any';
    nivelRequerido: number;
    costeMana?: number;
    costeEnergia?: number;
    reutilizacionEnTurnos?: number;
    escalaCon?: { atributo: keyof Personaje['atributos'] | keyof Personaje['statsDerivadas'], modificador: number }[];
    efectosSecundarios?: {
        efectoId: string;
        probabilidad: number;
        duracion: number;
        valorFijo?: string;
        tipo?: 'DoT' | 'HoT' | 'Debuff';
    }[];
    maestria: {
        costeMejora: number[];
        efectosPorNivel: {
            valor?: (number | string)[];
            costeMana?: number[];
            costeEnergia?: number[];
            valorEfectoSecundario?: string[];
        };
    };
    esUltimate?: boolean;
    evoluciones?: {
        nivelMaestriaRequerido: number;
        siguienteHabilidadId: string;
    };
    evolucionDe?: string;
    bono?: {
        tipo: keyof Personaje['statsDerivadas'] | keyof Personaje['atributos'];
        valorPorNivel: (number | string)[];
    };
    stats?: {
        flats?: Partial<Record<keyof Personaje['atributos'] | keyof Personaje['statsDerivadas'], number[]>>;
        percents?: Partial<Record<keyof Personaje['atributos'] | keyof Personaje['statsDerivadas'], number[]>>;
    };
};

export type StatBreakdown = {
    base: number;
    equipo: number;
    pasivas: {
        flats: number;
        percents: number;
    };
    bonoNivel: number;
    total: number;
};

export type RecalculatedStats = {
    stats: Personaje['statsDerivadas'];
    totalAttributes: Record<keyof Personaje['atributos'], number>;
    breakdown: Record<keyof (Personaje['atributos'] & Personaje['statsDerivadas']), StatBreakdown>;
};

export type Enemy = {
    id: string;
    name: string;
    hp: number;
    maxHp: number;
    avatarUrl: string;
    battleSpriteUrl?: string;
    imageHint: string;
    enemyType: 'Bestia' | 'Jefe de Zona' | 'Error de Código' | 'Constructo de Prueba' | 'Elemental' | 'Jefe de Capítulo';
    enemyMood: string;
    specialCharacteristics: string[];
    suggestedStrategy: string;
    battleRewards: BattleRewards;
};

export type BattleLogEntry = {
    id: string;
    message: string;
};

export type DamageType = 'damage-min' | 'damage-max' | 'damage-crit' | 'heal' | 'heal-crit' | 'miss';

export type HabilidadAprendida = {
    habilidadId: string;
    nivelMaestria: number;
};

export type EquipmentItem = {
    id: string;
    nombre: string;
    stats: Record<string, string | number>;
    type: 'cabeza' | 'pecho' | 'piernas' | 'pies' | 'arma' | 'escudo' | 'amuleto' | 'anillo' | 'capa' | 'hombros' | 'guantes' | 'aretes' | 'armaDosManos' | 'anillo1' | 'codex';
    class: 'novice' | 'warrior' | 'mage' | 'priest' | 'ranger' | 'assassin' | 'any';
    rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
    precioCompra: number;
    precioVenta: number;
    cantidad?: number;
};

export type InventoryItem = {
    id: string;
    nombre: string;
    descripcion: string;
    cantidad: number;
    precioCompra: number;
    precioVenta: number;
    efecto?: {
        tipo: 'curacion' | 'restaurarMana';
        valor: number;
    };
    objetivo?: 'Aliado' | 'Propio';
};

export type AttributeBuildPreset = {
    nombre: string;
    puntos: Record<keyof Personaje['atributos'], number>;
};

export type Zone = {
    id: string;
    nombre: string;
    descripcion: string;
    stepsRequired: number;
    monsters: Enemy[];
    boss: Enemy;
    battleBackgroundUrl?: string;
};

export type BattleRewards = {
    xpGained: number;
    xpJobGained: number;
    codexGained: number;
    loot: (InventoryItem | EquipmentItem)[];
    masteryXpGains?: { skillId: string; xp: number }[];
};

export type BattleResult = {
    result: 'win' | 'lose';
    rewards: BattleRewards;
    oldState: Personaje;
    newState: Personaje;
};

export type ShopCategory = {
    category: string;
    subCategories: Record<string, string[]>;
};
export type ShopInventory = ShopCategory[];

export type NPC = {
    id: string;
    name: string;
    avatarUrl: string;
    imageHint: string;
};
