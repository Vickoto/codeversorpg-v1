/**
 * @fileOverview Plano del Alma del Novato.
 * Define la esencia de un Novato de prueba a nivel 100 para poseer al Maniquí.
 * AHORA CON LA NUEVA LEY DE PROGRESIÓN DE JOB ACELERADA.
 */
import type { Personaje } from '@/lib/types';
import { CODEX_NOVATO_PRUEBA } from '../codex_test';

const getXpParaSiguienteNivelJob = (nivel: number): number => {
    return Math.floor(50 * Math.pow(1.15, nivel - 1));
};

// --- LEY DE PROGRESIÓN DE JOB DEL NOVATO (HASTA NIVEL 10) ---
// Nivel 1: +1 PJ
// Nivel 2: +2 PJ
// Nivel 3: +3 PJ
// Nivel 4: +2 PJ
// Nivel 5: +5 PJ (Ultimate)
// Nivel 6: +2 PJ
// Nivel 7: +3 PJ
// Nivel 8: +2 PJ
// Nivel 9: +3 PJ
// Nivel 10: +7 PJ (Bono final)
// TOTAL a Nivel 10: 30 PJ
const PUNTOS_JOB_NOVATO_LVL_100 = 30; // Simulado a nivel 100, pero con los puntos de 10.

export const NOVICE_SOUL: Partial<Personaje> = {
    clase: 'Novato',
    nivel: 100,
    puntosDisponibles: 99, // 1 por nivel
    job: {
        jobId: 'novice',
        nombreJob: 'Novato',
        nivelJob: 10, // Límite conceptual para la progresión de habilidades
        xpJob: 0,
        xpSiguienteNivelJob: getXpParaSiguienteNivelJob(10),
        puntosJob: PUNTOS_JOB_NOVATO_LVL_100,
    },
    atributos: {
        fuerza: 10,
        agilidad: 10,
        destreza: 10,
        inteligencia: 10,
        vitalidad: 10,
        constitucion: 10,
        suerte: 10,
    },
    statsDerivadas: {
      hpActual: 1, hpMax: 1, ppActual: 0, ppMax: 0, energiaActual: 1, energiaMax: 1,
      manaActual: 1, manaMax: 1, ataqueFisicoMin: 0, ataqueFisicoMax: 0,
      ataqueMagicoMin: 0, ataqueMagicoMax: 0, defensaFisica: 0, defensaMagica: 0,
      precision: 0, evasion: 0, velocidadAtaque: 1, probCritico: 0, dañoCritico: 150,
      pasos: 1, resistenciaVeneno: 0, resistenciaParalisis: 0, resistenciaPetrificacion: 0,
      resistenciaSangrado: 0, resistenciaQuemadura: 0, resistenciaSilencio: 0, resistenciaCeguera: 0,
      resistenciaConfusion: 0, resistenciaSueño: 0, resistenciaMaldicion: 0,
    },
    equipo: {
        cabeza: null, hombros: null, pecho: null, guantes: null, piernas: null, pies: null,
        arma: null, escudo: null, armaDosManos: null, amuleto: null, anillo1: null,
        capa: null, aretes: null,
        codex: CODEX_NOVATO_PRUEBA,
    },
     inventario: {
        consumibles: [],
        materiales: [],
        objetosClave: [],
        equipamiento: [CODEX_NOVATO_PRUEBA],
        otro: [],
    },
    habilidadesAprendidas: [],
    habilidadesEquipadas: [],
    habilidadesPasivasEquipadas: [],
};
