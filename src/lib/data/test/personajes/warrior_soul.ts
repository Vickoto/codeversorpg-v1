/**
 * @fileOverview Plano del Alma del Guerrero.
 * Define la esencia de un Guerrero de prueba a nivel 100 para poseer al Maniquí.
 */
import type { Personaje } from '@/lib/types';
import { CODEX_GUERRERO_PRUEBA } from '../codex_test';

const getXpParaSiguienteNivelJob = (nivel: number): number => {
    return Math.floor(50 * Math.pow(1.15, nivel - 1));
};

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
        puntosJob: 100,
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
