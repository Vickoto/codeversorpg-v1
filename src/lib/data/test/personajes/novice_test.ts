/**
 * @fileOverview Plano de Pruebas para el Personaje Novato Nivel 10.
 */
import type { Personaje } from '@/lib/types';
import { INVENTARIO_PRUEBA_INICIAL } from '../inventario_test';
import { CODEX_NOVATO_PRUEBA } from '../codex_test';
import { recalculateStats } from '@/lib/stats';
import { ATAQUE_BASICO } from '../../skills/novice';

const baseAttributes = {
    fuerza: 5, agilidad: 5, destreza: 5, inteligencia: 5,
    vitalidad: 5, constitucion: 5, suerte: 5,
};

const basePersonaje: Omit<Personaje, 'statsDerivadas'> = {
    userId: 'test-user',
    nombre: 'Novato de Pruebas',
    apodo: 'El Sujeto 01',
    raza: 'Humano',
    clase: 'Novato',
    nivel: 10,
    xp: 0,
    xpSiguienteNivel: 1200,
    puntosDisponibles: 10,
    codex: 10000,
    job: { jobId: 'novice', nombreJob: 'Novato', nivelJob: 20, xpJob: 0, xpSiguienteNivelJob: 200, puntosJob: 20 },
    atributos: baseAttributes,
    equipo: {
        cabeza: null, hombros: null, pecho: null, guantes: null, piernas: null, pies: null,
        arma: null, escudo: null, armaDosManos: null, amuleto: null, anillo1: null,
        capa: null, aretes: null, codex: CODEX_NOVATO_PRUEBA,
    },
    inventario: {
        ...JSON.parse(JSON.stringify(INVENTARIO_PRUEBA_INICIAL)),
        equipamiento: INVENTARIO_PRUEBA_INICIAL.equipamiento.filter(i => i.id !== CODEX_NOVATO_PRUEBA.id)
    },
    habilidadesAprendidas: [{ habilidadId: ATAQUE_BASICO.id, nivelMaestria: 1 }],
    habilidadesEquipadas: { slot1: { habilidadId: ATAQUE_BASICO.id, nivelMaestria: 1 }, slot2: null, slot3: null, slot4: null, ultimate: null },
    logros: [],
    buildsGuardadas: {},
    avatarUrl: 'https://picsum.photos/seed/novice-test/400/400',
    bannerUrl: 'https://picsum.photos/seed/test-banner/1200/400',
    imageHint: 'hooded fantasy character',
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
