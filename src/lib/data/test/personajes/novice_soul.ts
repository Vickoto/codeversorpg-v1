/**
 * @fileOverview Plano del Alma del Novato.
 * Define la esencia de un Novato de prueba a nivel 100 para poseer al Maniquí.
 */
import type { Personaje } from '@/lib/types';
import { CODEX_NOVATO_PRUEBA } from '../codex_test';

const getXpParaSiguienteNivelJob = (nivel: number): number => {
    return Math.floor(50 * Math.pow(1.15, nivel - 1));
};

export const NOVICE_SOUL: Partial<Personaje> = {
    clase: 'Novato',
    nivel: 100,
    puntosDisponibles: 99, // 1 por nivel
    job: {
        jobId: 'novice',
        nombreJob: 'Novato',
        nivelJob: 100,
        xpJob: 0,
        xpSiguienteNivelJob: getXpParaSiguienteNivelJob(100),
        puntosJob: 198, // Doble de puntos por ser Novato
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
        // ... valores base ...
        manaMax: 0,
        energiaMax: 0,
        // ... el resto de stats se calcularán dinámicamente ...
    } as Personaje['statsDerivadas'],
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
