

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Player, Enemy, Personaje, EquipmentItem, EquipmentBonuses, RecalculatedStats, InventoryItem, BattleResult, BattleRewards } from '@/lib/types';
import type { GenerateChallangeMoodOutput } from '@/ai/flows/generate-challange-mood';
import { BattleArena } from '@/components/battle-arena';
import { CharacterSheet } from '@/components/character-sheet';
import { EncounterGenerator } from '@/components/encounter-generator';
import { useAuth } from './auth-provider';
import { Header } from './header';
import { EquipmentHub } from './equipment-hub';
import { getPlayerData, updatePlayerData } from '@/lib/player-data';
import { Loader2 } from 'lucide-react';
import { GameHub } from './game-hub';
import { InventoryHub } from './inventory-hub';
import { StalwartRecruitSet, VanguardRecruitSet, NOVICE_DAGGER, NOVICE_SHIELD, NOVICE_SWORD, RECRUIT_AMULET, RECRUIT_CLOAK, RECRUIT_RING, NOVICE_2H_SWORD, RECRUIT_PAULDRONS, RECRUIT_EARRINGS, VANGUARD_RECRUIT_GLOVES } from '@/lib/data/equipment/novice';
import { useToast } from '@/hooks/use-toast';
import { LOGROS } from '@/lib/data/logros/logros';
import { POCION_CURACION_PEQUENA, POCION_MANA_PEQUENA } from '@/lib/data/items/consumables';
import { HIERBA_COMUN, PIEL_LOBO } from '@/lib/data/items/materials';
import { GameIntroduction } from './game-introduction';
import { AnimatePresence, motion } from 'framer-motion';
import { WelcomeGuide } from './welcome-guide';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Bot } from 'lucide-react';

const getInitialPersonaje = (userId: string, displayName: string | null): Personaje => {
  const baseAtributos = {
    fuerza: 5,
    agilidad: 5,
    destreza: 5,
    inteligencia: 5,
    vitalidad: 5,
    constitucion: 5,
    suerte: 5,
  };
  return {
    userId: userId,
    nombre: displayName || "Aventurero",
    apodo: "El Tejedor de Código",
    raza: "Humano",
    clase: "Novato",
    nivel: 1,
    xp: 0,
    xpSiguienteNivel: 100,
    puntosDisponibles: 5,
    codex: 0,
    atributos: baseAtributos,
    statsDerivadas: {
      hpActual: 80 + (baseAtributos.vitalidad * 10),
      hpMax: 80 + (baseAtributos.vitalidad * 10),
      ppActual: 50, ppMax: 50,
      energiaActual: 90 + (baseAtributos.constitucion * 10),
      energiaMax: 90 + (baseAtributos.constitucion * 10),
      manaActual: 40 + (baseAtributos.inteligencia * 5),
      manaMax: 40 + (baseAtributos.inteligencia * 5),
      ataqueFisico: 10, ataqueMagico: 10,
      defensaFisica: 5, defensaMagica: 5,
      precision: 95, evasion: 5,
      velocidadAtaque: 1.0,
      probCritico: 5, dañoCritico: 150,
      pasos: 1 + Math.floor(baseAtributos.agilidad / 15),
    },
    equipo: {
      cabeza: null, pecho: null, arma: null, hombros: null, capa: null, 
      guantes: null, piernas: null, pies: null, escudo: null, armaDosManos: null,
      amuleto: null, anillo1: null, aretes: null,
    },
    inventario: {
      consumibles: [], materiales: [], objetosClave: [], equipamiento: [], otro: [],
    },
    logros: [],
    avatarUrl: "https://pub-af85324f993c4dfda354711174224aed.r2.dev/defaults/default-avatar.png",
    bannerUrl: "https://pub-af85324f993c4dfda354711174224aed.r2.dev/defaults/default-banner.png",
    imageHint: "human mage",
    haRecibidoEquipoNovato: false,
    haRecibidoPaqueteNovato: false,
    haVistoIntro: false,
    haVistoGuiaHub: false,
  };
};

const getEmptyTrainingPersonaje = (basePersonaje: Personaje): Personaje => {
    // Crea un personaje nuevo y vacío, el "espejo vacío"
    const trainingCopy = getInitialPersonaje(basePersonaje.userId, basePersonaje.nombre);
    
    // PERO, preserva la identidad visual del personaje real.
    trainingCopy.nombre = `${basePersonaje.nombre} (Simulación)`;
    trainingCopy.avatarUrl = basePersonaje.avatarUrl;
    trainingCopy.bannerUrl = basePersonaje.bannerUrl;
    trainingCopy.imageHint = basePersonaje.imageHint;
    
    return trainingCopy;
};


type RpgDashboardProps = {
    view: 'battle' | 'character' | 'equipment' | 'hub' | 'inventory' | 'training' | 'training-inventory' | 'training-equipment';
}

const recalculateStats = (personaje: Personaje): RecalculatedStats => {
    const newPersonaje = JSON.parse(JSON.stringify(personaje));

    const parseStat = (value: string | undefined): number => {
        if (!value) return 0;
        return parseInt(value.toString().replace('+', ''), 10) || 0;
    };
    
    const bonuses: EquipmentBonuses = {
        fuerza: 0, agilidad: 0, destreza: 0, inteligencia: 0, 
        vitalidad: 0, constitucion: 0, suerte: 0, defensaFisica: 0, defensaMagica: 0
    };

    const equipment = Object.values(newPersonaje.equipo).filter(item => item !== null) as EquipmentItem[];
    for (const item of equipment) {
        if (!item || !item.stats) continue;
        for (const [stat, value] of Object.entries(item.stats)) {
            const numericValue = parseStat(value as string);
            const lowerStat = stat.toLowerCase();

            if (lowerStat.includes('fuerza') || lowerStat.includes('str')) bonuses.fuerza += numericValue;
            else if (lowerStat.includes('agilidad') || lowerStat.includes('agi')) bonuses.agilidad += numericValue;
            else if (lowerStat.includes('destreza') || lowerStat.includes('dex')) bonuses.destreza += numericValue;
            else if (lowerStat.includes('inteligencia') || lowerStat.includes('int')) bonuses.inteligencia += numericValue;
            else if (lowerStat.includes('vitalidad') || lowerStat.includes('vit')) bonuses.vitalidad += numericValue;
            else if (lowerStat.includes('constitucion') || lowerStat.includes('con')) bonuses.constitucion += numericValue;
            else if (lowerStat.includes('suerte') || lowerStat.includes('luk')) bonuses.suerte += numericValue;
            else if (lowerStat.includes('defensa')) bonuses.defensaFisica += numericValue;
        }
    }

    const totalAtributos: { [key: string]: number } = {};
    for (const key in newPersonaje.atributos) {
        const attrKey = key as keyof Personaje['atributos'];
        totalAtributos[attrKey] = (newPersonaje.atributos[attrKey] || 0) + (bonuses[attrKey] || 0);
    }
    
    const newStatsDerivadas = { ...newPersonaje.statsDerivadas };

    newStatsDerivadas.hpMax = 80 + (totalAtributos.vitalidad * 10);
    if (newStatsDerivadas.hpActual > newStatsDerivadas.hpMax) {
        newStatsDerivadas.hpActual = newStatsDerivadas.hpMax;
    }
    newStatsDerivadas.manaMax = 40 + (totalAtributos.inteligencia * 5);
    newStatsDerivadas.energiaMax = 90 + (totalAtributos.constitucion * 10);

    newStatsDerivadas.ataqueFisico = 5 + Math.floor(totalAtributos.fuerza * 1.5);
    newStatsDerivadas.ataqueMagico = 5 + Math.floor(totalAtributos.inteligencia * 1.5);
    
    newStatsDerivadas.defensaFisica = Math.floor(totalAtributos.constitucion * 0.5) + bonuses.defensaFisica;
    newStatsDerivadas.defensaMagica = Math.floor(totalAtributos.inteligencia * 0.5);

    newStatsDerivadas.precision = 90 + Math.floor(totalAtributos.destreza * 0.5);
    newStatsDerivadas.evasion = 5 + Math.floor(totalAtributos.agilidad * 0.25);

    newStatsDerivadas.probCritico = 5 + Math.floor(totalAtributos.destreza * 0.3) + Math.floor(totalAtributos.suerte * 0.1);
    newStatsDerivadas.dañoCritico = 150 + Math.floor(totalAtributos.destreza * 0.5);

    newStatsDerivadas.velocidadAtaque = 1.0 + (totalAtributos.agilidad / 100);
    newStatsDerivadas.pasos = 1 + Math.floor(totalAtributos.agilidad / 15);

    return { stats: newStatsDerivadas, bonuses };
};

export function RpgDashboard({ view }: RpgDashboardProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [personaje, setPersonaje] = useState<Personaje | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showIntro, setShowIntro] = useState(false);
  const [showWelcomeGuide, setShowWelcomeGuide] = useState(false);

  const isTrainingMode = view.startsWith('training');
  
  // State for training mode
  const [trainingPersonaje, setTrainingPersonaje] = useState<Personaje | null>(null);
  const [trainingBattleState, setTrainingBattleState] = useState<{ enemy: Enemy | null; battleLog: BattleLogEntry[]; winner: 'player' | 'enemy' | null }>({
    enemy: null,
    battleLog: [],
    winner: null,
  });

  const activePersonaje = isTrainingMode ? trainingPersonaje : personaje;
  const activeBattleState = isTrainingMode ? trainingBattleState : { enemy: null, battleLog: [], winner: null }; // Simplified for now
  
  const [equipmentBonuses, setEquipmentBonuses] = useState<EquipmentBonuses>({
    fuerza: 0, agilidad: 0, destreza: 0, inteligencia: 0, vitalidad: 0, constitucion: 0, suerte: 0, defensaFisica: 0, defensaMagica: 0
  });

  const updateAndRecalculate = useCallback((p: Personaje): Personaje => {
    const { stats, bonuses } = recalculateStats(p);
    setEquipmentBonuses(bonuses);
    return { ...p, statsDerivadas: stats };
  }, []);
  
  // SESSION STORAGE LOGIC FOR TRAINING
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (isTrainingMode) {
        const savedTrainingPersonaje = sessionStorage.getItem('trainingPersonaje');
        const savedTrainingBattleState = sessionStorage.getItem('trainingBattleState');
        
        if (savedTrainingPersonaje) {
            const parsed = JSON.parse(savedTrainingPersonaje);
            setTrainingPersonaje(updateAndRecalculate(parsed));
        } else if (personaje) {
             const emptyTraining = getEmptyTrainingPersonaje(personaje);
             setTrainingPersonaje(updateAndRecalculate(emptyTraining));
             sessionStorage.setItem('trainingPersonaje', JSON.stringify(emptyTraining));
        }

        if (savedTrainingBattleState) {
            setTrainingBattleState(JSON.parse(savedTrainingBattleState));
        }
    } else {
        // Clear session storage when not in training mode to ensure a fresh start next time
        // sessionStorage.removeItem('trainingPersonaje');
        // sessionStorage.removeItem('trainingBattleState');
    }
  }, [isTrainingMode, personaje, updateAndRecalculate]);

  useEffect(() => {
    if (isTrainingMode && trainingPersonaje) {
        sessionStorage.setItem('trainingPersonaje', JSON.stringify(trainingPersonaje));
    }
  }, [isTrainingMode, trainingPersonaje]);

  useEffect(() => {
    if (isTrainingMode) {
        sessionStorage.setItem('trainingBattleState', JSON.stringify(trainingBattleState));
    }
  }, [isTrainingMode, trainingBattleState]);

  const sanitizeAndCleanupInventory = useCallback((playerData: Personaje): { sanitizedData: Personaje, wasChanged: boolean } => {
    let wasChanged = false;
    
    const sanitizedData = JSON.parse(JSON.stringify(playerData));

    if (!sanitizedData.inventario) {
        sanitizedData.inventario = { consumibles: [], materiales: [], objetosClave: [], equipamiento: [], otro: [] };
        wasChanged = true;
    }
    if (!sanitizedData.inventario.equipamiento) {
        sanitizedData.inventario.equipamiento = [];
        wasChanged = true;
    }
    if (!sanitizedData.inventario.otro) {
        sanitizedData.inventario.otro = [];
        wasChanged = true;
    }
    if (!sanitizedData.inventario.consumibles) {
        sanitizedData.inventario.consumibles = [];
        wasChanged = true;
    }
     if (!sanitizedData.inventario.materiales) {
        sanitizedData.inventario.materiales = [];
        wasChanged = true;
    }
    
    if (sanitizedData.haRecibidoEquipoNovato === undefined) {
      sanitizedData.haRecibidoEquipoNovato = false;
      wasChanged = true;
    }
    
    if (sanitizedData.haRecibidoPaqueteNovato === undefined) {
      sanitizedData.haRecibidoPaqueteNovato = false;
      wasChanged = true;
    }

    if (sanitizedData.statsDerivadas.velocidadAtaque === undefined) {
        sanitizedData.statsDerivadas.velocidadAtaque = 1.0;
        wasChanged = true;
    }

    if (sanitizedData.haVistoIntro === undefined) {
        sanitizedData.haVistoIntro = false;
        wasChanged = true;
    }

    if (sanitizedData.haVistoGuiaHub === undefined) {
        sanitizedData.haVistoGuiaHub = false;
        wasChanged = true;
    }

    if (sanitizedData.codex === undefined) {
        sanitizedData.codex = 0;
        wasChanged = true;
    }

    const uniqueIds = new Set<string>();
    const newEquipamiento: EquipmentItem[] = [];
    const newOtro: EquipmentItem[] = [...sanitizedData.inventario.otro];

    for (const item of sanitizedData.inventario.equipamiento) {
        if (uniqueIds.has(item.id)) {
            newOtro.push(item);
            wasChanged = true;
        } else {
            uniqueIds.add(item.id);
            newEquipamiento.push(item);
        }
    }

    if (wasChanged) {
        sanitizedData.inventario.equipamiento = newEquipamiento;
        sanitizedData.inventario.otro = newOtro;
    }

    return { sanitizedData, wasChanged };
  }, []);

  const updatePersonaje = useCallback((updater: (p: Personaje) => Personaje) => {
      const stateSetter = isTrainingMode ? setTrainingPersonaje : setPersonaje;
      
      stateSetter(p => {
          if (!p) return null;
          let newPersonajeState = updater(p);
          newPersonajeState = updateAndRecalculate(newPersonajeState);
          
          if (!isTrainingMode && user) {
              updatePlayerData(user.uid, newPersonajeState);
          }
          return newPersonajeState;
      });
  }, [user, updateAndRecalculate, isTrainingMode]);


  useEffect(() => {
    async function loadPlayerData() {
      if (user) {
        setIsLoading(true);
        let playerData = await getPlayerData(user.uid);
        let needsUpdate = false;

        if (!playerData) {
          playerData = getInitialPersonaje(user.uid, user.displayName);
          needsUpdate = true;
        }

        const { sanitizedData, wasChanged } = sanitizeAndCleanupInventory(playerData);
        if (wasChanged) {
            playerData = sanitizedData;
            needsUpdate = true;
        }

        setShowIntro(!playerData.haVistoIntro);
        if (view === 'hub' && !playerData.haVistoGuiaHub) {
            setShowWelcomeGuide(true);
        }

        const finalData = updateAndRecalculate(playerData);
        setPersonaje(finalData);

        if (needsUpdate) {
            await updatePlayerData(user.uid, finalData);
        }

        setIsLoading(false);
      } else {
          setIsLoading(false);
      }
    }
    loadPlayerData();
  }, [user, view, updateAndRecalculate, sanitizeAndCleanupInventory]);
  
  const handleAttributeIncrease = (attr: keyof Personaje['atributos']) => {
    if (!activePersonaje) return;
    const hasAchievement = activePersonaje.logros.includes(LOGROS.PRIMER_PUNTO_ASIGNADO.id);

    updatePersonaje(p => {
        if (p.puntosDisponibles <= 0) return p;
        const newState = {
            ...p,
            puntosDisponibles: p.puntosDisponibles - 1,
            atributos: {
              ...p.atributos,
              [attr]: p.atributos[attr] + 1,
            },
            logros: (hasAchievement || isTrainingMode) ? p.logros : [...p.logros, LOGROS.PRIMER_PUNTO_ASIGNADO.id],
        };
        if (!hasAchievement && !isTrainingMode) {
            toast({ title: "¡Logro Desbloqueado!", description: LOGROS.PRIMER_PUNTO_ASIGNADO.descripcion });
        }
        return newState;
    });
  };
  
  const handleNameChange = (newName: string) => {
    updatePersonaje(p => ({ ...p, nombre: newName }));
  };

  const handleApodoChange = (newApodo: string) => {
    updatePersonaje(p => ({ ...p, apodo: newApodo }));
  };

  const handleAvatarChange = (newUrl: string) => {
    updatePersonaje(p => ({ ...p, avatarUrl: newUrl }));
  }

  const handleBannerChange = (newUrl: string) => {
    updatePersonaje(p => ({ ...p, bannerUrl: newUrl }));
  }

  const handleIntroComplete = () => {
    updatePersonaje(p => ({ ...p, haVistoIntro: true }));
    setShowIntro(false);
    if (view === 'hub' && personaje && !personaje.haVistoGuiaHub) {
        setShowWelcomeGuide(true);
    }
  };

  const handleGuideComplete = () => {
    if (personaje && !personaje.haVistoGuiaHub) {
        updatePersonaje(p => ({ ...p, haVistoGuiaHub: true }));
    }
    setShowWelcomeGuide(false);
  };

  const handleDropNoviceGear = () => {
    if (!activePersonaje) return;
    const hasAchievement = activePersonaje.logros.includes(LOGROS.EQUIPO_NOVATO_FORJADO.id);
    
    updatePersonaje(p => {
        if (p.haRecibidoEquipoNovato && !isTrainingMode) {
            toast({ title: "Paquete ya reclamado", description: "Lo siento, aventurero, pero ya se te entregó el paquete inicial." });
            return p;
        }

        const noviceGear = [
          ...StalwartRecruitSet, ...VanguardRecruitSet, VANGUARD_RECRUIT_GLOVES, NOVICE_SWORD,
          NOVICE_DAGGER, NOVICE_2H_SWORD, NOVICE_SHIELD, RECRUIT_CLOAK, RECRUIT_RING,
          RECRUIT_AMULET, RECRUIT_PAULDRONS, RECRUIT_EARRINGS,
        ];
        
        let itemsToAdd: EquipmentItem[] = [];
        let itemsToBunker: EquipmentItem[] = [];

        const possessedItemIds = new Set([
            ...Object.values(p.equipo).filter(Boolean).map(item => item!.id),
            ...p.inventario.equipamiento.map(item => item.id),
            ...p.inventario.otro.map(item => item.id),
        ]);

        for(const item of noviceGear) {
            if(possessedItemIds.has(item.id)) {
                itemsToBunker.push(item);
            } else {
                itemsToAdd.push(item);
            }
        }
        
        if (!hasAchievement && !isTrainingMode) {
          toast({ title: "¡Logro Desbloqueado!", description: LOGROS.EQUIPO_NOVATO_FORJADO.descripcion });
        }
        if (itemsToAdd.length > 0) {
            toast({ title: "¡Equipo Forjado!", description: `${itemsToAdd.length} nuevas piezas de equipo de novato añadidas a tu reserva.` });
        }
        
        return {
            ...p,
            inventario: {
                ...p.inventario,
                equipamiento: [...p.inventario.equipamiento, ...itemsToAdd],
                otro: [...p.inventario.otro, ...itemsToBunker]
            },
            haRecibidoEquipoNovato: true,
            logros: (hasAchievement || isTrainingMode) ? p.logros : [...p.logros, LOGROS.EQUIPO_NOVATO_FORJADO.id],
        };
    });
  };

  const handleDropNovicePack = () => {
    if (!activePersonaje) return;
    const hasAchievement = activePersonaje.logros.includes(LOGROS.PAQUETE_NOVATO_RECLAMADO.id);

    updatePersonaje(p => {
        if (p.haRecibidoPaqueteNovato && !isTrainingMode) {
            toast({ title: "Paquete ya reclamado", description: "Ya has recibido tu paquete de supervivencia." });
            return p;
        }
        
        const noviceConsumables = [{...POCION_CURACION_PEQUENA, cantidad: 5}, {...POCION_MANA_PEQUENA, cantidad: 3}];
        const noviceMaterials = [{...PIEL_LOBO, cantidad: 3}, {...HIERBA_COMUN, cantidad: 10}];
        const newConsumables = [...p.inventario.consumibles];
        const newMaterials = [...p.inventario.materiales];

        [...noviceConsumables, ...noviceMaterials].forEach(item => {
            const category = item.id.startsWith('consumable') ? newConsumables : newMaterials;
            const existing = category.find(i => i.id === item.id);
            if(existing) existing.cantidad += item.cantidad;
            else category.push(item as any);
        });
        
        if (!hasAchievement && !isTrainingMode) {
              toast({ title: "¡Logro Desbloqueado!", description: LOGROS.PAQUETE_NOVATO_RECLAMADO.descripcion });
          }
        toast({ title: "Paquete de Novato Reclamado", description: "Pociones y materiales han sido añadidos a tu bolsa." });

        return { ...p,
            inventario: { ...p.inventario, consumibles: newConsumables, materiales: newMaterials },
            haRecibidoPaqueteNovato: true,
            logros: (hasAchievement || isTrainingMode) ? p.logros : [...p.logros, LOGROS.PAQUETE_NOVATO_RECLAMADO.id]
        };
    });
  };


  const handleUnequipItem = (slot: keyof Personaje['equipo']) => {
    updatePersonaje(p => {
      const itemToUnequip = p.equipo[slot];
      if (!itemToUnequip) return p;

      const newEquipo = { ...p.equipo, [slot]: null };
      const newInventory = [...p.inventario.equipamiento, itemToUnequip];

      return { ...p, equipo: newEquipo, inventario: { ...p.inventario, equipamiento: newInventory }};
    });
  };

  const handleEquipItem = (itemToEquip: EquipmentItem, slot: keyof Personaje['equipo']) => {
    if (!activePersonaje) return;
    const hasAchievement = activePersonaje.logros.includes(LOGROS.PRIMER_EQUIPO.id);

    updatePersonaje(p => {
        let newP = { ...p };
        const newEquipo = { ...newP.equipo };
        const newInventory = [...newP.inventario.equipamiento.filter(i => i.id !== itemToEquip.id)];
        const currentEquippedItem = newP.equipo[slot];
        
        if (currentEquippedItem) newInventory.push(currentEquippedItem);
        
        newEquipo[slot] = itemToEquip;

        let unequipped: string[] = [];
        if (itemToEquip.type === 'armaDosManos') {
            if (newEquipo.arma) { unequipped.push(newEquipo.arma.nombre); newInventory.push(newEquipo.arma); newEquipo.arma = null; }
            if (newEquipo.escudo) { unequipped.push(newEquipo.escudo.nombre); newInventory.push(newEquipo.escudo); newEquipo.escudo = null; }
        } else if (itemToEquip.type === 'arma' || itemToEquip.type === 'escudo') {
            if (newEquipo.armaDosManos) {
                const unequippedName = newEquipo.armaDosManos.nombre;
                toast({ title: "Arma a dos manos guardada", description: `Se guardó ${unequippedName} en la reserva.` });
                newInventory.push(newEquipo.armaDosManos);
                newEquipo.armaDosManos = null;
            }
        }
        
        if (unequipped.length > 0) toast({ title: "Manos Ocupadas", description: `Se guardó ${unequipped.join(' y ')} en la reserva.` });
        if (!hasAchievement && !isTrainingMode) {
          toast({ title: "¡Logro Desbloqueado!", description: LOGROS.PRIMER_EQUIPO.descripcion });
        }

        return { ...newP, 
            equipo: newEquipo, 
            inventario: { ...newP.inventario, equipamiento: newInventory },
            logros: (hasAchievement || isTrainingMode) ? newP.logros : [...newP.logros, LOGROS.PRIMER_EQUIPO.id],
        };
    });
  };


  const handleEncounterGenerated = (encounterData: GenerateChallangeMoodOutput) => {
    const enemyMaxHp = 50 + encounterData.specialCharacteristics.length * 10;
    const newEnemy = {
      ...encounterData,
      id: crypto.randomUUID(),
      name: encounterData.enemyType,
      hp: enemyMaxHp,
      maxHp: enemyMaxHp,
      avatarUrl: `https://picsum.photos/seed/${encounterData.enemyType}/400/400`,
      imageHint: "robot monster",
    };
    
    setTrainingBattleState({
        enemy: newEnemy,
        winner: null,
        battleLog: [{ id: crypto.randomUUID(), message: `¡Un ${newEnemy.enemyType} (${newEnemy.enemyMood}) salvaje apareció!` }],
    });
  };

  const handleUseItem = (itemId: string) => {
    updatePersonaje(p => {
        const item = p.inventario.consumibles.find(i => i.id === itemId);
        if (!item || item.cantidad <= 0) return p;

        let hpHealed = 0;
        if (itemId === POCION_CURACION_PEQUENA.id) hpHealed = 50;
        
        const newHp = Math.min(p.statsDerivadas.hpMax, p.statsDerivadas.hpActual + hpHealed);

        const newConsumables = p.inventario.consumibles.map(i => 
            i.id === itemId ? { ...i, cantidad: i.cantidad - 1 } : i
        ).filter(i => i.cantidad > 0);
        
        if (newHp > p.statsDerivadas.hpActual) {
            toast({ title: 'Objeto Usado', description: `Te has curado ${newHp - p.statsDerivadas.hpActual} puntos de vida.` });
        }

        return { ...p,
            statsDerivadas: { ...p.statsDerivadas, hpActual: newHp },
            inventario: { ...p.inventario, consumibles: newConsumables }
        };
    });
  };

  const handlePlayerTakeDamage = (damage: number) => {
    updatePersonaje(p => ({ ...p, statsDerivadas: { ...p.statsDerivadas, hpActual: Math.max(0, p.statsDerivadas.hpActual - damage) }}));
  };

  const handleBattleEnd = useCallback((result: BattleResult) => {
    if (!activePersonaje) return;

    if (result.result === 'win') {
        const xpGained = 50;
        const codexGained = Math.floor(Math.random() * 16) + 10;
        
        const loot: (InventoryItem | EquipmentItem)[] = [
            { ...POCION_CURACION_PEQUENA, cantidad: 1 },
            { ...PIEL_LOBO, cantidad: 1 },
            { ...NOVICE_DAGGER, id: `loot-${crypto.randomUUID()}`},
        ];
        
        const hasAchievement = activePersonaje.logros.includes(LOGROS.PRIMERA_VICTORIA.id);
        
        let leveledUp = false;

        updatePersonaje(p => {
            let levelledUpP = { ...p };
            const newXp = p.xp + xpGained;
            if (newXp >= p.xpSiguienteNivel) {
                leveledUp = true;
                levelledUpP.nivel += 1;
                levelledUpP.xp = newXp - p.xpSiguienteNivel;
                levelledUpP.xpSiguienteNivel = Math.floor(p.xpSiguienteNivel * 1.5);
                levelledUpP.puntosDisponibles += 3;
                const { stats: newMaxStats } = recalculateStats(levelledUpP);
                levelledUpP.statsDerivadas.hpActual = newMaxStats.hpMax;
                levelledUpP.statsDerivadas.energiaActual = newMaxStats.energiaMax;
                levelledUpP.statsDerivadas.manaActual = newMaxStats.manaMax;
            } else {
                levelledUpP.xp = newXp;
            }
            
            levelledUpP.codex += codexGained;

            loot.forEach(item => {
                if ('stats' in item) {
                    levelledUpP.inventario.equipamiento.push(item as EquipmentItem);
                } else {
                    const category = item.id.startsWith('consumable') ? 'consumibles' : 'materiales';
                    const existing = levelledUpP.inventario[category].find(i => i.id === item.id);
                    if (existing) existing.cantidad += (item as InventoryItem).cantidad;
                    else levelledUpP.inventario[category].push(item as InventoryItem);
                }
            });

            if (!hasAchievement && !isTrainingMode) {
                 levelledUpP.logros = [...p.logros, LOGROS.PRIMERA_VICTORIA.id];
            }
            
            return levelledUpP;
        });
        
        // Side effects after state update
        toast({ title: "Recompensas Obtenidas", description: `+${xpGained} XP | +${codexGained} Codex` });
        loot.forEach(item => toast({ title: "Botín Encontrado", description: `Has obtenido: ${item.nombre}` }));
        if(leveledUp) {
            toast({ title: "¡Has Subido de Nivel!", description: `Alcanzaste el Nivel ${activePersonaje.nivel + 1}.` });
        }
        if (!hasAchievement && !isTrainingMode) {
            toast({ title: "¡Logro Desbloqueado!", description: LOGROS.PRIMERA_VICTORIA.descripcion });
        }


    } else { // LOSE
         updatePersonaje(p => {
            const { stats } = recalculateStats(p);
            const hpRestored = isTrainingMode ? stats.hpMax : Math.floor(stats.hpMax * 0.1);
            return { ...p, statsDerivadas: {...p.statsDerivadas, hpActual: hpRestored }};
         });
         toast({ variant: "destructive", title: "Has sido derrotado", description: isTrainingMode ? "Tus puntos de vida han sido restaurados completamente." : "Tus puntos de vida han sido restaurados parcialmente." });
    }
  }, [activePersonaje, updatePersonaje, isTrainingMode, toast, recalculateStats]);
  
  if (isLoading || !activePersonaje) {
     return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-lg">Cargando datos del aventurero...</p>
      </div>
    );
  }

  const renderView = () => {
    const battleView = (
        <>
            {isTrainingMode && (
            <Alert className="mb-8 border-primary/50 bg-primary/10">
                <Bot className="h-4 w-4" />
                <AlertTitle>Arena de Entrenamiento</AlertTitle>
                <AlertDescription>
                Estás en modo de simulación. Tu progreso aquí es temporal y persistirá solo mientras mantengas esta pestaña abierta.
                </AlertDescription>
            </Alert>
            )}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <aside className="lg:col-span-1 flex flex-col gap-8">
                <EncounterGenerator onEncounterGenerated={handleEncounterGenerated} />
            </aside>
            <div className="lg:col-span-2 flex flex-col gap-8">
                <BattleArena 
                  personaje={activePersonaje} 
                  battleState={activeBattleState}
                  setBattleState={setTrainingBattleState}
                  onBattleEnd={handleBattleEnd}
                  onPlayerTakeDamage={handlePlayerTakeDamage}
                  isTrainingMode={isTrainingMode}
                />
            </div>
            </div>
        </>
    );

    switch(view) {
        case 'character':
            return (
              <CharacterSheet 
                personaje={activePersonaje}
                equipmentBonuses={equipmentBonuses}
                onAttributeIncrease={handleAttributeIncrease}
                onAvatarChange={handleAvatarChange}
                onBannerChange={handleBannerChange}
                onNameChange={handleNameChange}
                onApodoChange={handleApodoChange}
              />
            );
        case 'equipment':
            return <EquipmentHub personaje={activePersonaje} equipmentBonuses={equipmentBonuses} onEquipItem={handleEquipItem} onUnequipItem={handleUnequipItem} onDropNoviceGear={handleDropNoviceGear} />;
        case 'inventory':
            return <InventoryHub personaje={activePersonaje} onDropNovicePack={handleDropNovicePack} onUseItem={handleUseItem} />;
        case 'training-equipment':
            return <EquipmentHub personaje={activePersonaje} equipmentBonuses={equipmentBonuses} onEquipItem={handleEquipItem} onUnequipItem={handleUnequipItem} onDropNoviceGear={handleDropNoviceGear} isTrainingMode />;
        case 'training-inventory':
            return <InventoryHub personaje={activePersonaje} onDropNovicePack={handleDropNovicePack} onUseItem={handleUseItem} isTrainingMode />;
        case 'hub':
            return (
                <>
                    <GameHub onOpenGuide={() => setShowWelcomeGuide(true)} />
                    <WelcomeGuide isOpen={showWelcomeGuide} onGuideComplete={handleGuideComplete} />
                </>
            );
        case 'training':
             return battleView;
        case 'battle':
        default:
            return battleView;
    }
  }

  return (
    <>
      <AnimatePresence>
        {showIntro && <GameIntroduction onIntroComplete={handleIntroComplete} />}
      </AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: showIntro ? 0 : 1 }}
        transition={{ duration: 0.5, delay: showIntro ? 0 : 0.5 }}
        className="flex flex-col min-h-screen"
      >
        <Header 
          personaje={activePersonaje}
          onNameChange={handleNameChange}
          onApodoChange={handleApodoChange}
          onAvatarChange={handleAvatarChange}
          onBannerChange={handleBannerChange}
          isTrainingMode={isTrainingMode}
        />
        <main className="container mx-auto p-4 md:p-8 flex-grow">
          {renderView()}
        </main>
      </motion.div>
    </>
  );
}
