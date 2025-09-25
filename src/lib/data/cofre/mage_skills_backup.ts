/**
 * @fileOverview El Cofre del Poder Olvidado: Respaldo del Grimorio del Mago.
 * Contiene todas las definiciones de habilidades del Mago del sistema anterior
 * para su futura consulta o reutilización.
 */

import type { Habilidad } from '@/lib/types';

// --- Habilidades de Nivel de Job 1-10 ---
export const BOLA_DE_FUEGO: Habilidad = {
    id: 'skill-mage-fireball',
    nombre: 'Bola de Fuego',
    descripcion: 'Lanza una esfera de fuego que inflige daño y tiene un 30% de probabilidad de aplicar Quemadura.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 1,
    costeMana: 10,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.2 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'quemadura', probabilidad: 0.3, duracion: 3 }],
    maestria: { costeMejora: [1, 2, 2, 3, 4], efectosPorNivel: { valor: [40, 50, 60, 75, 90, 110] } },
};
export const QUEMADURA: Habilidad = {
    id: 'skill-mage-burn-essence',
    nombre: 'Quemadura (Esencia)',
    descripcion: 'El grimorio que define el poder de tus quemaduras. Mejorar esta habilidad aumenta el daño por turno que infligen todos tus efectos de quemadura.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 1,
    maestria: { costeMejora: [2, 3, 3, 4, 4], efectosPorNivel: { valor: [10, 15, 20, 25, 30, 40] } },
};
export const RAYO_DE_ESCARCHA: Habilidad = {
    id: 'skill-mage-frostbolt',
    nombre: 'Rayo de Escarcha',
    descripcion: 'Un rayo de hielo que inflige daño y puede aplicar Congelación Profunda.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 3,
    costeMana: 12,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.1 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'congelacionProfunda', probabilidad: 0.3, duracion: 3 }],
    maestria: { costeMejora: [1, 2, 2, 3, 4], efectosPorNivel: { valor: [35, 45, 55, 65, 80, 100] } },
};
export const CONGELACION_PROFUNDA: Habilidad = {
    id: 'skill-mage-deep-freeze-essence',
    nombre: 'Congelación Profunda (Esencia)',
    descripcion: 'El estudio del frío absoluto. Aumenta el daño por turno de tus efectos de Congelación Profunda.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 3,
    maestria: { costeMejora: [2, 3, 3, 4, 4], efectosPorNivel: { valor: [8, 12, 16, 20, 25, 35] } },
};
export const DESCARGA_ELECTRICA: Habilidad = {
    id: 'skill-mage-shock',
    nombre: 'Descarga Eléctrica',
    descripcion: 'Un chispazo de energía que daña a un enemigo y puede aplicar Electrocución.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 5,
    costeMana: 15,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.3 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'electrocucion', probabilidad: 0.25, duracion: 3 }],
    maestria: { costeMejora: [2, 2, 3, 3, 4], efectosPorNivel: { valor: [50, 65, 80, 95, 115, 140] } },
};
export const ELECTROCUION: Habilidad = {
    id: 'skill-mage-electrocution-essence',
    nombre: 'Electrocución (Esencia)',
    descripcion: 'Domina la tormenta interior. Aumenta el daño por turno de tus efectos de Electrocución.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 5,
    maestria: { costeMejora: [2, 3, 3, 4, 4], efectosPorNivel: { valor: [12, 18, 24, 30, 38, 50] } },
};
export const CORTE_DE_VIENTO: Habilidad = {
    id: 'skill-mage-wind-slash',
    nombre: 'Corte de Viento',
    descripcion: 'Una hoja de viento afilada que inflige daño y puede causar Cuchillas de Viento.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 7,
    costeMana: 18,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.0 }, { atributo: 'agilidad', modificador: 0.4 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'cuchillaViento', probabilidad: 0.35, duracion: 2 }],
    maestria: { costeMejora: [2, 3, 3, 4, 5], efectosPorNivel: { valor: [45, 58, 72, 88, 105, 125] } },
};
export const CUCHILLA_DE_VIENTO: Habilidad = {
    id: 'skill-mage-wind-blade-essence',
    nombre: 'Cuchilla de Viento (Esencia)',
    descripcion: 'El arte de afilar el aire. Aumenta el daño por turno de tus efectos de Cuchilla de Viento.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 7,
    maestria: { costeMejora: [2, 3, 4, 4, 5], efectosPorNivel: { valor: [15, 20, 26, 33, 42, 55] } },
};
export const PULSO_ARCANO: Habilidad = {
    id: 'skill-mage-arcane-pulse',
    nombre: 'Pulso Arcano',
    descripcion: 'Una onda de energía pura que daña al enemigo y puede aplicar Corrupción Arcana.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 9,
    costeMana: 22,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.6 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'corrupcionArcana', probabilidad: 0.2, duracion: 3 }],
    maestria: { costeMejora: [3, 3, 4, 5, 6], efectosPorNivel: { valor: [70, 85, 100, 120, 145, 170] } },
};
export const CORRUPCION_ARCANA: Habilidad = {
    id: 'skill-mage-arcane-corruption-essence',
    nombre: 'Corrupción Arcana (Esencia)',
    descripcion: 'Estudia la entropía del maná. Aumenta el daño por turno de tus efectos de Corrupción Arcana.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 9,
    maestria: { costeMejora: [3, 4, 4, 5, 5], efectosPorNivel: { valor: [20, 26, 33, 41, 50, 65] } },
};
export const TORMENTA_ELEMENTAL: Habilidad = {
    id: 'skill-mage-elemental-storm',
    nombre: 'Tormenta Elemental',
    descripcion: 'Un cataclismo que golpea a todos los enemigos con daño y tiene una probabilidad de aplicar Quemadura, Congelación Profunda y Electrocución.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 10,
    reutilizacionEnTurnos: 8,
    escalaCon: [{ atributo: 'inteligencia', modificador: 2.8 }],
    efectosSecundarios: [
        { tipo: 'DoT', efectoId: 'quemadura', probabilidad: 0.15, duracion: 2 },
        { tipo: 'DoT', efectoId: 'congelacionProfunda', probabilidad: 0.15, duracion: 2 },
        { tipo: 'DoT', efectoId: 'electrocucion', probabilidad: 0.15, duracion: 2 },
    ],
    maestria: {
        costeMejora: [4, 5, 6, 7, 8],
        efectosPorNivel: { valor: [180, 220, 260, 300, 350, 400] },
    },
};
export const AFINIDAD_ELEMENTAL: Habilidad = {
    id: 'skill-mage-elemental-attunement',
    nombre: 'Afinidad Elemental',
    descripcion: 'Aumenta permanentemente el daño de todos tus hechizos elementales.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 10,
    esUltimate: true,
    maestria: {
        costeMejora: [2, 3, 4, 4, 5],
        efectosPorNivel: { valor: ['2%', '3%', '4%', '5%', '7%', '9%'] },
    },
};


// --- Habilidades de Nivel de Job 11-20 ---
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
        efectoId: 'ralentizar',
        probabilidad: 0.35,
        duracion: -1,
        valorFijo: -15,
    }],
    maestria: {
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: ['15%', '18%', '21%', '25%', '30%', '35%'] },
    },
};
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
        efectosPorNivel: { valor: [25, 30, 35, 40, 45, 55] },
    },
};
export const FORTALEZA_GLACIAL: Habilidad = {
  id: 'skill-mage-glacial-fortress',
  nombre: 'Fortaleza Glacial',
  descripcion: 'Tu maestría sobre el hielo refuerza tu Barrera de Hielo, aumentando su capacidad de absorción de daño en un porcentaje.',
  tipo: 'Pasiva',
  objetivo: 'Propio',
  clase: 'mage',
  nivelRequerido: 15,
  maestria: {
      costeMejora: [2, 3, 3, 4, 4],
      efectosPorNivel: { valor: ['+10%', '+15%', '+20%', '+25%', '+35%', '+50%'] },
  },
};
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
        efectosPorNivel: { valor: [50, 75, 100, 130, 165, 200] },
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
    maestria: {
        costeMejora: [3, 4, 4, 5, 6],
        efectosPorNivel: { valor: [80, 95, 110, 130, 150, 175] },
    },
};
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
    descripcion: 'Invoca un familiar que ataca automáticamente cada 2 de tus turnos, infligiendo daño Arcano en el tiempo. Su poder aumenta con la maestría.',
    tipo: 'Ultimate',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 20,
    esUltimate: true,
    reutilizacionEnTurnos: 10,
    costeMana: 50,
    maestria: {
        costeMejora: [4, 5, 6, 7, 8],
        efectosPorNivel: { valor: [20, 30, 40, 55, 70, 90] },
    },
};

// --- Habilidades de Nivel de Job 21-30 ---
export const RAYO_BIFURCADO: Habilidad = {
    id: 'skill-mage-chain-lightning',
    nombre: 'Rayo Bifurcado',
    descripcion: 'Un rayo que golpea a un objetivo y tiene una alta probabilidad de bifurcarse, golpeando al mismo objetivo una segunda vez con un 50% de poder.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 21,
    costeMana: 35,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.8 }],
    maestria: {
        costeMejora: [3, 4, 4, 5, 6],
        efectosPorNivel: { valor: [110, 130, 155, 180, 210, 240] },
    },
};
export const ABSORCION_ARCANA: Habilidad = {
    id: 'skill-mage-arcane-absorption',
    nombre: 'Absorción Arcana',
    descripcion: 'Tienes un 10% de probabilidad de restaurar Maná igual a un porcentaje del daño mágico recibido. Este porcentaje aumenta con la maestría.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 23,
    maestria: {
        costeMejora: [2, 3, 3, 4, 4],
        efectosPorNivel: { valor: ['20%', '23%', '26%', '30%', '35%', '40%'] },
    },
};
export const SIFON_DE_MANA: Habilidad = {
    id: 'skill-mage-mana-transmute',
    nombre: 'Sifón de Maná',
    descripcion: 'Inflige daño arcano a un enemigo y restaura tu maná en un 20% del daño infligido.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 23,
    costeMana: 12,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.0 }],
    maestria: {
        costeMejora: [3, 3, 4, 4, 5],
        efectosPorNivel: { valor: [40, 50, 60, 75, 90, 110] },
    },
};
export const MURO_DE_FUEGO: Habilidad = {
    id: 'skill-mage-firewall',
    nombre: 'Muro de Fuego',
    descripcion: 'Crea un muro de llamas que inflige daño de Quemadura a todos los enemigos durante 3 turnos.',
    tipo: 'Daño Mágico',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 25,
    costeMana: 40,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.0 }],
    maestria: {
        costeMejora: [3, 4, 4, 5, 5],
        efectosPorNivel: { valor: [25, 30, 35, 40, 50, 60] },
    },
};
export const PRESENCIA_ABRASADORA: Habilidad = {
    id: 'skill-mage-scorching-presence',
    nombre: 'Presencia Abrasadora',
    descripcion: 'Pasivamente, los enemigos que te atacan cuerpo a cuerpo tienen una probabilidad de sufrir Quemadura.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 25,
    maestria: {
        costeMejora: [2, 3, 3, 4, 4],
        efectosPorNivel: { valor: ['10%', '12%', '15%', '18%', '22%', '25%'] },
    },
};
export const TORRENTE_ARCANO: Habilidad = {
    id: 'skill-mage-teleport',
    nombre: 'Torrente Arcano',
    descripcion: 'Una habilidad de daño medio que no tiene efectos secundarios llamativos, pero posee una ventaja clave: su coste de maná es excepcionalmente bajo. Es el hechizo más eficiente del arsenal del Mago en términos de daño por punto de maná.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 27,
    costeMana: 15,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.7 }],
    maestria: {
        costeMejora: [3, 3, 4, 4, 5],
        efectosPorNivel: { valor: [130, 155, 180, 210, 245, 280] },
    },
};
export const FLUJO_DE_PODER: Habilidad = {
    id: 'skill-mage-power-flow',
    nombre: 'Flujo de Poder',
    descripcion: 'Pasivamente, cada vez que lanzas un hechizo, tienes una probabilidad de que el siguiente cueste 0 Maná.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 27,
    maestria: {
        costeMejora: [3, 4, 5, 6, 7],
        efectosPorNivel: { valor: ['5%', '6%', '7%', '8%', '10%', '12%'] },
    },
};
export const DRENAR_MANA: Habilidad = {
    id: 'skill-mage-mana-drain',
    nombre: 'Drenar Maná',
    descripcion: 'Roba una pequeña cantidad de Maná a un enemigo.',
    tipo: 'Debuff',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 29,
    costeMana: 5,
    escalaCon: [{ atributo: 'inteligencia', modificador: 0.5 }],
    maestria: {
        costeMejora: [3, 3, 4, 4, 5],
        efectosPorNivel: { valor: [20, 25, 30, 35, 40, 50] },
    },
};
export const VOLUNTAD_DE_HIERRO: Habilidad = {
    id: 'skill-mage-iron-will',
    nombre: 'Voluntad de Hierro',
    descripcion: 'Aumenta pasivamente tu resistencia a ser interrumpido.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 29,
    maestria: {
        costeMejora: [3, 3, 4, 4, 5],
        efectosPorNivel: { valor: ['+10%', '+12%', '+15%', '+20%', '+25%', '+30%'] },
    },
};
export const TORMENTA_DE_HIELO: Habilidad = {
    id: 'skill-mage-blizzard',
    nombre: 'TormentA de Hielo',
    descripcion: 'Crea una tormenta de hielo que daña a todos los enemigos y tiene una alta probabilidad de Congelarlos por 1 turno.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 30,
    reutilizacionEnTurnos: 10,
    escalaCon: [{ atributo: 'inteligencia', modificador: 3.0 }],
    maestria: {
        costeMejora: [5, 6, 7, 8, 10],
        efectosPorNivel: { valor: [220, 260, 300, 350, 410, 480] },
    },
};
export const AVATAR_ARCANO: Habilidad = {
    id: 'skill-mage-arcane-avatar',
    nombre: 'Avatar Arcano',
    descripcion: 'Te transformas en un ser de energía pura por 3 turnos, aumentando drásticamente tu daño mágico y reduciendo el coste de maná.',
    tipo: 'Ultimate',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 30,
    esUltimate: true,
    reutilizacionEnTurnos: 12,
    maestria: {
        costeMejora: [5, 6, 7, 8, 10],
        efectosPorNivel: { valor: ['+25% Daño', '+30% Daño', '+35% Daño', '+40% Daño', '+50% Daño', '+60% Daño'] },
    },
};

// --- Habilidades de Nivel de Job 31-40 ---
export const SINGULARIDAD_ARCANA: Habilidad = {
    id: 'skill-mage-arcane-singularity',
    nombre: 'Singularidad Arcana',
    descripcion: 'Concentra una inmensa cantidad de energía en un punto, infligiendo daño masivo a un solo objetivo.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 31,
    costeMana: 45,
    escalaCon: [{ atributo: 'inteligencia', modificador: 2.2 }],
    maestria: {
        costeMejora: [4, 5, 5, 6, 7],
        efectosPorNivel: { valor: [180, 210, 240, 275, 315, 360] },
    },
};
export const AFINIDAD_CON_EL_VACIO: Habilidad = {
    id: 'skill-mage-void-affinity',
    nombre: 'Afinidad con el Vacío',
    descripcion: 'Infliges daño adicional a enemigos con menos del 30% de vida.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 31,
    maestria: {
        costeMejora: [3, 3, 4, 4, 5],
        efectosPorNivel: { valor: ['+5%', '+7%', '+9%', '+12%', '+15%', '+20%'] },
    },
};
export const SOBRECARGA_ARCANA: Habilidad = {
    id: 'skill-mage-dispel-magic',
    nombre: 'Sobrecarga Arcana',
    descripcion: 'Golpea a un enemigo con energía inestable, infligiendo daño y aplicando "Vulnerabilidad Mágica", que aumenta todo el daño mágico recibido un 15% por 3 turnos.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 33,
    costeMana: 30,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.5 }],
    maestria: {
        costeMejora: [4, 4, 5, 5, 6],
        efectosPorNivel: { valor: [120, 140, 160, 185, 210, 240] },
    },
};
export const RESISTENCIA_ARCANA: Habilidad = {
    id: 'skill-mage-arcane-resistance',
    nombre: 'Resistencia Arcana',
    descripcion: 'Aumenta permanentemente tu Defensa Mágica base.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 33,
    escalaCon: [{ atributo: 'defensaMagica', modificador: 1 }],
    maestria: {
        costeMejora: [2, 3, 3, 4, 4],
        efectosPorNivel: { valor: [5, 8, 11, 15, 20, 25] },
    },
};
export const COMETA_ARCANO: Habilidad = {
    id: 'skill-mage-arcane-comet',
    nombre: 'Cometa Arcano',
    descripcion: 'Marca a un enemigo. Al final del siguiente turno del mago, un cometa cae sobre el objetivo infligiendo daño masivo.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 35,
    costeMana: 50,
    escalaCon: [{ atributo: 'inteligencia', modificador: 3.0 }],
    maestria: {
        costeMejora: [4, 5, 5, 6, 7],
        efectosPorNivel: { valor: [250, 300, 350, 410, 470, 540] },
    },
};
export const PRESTEZA_MENTAL: Habilidad = {
    id: 'skill-mage-mental-quickness',
    nombre: 'Presteza Mental',
    descripcion: 'Aumenta pasivamente la velocidad de lanzamiento de hechizos.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 35,
    escalaCon: [{atributo: 'velocidadAtaque', modificador: 0.01}],
    maestria: {
        costeMejora: [3, 3, 4, 4, 5],
        efectosPorNivel: { valor: ['1%', '2%', '3%', '4%', '5%', '7%'] },
    },
};
export const ESPEJISMO: Habilidad = {
    id: 'skill-mage-mirror-image',
    nombre: 'Espejismo',
    descripcion: 'Crea 2 copias ilusorias de ti mismo. Cada copia tiene una probabilidad de interceptar un ataque dirigido a ti antes de desaparecer.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 37,
    costeMana: 40,
    maestria: {
        costeMejora: [4, 4, 5, 5, 6],
        efectosPorNivel: { valor: ['20% interc.', '25% interc.', '30% interc.', '35% interc.', '40% interc.', '50% interc.'] },
    },
};
export const ALMA_CONGELADA: Habilidad = {
    id: 'skill-mage-frozen-soul',
    nombre: 'Alma Congelada',
    descripcion: 'Tus hechizos de Hielo tienen una probabilidad de aplicar Congelación durante más tiempo.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 37,
    maestria: {
        costeMejora: [3, 4, 4, 5, 5],
        efectosPorNivel: { valor: ['+10% prob.', '+12% prob.', '+15% prob.', '+15% prob. +1 turno', '+20% prob. +1 turno', '+25% prob. +1 turno'] },
    },
};
export const DEVORAR_MAGIA: Habilidad = {
    id: 'skill-mage-spell-steal',
    nombre: 'Devorar Magia',
    descripcion: 'Entras en un estado de absorción por 2 turnos. Cada vez que infliges daño mágico, te curas un 15% del daño infligido.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 39,
    costeMana: 35,
    maestria: {
        costeMejora: [4, 5, 5, 6, 6],
        efectosPorNivel: { valor: ['15%', '18%', '21%', '25%', '30%', '35%'] },
    },
};
export const NUCLEO_IGNEO: Habilidad = {
    id: 'skill-mage-molten-core',
    nombre: 'Núcleo Ígneo',
    descripcion: 'Tus hechizos de Fuego tienen una probabilidad de aplicar una quemadura más potente.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 39,
    maestria: {
        costeMejora: [3, 4, 4, 5, 5],
        efectosPorNivel: { valor: ['+10% daño', '+12% daño', '+15% daño', '+18% daño', '+22% daño', '+25% daño'] },
    },
};
export const ALTERAR_TIEMPO: Habilidad = {
    id: 'skill-mage-time-warp',
    nombre: 'Alterar Tiempo',
    descripcion: 'Otorga a todos los aliados un turno de acción adicional inmediatamente.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Aliados',
    clase: 'mage',
    nivelRequerido: 40,
    reutilizacionEnTurnos: 15,
    maestria: {
        costeMejora: [6, 7, 8, 9, 11],
        efectosPorNivel: { valor: ['Turno extra', 'Turno extra', 'Turno extra', 'Turno extra', 'Turno extra'] },
    },
};
export const PODER_ARCANO_DESATADO: Habilidad = {
    id: 'skill-mage-unleashed-arcane-power',
    nombre: 'Poder Arcano Desatado',
    descripcion: 'Aumenta tu Daño Mágico en un 100% durante 3 turnos, pero te silencia al finalizar el efecto.',
    tipo: 'Ultimate',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 40,
    esUltimate: true,
    reutilizacionEnTurnos: 12,
    maestria: {
        costeMejora: [6, 7, 8, 9, 11],
        efectosPorNivel: { valor: ['100%', '110%', '120%', '135%', '150%'] },
    },
};

// --- Habilidades de Nivel de Job 41-50 ---
export const PRISMA_ARCANO: Habilidad = {
    id: 'skill-mage-arcane-prism',
    nombre: 'Prisma Arcano',
    descripcion: 'Un rayo de luz que se refracta, golpeando a 1 objetivo principal y hasta 2 objetivos secundarios con daño reducido.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 41,
    costeMana: 55,
    escalaCon: [{ atributo: 'inteligencia', modificador: 1.9 }],
    maestria: {
        costeMejora: [4, 5, 5, 6, 7],
        efectosPorNivel: { valor: [150, 180, 210, 240, 270, 310] },
    },
};
export const SINTONIA_ELEMENTAL: Habilidad = {
    id: 'skill-mage-elemental-synthesis',
    nombre: 'Sintonía Elemental',
    descripcion: 'Tus hechizos de un elemento potencian al siguiente de un elemento diferente (Fuego -> Hielo -> Rayo).',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 41,
    maestria: {
        costeMejora: [3, 4, 4, 5, 5],
        efectosPorNivel: { valor: ['+5% daño', '+7% daño', '+9% daño', '+11% daño', '+14% daño', '+17% daño'] },
    },
};
export const CAMPO_DE_ESTASIS: Habilidad = {
    id: 'skill-mage-stasis-field',
    nombre: 'Campo de Éstasis',
    descripcion: 'Crea un campo que reduce la velocidad de ataque de todos los enemigos durante 3 turnos.',
    tipo: 'Debuff',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 43,
    costeMana: 40,
    maestria: {
        costeMejora: [4, 4, 5, 5, 6],
        efectosPorNivel: { valor: ['-10%', '-12%', '-15%', '-18%', '-22%', '-25%'] },
    },
};
export const MAESTRIA_CRITICA: Habilidad = {
    id: 'skill-mage-critical-mastery',
    nombre: 'Maestría Crítica',
    descripcion: 'Aumenta permanentemente tu probabilidad de golpe crítico con hechizos.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 43,
    escalaCon: [{atributo: 'probCritico', modificador: 1}],
    maestria: {
        costeMejora: [3, 4, 4, 5, 5],
        efectosPorNivel: { valor: ['+1%', '+2%', '+3%', '+4%', '+5%', '+6%'] },
    },
};
export const DESINTEGRAR: Habilidad = {
    id: 'skill-mage-disintegrate',
    nombre: 'Desintegrar',
    descripcion: 'Un rayo de energía pura que inflige daño masivo y reduce la defensa mágica del objetivo.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 45,
    costeMana: 60,
    escalaCon: [{ atributo: 'inteligencia', modificador: 2.5 }],
    maestria: {
        costeMejora: [5, 5, 6, 6, 7],
        efectosPorNivel: { valor: [200, 240, 280, 320, 370, 420] },
    },
};
export const TEJIDO_TEMPORAL: Habilidad = {
    id: 'skill-mage-temporal-weaving',
    nombre: 'Tejido Temporal',
    descripcion: 'Tus hechizos de daño en el tiempo (DoT) tienen una probabilidad de durar un turno adicional.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 45,
    maestria: {
        costeMejora: [3, 4, 5, 5, 6],
        efectosPorNivel: { valor: ['10%', '15%', '20%', '25%', '30%', '35%'] },
    },
};
export const REFLEJO_EXACTO: Habilidad = {
    id: 'skill-mage-spell-reflection',
    nombre: 'Reflejo Exacto',
    descripcion: 'Crea un escudo que devuelve el próximo hechizo de un solo objetivo al lanzador.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 47,
    costeMana: 50,
    maestria: {
        costeMejora: [4, 5, 5, 6, 7],
        efectosPorNivel: { valor: ['50% daño devuelto', '60%', '70%', '85%', '100%', '100% y aturde'] },
    },
};
export const PRESENCIA_DOMINANTE: Habilidad = {
    id: 'skill-mage-dominant-presence',
    nombre: 'Presencia Dominante',
    descripcion: 'Reduce pasivamente la defensa mágica de todos los enemigos al inicio del combate.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 47,
    maestria: {
        costeMejora: [4, 4, 5, 5, 6],
        efectosPorNivel: { valor: ['-3%', '-4%', '-5%', '-6%', '-8%', '-10%'] },
    },
};
export const METEORITO: Habilidad = {
    id: 'skill-mage-meteor',
    nombre: 'Meteorito',
    descripcion: 'Un único y masivo meteorito que cae sobre un enemigo, infligiendo daño de área a su alrededor.',
    tipo: 'Daño Mágico',
    objetivo: 'Enemigo',
    clase: 'mage',
    nivelRequerido: 49,
    costeMana: 70,
    escalaCon: [{ atributo: 'inteligencia', modificador: 3.2 }],
    maestria: {
        costeMejora: [5, 6, 6, 7, 8],
        efectosPorNivel: { valor: [300, 350, 400, 460, 530, 600] },
    },
};
export const SAVANT_ARCANO: Habilidad = {
    id: 'skill-mage-arcane-savant',
    nombre: 'Savant Arcano',
    descripcion: 'Ganas un pequeño porcentaje de Inteligencia adicional de todas las fuentes (base, equipo, buffs).',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'mage',
    nivelRequerido: 49,
    maestria: {
        costeMejora: [4, 5, 6, 7, 8],
        efectosPorNivel: { valor: ['1%', '1.5%', '2%', '2.5%', '3%', '4%'] },
    },
};
export const ARMAGEDON: Habilidad = {
    id: 'skill-mage-armageddon',
    nombre: 'Armagedón',
    descripcion: 'Invoca el fin de los tiempos, infligiendo daño masivo de Fuego, Hielo y Rayo a todos los enemigos.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 50,
    reutilizacionEnTurnos: 20,
    escalaCon: [{ atributo: 'inteligencia', modificador: 5.0 }],
    maestria: {
        costeMejora: [8, 9, 10, 11, 13],
        efectosPorNivel: { valor: [500, 580, 670, 770, 880, 1000] },
    },
};
export const DISTORSION_TEMPORAL: Habilidad = {
    id: 'skill-mage-time-distortion',
    nombre: 'Distorsión Temporal',
    descripcion: 'Congela el tiempo para los enemigos por 1 turno, y acelera el tiempo para los aliados, otorgando regeneración de HP y Maná.',
    tipo: 'Ultimate',
    objetivo: 'Todos los Enemigos',
    clase: 'mage',
    nivelRequerido: 50,
    esUltimate: true,
    reutilizacionEnTurnos: 18,
    maestria: {
        costeMejora: [8, 9, 10, 11, 13],
        efectosPorNivel: { valor: ['Regen 5%', 'Regen 7%', 'Regen 10%', 'Regen 10% + 1 turno extra para el Mago', 'Regen 15% + 1 turno extra para el Mago'] },
    },
};

    