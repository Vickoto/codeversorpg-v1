/**
 * @fileOverview Plano del Alma del Guerrero.
 * Define la esencia de un Guerrero de prueba a nivel 100 para poseer al Maniquí.
 * AHORA CON LA NUEVA LEY DE PROGRESIÓN POR HITOS.
 */
import type { Personaje } from '@/lib/types';
import { CODEX_GUERRERO_PRUEBA } from '../codex_test';

const getXpParaSiguienteNivelJob = (nivel: number): number => {
    return Math.floor(50 * Math.pow(1.15, nivel - 1));
};

// --- LEY DE PROGRESIÓN DE JOB POR HITOS ---
// Niveles normales: +2 PJ
// Cada 5 niveles: +5 PJ
// Cada 10 niveles: +10 PJ
const PUNTOS_JOB_CLASE_AVANZADA_LVL_100 = (70 * 2) + (10 * 5) + (10 * 10); // 140 + 50 + 100 = 290

export const WARRIOR_SOUL: Partial<Personaje> = {
    clase: 'Guerrero',
    nivel: 100,
    puntosDisponibles: 99,
    job: {
        jobId: 'warrior',
        nombreJob: 'Guerrero',
        nivelJob: 100,
        xpJob: 0,
        xpSiguienteNivelJob: getXpParaSiguienteNivelJob(100),
        puntosJob: PUNTOS_JOB_CLASE_AVANZADA_LVL_100,
    },
    atributos: {
        fuerza: 22,
        agilidad: 10,
        destreza: 12,
        inteligencia: 5,
        vitalidad: 18,
        constitucion: 15,
        suerte: 8,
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
        codex: CODEX_GUERRERO_PRUEBA,
    },
     inventario: {
        consumibles: [],
        materiales: [],
        objetosClave: [],
        equipamiento: [CODEX_GUERRERO_PRUEBA],
        otro: [],
    },
    habilidadesAprendidas: [],
    habilidadesEquipadas: [],
    habilidadesPasivasEquipadas: [],
};
