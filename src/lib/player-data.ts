
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { getFirebaseInstances } from '@/lib/firebase';
import type { Personaje } from './types';
import { CODEX_DEL_NOVATO } from './data/items/equipment';

export const getInitialPersonaje = (userId: string, displayName: string | null): Personaje => {
  const baseStats = {
    fuerza: 5,
    agilidad: 5,
    destreza: 5,
    inteligencia: 5,
    vitalidad: 5,
    constitucion: 5,
    suerte: 5,
  };

  const calculatedStats = {
      hpActual: 80 + (baseStats.vitalidad * 10),
      hpMax: 80 + (baseStats.vitalidad * 10),
      ppActual: 100,
      ppMax: 100,
      energiaActual: 90 + (baseStats.constitucion * 10),
      energiaMax: 90 + (baseStats.constitucion * 10),
      manaActual: 40 + (baseStats.inteligencia * 5),
      manaMax: 40 + (baseStats.inteligencia * 5),
      ataqueFisico: 5 + Math.floor(baseStats.fuerza * 1.5),
      ataqueMagico: 5 + Math.floor(baseStats.inteligencia * 1.5),
      defensaFisica: Math.floor(baseStats.constitucion * 0.5),
      defensaMagica: Math.floor(baseStats.inteligencia * 0.5),
      precision: 90 + Math.floor(baseStats.destreza * 0.5),
      evasion: 5 + Math.floor(baseStats.agilidad * 0.25),
      velocidadAtaque: 1.0,
      probCritico: 5 + Math.floor(baseStats.destreza * 0.3),
      dañoCritico: 150,
      pasos: 1,
  };

  return {
    userId,
    nombre: displayName || 'Aventurero',
    apodo: 'Novato del Código',
    raza: 'Humano',
    clase: 'Novato',
    nivel: 1,
    xp: 0,
    xpSiguienteNivel: 100,
    puntosDisponibles: 5,
    codex: 300,
    job: {
      jobId: 'novice',
      nombreJob: 'Novato',
      nivelJob: 1,
      xpJob: 0,
      xpSiguienteNivelJob: 50,
      puntosJob: 1,
    },
    atributos: baseStats,
    statsDerivadas: calculatedStats,
    equipo: {
      cabeza: null,
      hombros: null,
      pecho: null,
      guantes: null,
      piernas: null,
      pies: null,
      arma: null,
      escudo: null,
      armaDosManos: null,
      amuleto: null,
      anillo1: null,
      capa: null,
      aretes: null,
      codex: CODEX_DEL_NOVATO,
    },
    inventario: {
      consumibles: [],
      materiales: [],
      objetosClave: [],
      equipamiento: [],
      otro: [],
    },
    habilidades: [],
    logros: [],
    buildsGuardadas: {},
    avatarUrl: 'https://pub-af85324f993c4dfda354711174224aed.r2.dev/defaults/avatars/default-avatar.png',
    bannerUrl: 'https://pub-af85324f993c4dfda354711174224aed.r2.dev/defaults/banners/default-banner.jpg',
    imageHint: 'pixel art character',
    haRecibidoEquipoNovato: false,
    haRecibidoPaqueteNovato: false,
    haVistoIntro: false,
    haVistoGuiaHub: false,
  };
};

// This function can only be called on the client side.
export async function getPlayerData(userId: string): Promise<Personaje | null> {
  const { db } = getFirebaseInstances();
  const playerDocRef = doc(db, 'players', userId);
  const docSnap = await getDoc(playerDocRef);

  if (docSnap.exists()) {
    return docSnap.data() as Personaje;
  } else {
    return null;
  }
}

// This function can only be called on the client side.
export async function updatePlayerData(userId: string, data: Personaje): Promise<void> {
  const { db } = getFirebaseInstances();
  const playerDocRef = doc(db, 'players', userId);
  await setDoc(playerDocRef, data, { merge: true });
}
