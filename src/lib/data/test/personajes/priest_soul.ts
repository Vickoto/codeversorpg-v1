/**
 * @fileOverview Plano del Alma del Sacerdote.
 * Define la esencia de un Sacerdote de prueba a nivel 22 para poseer al Maniquí.
 */
import type { Personaje } from '@/lib/types';
import { CODEX_SACERDOTE_PRUEBA } from '../codex_test';

const getXpParaSiguienteNivelJob = (nivel: number): number => {
    return Math.floor(50 * Math.pow(1.15, nivel - 1));
};

export const PRIEST_SOUL: Partial<Personaje> = {
    clase: 'Sacerdote',
    nivel: 22,
    puntosDisponibles: 21,
    job: {
        jobId: 'priest',
        nombreJob: 'Sacerdote',
        nivelJob: 22,
        xpJob: 0,
        xpSiguienteNivelJob: getXpParaSiguienteNivelJob(22),
        puntosJob: 22,
    },
    atributos: {
        fuerza: 6,
        agilidad: 7,
        destreza: 8,
        inteligencia: 20, // Atributo principal
        vitalidad: 18, // Atributo secundario
        constitucion: 11,
        suerte: 10,
    },
    equipo: {
        cabeza: null, hombros: null, pecho: null, guantes: null, piernas: null, pies: null,
        arma: null, escudo: null, armaDosManos: null, amuleto: null, anillo1: null,
        capa: null, aretes: null,
        codex: CODEX_SACERDOTE_PRUEBA,
    },
     inventario: {
        consumibles: [],
        materiales: [],
        objetosClave: [],
        equipamiento: [CODEX_SACERDOTE_PRUEBA],
        otro: [],
    },
    habilidadesAprendidas: [],
    habilidadesEquipadas: [],
    habilidadesPasivasEquipadas: [],
};
