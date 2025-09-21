/**
 * @fileOverview Plano del Alma del Asesino.
 * Define la esencia de un Asesino de prueba a nivel 100 para poseer al Maniquí.
 */
import type { Personaje } from '@/lib/types';
import { CODEX_ASESINO_PRUEBA } from '../codex_test';

const getXpParaSiguienteNivelJob = (nivel: number): number => {
    return Math.floor(50 * Math.pow(1.15, nivel - 1));
};

export const ASSASSIN_SOUL: Partial<Personaje> = {
    clase: 'Asesino',
    nivel: 100,
    puntosDisponibles: 99,
    job: {
        jobId: 'assassin',
        nombreJob: 'Asesino',
        nivelJob: 100,
        xpJob: 0,
        xpSiguienteNivelJob: getXpParaSiguienteNivelJob(100),
        puntosJob: 100,
    },
    atributos: {
        fuerza: 18,
        agilidad: 22,
        destreza: 16,
        inteligencia: 5,
        vitalidad: 10,
        constitucion: 7,
        suerte: 12,
    },
    equipo: {
        cabeza: null, hombros: null, pecho: null, guantes: null, piernas: null, pies: null,
        arma: null, escudo: null, armaDosManos: null, amuleto: null, anillo1: null,
        capa: null, aretes: null,
        codex: CODEX_ASESINO_PRUEBA,
    },
     inventario: {
        consumibles: [],
        materiales: [],
        objetosClave: [],
        equipamiento: [CODEX_ASESINO_PRUEBA],
        otro: [],
    },
    habilidadesAprendidas: [],
    habilidadesEquipadas: [],
    habilidadesPasivasEquipadas: [],
};
