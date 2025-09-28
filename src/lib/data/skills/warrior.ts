/**
 * @fileOverview Grimorio de Habilidades del Guerrero (Refundado v1.0).
 * Contiene el nuevo árbol de habilidades del Guerrero, forjado bajo la
 * directiva del Arquitecto.
 */

import type { Habilidad } from '@/lib/types';

// --- NIVEL 1 ---
export const CORTE_PODEROSO: Habilidad = {
    id: 'skill-warrior-power-cleave',
    nombre: 'Corte Poderoso',
    descripcion: 'Un ataque brutal que consume mucha energía pero inflige daño masivo a un solo objetivo.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 1,
    costeEnergia: 20,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.5 }],
    maestria: { costeMejora: [1,2,2,3,3], efectosPorNivel: { valor: [40, 50, 65, 80, 100, 120] } }
};

export const SEGUNDO_ALIENTO: Habilidad = {
    id: 'skill-warrior-second-wind',
    nombre: 'Segundo Aliento',
    descripcion: 'El guerrero recupera una pequeña cantidad de HP, una herramienta de supervivencia vital en combates largos.',
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 1,
    costeEnergia: 15,
    escalaCon: [{ atributo: 'vitalidad', modificador: 2.0 }],
    maestria: { costeMejora: [1,1,2,2,3], efectosPorNivel: { valor: [50, 65, 80, 100, 125, 150] } }
};

// --- NIVEL 3 ---
export const GOLPE_DE_ESCUDO: Habilidad = {
    id: 'skill-warrior-shield-bash',
    nombre: 'Golpe de Escudo',
    descripcion: 'Un ataque rápido con el escudo que inflige poco daño pero tiene una alta probabilidad de aturdir al enemigo por 1 turno.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 3,
    costeEnergia: 12,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.5 }],
    efectosSecundarios: [{ tipo: 'Debuff', efectoId: 'aturdimiento', probabilidad: 0.75, duracion: 1 }],
    maestria: { costeMejora: [1,2,2,3,3], efectosPorNivel: { valor: [15, 20, 25, 30, 35, 40] } }
};

export const GRITO_DE_GUERRA: Habilidad = {
    id: 'skill-warrior-war-cry',
    nombre: 'Grito de Guerra',
    descripcion: 'Un rugido que inspira coraje, otorgando un bono de Fuerza durante 3 turnos.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 3,
    costeEnergia: 10,
    reutilizacionEnTurnos: 5,
    maestria: { costeMejora: [2,2,3,3,4], efectosPorNivel: { valor: ['10%', '12%', '15%', '18%', '22%', '25%'] } }
};

// --- NIVEL 5 ---
export const BARRIDO_CICLONICO: Habilidad = {
    id: 'skill-warrior-cyclone-sweep',
    nombre: 'Barrido Ciclónico',
    descripcion: 'Un ataque giratorio que golpea a todos los enemigos adyacentes con un daño moderado.',
    tipo: 'Daño Físico',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 5,
    costeEnergia: 25,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.9 }],
    maestria: { costeMejora: [2,3,3,4,4], efectosPorNivel: { valor: [35, 45, 55, 65, 75, 90] } }
};

export const BALUARTE_INAMOVIBLE: Habilidad = {
    id: 'skill-warrior-bulwark',
    nombre: 'Baluarte Inamovible',
    descripcion: 'Te concentras en tu defensa, creando un escudo temporal que absorbe daño basado en tu vitalidad.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 5,
    reutilizacionEnTurnos: 6,
    costeEnergia: 15,
    escalaCon: [{ atributo: 'vitalidad', modificador: 2.5 }],
    maestria: { costeMejora: [2,3,3,4,4], efectosPorNivel: { valor: [80, 110, 145, 185, 230, 280] } }
};

// --- NIVEL 7 ---
export const GOLPE_RESONANTE: Habilidad = {
    id: 'skill-warrior-resonant-strike',
    nombre: 'Golpe Resonante',
    descripcion: 'Un ataque que canaliza tu propia fuerza vital, infligiendo daño adicional basado en tus Puntos de Vida máximos.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 7,
    costeEnergia: 18,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.8 }, { atributo: 'hpMax', modificador: 0.1 }], // 10% del HP Max como daño extra
    maestria: { costeMejora: [2,3,4,4,5], efectosPorNivel: { valor: [30, 40, 50, 60, 70, 85] } }
};

export const REUNIR_FUERZAS: Habilidad = {
    id: 'skill-warrior-gather-strength',
    nombre: 'Reunir Fuerzas',
    descripcion: 'El guerrero se toma un turno para recuperar una cantidad significativa de Energía.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 7,
    reutilizacionEnTurnos: 4,
    maestria: { costeMejora: [1,1,2,2,2], efectosPorNivel: { valor: ['30%', '35%', '40%', '45%', '50%', '60%'] } } // % de Energía recuperada
};

// --- NIVEL 10 (ULTIMATE) ---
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

// --- HABILIDADES ADICIONALES (Para completar las 11) ---
export const CARGA_TEMERARIA: Habilidad = {
    id: 'skill-warrior-reckless-charge',
    nombre: 'Carga Temeraria',
    descripcion: 'Te lanzas contra el enemigo, infligiendo daño y con una pequeña probabilidad de aturdirlo.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 2,
    costeEnergia: 15,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.2 }],
    efectosSecundarios: [{ tipo: 'Debuff', efectoId: 'aturdimiento', probabilidad: 0.25, duracion: 1 }],
    maestria: { costeMejora: [1,2,2,3,3], efectosPorNivel: { valor: [30, 40, 50, 60, 75, 90] } }
};

export const GOLPE_ROMPE_ESCUDOS: Habilidad = {
    id: 'skill-warrior-shield-breaker',
    nombre: 'Golpe Rompe-Escudos',
    descripcion: 'Un impacto contundente que inflige daño moderado y garantiza la aplicación de "Defensa Reducida".',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 4,
    costeEnergia: 18,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.0 }],
    efectosSecundarios: [{ tipo: 'Debuff', efectoId: 'reduccionDefensa', probabilidad: 1.0, duracion: 3, valorFijo: '-15%' }],
    maestria: { costeMejora: [2,2,3,3,4], efectosPorNivel: { valor: [25, 30, 35, 40, 45, 50] } }
};

// --- LISTA COMPLETA Y ELECCIONES ---
export const ALL_WARRIOR_SKILLS: Habilidad[] = [
    CORTE_PODEROSO, SEGUNDO_ALIENTO,
    CARGA_TEMERARIA,
    GRITO_DE_GUERRA, GOLPE_DE_ESCUDO,
    GOLPE_ROMPE_ESCUDOS,
    BARRIDO_CICLONICO, BALUARTE_INAMOVIBLE,
    GOLPE_RESONANTE, REUNIR_FUERZAS,
    SENTENCIA_DE_GUERRA,
];

export const WARRIOR_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [CORTE_PODEROSO, SEGUNDO_ALIENTO],
    3: [GOLPE_DE_ESCUDO, GRITO_DE_GUERRA],
    5: [BARRIDO_CICLONICO, BALUARTE_INAMOVIBLE],
    7: [GOLPE_RESONANTE, REUNIR_FUERZAS],
    10: [SENTENCIA_DE_GUERRA], // Solo hay una Ultimate por ahora
};
