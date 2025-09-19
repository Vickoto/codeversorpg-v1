

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Player, Enemy, Personaje, EquipmentItem, EquipmentBonuses, RecalculatedStats, InventoryItem, BattleResult, BattleRewards, BattleLogEntry, JobProgression } from '@/lib/types';
import { BattleArena } from '@/components/battle-arena';
import { CharacterSheet } from '@/components/character-sheet';
import { useAuth } from './auth-provider';
import { Header } from './header';
import { EquipmentHub } from './equipment-hub';
import { getPlayerData, updatePlayerData } from '@/lib/player-data';
import { Loader2 } from 'lucide-react';
import { GameHub } from './game-hub';
import { InventoryHub } from './inventory-hub';
import { useToast } from '@/hooks/use-toast';
import { LOGROS } from '@/lib/data/logros/logros';
import { POCION_CURACION_PEQUENA, POCION_MANA_PEQUENA } from '@/lib/data/items/consumables';
import { HIERBA_COMUN, PIEL_LOBO } from '@/lib/data/items/materials';
import { GameIntroduction } from './game-introduction';
import { AnimatePresence, motion } from 'framer-motion';
import { WelcomeGuide } from './welcome-guide';
import { NoviceGear, NOVICE_DAGGER, CODEX_DEL_GUERRERO } from '@/lib/data/items/equipment';
import { useRouter } from 'next/navigation';
import { SYNTAX_SLIME_KING } from '@/lib/data/monsters';
import { NUCLEO_GOLEM, FRAGMENTO_ALMA_ACERO } from '@/lib/data/items/mission';
import { QuestTurnInDialog } from './quest-turn-in-dialog';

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
  const initialJob: JobProgression = {
      jobId: 'novice',
      nombreJob: 'Novato',
      nivelJob: 1,
      xpJob: 0,
      xpSiguienteNivelJob: 100,
      puntosJob: 1,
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
    job: initialJob,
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
      codex: null,
    },
    inventario: {
      consumibles: [], materiales: [], objetosClave: [], equipamiento: [], otro: [],
    },
    habilidades: [],
    logros: [],
    buildsGuardadas: {},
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
    const trainingCopy = JSON.parse(JSON.stringify(getInitialPersonaje(basePersonaje.userId, basePersonaje.nombre)));
    
    trainingCopy.nombre = `${basePersonaje.nombre} (Simulación)`;
    trainingCopy.avatarUrl = basePersonaje.avatarUrl;
    trainingCopy.bannerUrl = basePersonaje.bannerUrl;
    trainingCopy.imageHint = basePersonaje.imageHint;
    
    // For a truly clean slate for loot testing
    trainingCopy.inventario = { consumibles: [], materiales: [], objetosClave: [], equipamiento: [], otro: [] };
    trainingCopy.equipo = { cabeza: null, hombros: null, pecho: null, guantes: null, piernas: null, pies: null, arma: null, escudo: null, armaDosManos: null, amuleto: null, anillo1: null, capa: null, aretes: null, codex: null };
    trainingCopy.codex = 0;
    
    return trainingCopy;
};


const isValidEquipmentItem = (item: any): item is EquipmentItem => {
    return item && typeof item === 'object' && 'id' in item && 'stats' in item && typeof item.stats === 'object';
}

const sanitizeAndCleanupInventory = (playerData: Personaje): { sanitizedData: Personaje, wasChanged: boolean } => {
    let wasChanged = false;
    const sanitizedData = JSON.parse(JSON.stringify(playerData));

    const arraysToSanitize: (keyof Personaje['inventario'])[] = ['equipamiento', 'otro'];
    for (const key of arraysToSanitize) {
        if (!Array.isArray(sanitizedData.inventario[key])) {
            sanitizedData.inventario[key] = [];
            wasChanged = true;
        } else {
            const originalCount = sanitizedData.inventario[key].length;
            sanitizedData.inventario[key] = sanitizedData.inventario[key].filter(isValidEquipmentItem);
            if (sanitizedData.inventario[key].length !== originalCount) {
                wasChanged = true;
            }
        }
    }
    
    const fieldsToDefault = [
        'haRecibidoEquipoNovato',
        'haRecibidoPaqueteNovato',
        'haVistoIntro',
        'haVistoGuiaHub',
    ];

    fieldsToDefault.forEach(field => {
        if ((sanitizedData as any)[field] === undefined) {
            (sanitizedData as any)[field] = false;
            wasChanged = true;
        }
    });

    if (sanitizedData.statsDerivadas.velocidadAtaque === undefined) {
        sanitizedData.statsDerivadas.velocidadAtaque = 1.0;
        wasChanged = true;
    }

    if (sanitizedData.codex === undefined) {
        sanitizedData.codex = 0;
        wasChanged = true;
    }

    if (sanitizedData.job === undefined) {
        sanitizedData.job = getInitialPersonaje('','').job;
        wasChanged = true;
    }

    if (sanitizedData.buildsGuardadas === undefined) {
      sanitizedData.buildsGuardadas = {};
      wasChanged = true;
    }
    
    return { sanitizedData, wasChanged };
};

type RpgDashboardProps = {
    view: 'battle' | 'character' | 'equipment' | 'hub' | 'inventory' | 'training-inventory' | 'training-equipment' | 'crafting-test';
}

export function RpgDashboard({ view }: RpgDashboardProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const [personaje, setPersonaje] = useState<Personaje | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showIntro, setShowIntro] = useState(false);
  const [showWelcomeGuide, setShowWelcomeGuide] = useState(false);

  const isTrainingMode = view === 'battle' || view.startsWith('training-');
  
  const [trainingPersonaje, setTrainingPersonaje] = useState<Personaje | null>(null);
  const [trainingBattleState, setTrainingBattleState] = useState<{ enemy: Enemy | null; battleLog: BattleLogEntry[]; winner: 'player' | 'enemy' | null, isPlayerTurn: boolean }>({
    enemy: null,
    battleLog: [],
    winner: null,
    isPlayerTurn: true,
  });

  const activePersonaje = isTrainingMode ? trainingPersonaje : personaje;
  
  const [equipmentBonuses, setEquipmentBonuses] = useState<EquipmentBonuses>({
    fuerza: 0, agilidad: 0, destreza: 0, inteligencia: 0, vitalidad: 0, constitucion: 0, suerte: 0, defensaFisica: 0, defensaMagica: 0
  });

  const recalculateStats = useCallback((personaje: Personaje): RecalculatedStats => {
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
  }, []);

  const updateAndRecalculate = useCallback((p: Personaje): Personaje => {
    const { stats, bonuses } = recalculateStats(p);
    setEquipmentBonuses(bonuses);
    return { ...p, statsDerivadas: stats };
  }, [recalculateStats]);
  
  const updatePersonajeState = useCallback((updater: (p: Personaje) => Personaje) => {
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


  const handleBattleEnd = useCallback((result: BattleResult) => {
    if (!activePersonaje || !trainingBattleState.enemy) return;

    if (result.result === 'win') {
        const { xpGained, codexGained, loot } = trainingBattleState.enemy.battleRewards || { xpGained: 0, codexGained: 0, loot: []};
        
        const hasAchievement = activePersonaje.logros.includes(LOGROS.PRIMERA_VICTORIA.id);
        
        let leveledUp = false;

        updatePersonajeState(p => {
            let p_copy = JSON.parse(JSON.stringify(p));
            p_copy = sanitizeAndCleanupInventory(p_copy).sanitizedData;

            const newXp = p_copy.xp + xpGained;
            if (newXp >= p_copy.xpSiguienteNivel) {
                leveledUp = true;
                p_copy.nivel += 1;
                p_copy.xp = newXp - p_copy.xpSiguienteNivel;
                p_copy.xpSiguienteNivel = Math.floor(p_copy.xpSiguienteNivel * 1.5);
                p_copy.puntosDisponibles += 3;
                const { stats: newMaxStats } = recalculateStats(p_copy);
                p_copy.statsDerivadas.hpActual = newMaxStats.hpMax;
                p_copy.statsDerivadas.energiaActual = newMaxStats.energiaMax;
                p_copy.statsDerivadas.manaActual = newMaxStats.manaMax;
            } else {
                p_copy.xp = newXp;
            }
            
            p_copy.codex += codexGained;
            
            loot.forEach((item: EquipmentItem | InventoryItem) => {
                const itemCopy = JSON.parse(JSON.stringify(item));
                 if ('stats' in itemCopy) { // EquipmentItem
                    const possessedItemIds = new Set([
                        ...Object.values(p_copy.equipo).filter(Boolean).map((i: any) => i!.id),
                        ...p_copy.inventario.equipamiento.map((i: EquipmentItem) => i.id),
                        ...p_copy.inventario.otro.map((i: EquipmentItem) => i.id)
                    ]);
                     if (possessedItemIds.has(itemCopy.id)) {
                        p_copy.inventario.otro.push(itemCopy as EquipmentItem);
                    } else {
                        p_copy.inventario.equipamiento.push(itemCopy as EquipmentItem);
                    }
                } else { // InventoryItem
                    const category = itemCopy.id.startsWith('consumable') ? 'consumibles' : 'materiales';
                    const existing = p_copy.inventario[category].find((i: InventoryItem) => i.id === itemCopy.id);
                    if (existing) {
                        existing.cantidad += (itemCopy as InventoryItem).cantidad;
                    } else {
                        p_copy.inventario[category].push(itemCopy as InventoryItem);
                    }
                }
            });

            if (!hasAchievement && !isTrainingMode) {
                 p_copy.logros = [...p_copy.logros, LOGROS.PRIMERA_VICTORIA.id];
            }
            
            return p_copy;
        });
        
        if (xpGained > 0 || codexGained > 0) {
            toast({ title: "Recompensas Obtenidas", description: `+${xpGained} XP | +${codexGained} Codex` });
        }
        loot.forEach(item => toast({ title: "Botín Encontrado", description: `Has obtenido: ${item.nombre}` }));
        if(leveledUp) {
            toast({ title: "¡Has Subido de Nivel!", description: `Alcanzaste el Nivel ${activePersonaje.nivel + 1}.` });
        }
        if (!hasAchievement && !isTrainingMode) {
            toast({ title: "¡Logro Desbloqueado!", description: LOGROS.PRIMERA_VICTORIA.descripcion });
        }

    } else { // LOSE
         updatePersonajeState(p => {
            const { stats } = recalculateStats(p);
            const hpRestored = isTrainingMode ? stats.hpMax : Math.floor(stats.hpMax * 0.1);
            return { ...p, statsDerivadas: {...p.statsDerivadas, hpActual: hpRestored }};
         });
         toast({ variant: "destructive", title: "Has sido derrotado", description: isTrainingMode ? "Tus puntos de vida han sido restaurados completamente." : "Tus puntos de vida han sido restaurados parcialmente." });
    }
  }, [activePersonaje, updatePersonajeState, isTrainingMode, toast, trainingBattleState.enemy, recalculateStats]);

  const addBattleLog = useCallback((message: string) => {
    setTrainingBattleState(prev => ({...prev, battleLog: [{ id: crypto.randomUUID(), message }, ...prev.battleLog]}));
  }, []);
  
  const handlePlayerAttack = useCallback(() => {
    if (!trainingBattleState.isPlayerTurn || !trainingBattleState.enemy || trainingBattleState.winner || !activePersonaje) return;
    
    const diceRoll = Math.floor(Math.random() * 7) + 1;
    const baseDamage = activePersonaje.statsDerivadas.ataqueFisico; 
    let damage = 0;
    let attackType = '';

    if (diceRoll <= 4) {
      damage = baseDamage;
      attackType = 'un golpe de prueba';
    } else if (diceRoll <= 6) {
      damage = Math.floor(baseDamage * 1.5);
      attackType = 'un potente golpe de prueba';
    } else {
      damage = baseDamage * 2;
      attackType = '¡un GOLPE CRÍTICO de prueba!';
    }
    
    const newEnemyHp = Math.max(0, trainingBattleState.enemy.hp - damage);
    addBattleLog(`> Atacas con ${attackType} e infliges ${damage} de daño a ${trainingBattleState.enemy.name}.`);

    if (newEnemyHp <= 0) {
      addBattleLog(`> ¡Has derrotado a ${trainingBattleState.enemy.name}! ¡VICTORIA!`);
      setTrainingBattleState(prev => ({ ...prev, enemy: { ...prev.enemy!, hp: 0 }, winner: 'player', isPlayerTurn: false }));
      handleBattleEnd({ result: 'win' });
    } else {
      setTrainingBattleState(prev => ({...prev, enemy: { ...prev.enemy!, hp: newEnemyHp }, isPlayerTurn: false }));
    }
  }, [trainingBattleState, activePersonaje, addBattleLog, handleBattleEnd]);

  const handlePlayerDefend = useCallback(() => {
    if (!trainingBattleState.isPlayerTurn || !trainingBattleState.enemy || trainingBattleState.winner) return;
    addBattleLog('> Te preparas para el siguiente ataque.');
    setTrainingBattleState(prev => ({...prev, isPlayerTurn: false }));
  }, [trainingBattleState, addBattleLog]);

  const handlePlayerTakeDamage = useCallback((damage: number) => {
    updatePersonajeState(p => ({ ...p, statsDerivadas: { ...p.statsDerivadas, hpActual: Math.max(0, p.statsDerivadas.hpActual - damage) }}));
  }, [updatePersonajeState]);

  useEffect(() => {
    if (activePersonaje && activePersonaje.statsDerivadas.hpActual <= 0 && trainingBattleState.winner === null) {
        addBattleLog('> Has sido derrotado. Fin de la simulación.');
        setTrainingBattleState(prev => ({ ...prev, winner: 'enemy', isPlayerTurn: false }));
        handleBattleEnd({result: 'lose'});
    }
  }, [activePersonaje, trainingBattleState.winner, addBattleLog, handleBattleEnd]);

  useEffect(() => {
    if (trainingBattleState.isPlayerTurn === false && trainingBattleState.winner === null && trainingBattleState.enemy) {
      const enemyTurnTimeout = setTimeout(() => {
        const damage = 10;
        addBattleLog(`> ${trainingBattleState.enemy?.name} te ataca e inflige ${damage} de daño.`);
        handlePlayerTakeDamage(damage);
        setTrainingBattleState(prev => ({...prev, isPlayerTurn: true }));
      }, 1500);
      return () => clearTimeout(enemyTurnTimeout);
    }
  }, [trainingBattleState.isPlayerTurn, trainingBattleState.winner, trainingBattleState.enemy, addBattleLog, handlePlayerTakeDamage]);
  
  useEffect(() => {
    async function loadPlayerData() {
      if (user) {
        setIsLoading(true);
        let playerData = await getPlayerData(user.uid);
        
        if (!playerData) {
          playerData = getInitialPersonaje(user.uid, user.displayName);
        } else {
            const defaults = getInitialPersonaje(user.uid, user.displayName);
            playerData = { ...defaults, ...playerData };
        }
        
        const { sanitizedData, wasChanged } = sanitizeAndCleanupInventory(playerData);
        
        const finalData = updateAndRecalculate(sanitizedData);
        setPersonaje(finalData);

        if (wasChanged) {
            await updatePlayerData(user.uid, finalData);
        }
        
        setShowIntro(!finalData.haVistoIntro);
        if (view === 'hub' && !finalData.haVistoGuiaHub) {
            setShowWelcomeGuide(true);
        }
        setIsLoading(false);
      } else {
          setIsLoading(false);
      }
    }
    loadPlayerData();
  }, [user, view, updateAndRecalculate]);
  
  const setupTrainingBattle = useCallback(() => {
    if (!personaje) return;

    let tempPersonaje;
    const savedPersonajeString = sessionStorage.getItem('trainingPersonaje');

    if (savedPersonajeString) {
        tempPersonaje = JSON.parse(savedPersonajeString);
    } else {
        tempPersonaje = getEmptyTrainingPersonaje(personaje);
    }
    
    let calculatedStats = recalculateStats(tempPersonaje).stats;
    tempPersonaje.statsDerivadas.hpActual = calculatedStats.hpMax;
    tempPersonaje.statsDerivadas.energiaActual = calculatedStats.energiaMax;
    tempPersonaje.statsDerivadas.manaActual = calculatedStats.manaMax;
    
    // Maniquí de Botín
    const lootPinata: Enemy = {
      id: 'loot-pinata-01',
      name: 'Maniquí de Botín',
      enemyType: 'Maniquí de Botín',
      enemyMood: 'Inerte',
      specialCharacteristics: ['Suelta mucho botín al ser derrotado.'],
      suggestedStrategy: 'Golpéalo hasta que se rompa.',
      hp: 100, maxHp: 100,
      avatarUrl: `https://picsum.photos/seed/loot-pinata/400/400`,
      imageHint: "training dummy",
      battleRewards: {
          xpGained: 10,
          codexGained: 5,
          loot: [
              ...JSON.parse(JSON.stringify(NoviceGear)),
              { ...POCION_CURACION_PEQUENA, cantidad: 5 },
              { ...PIEL_LOBO, cantidad: 3 },
          ]
      }
    };

    const newBattleState = {
        enemy: lootPinata,
        winner: null,
        battleLog: [{ id: crypto.randomUUID(), message: `¡Has invocado un ${lootPinata.name}!` }],
        isPlayerTurn: true,
    };
    
    setTrainingPersonaje(updateAndRecalculate(tempPersonaje));
    setTrainingBattleState(newBattleState);
  }, [personaje, recalculateStats, updateAndRecalculate]);


  useEffect(() => {
    if (view === 'battle') {
        const savedBattleState = sessionStorage.getItem('trainingBattleState');
        if (savedBattleState) {
            const parsedState = JSON.parse(savedBattleState);
             // Si la batalla anterior terminó, iniciar una nueva
            if (parsedState.winner) {
                setupTrainingBattle();
            } else {
                setTrainingBattleState(parsedState);
                const savedPersonaje = sessionStorage.getItem('trainingPersonaje');
                if (savedPersonaje) {
                    setTrainingPersonaje(updateAndRecalculate(JSON.parse(savedPersonaje)));
                }
            }
        } else {
            setupTrainingBattle();
        }
    } else if (view === 'crafting-test') {
        if(personaje) {
            updatePersonajeState(p => {
                let p_copy = { ...p };
                // Ensure materials are present for testing
                const requiredMaterials = [
                    { ...NUCLEO_GOLEM, cantidad: 5 },
                    { ...FRAGMENTO_ALMA_ACERO, cantidad: 1 }
                ];
                requiredMaterials.forEach(mat => {
                    const existing = p_copy.inventario.materiales.find(i => i.id === mat.id);
                    if (existing) {
                        existing.cantidad = Math.max(existing.cantidad, mat.cantidad);
                    } else {
                        p_copy.inventario.materiales.push(mat);
                    }
                });
                return p_copy;
            });
        }
    } else if (isTrainingMode) {
        const savedPersonaje = sessionStorage.getItem('trainingPersonaje');
        if (savedPersonaje) {
            setTrainingPersonaje(updateAndRecalculate(JSON.parse(savedPersonaje)));
        } else {
             if(personaje) setTrainingPersonaje(getEmptyTrainingPersonaje(personaje));
        }
    }
  }, [view, personaje, isTrainingMode, setupTrainingBattle, updateAndRecalculate, updatePersonajeState]);
  
  useEffect(() => {
    if (isTrainingMode && trainingPersonaje) {
      sessionStorage.setItem('trainingPersonaje', JSON.stringify(trainingPersonaje));
    }
    if (isTrainingMode && trainingBattleState.enemy) {
        sessionStorage.setItem('trainingBattleState', JSON.stringify(trainingBattleState));
    }
  }, [isTrainingMode, trainingPersonaje, trainingBattleState]);
  
  const handleAttributeIncrease = (attr: keyof Personaje['atributos']) => {
    if (!activePersonaje) return;
    const hasAchievement = activePersonaje.logros.includes(LOGROS.PRIMER_PUNTO_ASIGNADO.id);

    updatePersonajeState(p => {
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
    updatePersonajeState(p => ({ ...p, nombre: newName }));
  };

  const handleApodoChange = (newApodo: string) => {
    updatePersonajeState(p => ({ ...p, apodo: newApodo }));
  };

  const handleAvatarChange = (newUrl: string) => {
    updatePersonajeState(p => ({ ...p, avatarUrl: newUrl }));
  }

  const handleBannerChange = (newUrl: string) => {
    updatePersonajeState(p => ({ ...p, bannerUrl: newUrl }));
  }

  const handleIntroComplete = () => {
    updatePersonajeState(p => ({ ...p, haVistoIntro: true }));
    setShowIntro(false);
    if (view === 'hub' && personaje && !personaje.haVistoGuiaHub) {
        setShowWelcomeGuide(true);
    }
  };

  const handleGuideComplete = () => {
    if (personaje && !personaje.haVistoGuiaHub) {
        updatePersonajeState(p => ({ ...p, haVistoGuiaHub: true }));
    }
    setShowWelcomeGuide(false);
  };

  const handleDropNoviceGear = () => {
    if (!activePersonaje) return;
    const hasAchievement = activePersonaje.logros.includes(LOGROS.EQUIPO_NOVATO_FORJADO.id);
    
    updatePersonajeState(p => {
        if (p.haRecibidoEquipoNovato && !isTrainingMode) {
            toast({ title: "Paquete ya reclamado", description: "Lo siento, aventurero, pero ya se te entregó el paquete inicial." });
            return p;
        }

        const itemsToAdd: EquipmentItem[] = [];
        const itemsToBunker: EquipmentItem[] = [];

        const possessedItemIds = new Set([
            ...Object.values(p.equipo).filter(Boolean).map(item => item!.id),
            ...p.inventario.equipamiento.map(item => item.id),
            ...p.inventario.otro.map(item => item.id),
        ]);

        for(const item of NoviceGear) {
            const itemCopy = JSON.parse(JSON.stringify(item));
            if(possessedItemIds.has(itemCopy.id)) {
                itemsToBunker.push(itemCopy);
            } else {
                itemsToAdd.push(itemCopy);
            }
        }
        
        if (!hasAchievement && !isTrainingMode) {
          toast({ title: "¡Logro Desbloqueado!", description: LOGROS.EQUIPO_NOVATO_FORJADO.descripcion });
        }
        if (itemsToAdd.length > 0) {
            toast({ title: "¡Equipo Forjado!", description: `${itemsToAdd.length} nuevas piezas de equipo de novato añadidas a tu reserva.` });
        }
        if (itemsToBunker.length > 0) {
            toast({ title: "Equipo Duplicado", description: `${itemsToBunker.length} piezas duplicadas enviadas al Búnker de Excedentes.` });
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

    updatePersonajeState(p => {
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
    updatePersonajeState(p => {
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

    updatePersonajeState(p => {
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

  const handleUseItem = (itemId: string) => {
    updatePersonajeState(p => {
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
  
  const handleDeleteItem = (itemId: string, quantity: number) => {
    updatePersonajeState(p => {
        const newOtro = [...p.inventario.otro];
        let itemsRemovedCount = 0;
        const itemsToKeep = [];
        const itemToDelete = newOtro.find(item => item.id === itemId);
        if (!itemToDelete) return p;

        for (const item of newOtro) {
            if (item.id === itemId && itemsRemovedCount < quantity) {
                itemsRemovedCount++;
            } else {
                itemsToKeep.push(item);
            }
        }
        
        toast({ title: 'Ítems Destruidos', description: `Has destruido ${itemsRemovedCount} x ${itemToDelete.nombre}.` });
        
        return {
            ...p,
            inventario: {
                ...p.inventario,
                otro: itemsToKeep,
            }
        };
    });
  };

  const handleTurnInQuestItems = (itemsToTurnIn: { id: string, cantidad: number }[], rewardItem: EquipmentItem) => {
    updatePersonajeState(p => {
        let p_copy = { ...p };
        
        for (const itemToTurnIn of itemsToTurnIn) {
            const existingMaterial = p_copy.inventario.materiales.find(i => i.id === itemToTurnIn.id);
            if (existingMaterial) {
                existingMaterial.cantidad -= itemToTurnIn.cantidad;
            }
        }
        
        p_copy.inventario.materiales = p_copy.inventario.materiales.filter(i => i.cantidad > 0);
        
        const rewardItemCopy = JSON.parse(JSON.stringify(rewardItem));
        p_copy.inventario.equipamiento.push(rewardItemCopy);

        toast({
            title: "¡Misión Completada!",
            description: `Has entregado los materiales y recibido: ${rewardItem.nombre}.`
        });

        return p_copy;
    });
};
  
  if (isLoading || !activePersonaje) {
     return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-lg">Cargando datos del aventurero...</p>
      </div>
    );
  }

  const renderView = () => {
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
            return <InventoryHub personaje={activePersonaje} onDropNovicePack={handleDropNovicePack} onUseItem={handleUseItem} onDeleteItem={handleDeleteItem} />;
        case 'training-equipment':
            return <EquipmentHub personaje={activePersonaje} equipmentBonuses={equipmentBonuses} onEquipItem={handleEquipItem} onUnequipItem={handleUnequipItem} onDropNoviceGear={handleDropNoviceGear} isTrainingMode />;
        case 'training-inventory':
            return <InventoryHub personaje={activePersonaje} onDropNovicePack={handleDropNovicePack} onUseItem={handleUseItem} onDeleteItem={handleDeleteItem} isTrainingMode />;
        case 'hub':
            return (
                <>
                    <GameHub onOpenGuide={() => setShowWelcomeGuide(true)} />
                    <WelcomeGuide isOpen={showWelcomeGuide} onGuideComplete={handleGuideComplete} />
                </>
            );
        case 'battle':
             return (
                <BattleArena 
                  personaje={activePersonaje} 
                  enemy={trainingBattleState.enemy}
                  battleLog={trainingBattleState.battleLog}
                  winner={trainingBattleState.winner}
                  isPlayerTurn={trainingBattleState.isPlayerTurn}
                  onPlayerAttack={handlePlayerAttack}
                  onPlayerDefend={handlePlayerDefend}
                  isTrainingMode={isTrainingMode}
                />
            );
        case 'crafting-test':
            return <QuestTurnInDialog personaje={activePersonaje} onTurnIn={handleTurnInQuestItems} />
        default:
            return <GameHub onOpenGuide={() => setShowWelcomeGuide(true)} />;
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
        <main className="container mx-auto p-4 md:p-8 flex-grow flex">
          {renderView()}
        </main>
      </motion.div>
    </>
  );
}
