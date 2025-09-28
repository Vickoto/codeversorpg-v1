/**
 * @fileOverview Grimorio de Habilidades del Guerrero (Refundado v3.0 - La Maestría Ascendente).
 * Se añaden las versiones .Pro y .Max a las habilidades activas para reflejar la progresión por maestría.
 */

import type { Habilidad } from '@/lib/types';

// --- HABILIDADES ACTIVAS ---

// --- Linaje de Corte Poderoso ---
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
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-power-cleave-pro' },
    maestria: { costeMejora: [], efectosPorNivel: { valor: [40, 50, 65, 80, 100] } }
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
    costeEnergia: 25,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.7 }],
    maestria: { costeMejora: [], efectosPorNivel: { valor: [120, 140, 160, 185, 210] } }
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
    costeEnergia: 30,
    escalaCon: [{ atributo: 'fuerza', modificador: 2.0 }],
    maestria: { costeMejora: [], efectosPorNivel: { valor: [230, 255, 280, 310, 340] } }
};


// --- Linaje de Segundo Aliento ---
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
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-second-wind-pro' },
    maestria: { costeMejora: [], efectosPorNivel: { valor: [50, 65, 80, 100, 125] } }
};

export const SEGUNDO_ALIENTO_PRO: Habilidad = {
    id: 'skill-warrior-second-wind-pro',
    nombre: 'Segundo Aliento.Pro',
    descripcion: 'La recuperación es más potente y además elimina efectos de sangrado.',
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 1,
    evolucionDe: 'skill-warrior-second-wind',
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-second-wind-max' },
    costeEnergia: 20,
    escalaCon: [{ atributo: 'vitalidad', modificador: 2.5 }],
    maestria: { costeMejora: [], efectosPorNivel: { valor: [140, 160, 180, 205, 230] } }
};

export const SEGUNDO_ALIENTO_MAX: Habilidad = {
    id: 'skill-warrior-second-wind-max',
    nombre: 'Segundo Aliento.Max',
    descripcion: 'Una explosión de vitalidad que recupera una gran cantidad de HP y otorga inmunidad al sangrado por 2 turnos.',
    tipo: 'Curación',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 1,
    evolucionDe: 'skill-warrior-second-wind-pro',
    costeEnergia: 25,
    escalaCon: [{ atributo: 'vitalidad', modificador: 3.0 }],
    maestria: { costeMejora: [], efectosPorNivel: { valor: [250, 275, 300, 330, 360] } }
};

// --- Linaje de Golpe de Escudo ---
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
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-shield-bash-pro' },
    maestria: { costeMejora: [], efectosPorNivel: { valor: [15, 20, 25, 30, 35] } }
};

export const GOLPE_DE_ESCUDO_PRO: Habilidad = {
    id: 'skill-warrior-shield-bash-pro',
    nombre: 'Golpe de Escudo.Pro',
    descripcion: 'El impacto es más fuerte, garantizando el aturdimiento y además reduce la defensa del objetivo.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 3,
    evolucionDe: 'skill-warrior-shield-bash',
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-shield-bash-max' },
    costeEnergia: 18,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.7 }],
    efectosSecundarios: [
        { tipo: 'Debuff', efectoId: 'aturdimiento', probabilidad: 1.0, duracion: 1 },
        { tipo: 'Debuff', efectoId: 'reduccionDefensa', probabilidad: 1.0, duracion: 2, valorFijo: '-10%' }
    ],
    maestria: { costeMejora: [], efectosPorNivel: { valor: [40, 45, 50, 55, 60] } }
};

export const GOLPE_DE_ESCUDO_MAX: Habilidad = {
    id: 'skill-warrior-shield-bash-max',
    nombre: 'Golpe de Escudo.Max',
    descripcion: 'Un golpe legendario que aturde, rompe defensas y tiene una probabilidad de extender la duración del aturdimiento a 2 turnos.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 3,
    evolucionDe: 'skill-warrior-shield-bash-pro',
    costeEnergia: 24,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.9 }],
    efectosSecundarios: [
        { tipo: 'Debuff', efectoId: 'aturdimiento', probabilidad: 1.0, duracion: 2 },
        { tipo: 'Debuff', efectoId: 'reduccionDefensa', probabilidad: 1.0, duracion: 3, valorFijo: '-20%' }
    ],
    maestria: { costeMejora: [], efectosPorNivel: { valor: [65, 70, 75, 80, 90] } }
};


// --- Linaje de Grito de Guerra ---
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
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-war-cry-pro' },
    maestria: { costeMejora: [], efectosPorNivel: { valor: ['10%', '12%', '15%', '18%', '22%'] } }
};

export const GRITO_DE_GUERRA_PRO: Habilidad = {
    id: 'skill-warrior-war-cry-pro',
    nombre: 'Grito de Guerra.Pro',
    descripcion: 'El grito ahora inspira a todo el grupo, otorgando el bono de Fuerza a todos los aliados.',
    tipo: 'Buff',
    objetivo: 'Todos los Aliados',
    clase: 'Guerrero',
    nivelRequerido: 3,
    evolucionDe: 'skill-warrior-war-cry',
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-war-cry-max' },
    costeEnergia: 20,
    reutilizacionEnTurnos: 5,
    maestria: { costeMejora: [], efectosPorNivel: { valor: ['25%', '28%', '31%', '35%', '40%'] } }
};

export const GRITO_DE_GUERRA_MAX: Habilidad = {
    id: 'skill-warrior-war-cry-max',
    nombre: 'Grito de Guerra.Max',
    descripcion: 'El grito del líder de la guerra. Otorga un bono masivo de Fuerza y además un bono de Defensa a todo el grupo.',
    tipo: 'Buff',
    objetivo: 'Todos los Aliados',
    clase: 'Guerrero',
    nivelRequerido: 3,
    evolucionDe: 'skill-warrior-war-cry-pro',
    costeEnergia: 30,
    reutilizacionEnTurnos: 5,
    maestria: { costeMejora: [], efectosPorNivel: { valor: ['45%', '50%', '55%', '60%', '70%'] } }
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
    costeEnergia: 25,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.9 }],
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-cyclone-sweep-pro' },
    maestria: { costeMejora: [], efectosPorNivel: { valor: [35, 45, 55, 65, 75] } }
};

export const BARRIDO_CICLONICO_PRO: Habilidad = {
    id: 'skill-warrior-cyclone-sweep-pro',
    nombre: 'Barrido Ciclónico.Pro',
    descripcion: 'El torbellino de acero es más amplio y tiene una probabilidad de infligir Sangrado.',
    tipo: 'Daño Físico',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 5,
    evolucionDe: 'skill-warrior-cyclone-sweep',
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-cyclone-sweep-max' },
    costeEnergia: 35,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.1 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'sangrado', probabilidad: 0.3, duracion: 2 }],
    maestria: { costeMejora: [], efectosPorNivel: { valor: [85, 95, 105, 120, 135] } }
};

export const BARRIDO_CICLONICO_MAX: Habilidad = {
    id: 'skill-warrior-cyclone-sweep-max',
    nombre: 'Barrido Ciclónico.Max',
    descripcion: 'Te conviertes en un huracán de destrucción. El daño es masivo y la probabilidad de Sangrado aumenta.',
    tipo: 'Daño Físico',
    objetivo: 'Todos los Enemigos',
    clase: 'Guerrero',
    nivelRequerido: 5,
    evolucionDe: 'skill-warrior-cyclone-sweep-pro',
    costeEnergia: 45,
    escalaCon: [{ atributo: 'fuerza', modificador: 1.4 }],
    efectosSecundarios: [{ tipo: 'DoT', efectoId: 'sangrado', probabilidad: 0.6, duracion: 3 }],
    maestria: { costeMejora: [], efectosPorNivel: { valor: [150, 165, 180, 200, 220] } }
};


// --- Linaje de Baluarte Inamovible ---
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
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-bulwark-pro' },
    maestria: { costeMejora: [], efectosPorNivel: { valor: [80, 110, 145, 185, 230] } }
};

export const BALUARTE_INAMOVIBLE_PRO: Habilidad = {
    id: 'skill-warrior-bulwark-pro',
    nombre: 'Baluarte Inamovible.Pro',
    descripcion: 'El escudo es más resistente y además te otorga resistencia a los debuffs mientras está activo.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 5,
    evolucionDe: 'skill-warrior-bulwark',
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-bulwark-max' },
    reutilizacionEnTurnos: 5,
    costeEnergia: 20,
    escalaCon: [{ atributo: 'vitalidad', modificador: 3.0 }],
    maestria: { costeMejora: [], efectosPorNivel: { valor: [250, 280, 310, 345, 380] } }
};

export const BALUARTE_INAMOVIBLE_MAX: Habilidad = {
    id: 'skill-warrior-bulwark-max',
    nombre: 'Baluarte Inamovible.Max',
    descripcion: 'Te vuelves uno con la montaña. El escudo absorbe una cantidad masiva de daño y refleja una parte como daño físico.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 5,
    evolucionDe: 'skill-warrior-bulwark-pro',
    reutilizacionEnTurnos: 4,
    costeEnergia: 25,
    escalaCon: [{ atributo: 'vitalidad', modificador: 3.5 }],
    maestria: { costeMejora: [], efectosPorNivel: { valor: [400, 440, 480, 525, 570] } }
};


// --- Linaje de Golpe Resonante ---
export const GOLPE_RESONANTE: Habilidad = {
    id: 'skill-warrior-resonant-strike',
    nombre: 'Golpe Resonante',
    descripcion: 'Un ataque que canaliza tu propia fuerza vital, infligiendo daño adicional basado en tus Puntos de Vida máximos.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 7,
    costeEnergia: 18,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.8 }, { atributo: 'hpMax', modificador: 0.1 }],
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-resonant-strike-pro' },
    maestria: { costeMejora: [], efectosPorNivel: { valor: [30, 40, 50, 60, 70] } }
};

export const GOLPE_RESONANTE_PRO: Habilidad = {
    id: 'skill-warrior-resonant-strike-pro',
    nombre: 'Golpe Resonante.Pro',
    descripcion: 'El ataque resuena con más fuerza. El escalado con tus Puntos de Vida máximos es mayor.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 7,
    evolucionDe: 'skill-warrior-resonant-strike',
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-resonant-strike-max' },
    costeEnergia: 22,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.8 }, { atributo: 'hpMax', modificador: 0.15 }],
    maestria: { costeMejora: [], efectosPorNivel: { valor: [80, 90, 100, 115, 130] } }
};

export const GOLPE_RESONANTE_MAX: Habilidad = {
    id: 'skill-warrior-resonant-strike-max',
    nombre: 'Golpe Resonante.Max',
    descripcion: 'El golpe y tu alma son uno. Un ataque devastador que convierte una gran parte de tu vitalidad en poder puro.',
    tipo: 'Daño Físico',
    objetivo: 'Enemigo',
    clase: 'Guerrero',
    nivelRequerido: 7,
    evolucionDe: 'skill-warrior-resonant-strike-pro',
    costeEnergia: 28,
    escalaCon: [{ atributo: 'fuerza', modificador: 0.8 }, { atributo: 'hpMax', modificador: 0.22 }],
    maestria: { costeMejora: [], efectosPorNivel: { valor: [140, 155, 170, 190, 210] } }
};


// --- Linaje de Reunir Fuerzas ---
export const REUNIR_FUERZAS: Habilidad = {
    id: 'skill-warrior-gather-strength',
    nombre: 'Reunir Fuerzas',
    descripcion: 'El guerrero se toma un turno para recuperar una cantidad significativa de Energía.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 7,
    reutilizacionEnTurnos: 4,
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-gather-strength-pro' },
    maestria: { costeMejora: [], efectosPorNivel: { valor: ['30%', '35%', '40%', '45%', '50%'] } }
};

export const REUNIR_FUERZAS_PRO: Habilidad = {
    id: 'skill-warrior-gather-strength-pro',
    nombre: 'Reunir Fuerzas.Pro',
    descripcion: 'La concentración es más profunda, recuperando más Energía y además un poco de HP.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 7,
    evolucionDe: 'skill-warrior-gather-strength',
    evoluciones: { nivelMaestriaRequerido: 5, siguienteHabilidadId: 'skill-warrior-gather-strength-max' },
    reutilizacionEnTurnos: 4,
    maestria: { costeMejora: [], efectosPorNivel: { valor: ['65%', '70%', '75%', '80%', '85%'] } }
};

export const REUNIR_FUERZAS_MAX: Habilidad = {
    id: 'skill-warrior-gather-strength-max',
    nombre: 'Reunir Fuerzas.Max',
    descripcion: 'Meditación de batalla instantánea. Recupera toda la Energía y una cantidad moderada de HP.',
    tipo: 'Buff',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 7,
    evolucionDe: 'skill-warrior-gather-strength-pro',
    reutilizacionEnTurnos: 3,
    maestria: { costeMejora: [], efectosPorNivel: { valor: ['100%', '100%', '100%', '100%', '100%'] } }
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

// --- HABILIDADES PASIVAS ---

export const VOLUNTAD_DE_ACERO: Habilidad = {
    id: 'skill-warrior-steel-will',
    nombre: 'Voluntad de Acero',
    descripcion: 'Tu determinación endurece tus defensas arcanas. Aumenta la efectividad de todas tus habilidades de escudo en un porcentaje.',
    tipo: 'Pasiva',
    objetivo: 'Propio',
    clase: 'Guerrero',
    nivelRequerido: 4,
    maestria: {
        costeMejora: [2, 2, 3, 3, 4],
        efectosPorNivel: { valor: ['5%', '7%', '9%', '12%', '15%', '20%'] },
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
    maestria: {
        costeMejora: [3, 4, 4, 5, 6],
        efectosPorNivel: { valor: [5, 8, 11, 15, 20, 25] },
    },
};


export const ALL_WARRIOR_SKILLS: Habilidad[] = [
    CORTE_PODEROSO, CORTE_PODEROSO_PRO, CORTE_PODEROSO_MAX,
    SEGUNDO_ALIENTO, SEGUNDO_ALIENTO_PRO, SEGUNDO_ALIENTO_MAX,
    GOLPE_DE_ESCUDO, GOLPE_DE_ESCUDO_PRO, GOLPE_DE_ESCUDO_MAX,
    GRITO_DE_GUERRA, GRITO_DE_GUERRA_PRO, GRITO_DE_GUERRA_MAX,
    BARRIDO_CICLONICO, BARRIDO_CICLONICO_PRO, BARRIDO_CICLONICO_MAX,
    BALUARTE_INAMOVIBLE, BALUARTE_INAMOVIBLE_PRO, BALUARTE_INAMOVIBLE_MAX,
    GOLPE_RESONANTE, GOLPE_RESONANTE_PRO, GOLPE_RESONANTE_MAX,
    REUNIR_FUERZAS, REUNIR_FUERZAS_PRO, REUNIR_FUERZAS_MAX,
    VOLUNTAD_DE_ACERO,
    SENTENCIA_DE_GUERRA,
    CORAZON_DE_LEON,
];

export const WARRIOR_SKILL_CHOICES: Record<number, Habilidad[]> = {
    1: [CORTE_PODEROSO, SEGUNDO_ALIENTO],
    3: [GOLPE_DE_ESCUDO, GRITO_DE_GUERRA],
    5: [BARRIDO_CICLONICO, BALUARTE_INAMOVIBLE],
    7: [GOLPE_RESONANTE, REUNIR_FUERZAS],
    10: [SENTENCIA_DE_GUERRA, CORAZON_DE_LEON],
};
