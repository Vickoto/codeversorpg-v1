/**
 * @fileOverview Plano del Alma del Mago.
 * Define la esencia de un Mago de prueba a nivel 22 para poseer al Maniquí.
 */
import type { Personaje } from '@/lib/types';
import { CODEX_MAGO_PRUEBA } from '../codex_test';

const getXpParaSiguienteNivelJob = (nivel: number): number => {
    return Math.floor(50 * Math.pow(1.15, nivel - 1));
};

export const MAGE_SOUL: Partial<Personaje> = {
    clase: 'Mago',
    nivel: 22,
    puntosDisponibles: 21,
    job: {
        jobId: 'mage',
        nombreJob: 'Mago',
        nivelJob: 22,
        xpJob: 0,
        xpSiguienteNivelJob: getXpParaSiguienteNivelJob(22),
        puntosJob: 22,
    },
    atributos: {
        fuerza: 5,
        agilidad: 8,
        destreza: 12,
        inteligencia: 20, // Atributo principal
        vitalidad: 8,
        constitucion: 7,
        suerte: 10,
    },
    equipo: {
        cabeza: null, hombros: null, pecho: null, guantes: null, piernas: null, pies: null,
        arma: null, escudo: null, armaDosManos: null, amuleto: null, anillo1: null,
        capa: null, aretes: null,
        codex: CODEX_MAGO_PRUEBA,
    },
     inventario: {
        consumibles: [],
        materiales: [],
        objetosClave: [],
        equipamiento: [CODEX_MAGO_PRUEBA],
        otro: [],
    },
    habilidadesAprendidas: [],
    habilidadesEquipadas: [],
    habilidadesPasivasEquipadas: [],
};
