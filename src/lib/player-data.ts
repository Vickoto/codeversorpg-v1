import { doc, getDoc, setDoc, onSnapshot, Unsubscribe } from 'firebase/firestore';
import { getFirebaseInstances } from '@/lib/firebase';
import type { Personaje } from './types';
import { CODEX_DEL_NOVATO } from './data/items/equipment';
import { POCION_CURACION_PEQUENA, POCION_MANA_PEQUENA } from './data/items/consumables';
import { PIEL_LOBO } from './data/items/materials';
import { StalwartRecruitSet, VanguardRecruitSet } from './data/items/equipment/armor';

export const getCleanInitialPersonaje = (userId: string, displayName: string | null): Personaje => {
  const baseStats = {
    fuerza: 5, agilidad: 5, destreza: 5, inteligencia: 5,
    vitalidad: 5, constitucion: 5, suerte: 5,
  };

  const calculatedStats = {
      hpActual: 80 + (baseStats.vitalidad * 10), hpMax: 80 + (baseStats.vitalidad * 10),
      ppActual: 100, ppMax: 100,
      energiaActual: 90 + (baseStats.constitucion * 10), energiaMax: 90 + (baseStats.constitucion * 10),
      manaActual: 40 + (baseStats.inteligencia * 5), manaMax: 40 + (baseStats.inteligencia * 5),
      ataqueFisicoMin: 5 + Math.floor(baseStats.fuerza * 1.5),
      ataqueFisicoMax: 8 + Math.floor(baseStats.fuerza * 1.5),
      ataqueMagicoMin: 5 + Math.floor(baseStats.inteligencia * 1.5),
      ataqueMagicoMax: 8 + Math.floor(baseStats.inteligencia * 1.5),
      defensaFisica: Math.floor(baseStats.constitucion * 0.5),
      defensaMagica: Math.floor(baseStats.inteligencia * 0.5),
      precision: 90 + Math.floor(baseStats.destreza * 0.5),
      evasion: 5 + Math.floor(baseStats.agilidad * 0.25),
      velocidadAtaque: 1.0,
      probCritico: 5 + Math.floor(baseStats.destreza * 0.3),
      dañoCritico: 150, // Porcentaje, ej: 150
      pasos: 1,
      resistenciaVeneno: 0,
      resistenciaParalisis: 0,
      resistenciaPetrificacion: 0,
      resistenciaSangrado: 0,
      resistenciaQuemadura: 0,
      resistenciaSilencio: 0,
      resistenciaCeguera: 0,
      resistenciaConfusion: 0,
      resistenciaSueño: 0,
      resistenciaMaldicion: 0,
      // Inicialización de bonos pasivos
      bonoDañoFisicoPorcentual: 0,
      bonoDañoMagicoPorcentual: 0,
      bonoCuracionPorcentual: 0,
      reduccionCostoManaPorcentual: 0,
      reduccionCostoEnergiaPorcentual: 0,
      aumentoHpPorcentual: 0,
      aumentoManaPorcentual: 0,
      aumentoEnergiaPorcentual: 0,
  };

  // Prepara el inventario inicial asegurando copias profundas.
  const initialConsumables = [
    {...JSON.parse(JSON.stringify(POCION_CURACION_PEQUENA)), cantidad: 20},
    {...JSON.parse(JSON.stringify(POCION_MANA_PEQUENA)), cantidad: 20}
  ];
  const initialMaterials = [{...JSON.parse(JSON.stringify(PIEL_LOBO)), cantidad: 10}];
  const initialEquipment = [
    ...JSON.parse(JSON.stringify(StalwartRecruitSet)),
    ...JSON.parse(JSON.stringify(VanguardRecruitSet))
  ];

  return {
    userId,
    nombre: displayName || 'Aventurero',
    apodo: 'Novato Renacido',
    raza: 'Humano',
    clase: 'Novato',
    nivel: 1, xp: 0, xpSiguienteNivel: 100,
    puntosDisponibles: 5,
    codex: 1000,
    job: { jobId: 'novice', nombreJob: 'Novato', nivelJob: 1, xpJob: 0, xpSiguienteNivelJob: 50, puntosJob: 1 },
    atributos: baseStats,
    statsDerivadas: calculatedStats,
    equipo: { cabeza: null, hombros: null, pecho: null, guantes: null, piernas: null, pies: null, arma: null, escudo: null, armaDosManos: null, amuleto: null, anillo1: null, capa: null, aretes: null, codex: CODEX_DEL_NOVATO, },
    inventario: {
      consumibles: initialConsumables,
      materiales: initialMaterials,
      objetosClave: [],
      equipamiento: initialEquipment,
      otro: [],
    },
    habilidadesAprendidas: [],
    habilidadesEquipadas: [null, null, null, null, null],
    habilidadesPasivasEquipadas: [],
    logros: [],
    buildsGuardadas: {},
    avatarUrl: 'https://pub-af85324f993c4dfda354711174224aed.r2.dev/defaults/avatars/default-avatar.png',
    battleSpriteUrl: '/sprites/player/novice_hero_sim.png',
    bannerUrl: 'https://pub-af85324f993c4dfda354711174224aed.r2.dev/defaults/banners/default-banner.jpg',
    imageHint: 'pixel art character',
    haRecibidoEquipoNovato: true, // Se marca como recibido ya que se da al inicio
    haRecibidoPaqueteNovato: true,
    haVistoIntro: false,
    haVistoGuiaHub: false,
  };
};

// --- Función de Saneamiento ---
const sanitizePersonajeData = (data: Partial<Personaje>): Personaje => {
    const clean = getCleanInitialPersonaje(data.userId || 'error', data.nombre || 'Error');
    const sanitized = { ...clean, ...data };

    // Asegura que las propiedades de array existan
    if (!sanitized.habilidadesAprendidas) sanitized.habilidadesAprendidas = [];
    if (!sanitized.habilidadesEquipadas) sanitized.habilidadesEquipadas = [null, null, null, null, null];
    if (!sanitized.habilidadesPasivasEquipadas) sanitized.habilidadesPasivasEquipadas = [];
    if (!sanitized.logros) sanitized.logros = [];
    if (!sanitized.buildsGuardadas) sanitized.buildsGuardadas = {};
    if (!sanitized.inventario) sanitized.inventario = { consumibles: [], materiales: [], objetosClave: [], equipamiento: [], otro: [] };
    
    // Asegura que las sub-propiedades del inventario existan
    if (!sanitized.inventario.consumibles) sanitized.inventario.consumibles = [];
    if (!sanitized.inventario.materiales) sanitized.inventario.materiales = [];
    if (!sanitized.inventario.objetosClave) sanitized.inventario.objetosClave = [];
    if (!sanitized.inventario.equipamiento) sanitized.inventario.equipamiento = [];
    if (!sanitized.inventario.otro) sanitized.inventario.otro = [];

    return sanitized as Personaje;
}


export function getPlayerData(
    userId: string,
    callback: (data: Personaje | null) => void,
    onNotExists: () => void
): Unsubscribe {
    const { db } = getFirebaseInstances();
    const playerDocRef = doc(db, 'players', userId);

    const unsubscribe = onSnapshot(playerDocRef, (docSnap) => {
        if (docSnap.exists()) {
            // Sanea los datos cargados para asegurar que todas las propiedades nuevas existan
            const sanitizedData = sanitizePersonajeData(docSnap.data() as Partial<Personaje>);
            callback(sanitizedData);
        } else {
            onNotExists();
        }
    });

    return unsubscribe;
}


export async function updatePlayerData(userId: string, data: Personaje): Promise<void> {
  const { db } = getFirebaseInstances();
  const playerDocRef = doc(db, 'players', userId);
  await setDoc(playerDocRef, data, { merge: true });
}
