/**
 * @fileOverview Plano del Arquetipo del Novato de Prueba.
 * Este archivo define un personaje Novato de nivel 10 completamente funcional,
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
    nivel: 10,
    xp: 0,
    xpSiguienteNivel: 1000,
    puntosDisponibles: 10,
    codex: 1000,
    job: {
        jobId: 'novice',
        nombreJob: 'Novato',
        nivelJob: 1,
        xpJob: 0,
        xpSiguienteNivelJob: getXpParaSiguienteNivelJob(1),
        puntosJob: 2, // 2 PJ por nivel para el Novato
    },
    atributos: {
        fuerza: 5,
        agilidad: 5,
        destreza: 5,
        inteligencia: 5,
        vitalidad: 5,
        constitucion: 5,
        suerte: 5,
    },
    equipo: {
        cabeza: null, hombros: null, pecho: null, guantes: null, piernas: null, pies: null,
        arma: null, escudo: null, armaDosManos: null, amuleto: null, anillo1: null,
        capa: null, aretes: null,
        codex: CODEX_NOVATO_PRUEBA,
    },
    inventario: JSON.parse(JSON.stringify(INVENTARIO_PRUEBA_INICIAL)),
    habilidadesAprendidas: [],
    habilidadesEquipadas: [null, null, null, null, null],
    habilidadesPasivasEquipadas: [],
    logros: [],
    buildsGuardadas: {},
    avatarUrl: 'https://picsum.photos/seed/novicetest/400/400',
    bannerUrl: 'https://picsum.photos/seed/test-banner/1200/400',
    imageHint: 'young adventurer portrait',
    battleSpriteUrl: '/sprites/player/novice_hero_sim.png',
    haRecibidoEquipoNovato: false,
    haRecibidoPaqueteNovato: false,
    haVistoIntro: true,
    haVistoGuiaHub: true,
};

const { stats } = recalculateStats(basePersonaje as Personaje);

export const NOVICE_TEST_BLUEPRINT: Personaje = {
    ...basePersonaje,
    statsDerivadas: stats,
};
