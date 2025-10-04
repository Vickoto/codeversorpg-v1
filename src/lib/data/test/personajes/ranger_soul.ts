
/**
 * @fileOverview Plano del Alma del Guardabosques.
 * Define la esencia de un Guardabosques de prueba (Nivel 100, Job Lv. 50) para poseer al Maniquí.
 * AHORA CON LA NUEVA LEY DE PROGRESIÓN POR HITOS.
 */
import type { Personaje } from '@/lib/types';
import { CODEX_GUARDABOSQUES_PRUEBA } from '../codex_test';

const getXpParaSiguienteNivelJob = (nivel: number): number => {
    return Math.floor(50 * Math.pow(1.15, nivel - 1));
};

// --- LEY DE PROGRESIÓN DE JOB POR HITOS ---
const PUNTOS_JOB_CLASE_AVANZADA_LVL_50 = (35 * 2) + (5 * 5) + (5 * 10); // 70 + 25 + 50 = 145


export const RANGER_SOUL: Partial<Personaje> = {
    clase: 'Guardabosques',
    nivel: 100,
    puntosDisponibles: 99,
    job: {
        jobId: 'ranger',
        nombreJob: 'Guardabosques',
        nivelJob: 50,
        xpJob: 0,
        xpSiguienteNivelJob: getXpParaSiguienteNivelJob(50),
        puntosJob: PUNTOS_JOB_CLASE_AVANZADA_LVL_50,
    },
    atributos: {
        fuerza: 12,
        agilidad: 25,
        destreza: 20,
        inteligencia: 6,
        vitalidad: 10,
        constitucion: 10,
        suerte: 7,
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
        codex: CODEX_GUARDABOSQUES_PRUEBA,
    },
     inventario: {
        consumibles: [],
        materiales: [],
        objetosClave: [],
        equipamiento: [CODEX_GUARDABOSQUES_PRUEBA],
        otro: [],
    },
    habilidadesAprendidas: [],
    habilidadesEquipadas: [],
    habilidadesPasivasEquipadas: [],
};
