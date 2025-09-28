/**
 * @fileOverview Grimorio de Habilidades del Novato (Refundado v13.0).
 * Se añade el efecto secundario de Regeneración (HoT) a la habilidad `Luz Restauradora`.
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

// 4. Luz Restauradora (Sacerdote - Curación + HoT) - FASE 2
export const LUZ_RESTAURADORA: Habilidad = {
    id: 'skill-novice-restoring-light',
    nombre: 'Luz Restauradora',
    descripcion: 'Envuelve a un aliado en luz, restaurando HP instantáneamente y aplicando un efecto de Regeneración que cura con el tiempo.',
    tipo: 'Curación',
    objetivo: 'Aliado',
    clase: 'Novato',
    nivelRequerido: 3,
    costeMana: 0,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.5 }],
    efectosSecundarios: [{ 
        tipo: 'HoT', 
        efectoId: 'regeneracion', 
        probabilidad: 1.0, 
        duracion: 3,
        dañoBase: 10, // Poder base de 10 por turno
        escalaCon: {
            atributo: 'hpMax',
            modificador: 0.10 // 10% del HP máximo del objetivo
        }
    }],
    maestria: {
        costeMejora: [],
        efectosPorNivel: { valor: [40, 55, 75, 100, 130] },
    },
};


// 5. Daga Gélida (Mago - Daño Mágico/Debuff)
export const DAGA_GELIDA: Habilidad = {
    id: 'skill-novice-frost-dagger',
    nombre: 'Daga Gélida',
    descripcion: 'Imbuyes tu daga con escarcha, infligiendo daño mágico y ralentizando al enemigo.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'Novato',
    nivelRequerido: 5,
    costeMana: 0,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.0 }],
    efectosSecundarios: [{ tipo: 'Debuff', efectoId: 'congelacionProfunda', probabilidad: 0.5, duracion: 2, valorFijo: '-20%' }],
    maestria: { costeMejora: [], efectosPorNivel: { valor: [35, 45, 55, 68, 80] } }
};

// 6. Égida Temporal (Mago/Tanque - Buff Activable)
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

// 7. Danza de Acero (Guerrero/Pícaro - Habilidad Especial)
export const DANZA_DE_ACERO: Habilidad = {
    id: 'skill-novice-steel-dance',
    nombre: 'Danza de Acero',
    descripcion: 'Una ráfaga de dos cortes rápidos e precisos con tu daga.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Novato',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 4,
    costeEnergia: 0,
    escalaCon: [{ atributo: 'agilidad', modificador: 1.0 }], // Cada golpe
    maestria: { costeMejora: [], efectosPorNivel: { valor: [40, 50, 60, 75, 90] } } // Daño por golpe
};

// 8. Daga Envenenada (Asesino - Daño Físico/DoT)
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

// 9. Manos Rápidas (Pícaro - Utilidad)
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
    DAGA_GELIDA, EGIDA_TEMPORAL,
    DAGA_ENVENENADA, MANOS_RAPIDAS,
    DANZA_DE_ACERO, ESFERA_DE_VITALIDAD
];

export const NOVICE_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [CHISPA_DE_FUEGO, GOLPE_DE_ESCUDO],
    3: [CORTE_RAPIDO, LUZ_RESTAURADORA],
    5: [DAGA_GELIDA, EGIDA_TEMPORAL],
    7: [DAGA_ENVENENADA, MANOS_RAPIDAS],
    10: [DANZA_DE_ACERO, ESFERA_DE_VITALIDAD],
};
