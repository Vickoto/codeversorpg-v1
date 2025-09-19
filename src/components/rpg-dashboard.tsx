

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Personaje, EquipmentItem } from '@/lib/types';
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
import { GameIntroduction } from './game-introduction';
import { AnimatePresence, motion } from 'framer-motion';
import { WelcomeGuide } from './welcome-guide';
import { NUCLEO_GOLEM, FRAGMENTO_ALMA_ACERO } from '@/lib/data/items/mission';
import { QuestTurnInDialog } from './quest-turn-in-dialog';
import { useCharacterLogic } from '@/hooks/useCharacterLogic';
import { useInventoryLogic } from '@/hooks/useInventoryLogic';
import { recalculateStats } from '@/lib/stats';


export const getInitialPersonaje = (userId: string, displayName: string | null): Personaje => {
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
  
  const [initialPersonaje, setInitialPersonaje] = useState<Personaje | null>(null);
  const [showIntro, setShowIntro] = useState(false);
  const [showWelcomeGuide, setShowWelcomeGuide] = useState(false);

  const isTrainingMode = view === 'battle' || view.startsWith('training-');
  
  useEffect(() => {
    async function loadPlayerData() {
      if (user) {
        const playerData = await getPlayerData(user.uid);
        
        let finalData: Personaje;
        if (!playerData) {
          finalData = getInitialPersonaje(user.uid, user.displayName);
        } else {
            const defaults = getInitialPersonaje(user.uid, user.displayName);
            const merged = { ...defaults, ...playerData };
            const { sanitizedData, wasChanged } = sanitizeAndCleanupInventory(merged);
            const { stats } = recalculateStats(sanitizedData);
            finalData = { ...sanitizedData, statsDerivadas: stats };
            
            if (wasChanged) {
                 await updatePlayerData(user.uid, finalData);
            }
        }
        
        setInitialPersonaje(finalData);
        setShowIntro(!finalData.haVistoIntro);
      }
    }
    // Cargar los datos una sola vez cuando el usuario esté disponible.
    if (user && !initialPersonaje) {
        loadPlayerData();
    }
  }, [user, initialPersonaje]);

  useEffect(() => {
    if (initialPersonaje && view === 'hub' && !initialPersonaje.haVistoGuiaHub) {
        setShowWelcomeGuide(true);
    }
  }, [initialPersonaje, view]);
  
  const {
      personaje,
      trainingPersonaje,
      updatePersonajeState,
      equipmentBonuses,
      handleAttributeIncrease,
      handleSaveBuild,
      handleLoadBuild,
  } = useCharacterLogic(
      initialPersonaje,
      isTrainingMode
  );
  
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
                if (!p) return null;
                let p_copy = { ...p };
                 const requiredMaterials = [
                    { ...NUCLEO_GOLEM, cantidad: 5 },
                    { ...FRAGMENTO_ALMA_ACERO, cantidad: 1 },
                ];
                requiredMaterials.forEach(mat => {
                    const existing = p_copy.inventario.materiales.find(i => i.id === mat.id);
                    if (!existing) {
                        p_copy.inventario.materiales.push(mat as any);
                    } else {
                        existing.cantidad = Math.max(existing.cantidad, mat.cantidad);
                    }
                });
                return p_copy;
            });
        }
    }
  }, [view, personaje, updatePersonajeState]);

  const handleNameChange = (newName: string) => {
    updatePersonajeState(p => p ? ({ ...p, nombre: newName }) : null);
  };

  const handleApodoChange = (newApodo: string) => {
    updatePersonajeState(p => p ? ({ ...p, apodo: newApodo }) : null);
  };

  const handleAvatarChange = (newUrl: string) => {
    updatePersonajeState(p => p ? ({ ...p, avatarUrl: newUrl }) : null);
  }

  const handleBannerChange = (newUrl: string) => {
    updatePersonajeState(p => p ? ({ ...p, bannerUrl: newUrl }) : null);
  }

  const handleIntroComplete = () => {
    updatePersonajeState(p => p ? ({ ...p, haVistoIntro: true }) : null);
    setShowIntro(false);
    if (view === 'hub' && personaje && !personaje.haVistoGuiaHub) {
        setShowWelcomeGuide(true);
    }
  };

  const handleGuideComplete = () => {
    if (personaje && !personaje.haVistoGuiaHub) {
        updatePersonajeState(p => p ? ({ ...p, haVistoGuiaHub: true }) : null);
    }
    setShowWelcomeGuide(false);
  };
  
  if (!activePersonaje) {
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
                onSaveBuild={handleSaveBuild}
                onLoadBuild={handleLoadBuild}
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
             return <BattleArena />;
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
