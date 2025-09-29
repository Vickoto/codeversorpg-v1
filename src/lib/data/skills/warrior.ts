/**
 * @fileOverview Grimorio de Habilidades del Guerrero (Refundado v252.0 - Sinergia Manifiesta).
 * Las habilidades activas ahora son puras, y los efectos son otorgados por talentos pasivos sinérgicos.
 */

import type { Habilidad } from '@/lib/types';
import { BONO_FUERZA_PASIVA, BONO_PROB_ATURDIMIENTO, BONO_DEFENSA_FISICA_PASIVA, BONO_ENERGIA_PORCENTUAL_PASIVA, BONO_FUERZA_VITALIDAD_ULTIMATE } from './shared/passives';


// --- HABILIDADES ACTIVAS SELECCIONADAS ---

// --- Linaje de Corte Poderoso ---
export const CORTE_PODEROSO: Habilidad = {
    id: 'skill-warrior-power-cleave',
    nombre: 'Corte Poderoso',
    descripcion: 'Un ataque brutal que consume mucha energía pero inflige daño masivo a un solo objetivo.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 1,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.5 }],
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-power-cleave-pro' },
    maestria: { 
        costeMejora: [], 
        efectosPorNivel: { 
            valor: [40, 50, 65, 80, 100],
            costeEnergia: [20, 22, 24, 27, 30],
        } 
    }
};

export const CORTE_PODEROSO_PRO: Habilidad = {
    id: 'skill-warrior-power-cleave-pro',
    nombre: 'Corte Poderoso.Pro',
    descripcion: 'La técnica perfeccionada. El daño es aún mayor y tiene una probabilidad de ignorar parte de la armadura.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 1,
    evolucionDe: 'skill-warrior-power-cleave',
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-power-cleave-max' },
    escalaCon: [{ atributo: 'fuerza', modificador: 1.7 }],
    maestria: { 
        costeMejora: [], 
        efectosPorNivel: { 
            valor: [120, 140, 160, 185, 210],
            costeEnergia: [32, 35, 39, 44, 50],
        } 
    }
};

export const CORTE_PODEROSO_MAX: Habilidad = {
    id: 'skill-warrior-power-cleave-max',
    nombre: 'Corte Poderoso.Max',
    descripcion: 'La manifestación definitiva de la fuerza bruta. Un golpe que puede partir una montaña y garantiza ignorar armadura.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 1,
    evolucionDe: 'skill-warrior-power-cleave-pro',
    escalaCon: [{ atributo: 'fuerza', modificador: 2.0 }],
    maestria: { 
        costeMejora: [], 
        efectosPorNivel: { 
            valor: [230, 255, 280, 310, 340],
            costeEnergia: [55, 60, 66, 74, 82],
        } 
    }
};


// --- Linaje de Segundo Aliento ---
export const SEGUNDO_ALIENTO: Habilidad = {
    id: 'skill-warrior-second-wind',
    nombre: 'Segundo Aliento',
    descripcion: 'El guerrero recupera una pequeña cantidad de HP, una herramienta de supervivencia vital en combates largos.',
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 7,
    escalaCon: [{ atributo: 'vitalidad', modificador: 2.0 }],
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-second-wind-pro' },
    maestria: { 
        costeMejora: [], 
        efectosPorNivel: { 
            valor: [50, 65, 80, 100, 125],
            costeEnergia: [15, 17, 19, 21, 24],
        } 
    }
};

export const SEGUNDO_ALIENTO_PRO: Habilidad = {
    id: 'skill-warrior-second-wind-pro',
    nombre: 'Segundo Aliento.Pro',
    descripcion: 'La recuperación es más potente y además elimina efectos de sangrado.',
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 7,
    evolucionDe: 'skill-warrior-second-wind',
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-second-wind-max' },
    escalaCon: [{ atributo: 'vitalidad', modificador: 2.5 }],
    maestria: { 
        costeMejora: [], 
        efectosPorNivel: { 
            valor: [140, 160, 180, 205, 230],
            costeEnergia: [26, 29, 33, 37, 42],
        } 
    }
};

export const SEGUNDO_ALIENTO_MAX: Habilidad = {
    id: 'skill-warrior-second-wind-max',
    nombre: 'Segundo Aliento.Max',
    descripcion: 'Una explosión de vitalidad que recupera una gran cantidad de HP y otorga inmunidad al sangrado por 2 turnos.',
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 7,
    evolucionDe: 'skill-warrior-second-wind-pro',
    escalaCon: [{ atributo: 'vitalidad', modificador: 3.0 }],
    maestria: { 
        costeMejora: [], 
        efectosPorNivel: { 
            valor: [250, 275, 300, 330, 360],
            costeEnergia: [45, 50, 56, 63, 70],
        } 
    }
};

// --- Linaje de Golpe de Escudo ---
export const GOLPE_DE_ESCUDO: Habilidad = {
    id: 'skill-warrior-shield-bash',
    nombre: 'Golpe de Escudo',
    descripcion: 'Un ataque rápido con el escudo que inflige daño. Su verdadero potencial se desata al aprender el talento \'Impacto Contundente\'.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 3,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.5 }],
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-shield-bash-pro' },
    maestria: { 
        costeMejora: [], 
        efectosPorNivel: { 
            valor: [15, 20, 25, 30, 35],
            costeEnergia: [12, 14, 16, 18, 20],
        } 
    }
};

export const GOLPE_DE_ESCUDO_PRO: Habilidad = {
    id: 'skill-warrior-shield-bash-pro',
    nombre: 'Golpe de Escudo.Pro',
    descripcion: 'El impacto es más fuerte. Puede sinergizar con talentos para aplicar efectos devastadores.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 3,
    evolucionDe: 'skill-warrior-shield-bash',
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-shield-bash-max' },
    escalaCon: [{ atributo: 'fuerza', modificador: 0.7 }],
    maestria: { 
        costeMejora: [], 
        efectosPorNivel: { 
            valor: [40, 45, 50, 55, 60],
            costeEnergia: [18, 20, 22, 25, 28],
        } 
    }
};

export const GOLPE_DE_ESCUDO_MAX: Habilidad = {
    id: 'skill-warrior-shield-bash-max',
    nombre: 'Golpe de Escudo.Max',
    descripcion: 'Un golpe legendario que resuena con poder. Las sinergias con tus talentos pasivos pueden alterar el curso de la batalla.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 3,
    evolucionDe: 'skill-warrior-shield-bash-pro',
    escalaCon: [{ atributo: 'fuerza', modificador: 0.9 }],
    maestria: { 
        costeMejora: [], 
        efectosPorNivel: { 
            valor: [65, 70, 75, 80, 90],
            costeEnergia: [24, 27, 30, 34, 38],
        } 
    }
};


// --- Linaje de Barrido Ciclónico ---
export const BARRIDO_CICLONICO: Habilidad = {
    id: 'skill-warrior-cyclone-sweep',
    nombre: 'Barrido Ciclónico',
    descripcion: 'Un ataque giratorio que golpea a todos los enemigos adyacentes con un daño moderado.',
    tipo: 'Daño Físico',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 5,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.9 }],
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-cyclone-sweep-pro' },
    maestria: { 
        costeMejora: [], 
        efectosPorNivel: { 
            valor: [35, 45, 55, 65, 75],
            costeEnergia: [25, 28, 32, 36, 40],
        } 
    }
};

export const BARRIDO_CICLONICO_PRO: Habilidad = {
    id: 'skill-warrior-cyclone-sweep-pro',
    nombre: 'Barrido Ciclónico.Pro',
    descripcion: 'El torbellino de acero es más amplio y puede sinergizar con talentos para infligir Sangrado.',
    tipo: 'Daño Físico',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 5,
    evolucionDe: 'skill-warrior-cyclone-sweep',
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-cyclone-sweep-max' },
    escalaCon: [{ atributo: 'fuerza', modificador: 1.1 }],
    maestria: { 
        costeMejora: [], 
        efectosPorNivel: { 
            valor: [85, 95, 105, 120, 135],
            costeEnergia: [35, 39, 44, 49, 55],
        } 
    }
};

export const BARRIDO_CICLONICO_MAX: Habilidad = {
    id: 'skill-warrior-cyclone-sweep-max',
    nombre: 'Barrido Ciclónico.Max',
    descripcion: 'Te conviertes en un huracán de destrucción. El daño es masivo y las sinergias son devastadoras.',
    tipo: 'Daño Físico',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 5,
    evolucionDe: 'skill-warrior-cyclone-sweep-pro',
    escalaCon: [{ atributo: 'fuerza', modificador: 1.4 }],
    maestria: { 
        costeMejora: [], 
        efectosPorNivel: { 
            valor: [150, 165, 180, 200, 220],
            costeEnergia: [45, 50, 56, 63, 70],
        } 
    }
};


// --- ULTIMATE ---
export const SENTENCIA_DE_GUERRA: Habilidad = {
    id: 'skill-warrior-war-sentence',
    nombre: 'Sentencia de Guerra',
    descripcion: 'Un ataque devastador que deja el resultado al azar. 50% de probabilidad de infligir daño x3, 100% de probabilidad de infligir daño x2 si falla el primer intento.',
    tipo: 'Ultimate',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 7,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.8 }],
    maestria: { costeMejora: [3,4,5,6,8], efectosPorNivel: { valor: [80, 100, 125, 150, 180, 220] } }
};


// --- HABILIDADES PASIVAS SELECCIONADAS ---
export const FURIA_CONTROLADA: Habilidad = {
    id: 'skill-warrior-controlled-fury',
    nombre: 'Furia Controlada',
    descripcion: 'El pilar de tu poder. Aumenta permanentemente tu Fuerza base.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 1,
    bono: BONO_FUERZA_PASIVA,
    maestria: {
        costeMejora: [1, 1, 2, 2, 2, 3, 3, 4, 4, 5],
        efectosPorNivel: { valor: BONO_FUERZA_PASIVA.valorPorNivel },
    },
};

export const IMPACTO_CONTUNDENTE: Habilidad = {
    id: 'skill-warrior-concussive-impact',
    nombre: 'Impacto Contundente',
    descripcion: 'Tus golpes son tan brutales que pueden aturdir al enemigo. Otorga a tus habilidades una probabilidad de aturdir.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 3,
    bono: BONO_PROB_ATURDIMIENTO,
    maestria: {
        costeMejora: [1, 1, 2, 2, 3],
        efectosPorNivel: { valor: BONO_PROB_ATURDIMIENTO.valorPorNivel },
    },
};


export const PIEL_DE_HIERRO: Habilidad = {
    id: 'skill-warrior-iron-skin',
    nombre: 'Piel de Hierro',
    descripcion: 'Aumenta permanentemente tu Defensa Física base.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 5,
    bono: BONO_DEFENSA_FISICA_PASIVA,
    maestria: {
        costeMejora: [1, 1, 2, 2, 2, 3, 3, 4, 4, 5],
        efectosPorNivel: { valor: BONO_DEFENSA_FISICA_PASIVA.valorPorNivel },
    },
};

export const VIGOR_INAGOTABLE: Habilidad = {
    id: 'skill-warrior-tireless-vigor',
    nombre: 'Vigor Inagotable',
    descripcion: 'Tus reservas de energía son más profundas. Aumenta tu Energía Máxima en un porcentaje.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 7,
    bono: BONO_ENERGIA_PORCENTUAL_PASIVA,
    maestria: {
        costeMejora: [2, 3, 3, 4, 4],
        efectosPorNivel: { valor: BONO_ENERGIA_PORCENTUAL_PASIVA.valorPorNivel },
    },
};

export const CORAZON_DE_LEON: Habilidad = {
    id: 'skill-warrior-lionheart',
    nombre: 'Corazón de León',
    descripcion: 'Tu espíritu es el de un líder nato. Aumenta permanentemente tu Fuerza y Vitalidad.',
    tipo: 'Pasiva',
    esUltimate: true,
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 10,
    bono: BONO_FUERZA_VITALIDAD_ULTIMATE,
    maestria: {
        costeMejora: [3, 4, 4, 5, 6],
        efectosPorNivel: { valor: BONO_FUERZA_VITALIDAD_ULTIMATE.valorPorNivel },
    },
};

// --- LISTA COMPLETA Y ELECCIONES ---
export const ALL_WARRIOR_SKILLS: Habilidad[] = [
    CORTE_PODEROSO, CORTE_PODEROSO_PRO, CORTE_PODEROSO_MAX,
    GOLPE_DE_ESCUDO, GOLPE_DE_ESCUDO_PRO, GOLPE_DE_ESCUDO_MAX,
    BARRIDO_CICLONICO, BARRIDO_CICLONICO_PRO, BARRIDO_CICLONICO_MAX,
    SEGUNDO_ALIENTO, SEGUNDO_ALIENTO_PRO, SEGUNDO_ALIENTO_MAX,
    SENTENCIA_DE_GUERRA,
    FURIA_CONTROLADA,
    IMPACTO_CONTUNDENTE,
    PIEL_DE_HIERRO,
    VIGOR_INAGOTABLE,
    CORAZON_DE_LEON,
];

export const WARRIOR_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [CORTE_PODEROSO, FURIA_CONTROLADA],
    3: [GOLPE_DE_ESCUDO, IMPACTO_CONTUNDENTE],
    5: [BARRIDO_CICLONICO, PIEL_DE_HIERRO],
    7: [SEGUNDO_ALIENTO, VIGOR_INAGOTABLE],
    10: [SENTENCIA_DE_GUERRA, CORAZON_DE_LEON],
};
