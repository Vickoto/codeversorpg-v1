

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Personaje, EquipmentBonuses, RecalculatedStats, EquipmentItem, InventoryItem } from '@/lib/types';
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
import { GameIntroduction } from './game-introduction';
import { AnimatePresence, motion } from 'framer-motion';
import { WelcomeGuide } from './welcome-guide';
import { NUCLEO_GOLEM, FRAGMENTO_ALMA_ACERO } from '@/lib/data/items/mission';
import { QuestTurnInDialog } from './quest-turn-in-dialog';
import { useCharacterLogic } from '@/hooks/useCharacterLogic';
import { useInventoryLogic } from '@/hooks/useInventoryLogic';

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
  const initialJob = {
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
  
  const [isLoading, setIsLoading] = useState(true);
  const [showIntro, setShowIntro] = useState(false);
  const [showWelcomeGuide, setShowWelcomeGuide] = useState(false);

  const isTrainingMode = view === 'battle' || view.startsWith('training-');
  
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

  const [initialPersonaje, setInitialPersonaje] = useState<Personaje | null>(null);

  const {
      personaje,
      updatePersonajeState,
      setPersonaje
  } = useCharacterLogic(
      initialPersonaje,
      isTrainingMode,
      recalculateStats,
      setEquipmentBonuses,
      user
  );
  
  const [trainingPersonaje, setTrainingPersonaje] = useState<Personaje | null>(null);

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
        
        const { stats, bonuses } = recalculateStats(sanitizedData);
        const finalData = { ...sanitizedData, statsDerivadas: stats };
        
        setInitialPersonaje(finalData);
        setEquipmentBonuses(bonuses);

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
  }, [user, view, recalculateStats]);
  
  const activePersonaje = isTrainingMode ? trainingPersonaje : personaje;

  const {
    handleEquipItem,
    handleUnequipItem,
    handleDropNoviceGear,
    handleDropNovicePack,
    handleUseItem,
    handleDeleteItem,
    handleTurnInQuestItems,
  } = useInventoryLogic(updatePersonajeState, toast, isTrainingMode);


  useEffect(() => {
    if (view === 'crafting-test') {
        if(personaje) {
            updatePersonajeState(p => {
                let p_copy = { ...p };
                 const requiredMaterials = [
                    { ...NUCLEO_GOLEM, cantidad: 5 },
                    { ...FRAGMENTO_ALMA_ACERO, cantidad: 1 },
                ];
                requiredMaterials.forEach(mat => {
                    const existing = p_copy.inventario.materiales.find(i => i.id === mat.id);
                    if (!existing) {
                        p_copy.inventario.materiales.push(mat as InventoryItem);
                    } else {
                        existing.cantidad = Math.max(existing.cantidad, mat.cantidad);
                    }
                });
                return p_copy;
            });
        }
    } else if (isTrainingMode) {
        const savedPersonaje = sessionStorage.getItem('trainingPersonaje');
        if (savedPersonaje) {
            const tempPersonaje = JSON.parse(savedPersonaje);
            const { stats, bonuses } = recalculateStats(tempPersonaje);
            setTrainingPersonaje({ ...tempPersonaje, statsDerivadas: stats });
            setEquipmentBonuses(bonuses);
        } else {
             if(personaje) setTrainingPersonaje(getEmptyTrainingPersonaje(personaje));
        }
    }
  }, [view, personaje, isTrainingMode, recalculateStats, updatePersonajeState]);
  
  useEffect(() => {
    if (isTrainingMode && trainingPersonaje) {
      sessionStorage.setItem('trainingPersonaje', JSON.stringify(trainingPersonaje));
    }
  }, [isTrainingMode, trainingPersonaje]);
  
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
                  updatePersonaje={updatePersonajeState}
                  recalculateStats={recalculateStats}
                />
            );
        case 'crafting-test':
            return (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full items-start">
                    <QuestTurnInDialog personaje={activePersonaje} onTurnIn={handleTurnInQuestItems} />
                    <InventoryHub personaje={activePersonaje} onDropNovicePack={() => {}} onUseItem={handleUseItem} onDeleteItem={handleDeleteItem} />
                </div>
            )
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
