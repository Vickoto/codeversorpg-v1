/**
 * @fileOverview Plano del Maniquí del Héroe.
 * Una entidad base sin clase, sin alma, lista para ser poseída.
 * v2.0: Se inicializa statsDerivadas con todas sus propiedades para prevenir el error TypeError.
 */
import type { Personaje } from '@/lib/types';
import { INVENTARIO_PRUEBA_INICIAL } from '../inventario_test';
import { recalculateStats } from '@/lib/stats';
import { CODEX_NOVATO_PRUEBA } from '../codex_test';

const baseAttributes = {
    fuerza: 1, agilidad: 1, destreza: 1, inteligencia: 1,
    vitalidad: 1, constitucion: 1, suerte: 1,
};

const initialStatsDerivadas: Personaje['statsDerivadas'] = {
    hpActual: 1, hpMax: 1, escudo: 0, ppActual: 0, ppMax: 0, energiaActual: 1, energiaMax: 1,
    manaActual: 1, manaMax: 1, ataqueFisicoMin: 0, ataqueFisicoMax: 0,
    ataqueMagicoMin: 0, ataqueMagicoMax: 0, defensaFisica: 0, defensaMagica: 0,
    precision: 0, evasion: 0, velocidadAtaque: 1, probCritico: 0, dañoCritico: 150,
    pasos: 1, resistenciaVeneno: 0, resistenciaParalisis: 0, resistenciaPetrificacion: 0,
    resistenciaSangrado: 0, resistenciaQuemadura: 0, resistenciaSilencio: 0, resistenciaCeguera: 0,
    resistenciaConfusion: 0, resistenciaSueño: 0, resistenciaMaldicion: 0, resistenciaAturdimiento: 0,
    bonoDañoFisicoPorcentual: 0, bonoDañoMagicoPorcentual: 0, bonoCuracionPorcentual: 0, bonoEscudoPorcentual: 0,
    reduccionCostoManaPorcentual: 0, reduccionCostoEnergiaPorcentual: 0, aumentoHpPorcentual: 0,
    aumentoManaPorcentual: 0, aumentoEnergiaPorcentual: 0, aumentoDefensaFisicaPorcentual: 0, aumentoDefensaMagicaPorcentual: 0,
    reduccionDañoFisicoPorcentual: 0, probAturdimientoBono: 0,
    dañoQuemaduraPorTurno: 0, dañoVenenoPorTurno: 0, dañoSangradoPorTurno: 0,
    dañoCorrupcionArcanaPorTurno: 0, dañoMaldicionNecroticaPorTurno: 0, dañoCongelacionProfundaPorTurno: 0,
    dañoElectrocuciónPorTurno: 0, dañoDescomposicionAcidaPorTurno: 0, dañoPlagaDeLangostasPorTurno: 0,
    drenadoTormentoPsiquicoPorTurno: 0, dañoCuchillaVientoPorTurno: 0, dañoFamiliarArcanoPorTurno: 0,
    curacionRegeneracionVitalPorTurno: 0, restauracionManaPorTurno: 0, restauracionEnergiaPorTurno: 0,
    escudoDeLuzPorTurno: 0, bonoFuerzaBuff: 0, reduccionDefensaDebuff: 0, reduccionVelocidadAtaqueDebuff: 0,
    probTotalAturdimientoGolpeEscudo: 0,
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

export const MANNEQUIN_BLUEPRINT: Personaje = {
    ...basePersonaje,
    statsDerivadas: initialStatsDerivadas,
};
