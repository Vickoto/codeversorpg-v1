/**
 * @fileOverview Plano del Alma del Guardabosques.
 * Define la esencia de un Guardabosques de prueba a nivel 22 para poseer al Maniquí.
 */
import type { Personaje } from '@/lib/types';
import { CODEX_GUARDABOSQUES_PRUEBA } from '../codex_test';

const getXpParaSiguienteNivelJob = (nivel: number): number => {
    return Math.floor(50 * Math.pow(1.15, nivel - 1));
};

export const RANGER_SOUL: Partial<Personaje> = {
    clase: 'Guardabosques',
    nivel: 22,
    puntosDisponibles: 21,
    job: {
        jobId: 'ranger',
        nombreJob: 'Guardabosques',
        nivelJob: 22,
        xpJob: 0,
        xpSiguienteNivelJob: getXpParaSiguienteNivelJob(22),
        puntosJob: 22,
    },
    atributos: {
        fuerza: 10,
        agilidad: 20, // Atributo principal
        destreza: 18, // Atributo principal
        inteligencia: 6,
        vitalidad: 12,
        constitucion: 8,
        suerte: 12,
    },
    equipo: {
        cabeza: null, hombros: null, pecho: null, guantes: null, piernas: null, pies: null,
        arma: null, escudo: null, armaDosManos: null, amuleto: null, anillo1: null,
        capa: null, aretes: null,
        codex: CODEX_GUARDABOSQUES_PRUEBA,
    },
     inventario: {
        consumibles: [],
        materiales: [],
        objetosClave: [],
        equipamiento: [CODEX_GUARDABOSQUES_PRUEBA],
        otro: [],
    },
    habilidadesAprendidas: [],
    habilidadesEquipadas: [],
    habilidadesPasivasEquipadas: [],
};
