/**
 * @fileOverview Plano del Arquetipo del Guerrero de Prueba.
 * Define un personaje Guerrero de nivel 10 para la simulación.
 */
import type { Personaje } from '@/lib/types';
import { INVENTARIO_PRUEBA_INICIAL } from '../inventario_test';
import { recalculateStats } from '@/lib/stats';
import { CODEX_GUERRERO_PRUEBA } from '../codex_test';

const getXpParaSiguienteNivelJob = (nivel: number): number => {
    return Math.floor(80 * Math.pow(1.2, nivel - 1));
};

const basePersonaje: Omit<Personaje, 'statsDerivadas'> = {
    userId: 'test-user',
    nombre: 'Guerrero de Prueba',
    apodo: 'El Baluarte',
    raza: 'Simulacro',
    clase: 'Guerrero',
    nivel: 10,
    xp: 0,
    xpSiguienteNivel: 1000,
    puntosDisponibles: 10,
    codex: 1000,
    job: {
        jobId: 'warrior',
        nombreJob: 'Guerrero',
        nivelJob: 1,
        xpJob: 0,
        xpSiguienteNivelJob: getXpParaSiguienteNivelJob(1),
        puntosJob: 1,
    },
    atributos: {
        fuerza: 15,
        agilidad: 8,
        destreza: 10,
        inteligencia: 5,
        vitalidad: 12,
        constitucion: 14,
        suerte: 6,
    },
    equipo: {
        cabeza: null, hombros: null, pecho: null, guantes: null, piernas: null, pies: null,
        arma: null, escudo: null, armaDosManos: null, amuleto: null, anillo1: null,
        capa: null, aretes: null,
        codex: CODEX_GUERRERO_PRUEBA,
    },
    inventario: JSON.parse(JSON.stringify(INVENTARIO_PRUEBA_INICIAL)),
    habilidadesAprendidas: [],
    habilidadesEquipadas: [null, null, null, null, null],
    habilidadesPasivasEquipadas: [],
    logros: [],
    buildsGuardadas: {},
    avatarUrl: 'https://picsum.photos/seed/warriortest/400/400',
    bannerUrl: 'https://picsum.photos/seed/test-banner/1200/400',
    imageHint: 'armored warrior portrait',
    battleSpriteUrl: '/sprites/player/warrior_hero_sim.png',
    haRecibidoEquipoNovato: false,
    haRecibidoPaqueteNovato: false,
    haVistoIntro: true,
    haVistoGuiaHub: true,
};

const { stats } = recalculateStats(basePersonaje as Personaje);

export const WARRIOR_TEST_BLUEPRINT: Personaje = {
    ...basePersonaje,
    statsDerivadas: stats,
};
