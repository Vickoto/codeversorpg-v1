/**
 * @fileOverview Habilidades del Mago para los niveles 11 a 20.
 * RE-FORJADO: Se ha purgado la habilidad 'Prisión de Hielo' que estaba corrupta.
 * Se ha reemplazado 'Perspicacia Arcana' por 'Escarcha Penetrante'.
 * Se ha añadido la nueva habilidad 'Congelación Súbita'.
 */

import type { Habilidad } from '@/lib/types';

// --- Habilidades de Nivel de Job 11 ---
export const RAFAGA_DE_VIENTO: Habilidad = {
    id: 'skill-mage-wind-blast',
    nombre: 'Ráfaga de Viento',
    descripcion: 'Un cono de viento que inflige daño mágico a todos los enemigos.',
    tipo: 'Daño Mágico',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 11,
    costeMana: 20,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.2 }],
    maestria: {
        costeMejora: [2, 3, 3, 4, 5],
        efectosPorNivel: { valor: [40, 50, 60, 70, 85, 100] },
    },
};

export const CONOCIMIENTO_EXPANSIVO: Habilidad = {
    id: 'skill-mage-expansive-knowledge',
    nombre: 'Conocimiento Expansivo',
    descripcion: 'Aumenta permanentemente la Inteligencia base.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 11,
    maestria: {
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: [2, 3, 4, 5, 7, 9] },
    },
};

// --- Habilidades de Nivel de Job 13 ---
export const CONDUCTIVIDAD: Habilidad = {
    id: 'skill-mage-conductivity',
    nombre: 'Conductividad',
    descripcion: 'Aplica un debuff a todos los enemigos, aumentando el daño de Rayo que reciben durante 3 turnos.',
    tipo: 'Debuff',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 13,
    costeMana: 18,
    maestria: {
        costeMejora: [2, 3, 3, 4, 4],
        efectosPorNivel: { valor: ['+10%', '+12%', '+15%', '+18%', '+22%', '+25%'] },
    },
};

export const PRESENCIA_GELIDA: Habilidad = {
    id: 'skill-mage-chilling-presence',
    nombre: 'Presencia Gélida',
    descripcion: 'Pasivamente, los enemigos que te atacan cuerpo a cuerpo tienen una probabilidad del 35% de ver reducida su Agilidad en un 15% hasta el final del combate.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 13,
    efectosSecundarios: [{
        tipo: 'Debuff',
        efectoId: 'ralentizar', // Un ID genérico para la reducción de Agilidad
        probabilidad: 0.35,
        duracion: -1, // Dura hasta el final del combate
        valorFijo: -15, // Porcentaje de reducción
    }],
    maestria: {
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: ['15%', '18%', '21%', '25%', '30%', '35%'] },
    },
};


// --- Habilidades de Nivel de Job 15 ---
export const MISIL_MAGICO: Habilidad = {
    id: 'skill-mage-magic-missile',
    nombre: 'Misil Mágico',
    descripcion: 'Lanza tres proyectiles de energía pura que nunca fallan. El daño de cada misil se calcula por separado.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 15,
    costeMana: 25,
    escalaCon: [{ atributo: 'inteligencia', modificador: 0.7 }],
    maestria: {
        costeMejora: [3, 3, 4, 4, 5],
        efectosPorNivel: { valor: [25, 30, 35, 40, 45, 55] }, // Daño por misil
    },
};

export const ESCARCHA_PENETRANTE: Habilidad = {
  id: 'skill-mage-penetrating-frost',
  nombre: 'Escarcha Penetrante',
  descripcion: 'Activa la capacidad de tus hechizos de Hielo etiquetados para aplicar Vulnerabilidad al Hielo, que aumenta el daño de Hielo recibido por el objetivo en un 15% durante 2 turnos.',
  tipo: 'Pasiva',
  objetivo: 'Propio',
  clase: 'mage',
  nivelRequerido: 15,
  maestria: {
      costeMejora: [2, 3, 3, 4, 4],
      efectosPorNivel: { valor: ['10%', '15%', '20%', '25%', '30%', '40%'] }, // Probabilidad de aplicar el debuff
  },
};


// --- Habilidades de Nivel de Job 17 ---
export const TORMENTA_ELECTRICA: Habilidad = {
    id: 'skill-mage-thunderstorm',
    nombre: 'Tormenta Eléctrica',
    descripcion: 'Invoca una tormenta sobre un enemigo, infligiendo daño de Rayo y teniendo la posibilidad de aplicar Electrocución.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 17,
    costeMana: 28,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.4 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'electrocucion', probabilidad: 0.3, duracion: 3 }],
    maestria: {
        costeMejora: [3, 3, 4, 5, 5],
        efectosPorNivel: { valor: [60, 75, 90, 110, 130, 150] },
    },
};

export const ENFOQUE_CRITICO: Habilidad = {
    id: 'skill-mage-critical-focus',
    nombre: 'Enfoque Crítico',
    descripcion: 'Aumenta pasivamente el daño de tus golpes críticos con hechizos.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 17,
    maestria: {
        costeMejora: [2, 3, 4, 4, 5],
        efectosPorNivel: { valor: ['+5%', '+7%', '+9%', '+12%', '+15%', '+20%'] },
    },
};


// --- Habilidades de Nivel de Job 19 ---
export const BARRERA_DE_HIELO: Habilidad = {
    id: 'skill-mage-ice-barrier',
    nombre: 'Barrera de Hielo',
    descripcion: 'Pasivamente, comienzas cada combate con un escudo que absorbe una cantidad de daño basado en el nivel de esta habilidad.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 19,
    maestria: {
        costeMejora: [3, 3, 4, 4, 5],
        efectosPorNivel: { valor: [50, 75, 100, 130, 165, 200] }, // Cantidad de escudo
    },
};

export const CONGELACION_SUBITA: Habilidad = {
    id: 'skill-mage-sudden-freeze',
    nombre: 'Congelación Súbita',
    descripcion: 'Genera una explosión de frío que daña a todos los enemigos y garantiza la aplicación del efecto de Congelación Profunda por 3 turnos.',
    tipo: 'Daño Mágico',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 19,
    costeMana: 32,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.6 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'congelacionProfunda', probabilidad: 1.0, duracion: 3 }],
    puedeAplicar: ['vulnerabilidadHielo'],
    maestria: {
        costeMejora: [3, 4, 4, 5, 6],
        efectosPorNivel: { valor: [80, 95, 110, 130, 150, 175] },
    },
};


// --- Habilidades de Nivel de Job 20 (Ultimate) ---
export const NOVA_DE_ESCARCHA: Habilidad = {
    id: 'skill-mage-frost-nova',
    nombre: 'Nova de Escarcha',
    descripcion: 'Una explosión de hielo que daña y congela a todos los enemigos a tu alrededor por 1 turno.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 20,
    reutilizacionEnTurnos: 7,
    escalaCon: [{ atributo: 'inteligencia', modificador: 2.8 }],
    maestria: {
        costeMejora: [4, 5, 6, 7, 8],
        efectosPorNivel: { valor: [180, 220, 260, 300, 350, 400] },
    },
};

export const FAMILIAR_ARCANO: Habilidad = {
    id: 'skill-mage-arcane-familiar',
    nombre: 'Familiar Arcano',
    descripcion: 'Invoca un familiar que ataca a un enemigo aleatorio cada turno, infligiendo un pequeño daño mágico.',
    tipo: 'Ultimate',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 20,
    reutilizacionEnTurnos: 10,
    maestria: {
        costeMejora: [4, 5, 6, 7, 8],
        efectosPorNivel: { valor: ['Daño: 20', 'Daño: 30', 'Daño: 40', 'Daño: 55', 'Daño: 70', 'Daño: 90'] },
    },
};


export const MAGE_SKILLS_11_20: Habilidad[] = [
    RAFAGA_DE_VIENTO, CONOCIMIENTO_EXPANSIVO,
    CONDUCTIVIDAD, PRESENCIA_GELIDA,
    MISIL_MAGICO, ESCARCHA_PENETRANTE,
    TORMENTA_ELECTRICA, ENFOQUE_CRITICO,
    BARRERA_DE_HIELO, CONGELACION_SUBITA,
    NOVA_DE_ESCARCHA, FAMILIAR_ARCANO,
];
