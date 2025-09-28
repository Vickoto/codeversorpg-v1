/**
 * @fileOverview Grimorio de Habilidades del Novato (Refundado v233.0 - El Golpe Doble).
 * Se reemplaza "Danza de Acero" por "Golpe Doble", una habilidad de daño duplicado.
 */

import type { Habilidad } from '@/lib/types';

// --- HABILIDADES DEL NUEVO NOVATO ---

// 1. Chispa de Fuego (Mago - Daño Mágico/DoT)
export const CHISPA_DE_FUEGO: Habilidad = {
    id: 'skill-novice-spark',
    nombre: 'Chispa de Fuego',
    descripcion: 'Una pequeña brasa de código que inflige daño de fuego y puede causar Quemadura.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'Novato',
    nivelRequerido: 1,
    costeMana: 0, // Coste Cero por Ley del Potencial Infinito
    escalaCon: [{ atributo: 'inteligencia', modificador: 0.8 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'quemadura', probabilidad: 0.7, duracion: 2 }],
    maestria: { costeMejora: [], efectosPorNivel: { valor: [15, 20, 26, 33, 40] } }
};

// 2. Golpe de Escudo (Guerrero - Daño Físico/Control)
export const GOLPE_DE_ESCUDO: Habilidad = {
    id: 'skill-novice-shield-bash',
    nombre: 'Golpe de Escudo',
    descripcion: 'Un golpe contundente con el escudo que inflige daño y puede aturdir al enemigo.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Novato',
    nivelRequerido: 1,
    costeEnergia: 0,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.0 }],
    efectosSecundarios: [{ tipo: 'Debuff', efectoId: 'aturdimiento', probabilidad: 0.15, duracion: 1 }],
    maestria: { 
        costeMejora: [], 
        efectosPorNivel: { 
            valor: [20, 26, 33, 42, 55],
            valorEfectoSecundario: ['15%', '20%', '25%', '30%', '35%'] // Probabilidad de Aturdimiento
        } 
    }
};

// 3. Corte Rápido (Asesino/Pícaro - Daño Físico)
export const CORTE_RAPIDO: Habilidad = {
    id: 'skill-novice-quick-cut',
    nombre: 'Corte Rápido',
    descripcion: 'Un veloz corte con la daga que prioriza la velocidad sobre la fuerza bruta.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Novato',
    nivelRequerido: 3,
    costeEnergia: 0,
    escalaCon: [{ atributo: 'agilidad', modificador: 1.2 }],
    maestria: { costeMejora: [], efectosPorNivel: { valor: [25, 32, 40, 50, 65] } }
};

// 4. Luz Restauradora (Sacerdote - Curación + HoT)
export const LUZ_RESTAURADORA: Habilidad = {
    id: 'skill-novice-restoring-light',
    nombre: 'Luz Restauradora',
    descripcion: 'Envuelve a un aliado en luz, restaurando HP y aplicando Regeneración del Novato.',
    tipo: 'Curación',
    objetivo: 'Aliado',
    clase: 'Novato',
    nivelRequerido: 3,
    costeMana: 0,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.5 }],
    efectosSecundarios: [{ tipo: 'HoT', efectoId: 'regeneracionNovato', probabilidad: 1.0, duracion: 3 }],
    maestria: {
        costeMejora: [],
        efectosPorNivel: { valor: [40, 55, 75, 100, 130] },
    },
};

// 5. Égida Temporal (Mago/Tanque - Buff Activable)
export const EGIDA_TEMPORAL: Habilidad = {
    id: 'skill-novice-aegis',
    nombre: 'Égida Temporal',
    descripcion: 'Invoca un escudo arcano que absorbe una cantidad de daño. Dura 3 turnos o hasta que se rompe.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'Novato',
    nivelRequerido: 5,
    costeMana: 0,
    reutilizacionEnTurnos: 5,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.2 }, { atributo: 'vitalidad', modificador: 0.5 }],
    maestria: { costeMejora: [], efectosPorNivel: { valor: [50, 70, 95, 125, 160] } } // Valor del escudo
};

// 6. Daga Gélida (Funcional)
export const DAGA_GELIDA: Habilidad = {
    id: 'skill-novice-ice-dagger',
    nombre: 'Daga Gélida',
    descripcion: 'Un corte infundido con escarcha que inflige daño mágico y ralentiza al enemigo.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'Novato',
    nivelRequerido: 5,
    costeEnergia: 0,
    escalaCon: [{ atributo: 'inteligencia', modificador: 0.9 }],
    efectosSecundarios: [{ tipo: 'Debuff', efectoId: 'reduccionVelocidadAtaque', probabilidad: 0.9, duracion: 2, valorFijo: '-10%' }],
    maestria: { 
        costeMejora: [], 
        efectosPorNivel: { 
            valor: [22, 28, 35, 44, 55],
            valorEfectoSecundario: ['-10%', '-12%', '-15%', '-18%', '-22%'],
        } 
    }
};

// 7. Daga Envenenada (Asesino - Daño Físico/DoT)
export const DAGA_ENVENENADA: Habilidad = {
    id: 'skill-novice-poison-dagger',
    nombre: 'Daga Envenenada',
    descripcion: 'Un corte que aplica un veneno debilitante, infligiendo daño por turno.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Novato',
    nivelRequerido: 7,
    costeEnergia: 0,
    escalaCon: [{ atributo: 'destreza', modificador: 0.7 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'veneno', probabilidad: 0.8, duracion: 3 }],
    maestria: { costeMejora: [], efectosPorNivel: { valor: [15, 20, 25, 30, 35] } }
};

// 8. Manos Rápidas (Pícaro - Utilidad)
export const MANOS_RAPIDAS: Habilidad = {
    id: 'skill-novice-sleight-of-hand',
    nombre: 'Manos Rápidas',
    descripcion: 'Un intento de robar un objeto del enemigo. Su éxito no está garantizado.',
    tipo: 'Debuff', // Clasificado como Debuff para la lógica, pero es utilidad
    objetivo: 'Enemigo',
    clase: 'Novato',
    nivelRequerido: 7,
    costeEnergia: 0,
    maestria: { costeMejora: [], efectosPorNivel: { valor: ['15%','20%','25%','30%','40%'] } } // Probabilidad base de éxito
};

// 9. Golpe Doble (Guerrero/Pícaro - Daño Físico Multiplicado)
export const GOLPE_DOBLE: Habilidad = {
    id: 'skill-novice-double-strike',
    nombre: 'Golpe Doble',
    descripcion: 'Concentra toda tu fuerza en un único y devastador ataque que inflige el doble de daño. Tiene un tiempo de reutilización.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Novato',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 4,
    costeEnergia: 0,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.2 }, { atributo: 'agilidad', modificador: 0.5 }],
    maestria: { costeMejora: [], efectosPorNivel: { valor: [50, 65, 80, 100, 125] } } // Daño base antes del multiplicador
};

// 10. Esfera de Vitalidad (Híbrido - Daño Mágico)
export const ESFERA_DE_VITALIDAD: Habilidad = {
    id: 'skill-novice-vitality-orb',
    nombre: 'Esfera de Vitalidad',
    descripcion: 'Lanza una esfera de energía pura cuyo daño escala con tus Puntos de Vida máximos.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'Novato',
    nivelRequerido: 10,
    costeMana: 0,
    escalaCon: [{ atributo: 'hpMax', modificador: 0.15 }], // 15% del HP Max como daño
    maestria: { costeMejora: [], efectosPorNivel: { valor: ['15%','17%','20%','23%','27%'] } } // Mejora el modificador de HP
};

// --- LISTA COMPLETA Y ELECCIONES ---
export const ALL_NOVICE_SKILLS: Habilidad[] = [
    CHISPA_DE_FUEGO, GOLPE_DE_ESCUDO,
    CORTE_RAPIDO, LUZ_RESTAURADORA,
    EGIDA_TEMPORAL, DAGA_GELIDA,
    DAGA_ENVENENADA, MANOS_RAPIDAS,
    GOLPE_DOBLE, ESFERA_DE_VITALIDAD
];

export const NOVICE_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [CHISPA_DE_FUEGO, GOLPE_DE_ESCUDO],
    3: [CORTE_RAPIDO, LUZ_RESTAURADORA],
    5: [EGIDA_TEMPORAL, DAGA_GELIDA],
    7: [DAGA_ENVENENADA, MANOS_RAPIDAS],
    10: [GOLPE_DOBLE, ESFERA_DE_VITALIDAD],
};
