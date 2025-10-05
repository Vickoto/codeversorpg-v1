/**
 * @fileOverview Plano del Maniquí del Héroe.
 * Una entidad base sin clase, sin alma, lista para ser poseída.
 * v3.0: Se adapta al nuevo tipo `Personaje` y se eliminan los stats derivados hardcodeados.
 */
import type { Personaje } from '@/lib/types';
import { INVENTARIO_PRUEBA_INICIAL } from '../inventario_test';
import { CODEX_NOVATO_PRUEBA } from '../codex_test';

export const MANNEQUIN_BLUEPRINT: Personaje = {
    userId: 'mannequin-01',
    nombre: 'Maniquí de Prueba',
    apodo: 'El Recipiente',
    raza: 'Constructo',
    clase: 'Novato',
    nivel: 10,
    xp: 0,
    xpSiguienteNivel: 1000,
    puntosDisponibles: 10,
    codex: 0,
    job: { jobId: 'novice', nombreJob: 'Novato', nivelJob: 1, xpJob: 0, xpSiguienteNivelJob: 50, puntosJob: 2 },
    atributos: { fuerza: 5, agilidad: 5, destreza: 5, inteligencia: 5, vitalidad: 5, constitucion: 5, suerte: 5 },
    statsDerivadas: {} as any, // Será llenado por recalculateStats
    equipo: { cabeza:null, hombros:null, pecho:null, guantes:null, piernas:null, pies:null, arma:null, escudo:null, armaDosManos:null, amuleto:null, anillo1:null, capa:null, aretes:null, codex: CODEX_NOVATO_PRUEBA },
    inventario: INVENTARIO_PRUEBA_INICIAL,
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
