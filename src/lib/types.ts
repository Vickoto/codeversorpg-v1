

export type Player = {
  name: string;
  level: number;
  hp: number;
  maxHp: number;
  mana: number;
  maxMana: number;
  avatarUrl: string;
  imageHint: string;
};

export type EfectoDeEstado = {
    id: 'quemadura' | 'veneno' | 'sangrado' | 'regeneracion' | 'regeneracionVital' | 'maldicion' | 'aturdimiento' | 'congelacionProfunda' | 'electrocucion' | 'cuchillaViento' | 'corrupcionArcana' | 'bonoFuerza' | 'reduccionDefensa' | 'reduccionVelocidadAtaque' | 'restauracionMana' | 'restauracionEnergia' | 'provocacion' | 'vulnerable' | 'bonoDefensa';
    nombre: string;
    descripcion: string;
    tipo: 'DoT' | 'HoT' | 'Buff' | 'Debuff';
    // Opcional: información específica para ciertos tipos de efectos
    dañoBase?: number;
    curacionBase?: number;
    bonoEstadistica?: {
        atributo: keyof Personaje['atributos'] | keyof Personaje['statsDerivadas'];
        valor: number | string; // Puede ser un número o un porcentaje
    };
    escalaCon?: {
        atributo: keyof Personaje['atributos'] | keyof Personaje['statsDerivadas'];
        modificador: number;
    }[];
};


export type Habilidad = {
    id: string;
    nombre: string;
    descripcion: string;
    evolucionDe?: string; // ID de la habilidad de la que evoluciona
    evoluciones?: {
      nivelMaestriaRequerido: number;
      siguienteHabilidadId: string;
    };
    costeEnergia?: number; 
    costeMana?: number;
    tipo: 'Daño Físico' | 'Daño Mágico' | 'Curación' | 'Buff' | 'Debuff' | 'Ultimate' | 'Pasiva' | 'active';
    esUltimate?: boolean;
    escalaCon?: {
        atributo: keyof Personaje['atributos'] | keyof Personaje['statsDerivadas'];
        modificador: number;
    }[];
    stats?: {
      flats?: Partial<Record<keyof Personaje['atributos'], (number | string)[]>>;
      percents?: Partial<Record<keyof Personaje['atributos'], (number | string)[]>>;
    };
    efectosSecundarios?: {
      tipo?: EfectoDeEstado['tipo'],
      efectoId: EfectoDeEstado['id']; // Referencia al efecto universal
      probabilidad: number; // 0 a 1
      duracion: number; // en turnos
      valorFijo?: string | number; // Para sobreescribir el valor base del efecto si es necesario
    }[];
    objetivo: 'Enemigo' | 'Propio' | 'Aliado' | 'Todos los Enemigos' | 'Todos los Aliados';
    clase: string;
    reutilizacionEnTurnos?: number; // Cooldown for Ultimates
    nivelRequerido: number; // Nivel de Job para desbloquear
    maestria?: {
      costeMejora?: number[]; // Coste en Puntos de Job para cada nivel
      efectosPorNivel?: {
        costeEnergia?: number[];
        costeMana?: number[];
        valor?: (string | number)[];
        valorEfectoSecundario?: (string | number)[];
      };
    };
};

export type HabilidadAprendida = {
  habilidadId: string;
  nivelMaestria: number;
  xpMaestria?: number;
  xpProximoNivelMaestria?: number;
};


export type BattleRewards = {
    xpGained: number;
    xpJobGained: number;
    codexGained: number;
    loot: (InventoryItem | EquipmentItem)[];
    masteryXpGains?: { skillId: string, xp: number }[];
};

export interface Enemy {
  id: string;
  name: string;
  enemyType: string;
  enemyMood: string;
  specialCharacteristics: string[];
  suggestedStrategy: string;
  hp: number;
  maxHp: number;
  avatarUrl: string;
  battleSpriteUrl: string;
  imageHint: string;
  battleRewards?: BattleRewards;
}

export type Zone = {
    id: string;
    nombre: string;
    descripcion: string;
    stepsRequired: number;
    battleBackgroundUrl: string;
    monsters: Enemy[];
    boss: Enemy;
};

export type NPC = {
    id: string;
    name: string;
    avatarUrl: string;
    imageHint: string;
};

export type ShopCategory = {
    category: string;
    subCategories: {
        [subCategoryName: string]: string[]; // Array de IDs de ítems
    };
};

export type ShopInventory = ShopCategory[];


export type BattleLogEntry = {
  id: string;
  message: string;
};

export type EquipmentItem = {
  id: string;
  nombre: string;
  stats: Record<string, string>;
  type: 'cabeza' | 'pecho' | 'piernas' | 'pies' | 'arma' | 'escudo' | 'hombros' | 'guantes' | 'capa' | 'amuleto' | 'anillo' | 'aretes' | 'armaDosManos' | 'codex';
  class: 'novice' | 'warrior' | 'mage' | 'priest' | 'ranger' | 'assassin' | 'shaman' | 'any';
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  precioCompra: number;
  precioVenta: number;
  icon?: string;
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
        tipo: 'curacion' | 'restaurarMana' | 'restaurarEnergia';
        valor: number;
    };
    objetivo?: 'Propio' | 'Aliado';
};

export type BattleResult = {
    result: 'win' | 'lose';
    rewards: BattleRewards;
    oldState: Personaje;
    newState: Personaje;
};

export type Bonus = {
  stat: string;
  value: string;
  icon: React.ReactNode;
};


export type JobProgression = {
  jobId: string; // e.g., 'novice', 'warrior'
  nombreJob: string; // 'Novato', 'Guerrero'
  nivelJob: number;
  xpJob: number;
  xpSiguienteNivelJob: number;
  puntosJob: number; // Puntos para mejorar habilidades
};

export type AttributeBuildPreset = {
  nombre: string; // "Build de Agilidad", "Tanque Equilibrado"
  puntos: Personaje['atributos'];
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

export type LawFn = (character: any, context: { stage?: string, payload?: any }) => void;

export type CharacterSoul = {
  id: string;
  name: string;
  description: string;
  baseAttributes: Partial<Record<keyof Personaje['atributos'], number>>;
  laws?: {
    [key: string]: any;
  };
  skillsByJobLevel?: Record<string, { active: any; passive: any }>;
};


export type Personaje = {
  userId: string;
  nombre: string;
  apodo: string;
  raza: string;
  clase: string; // Clase principal o rol
  nivel: number;
  xp: number;
  xpSiguienteNivel: number;
  puntosDisponibles: number; // Puntos para atributos
  codex: number;
  job: JobProgression; // Módulo de progresión de la clase activa
  atributos: {
    fuerza: number;
    agilidad: number;
    destreza: number;
    inteligencia: number;
    vitalidad: number;
    constitucion: number;
    suerte: number;
  };
  statsDerivadas: {
    hpActual: number;
    hpMax: number;
    escudo: number;
    ppActual: number; // Puntos de Poder (genérico, podría eliminarse)
    ppMax: number;
    energiaActual: number;
    energiaMax: number;
    manaActual: number;
    manaMax: number;
    ataqueFisicoMin: number;
    ataqueFisicoMax: number;
    ataqueMagicoMin: number;
    ataqueMagicoMax: number;
    defensaFisica: number;
    defensaMagica: number;
    precision: number;
    evasion: number;
    velocidadAtaque: number;
    probCritico: number;
    dañoCritico: number; // Porcentaje, ej: 150
    pasos: number;
    // --- Resistencias a Estados ---
    resistenciaVeneno: number;
    resistenciaParalisis: number;
    resistenciaPetrificacion: number;
    resistenciaSangrado: number;
    resistenciaQuemadura: number;
    resistenciaSilencio: number;
    resistenciaCeguera: number;
    resistenciaConfusion: number;
    resistenciaSueño: number;
    resistenciaMaldicion: number;
    resistenciaAturdimiento: number; 
    // --- Acumuladores de Bonos Pasivos ---
    bonoDañoFisicoPorcentual: number;
    bonoDañoMagicoPorcentual: number;
    bonoCuracionPorcentual: number;
    bonoEscudoPorcentual: number;
    reduccionCostoManaPorcentual: number;
    reduccionCostoEnergiaPorcentual: number;
    aumentoHpPorcentual: number;
    aumentoManaPorcentual: number;
    aumentoEnergiaPorcentual: number;
    aumentoDefensaFisicaPorcentual: number;
    aumentoDefensaMagicaPorcentual: number;
    reduccionDañoFisicoPorcentual: number;
    probAturdimientoBono: number; 
    // --- Poder de Efectos Sobre el Tiempo (DoTs y HoTs) ---
    dañoQuemaduraPorTurno: number;
    dañoVenenoPorTurno: number;
    dañoSangradoPorTurno: number;
    dañoCorrupcionArcanaPorTurno: number;
    dañoMaldicionNecroticaPorTurno: number;
    dañoCongelacionProfundaPorTurno: number;
    dañoElectrocuciónPorTurno: number;
    dañoDescomposicionAcidaPorTurno: number;
    dañoPlagaDeLangostasPorTurno: number;
    drenadoTormentoPsiquicoPorTurno: number;
    dañoCuchillaVientoPorTurno: number;
    dañoFamiliarArcanoPorTurno: number;
    curacionRegeneracionVitalPorTurno: number;
    restauracionManaPorTurno: number;
    restauracionEnergiaPorTurno: number;
    escudoDeLuzPorTurno: number;

    // --- Buffs y Debuffs Potenciales ---
    bonoFuerzaBuff: number;
    reduccionDefensaDebuff: number;
    reduccionVelocidadAtaqueDebuff: number;
    probTotalAturdimientoGolpeEscudo: number;
  };
  equipo: {
    cabeza: EquipmentItem | null;
    hombros: EquipmentItem | null;
    pecho: EquipmentItem | null;
    guantes: EquipmentItem | null;
    piernas: EquipmentItem | null;
    pies: EquipmentItem | null;
    arma: EquipmentItem | null;
    escudo: EquipmentItem | null;
    armaDosManos: EquipmentItem | null;
    amuleto: EquipmentItem | null;
    anillo1: EquipmentItem | null;
    capa: EquipmentItem | null;
    aretes: EquipmentItem | null;
    codex: EquipmentItem | null;
  };
  inventario: {
    consumibles: InventoryItem[];
    materiales: InventoryItem[];
    objetosClave: InventoryItem[];
    equipamiento: EquipmentItem[];
    otro: EquipmentItem[];
  };
  habilidadesAprendidas: HabilidadAprendida[]; // Array de todas las habilidades aprendidas
  ultimateActivaEquipada: HabilidadAprendida | null;
  ultimatePasivaEquipada: HabilidadAprendida | null;
  habilidadesPasivasEquipadas: HabilidadAprendida[]; // Array de habilidades pasivas normales equipadas
  logros: string[]; // Array de IDs de logros y medallas
  buildsGuardadas: {
    [claseId: string]: AttributeBuildPreset;
  };
  avatarUrl: string;
  battleSpriteUrl: string;
  bannerUrl: string;
  imageHint: string;
  haRecibidoEquipoNovato: boolean;
  haRecibidoPaqueteNovato: boolean;
  haVistoIntro: boolean;
  haVistoGuiaHub: boolean;
};

export type RecalculatedStats = {
    stats: Personaje['statsDerivadas'];
    breakdown: Record<keyof Personaje['statsDerivadas'], StatBreakdown>;
    totalAttributes: Record<keyof Personaje['atributos'], number>;
    bonuses: Record<string, number>; // Objeto genérico para bonos de equipo
};


// Se añade el tipo Medalla para la progresión
export type Medalla = {
    id: string;
    nombre: string;
    descripcion: string;
    zonaDesbloqueada: string;
};

export type DamageType = 'damage-min' | 'damage-max' | 'damage-crit' | 'heal' | 'heal-crit' | 'miss';
