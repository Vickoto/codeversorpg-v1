/**
 * @fileOverview Plano de Pruebas para el Personaje Mago Nivel 20.
 */
import type { Personaje } from '@/lib/types';
import { INVENTARIO_PRUEBA_INICIAL } from '../inventario_test';
import { CODEX_MAGO_PRUEBA } from '../codex_test';
import { recalculateStats } from '@/lib/stats';

const baseAttributes = {
    fuerza: 3, agilidad: 8, destreza: 10, inteligencia: 18,
    vitalidad: 8, constitucion: 6, suerte: 7,
};

const basePersonaje: Omit<Personaje, 'statsDerivadas'> = {
    userId: 'test-user',
    nombre: 'Mago de Pruebas',
    apodo: 'El Tejedor de Hechizos',
    raza: 'Elfo',
    clase: 'Mago',
    nivel: 20,
    xp: 0,
    xpSiguienteNivel: 3000,
    puntosDisponibles: 20,
    codex: 10000,
    job: { jobId: 'mage', nombreJob: 'Mago', nivelJob: 20, xpJob: 0, xpSiguienteNivelJob: 800, puntosJob: 20 },
    atributos: baseAttributes,
    equipo: {
        cabeza: null, hombros: null, pecho: null, guantes: null, piernas: null, pies: null,
        arma: null, escudo: null, armaDosManos: null, amuleto: null, anillo1: null,
        capa: null, aretes: null, codex: CODEX_MAGO_PRUEBA,
    },
    inventario: {
        ...JSON.parse(JSON.stringify(INVENTARIO_PRUEBA_INICIAL)),
        equipamiento: INVENTARIO_PRUEBA_INICIAL.equipamiento.filter(i => i.id !== CODEX_MAGO_PRUEBA.id)
    },
    habilidadesAprendidas: [],
    habilidadesEquipadas: [null, null, null, null, null],
    habilidadesPasivasEquipadas: [],
    logros: [],
    buildsGuardadas: {},
    avatarUrl: 'https://picsum.photos/seed/mage-test/400/400',
    bannerUrl: 'https://picsum.photos/seed/test-banner/1200/400',
    imageHint: 'fantasy mage character',
    haRecibidoEquipoNovato: true,
    haRecibidoPaqueteNovato: true,
    haVistoIntro: true,
    haVistoGuiaHub: true,
};

const { stats } = recalculateStats(basePersonaje as Personaje);

export const MAGE_TEST_BLUEPRINT: Personaje = {
    ...basePersonaje,
    statsDerivadas: stats,
};
