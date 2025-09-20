/**
 * @fileOverview Plano de Pruebas para el Personaje Guerrero Nivel 10.
 */
import type { Personaje } from '@/lib/types';
import { INVENTARIO_PRUEBA_INICIAL } from '../inventario_test';
import { CODEX_GUERRERO_PRUEBA } from '../codex_test';
import { recalculateStats } from '@/lib/stats';

// Atributos base mejorados que suman 50 puntos.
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
    nivel: 10,
    xp: 0,
    xpSiguienteNivel: 1200,
    puntosDisponibles: 10,
    codex: 10000,
    job: { jobId: 'warrior', nombreJob: 'Guerrero', nivelJob: 1, xpJob: 0, xpSiguienteNivelJob: 50, puntosJob: 0 },
    atributos: baseAttributes,
    equipo: {
        cabeza: null, hombros: null, pecho: null, guantes: null, piernas: null, pies: null,
        arma: null, escudo: null, armaDosManos: null, amuleto: null, anillo1: null,
        capa: null, aretes: null, codex: CODEX_GUERRERO_PRUEBA,
    },
     // Usa la bolsa de pruebas universal, que ahora contiene todos los códices.
    // Quitamos el Códex del Guerrero de la bolsa porque ya está equipado.
    inventario: {
        ...JSON.parse(JSON.stringify(INVENTARIO_PRUEBA_INICIAL)),
        equipamiento: INVENTARIO_PRUEBA_INICIAL.equipamiento.filter(i => i.id !== CODEX_GUERRERO_PRUEBA.id)
    },
    habilidadesAprendidas: [],
    habilidadesEquipadas: { slot1: null, slot2: null, slot3: null, slot4: null, ultimate: null },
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

// Se calculan las stats derivadas una vez para tener el plano completo.
const { stats } = recalculateStats(basePersonaje as Personaje);

export const WARRIOR_TEST_BLUEPRINT: Personaje = {
    ...basePersonaje,
    statsDerivadas: stats,
};
