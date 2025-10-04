/**
 * @fileOverview Grimorio de Habilidades del Novato (Refundado v300.0).
 * Contiene el árbol de habilidades completo del Novato, con una elección de
 * activa o pasiva en cada nivel de Job del 1 al 10.
 */

import type { Habilidad } from '@/lib/types';

// --- NIVEL 1 ---
export const GOLPE_DEBIL: Habilidad = {
    id: "novato_golpe_debil",
    nombre: "Golpe Débil",
    tipo: "Daño Físico",
    descripcion: "Ataca con la daga, causando daño bajo basado en STR.",
    objetivo: "Enemigo",
    clase: "Novato",
    nivelRequerido: 1,
    maestria: { costeMejora: [], efectosPorNivel: {} },
    escalaCon: [{ atributo: 'fuerza', modificador: 1.0 }],
};
export const INSTINTO_DEFENSIVO: Habilidad = {
    id: "novato_instinto_defensivo",
    nombre: "Instinto Defensivo",
    tipo: "Pasiva",
    descripcion: "Incrementa la Constitución en +5%.",
    objetivo: "Propio",
    clase: "Novato",
    nivelRequerido: 1,
    stats: { percents: { constitucion: [5] } },
    maestria: { costeMejora: [], efectosPorNivel: {} },
};

// --- NIVEL 2 ---
export const ESTOCADA_RAPIDA: Habilidad = {
    id: "novato_estocada_rapida",
    nombre: "Estocada Rápida",
    tipo: "Daño Físico",
    descripcion: "Una estocada veloz que escala con AGI.",
    objetivo: "Enemigo",
    clase: "Novato",
    nivelRequerido: 2,
    maestria: { costeMejora: [], efectosPorNivel: {} },
    escalaCon: [{ atributo: 'agilidad', modificador: 1.2 }],
};
export const REFLEJOS_PRINCIPIANTE: Habilidad = {
    id: "novato_reflejos",
    nombre: "Reflejos de Principiante",
    tipo: "Pasiva",
    descripcion: "Aumenta la Velocidad de Ataque un 5%.",
    objetivo: "Propio",
    clase: "Novato",
    nivelRequerido: 2,
    stats: { percents: { velocidadAtaque: [5] } },
    maestria: { costeMejora: [], efectosPorNivel: {} },
};

// --- NIVEL 3 ---
export const GOLPE_FUERTE: Habilidad = {
    id: "novato_golpe_fuerte",
    nombre: "Golpe Fuerte",
    tipo: "Daño Físico",
    descripcion: "Un ataque pesado que usa la fuerza bruta.",
    objetivo: "Enemigo",
    clase: "Novato",
    nivelRequerido: 3,
    maestria: { costeMejora: [], efectosPorNivel: {} },
    escalaCon: [{ atributo: 'fuerza', modificador: 1.5 }],
};
export const RESISTENCIA_BASICA: Habilidad = {
    id: "novato_resistencia_basica",
    nombre: "Resistencia Básica",
    tipo: "Pasiva",
    descripcion: "Reduce en 3% el daño físico recibido.",
    objetivo: "Propio",
    clase: "Novato",
    nivelRequerido: 3,
    stats: { percents: { reduccionDañoFisicoPorcentual: [3] } },
    maestria: { costeMejora: [], efectosPorNivel: {} },
};

// --- NIVEL 4 ---
export const CORTE_DIAGONAL: Habilidad = {
    id: "novato_corte_diagonal",
    nombre: "Corte Diagonal",
    tipo: "Daño Físico",
    descripcion: "Un tajo diagonal que hiere al enemigo y puede causar sangrado.",
    objetivo: "Enemigo",
    clase: "Novato",
    nivelRequerido: 4,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.3 }, { atributo: 'agilidad', modificador: 0.5 }],
    efectosSecundarios: [{ efectoId: 'sangrado', probabilidad: 0.2, duracion: 2 }],
    maestria: { costeMejora: [], efectosPorNivel: {} },
};
export const PIEL_DURA: Habilidad = {
    id: "novato_piel_dura",
    nombre: "Piel Dura",
    tipo: "Pasiva",
    descripcion: "Otorga +5% a la defensa física.",
    objetivo: "Propio",
    clase: "Novato",
    nivelRequerido: 4,
    stats: { percents: { aumentoDefensaFisicaPorcentual: [5] } },
    maestria: { costeMejora: [], efectosPorNivel: {} },
};

// --- NIVEL 5 ---
export const GOLPE_CONCENTRADO: Habilidad = {
    id: "novato_golpe_concentrado",
    nombre: "Golpe Concentrado",
    tipo: "Daño Físico",
    descripcion: "El Novato concentra su fuerza para infligir un golpe crítico.",
    objetivo: "Enemigo",
    clase: "Novato",
    nivelRequerido: 5,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.0 }],
    maestria: { costeMejora: [], efectosPorNivel: {} },
};
export const SUERTE_INOCENTE: Habilidad = {
    id: "novato_suerte_inocente",
    nombre: "Suerte Inocente",
    tipo: "Pasiva",
    descripcion: "Incrementa la probabilidad de crítico en +3%.",
    objetivo: "Propio",
    clase: "Novato",
    nivelRequerido: 5,
    stats: { flats: { probCritico: [3] } },
    maestria: { costeMejora: [], efectosPorNivel: {} },
};

// --- NIVEL 6 ---
export const EMPALAMIENTO: Habilidad = {
    id: "novato_empalamiento",
    nombre: "Empalamiento",
    tipo: "Daño Físico",
    descripcion: "Ataca con la daga intentando perforar la armadura.",
    objetivo: "Enemigo",
    clase: "Novato",
    nivelRequerido: 6,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.1 }, { atributo: 'agilidad', modificador: 0.8 }],
    maestria: { costeMejora: [], efectosPorNivel: {} },
};
export const CURIOSIDAD_MAGICA: Habilidad = {
    id: "novato_curiosidad_magica",
    nombre: "Curiosidad Mágica",
    tipo: "Pasiva",
    descripcion: "Incrementa +5% el poder mágico (preview del Mago).",
    objetivo: "Propio",
    clase: "Novato",
    nivelRequerido: 6,
    stats: { percents: { bonoDañoMagicoPorcentual: [5] } },
    maestria: { costeMejora: [], efectosPorNivel: {} },
};

// --- NIVEL 7 ---
export const GOLPE_DOBLE: Habilidad = {
    id: "novato_golpe_doble",
    nombre: "Golpe Doble",
    tipo: "Daño Físico",
    descripcion: "Dos ataques consecutivos con la daga.",
    objetivo: "Enemigo",
    clase: "Novato",
    nivelRequerido: 7,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.9 }, { atributo: 'agilidad', modificador: 0.9 }],
    maestria: { costeMejora: [], efectosPorNivel: {} },
};
export const ENDURECIDO: Habilidad = {
    id: "novato_endurecido",
    nombre: "Endurecido",
    tipo: "Pasiva",
    descripcion: "Incrementa la resistencia a efectos de control en +10%.",
    objetivo: "Propio",
    clase: "Novato",
    nivelRequerido: 7,
    stats: { flats: { resistenciaAturdimiento: [10], resistenciaParalisis: [10] } },
    maestria: { costeMejora: [], efectosPorNivel: {} },
};

// --- NIVEL 8 ---
export const PATADA_ROMPE_GUARDIA: Habilidad = {
    id: "novato_patada_rompe_guardia",
    nombre: "Patada Rompe Guardia",
    tipo: "Daño Físico",
    descripcion: "Rompe la guardia del enemigo, reduciendo su DEF temporalmente.",
    objetivo: "Enemigo",
    clase: "Novato",
    nivelRequerido: 8,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.2 }],
    efectosSecundarios: [{ tipo: "Debuff", efectoId: 'reduccionDefensa', probabilidad: 1.0, duracion: 2 }],
    maestria: { costeMejora: [], efectosPorNivel: {} },
};
export const EQUILIBRIO: Habilidad = {
    id: "novato_equilibrio",
    nombre: "Equilibrio",
    tipo: "Pasiva",
    descripcion: "Incrementa +5% la evasión.",
    objetivo: "Propio",
    clase: "Novato",
    nivelRequerido: 8,
    stats: { percents: { evasion: [5] } },
    maestria: { costeMejora: [], efectosPorNivel: {} },
};

// --- NIVEL 9 ---
export const TAJO_GIRATORIO: Habilidad = {
    id: "novato_tajo_giratorio",
    nombre: "Tajo Giratorio",
    tipo: "Daño Físico",
    descripcion: "Un tajo en área que golpea a todos los enemigos cercanos.",
    objetivo: "Todos los Enemigos",
    clase: "Novato",
    nivelRequerido: 9,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.2 }],
    maestria: { costeMejora: [], efectosPorNivel: {} },
};
export const INSTINTO_COMBATE: Habilidad = {
    id: "novato_instinto_combate",
    nombre: "Instinto de Combate",
    tipo: "Pasiva",
    descripcion: "Al inicio del combate obtiene +10% de Velocidad por 1 turno.",
    objetivo: "Propio",
    clase: "Novato",
    nivelRequerido: 9,
    maestria: { costeMejora: [], efectosPorNivel: {} },
};

// --- NIVEL 10 ---
export const FIN_DEL_PROLOGO: Habilidad = {
    id: "novato_fin_del_prologo",
    nombre: "Fin del Prólogo",
    tipo: "Daño Físico",
    descripcion: "Un último ataque simbólico que marca el fin del camino del Novato.",
    objetivo: "Enemigo",
    clase: "Novato",
    nivelRequerido: 10,
    escalaCon: [{ atributo: 'fuerza', modificador: 2.0 }],
    maestria: { costeMejora: [], efectosPorNivel: {} },
};
export const DESTINO: Habilidad = {
    id: "novato_destino",
    nombre: "Destino",
    tipo: "Pasiva",
    descripcion: "El Novato se prepara para heredar un alma real. +5 a todos los stats.",
    objetivo: "Propio",
    clase: "Novato",
    nivelRequerido: 10,
    stats: { flats: { fuerza: [5], agilidad: [5], constitucion: [5], inteligencia: [5], destreza: [5], suerte: [5] } },
    maestria: { costeMejora: [], efectosPorNivel: {} },
};

export const ALL_NOVICE_SKILLS: Habilidad[] = [
    GOLPE_DEBIL, INSTINTO_DEFENSIVO,
    ESTOCADA_RAPIDA, REFLEJOS_PRINCIPIANTE,
    GOLPE_FUERTE, RESISTENCIA_BASICA,
    CORTE_DIAGONAL, PIEL_DURA,
    GOLPE_CONCENTRADO, SUERTE_INOCENTE,
    EMPALAMIENTO, CURIOSIDAD_MAGICA,
    GOLPE_DOBLE, ENDURECIDO,
    PATADA_ROMPE_GUARDIA, EQUILIBRIO,
    TAJO_GIRATORIO, INSTINTO_COMBATE,
    FIN_DEL_PROLOGO, DESTINO,
];

export const NOVICE_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [GOLPE_DEBIL, INSTINTO_DEFENSIVO],
    2: [ESTOCADA_RAPIDA, REFLEJOS_PRINCIPIANTE],
    3: [GOLPE_FUERTE, RESISTENCIA_BASICA],
    4: [CORTE_DIAGONAL, PIEL_DURA],
    5: [GOLPE_CONCENTRADO, SUERTE_INOCENTE],
    6: [EMPALAMIENTO, CURIOSIDAD_MAGICA],
    7: [GOLPE_DOBLE, ENDURECIDO],
    8: [PATADA_ROMPE_GUARDIA, EQUILIBRIO],
    9: [TAJO_GIRATORIO, INSTINTO_COMBATE],
    10: [FIN_DEL_PROLOGO, DESTINO],
};
