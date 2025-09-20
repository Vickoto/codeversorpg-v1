/**
 * @fileOverview Plano de Pruebas para el Personaje Guerrero Nivel 10.
 */
import type { Personaje } from '@/lib/types';
import { INVENTARIO_PRUEBA_INICIAL } from '../inventario_test';
import { CODEX_GUERRERO_PRUEBA } from '../codex_test';
import { recalculateStats } from '@/lib/stats';
import { ATAQUE_BASICO } from '../../skills/novice';

const baseAttributes = {
    fuerza: 15, agilidad: 7, destreza: 8, inteligencia: 3,
    vitalidad: 12, constitucion: 10, suerte: 5,
};

const basePersonaje: Omit<Personaje, 'statsDerivadas'> = {
    userId: 'test-user',
    nombre: 'Guerrero de Pruebas',
    apodo: 'El Muro de Acero',
    raza: 'Humano',
    clase: 'Guerrero',
    nivel: 20, // Nivel de personaje ajustado
    xp: 0,
    xpSiguienteNivel: 3000,
    puntosDisponibles: 20,
    codex: 10000,
    job: { jobId: 'warrior', nombreJob: 'Guerrero', nivelJob: 20, xpJob: 0, xpSiguienteNivelJob: 800, puntosJob: 20 },
    atributos: baseAttributes,
    equipo: {
        cabeza: null, hombros: null, pecho: null, guantes: null, piernas: null, pies: null,
        arma: null, escudo: null, armaDosManos: null, amuleto: null, anillo1: null,
        capa: null, aretes: null, codex: CODEX_GUERRERO_PRUEBA,
    },
    inventario: {
        ...JSON.parse(JSON.stringify(INVENTARIO_PRUEBA_INICIAL)),
        equipamiento: INVENTARIO_PRUEBA_INICIAL.equipamiento.filter(i => i.id !== CODEX_GUERRERO_PRUEBA.id)
    },
    habilidadesAprendidas: [],
    habilidadesEquipadas: [],
    habilidadesPasivasEquipadas: [],
    logros: [],
    buildsGuardadas: {},
    avatarUrl: 'https://picsum.photos/seed/warrior-test/400/400',
    bannerUrl: 'https://picsum.photos/seed/test-banner/1200/400',
    imageHint: 'armored knight fantasy',
    haRecibidoEquipoNovato: true,
    haRecibidoPaqueteNovato: true,
    haVistoIntro: true,
    haVistoGuiaHub: true,
};

const { stats } = recalculateStats(basePersonaje as Personaje);

export const WARRIOR_TEST_BLUEPRINT: Personaje = {
    ...basePersonaje,
    statsDerivadas: stats,
};
