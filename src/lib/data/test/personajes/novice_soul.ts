/**
 * @fileOverview Plano del Alma del Novato.
 * Define la esencia de un Novato de prueba a nivel 100 para poseer al Maniquí.
 * AHORA CON LA NUEVA LEY DE PROGRESIÓN DE JOB ACELERADA y un inventario para pruebas.
 */
import type { Personaje, InventoryItem } from '@/lib/types';
import { CODEX_NOVATO_PRUEBA } from '../codex_test';
import { PIEL_LOBO } from '../../items/materials';
import { POCION_CURACION_PEQUENA } from '../../items/consumables';

const getXpParaSiguienteNivelJob = (nivel: number): number => {
    return Math.floor(50 * Math.pow(1.15, nivel - 1));
};

// --- LEY DE PROGRESIÓN DE JOB DEL NOVATO (HASTA NIVEL 10) ---
const PUNTOS_JOB_NOVATO_LVL_100 = 30; 

const inventarioInicialAlmaNovato: Personaje['inventario'] = {
    consumibles: [
        {...JSON.parse(JSON.stringify(POCION_CURACION_PEQUENA)), cantidad: 5}
    ],
    materiales: [
        {...JSON.parse(JSON.stringify(PIEL_LOBO)), cantidad: 10}
    ],
    objetosClave: [],
    equipamiento: [], // El equipo de prueba se añade desde la armería
    otro: [],
};


export const NOVICE_SOUL: Partial<Personaje> = {
    clase: 'Novato',
    nivel: 100,
    puntosDisponibles: 99, // 1 por nivel
    codex: 1000, // Codex inicial para pruebas de tienda
    job: {
        jobId: 'novice',
        nombreJob: 'Novato',
        nivelJob: 10, // Límite conceptual para la progresión de habilidades
        xpJob: 0,
        xpSiguienteNivelJob: getXpParaSiguienteNivelJob(10),
        puntosJob: PUNTOS_JOB_NOVATO_LVL_100,
    },
    atributos: {
        fuerza: 10,
        agilidad: 10,
        destreza: 10,
        inteligencia: 10,
        vitalidad: 10,
        constitucion: 10,
        suerte: 10,
    },
    statsDerivadas: {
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
    },
    equipo: {
        cabeza: null, hombros: null, pecho: null, guantes: null, piernas: null, pies: null,
        arma: null, escudo: null, armaDosManos: null, amuleto: null, anillo1: null,
        capa: null, aretes: null,
        codex: CODEX_NOVATO_PRUEBA,
    },
     inventario: inventarioInicialAlmaNovato,
    habilidadesAprendidas: [],
    habilidadesEquipadas: [],
    habilidadesPasivasEquipadas: [],
};
