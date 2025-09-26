/**
 * @fileOverview Plano del Maniquí del Héroe.
 * Una entidad base sin clase, sin alma, lista para ser poseída.
 */
import type { Personaje } from '@/lib/types';
import { INVENTARIO_PRUEBA_INICIAL } from '../inventario_test';
import { recalculateStats } from '@/lib/stats';
import { CODEX_NOVATO_PRUEBA } from '../codex_test';

const baseAttributes = {
    fuerza: 1, agilidad: 1, destreza: 1, inteligencia: 1,
    vitalidad: 1, constitucion: 1, suerte: 1,
};

const basePersonaje: Omit<Personaje, 'statsDerivadas'> = {
    userId: 'test-user',
    nombre: 'Maniquí del Héroe',
    apodo: 'El Recipiente',
    raza: 'Constructo',
    clase: 'Sin Alma',
    nivel: 1,
    xp: 0,
    xpSiguienteNivel: 100,
    puntosDisponibles: 0,
    codex: 0,
    job: { jobId: 'none', nombreJob: 'Ninguno', nivelJob: 1, xpJob: 0, xpSiguienteNivelJob: 1, puntosJob: 0 },
    atributos: baseAttributes,
    equipo: {
        cabeza: null, hombros: null, pecho: null, guantes: null, piernas: null, pies: null,
        arma: null, escudo: null, armaDosManos: null, amuleto: null, anillo1: null,
        capa: null, aretes: null, codex: null, // Sin alma por defecto
    },
    inventario: JSON.parse(JSON.stringify(INVENTARIO_PRUEBA_INICIAL)),
    habilidadesAprendidas: [],
    ultimateActivaEquipada: null,
    ultimatePasivaEquipada: null,
    habilidadesPasivasEquipadas: [],
    logros: [],
    buildsGuardadas: {},
    avatarUrl: 'https://picsum.photos/seed/mannequin/400/400',
    battleSpriteUrl: '/sprites/novice_hero_sim.png',
    bannerUrl: 'https://picsum.photos/seed/test-banner/1200/400',
    imageHint: 'training dummy mannequin',
    haRecibidoEquipoNovato: true,
    haRecibidoPaqueteNovato: true,
    haVistoIntro: true,
    haVistoGuiaHub: true,
};

const { stats } = recalculateStats(basePersonaje as Personaje);

export const MANNEQUIN_BLUEPRINT: Personaje = {
    ...basePersonaje,
    statsDerivadas: stats,
};
