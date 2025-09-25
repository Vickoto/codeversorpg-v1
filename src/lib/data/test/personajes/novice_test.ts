/**
 * @fileOverview Plano del Arquetipo del Novato de Prueba.
 * Este archivo define un personaje Novato de nivel 100 completamente funcional,
 * listo para ser invocado en entornos de simulación.
 */
import type { Personaje } from '@/lib/types';
import { INVENTARIO_PRUEBA_INICIAL } from '../inventario_test';
import { recalculateStats } from '@/lib/stats';
import { CODEX_NOVATO_PRUEBA } from '../codex_test';
import { PRIMEROS_PASOS, DETERMINACION_DEL_NOVATO } from '@/lib/data/skills/novice';

const getXpParaSiguienteNivelJob = (nivel: number): number => {
    return Math.floor(50 * Math.pow(1.15, nivel - 1));
};

const basePersonaje: Omit<Personaje, 'statsDerivadas'> = {
    userId: 'test-user',
    nombre: 'Novato de Prueba',
    apodo: 'El Eterno Aprendiz',
    raza: 'Simulacro',
    clase: 'Novato',
    nivel: 100,
    xp: 0,
    xpSiguienteNivel: 10000,
    puntosDisponibles: 99,
    codex: 5000,
    job: {
        jobId: 'novice',
        nombreJob: 'Novato',
        nivelJob: 100,
        xpJob: 0,
        xpSiguienteNivelJob: getXpParaSiguienteNivelJob(100),
        puntosJob: 198, // Doble de puntos por ser Novato
    },
    atributos: {
        fuerza: 10, agilidad: 10, destreza: 10, inteligencia: 10,
        vitalidad: 10, constitucion: 10, suerte: 10,
    },
    equipo: {
        cabeza: null, hombros: null, pecho: null, guantes: null, piernas: null, pies: null,
        arma: null, escudo: null, armaDosManos: null, amuleto: null, anillo1: null,
        capa: null, aretes: null,
        codex: CODEX_NOVATO_PRUEBA,
    },
    inventario: JSON.parse(JSON.stringify(INVENTARIO_PRUEBA_INICIAL)),
    habilidadesAprendidas: [
        { habilidadId: PRIMEROS_PASOS.id, nivelMaestria: 1, xpMaestria: 0, xpProximoNivelMaestria: 100 },
        { habilidadId: DETERMINACION_DEL_NOVATO.id, nivelMaestria: 1, xpMaestria: 0, xpProximoNivelMaestria: 100 },
    ],
    habilidadesEquipadas: [
        { habilidadId: PRIMEROS_PASOS.id, nivelMaestria: 1, xpMaestria: 0, xpProximoNivelMaestria: 100 },
        null, null, null, null
    ],
    habilidadesPasivasEquipadas: [
        { habilidadId: DETERMINACION_DEL_NOVATO.id, nivelMaestria: 1, xpMaestria: 0, xpProximoNivelMaestria: 100 }
    ],
    logros: [],
    buildsGuardadas: {},
    avatarUrl: 'https://picsum.photos/seed/novicetest/400/400',
    bannerUrl: 'https://picsum.photos/seed/test-banner/1200/400',
    imageHint: 'young adventurer portrait',
    haRecibidoEquipoNovato: true,
    haRecibidoPaqueteNovato: true,
    haVistoIntro: true,
    haVistoGuiaHub: true,
};

const { stats } = recalculateStats(basePersonaje as Personaje);

export const NOVICE_TEST_BLUEPRINT: Personaje = {
    ...basePersonaje,
    statsDerivadas: stats,
};
