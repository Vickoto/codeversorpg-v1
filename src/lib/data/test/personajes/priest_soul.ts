/**
 * @fileOverview Plano del Alma del Sacerdote.
 * Define la esencia de un Sacerdote de prueba a nivel 100 para poseer al Maniquí.
 */
import type { Personaje } from '@/lib/types';
import { CODEX_SACERDOTE_PRUEBA } from '../codex_test';

const getXpParaSiguienteNivelJob = (nivel: number): number => {
    return Math.floor(50 * Math.pow(1.15, nivel - 1));
};

export const PRIEST_SOUL: Partial<Personaje> = {
    clase: 'Sacerdote',
    nivel: 100,
    puntosDisponibles: 99,
    job: {
        jobId: 'priest',
        nombreJob: 'Sacerdote',
        nivelJob: 100,
        xpJob: 0,
        xpSiguienteNivelJob: getXpParaSiguienteNivelJob(100),
        puntosJob: 100,
    },
    atributos: {
        fuerza: 7,
        agilidad: 8,
        destreza: 10,
        inteligencia: 20,
        vitalidad: 18,
        constitucion: 12,
        suerte: 15,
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
