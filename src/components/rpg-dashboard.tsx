

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Personaje, EquipmentItem, InventoryItem } from '@/lib/types';
import { BattleArena } from '@/components/battle-arena';
import { CharacterSheet } from '@/components/character-sheet';
import { useAuth } from './auth-provider';
import { Header } from './header';
import { EquipmentHub } from './equipment-hub';
import { getPlayerData, getInitialPersonaje as getBaseInitialPersonaje, updatePlayerData } from '@/lib/player-data';
import { Loader2 } from 'lucide-react';
import { GameHub } from './game-hub';
import { InventoryHub } from './inventory-hub';
import { GameIntroduction } from './game-introduction';
import { AnimatePresence, motion } from 'framer-motion';
import { WelcomeGuide } from './welcome-guide';
import { QuestTurnInDialog } from './quest-turn-in-dialog';
import { useCharacterLogic } from '@/hooks/useCharacterLogic';
import { useInventoryLogic } from '@/hooks/useInventoryLogic';
import { ShopHub } from './shop-hub';
import { CODEX_DEL_NOVATO, NoviceGear, NOVICE_DAGGER } from '@/lib/data/items/equipment';
import { PIEL_LOBO } from '@/lib/data/items/materials';
import { POCION_CURACION_PEQUENA } from '@/lib/data/items/consumables';
import { NUCLEO_GOLEM, FRAGMENTO_ALMA_ACERO } from '@/lib/data/items/mission';
import { CODEX_DEL_GUERRERO } from '@/lib/data/items/equipment/codex';

const getCleanInitialPersonaje = (basePersonaje: Personaje): Personaje => {
    let cleanPersonaje = getBaseInitialPersonaje(basePersonaje.userId, basePersonaje.nombre);
    
    cleanPersonaje.codex = 1000;
    
    // Añadir equipo de novato a la reserva
    cleanPersonaje.inventario.equipamiento = NoviceGear.map(item => JSON.parse(JSON.stringify(item)));
    
    // Añadir pociones
    cleanPersonaje.inventario.consumibles.push({ ...JSON.parse(JSON.stringify(POCION_CURACION_PEQUENA)), cantidad: 10 });
    
    // Añadir pieles de lobo
    cleanPersonaje.inventario.materiales.push({ ...JSON.parse(JSON.stringify(PIEL_LOBO)), cantidad: 5 });

    // Añadir dagas duplicadas al búnker
    cleanPersonaje.inventario.otro.push(JSON.parse(JSON.stringify(NOVICE_DAGGER)));
    cleanPersonaje.inventario.otro.push(JSON.parse(JSON.stringify(NOVICE_DAGGER)));
    
    cleanPersonaje.haRecibidoEquipoNovato = true;
    cleanPersonaje.haRecibidoPaqueteNovato = true;

    return cleanPersonaje;
};

const RealModeDashboard = ({ initialPersonaje, onDataLoaded }: { initialPersonaje: Personaje, onDataLoaded: (p: Personaje) => void }) => {
  const {
    personaje,
    updatePersonajeState,
    equipmentBonuses,
    handleAttributeIncrease,
    handleSaveBuild,
    handleLoadBuild,
  } = useCharacterLogic(initialPersonaje, false);
  
  const {
    handleEquipItem,
    handleUnequipItem,
    handleDropNoviceGear,
    handleDropNovicePack,
    handleUseItem,
    handleDeleteItem,
    handleTurnInQuestItems,
    handleAddCraftingMaterials,
    handleBuyItem,
    handleSellItem,
  } = useInventoryLogic(updatePersonajeState, false);

   const handleNameChange = (newName: string) => updatePersonajeState(p => ({ ...p, nombre: newName }));
   const handleApodoChange = (newApodo: string) => updatePersonajeState(p => ({ ...p, apodo: newApodo }));
   const handleAvatarChange = (newUrl: string) => updatePersonajeState(p => ({ ...p, avatarUrl: newUrl }));
   const handleBannerChange = (newUrl: string) => updatePersonajeState(p => ({ ...p, bannerUrl: newUrl }));

    useEffect(() => {
        if (personaje) {
            onDataLoaded(personaje);
        }
    }, [personaje, onDataLoaded]);

    if (!personaje) return null;

    const renderView = (view: RpgDashboardProps['view']) => {
        switch(view) {
            case 'character':
                return <CharacterSheet personaje={personaje} equipmentBonuses={equipmentBonuses} onAttributeIncrease={handleAttributeIncrease} onAvatarChange={handleAvatarChange} onBannerChange={handleBannerChange} onNameChange={handleNameChange} onApodoChange={handleApodoChange} onSaveBuild={handleSaveBuild} onLoadBuild={handleLoadBuild} />;
            case 'equipment':
                return <EquipmentHub personaje={personaje} equipmentBonuses={equipmentBonuses} onEquipItem={handleEquipItem} onUnequipItem={handleUnequipItem} onDropNoviceGear={handleDropNoviceGear} />;
            case 'inventory':
                return <InventoryHub personaje={personaje} onDropNovicePack={handleDropNovicePack} onUseItem={handleUseItem} onDeleteItem={handleDeleteItem} onEquipItem={handleEquipItem} />;
            case 'shop':
                return <ShopHub personaje={personaje} isTrainingMode={false} handleBuyItem={handleBuyItem} handleSellItem={handleSellItem} />;
            case 'hub':
                 return <GameHub onOpenGuide={() => {}} />; // Guía manejada en el componente padre
             default:
                return <GameHub onOpenGuide={() => {}} />;
        }
    }

    const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
    const currentView = (currentPath.split('/').pop() || 'hub') as RpgDashboardProps['view'];


    return (
         <>
          <Header personaje={personaje} onNameChange={handleNameChange} onApodoChange={handleApodoChange} onAvatarChange={handleAvatarChange} onBannerChange={handleBannerChange} />
          <main className="container mx-auto p-4 md:p-8 flex-grow flex">
            {renderView(currentView)}
          </main>
        </>
    );
};

const getEmptyTrainingPersonaje = (basePersonaje: Personaje): Personaje => {
    const trainingCopy = JSON.parse(JSON.stringify(getBaseInitialPersonaje(basePersonaje.userId, basePersonaje.nombre)));
    trainingCopy.nombre = `${basePersonaje.nombre} (Simulación)`;
    trainingCopy.avatarUrl = basePersonaje.avatarUrl;
    trainingCopy.bannerUrl = basePersonaje.bannerUrl;
    trainingCopy.imageHint = basePersonaje.imageHint;
    trainingCopy.codex = 10000;
    return trainingCopy;
};

const TrainingModeDashboard = ({ baseRealPersonaje }: { baseRealPersonaje: Personaje }) => {
    const getTrainingInitialState = () => {
        const savedTrainingData = typeof window !== 'undefined' ? sessionStorage.getItem('trainingPersonaje') : null;
        if (savedTrainingData) {
            try {
                const parsed = JSON.parse(savedTrainingData);
                if (parsed && typeof parsed === 'object' && 'userId' in parsed) {
                    return parsed;
                }
            } catch (e) {
                console.error("Failed to parse training data from sessionStorage", e);
            }
        }
        return getEmptyTrainingPersonaje(baseRealPersonaje);
    };
    
    const {
        personaje,
        updatePersonajeState,
        equipmentBonuses,
        handleAttributeIncrease,
        handleSaveBuild,
        handleLoadBuild,
    } = useCharacterLogic(getTrainingInitialState(), true);

    const {
        handleEquipItem,
        handleUnequipItem,
        handleDropNoviceGear,
        handleDropNovicePack,
        handleUseItem,
        handleDeleteItem,
        handleTurnInQuestItems,
        handleAddCraftingMaterials,
        handleBuyItem,
        handleSellItem,
    } = useInventoryLogic(updatePersonajeState, true);
    
    const handleNameChange = (newName: string) => updatePersonajeState(p => ({ ...p, nombre: newName }));
    const handleApodoChange = (newApodo: string) => updatePersonajeState(p => ({ ...p, apodo: newApodo }));
    const handleAvatarChange = (newUrl: string) => updatePersonajeState(p => ({ ...p, avatarUrl: newUrl }));
    const handleBannerChange = (newUrl: string) => updatePersonajeState(p => ({ ...p, bannerUrl: newUrl }));

    if (!personaje) return null;

    const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
    const currentView = (currentPath.split('/').pop() || 'hub') as RpgDashboardProps['view'];

    const renderView = () => {
        switch(currentView) {
            case 'training-equipment':
                return <EquipmentHub personaje={personaje} equipmentBonuses={equipmentBonuses} onEquipItem={handleEquipItem} onUnequipItem={handleUnequipItem} onDropNoviceGear={handleDropNoviceGear} isTrainingMode={true} />;
            case 'training-inventory':
                return <InventoryHub personaje={personaje} onDropNovicePack={handleDropNovicePack} onUseItem={handleUseItem} onDeleteItem={handleDeleteItem} onEquipItem={handleEquipItem} isTrainingMode={true} />;
            case 'battle':
                return <BattleArena personaje={personaje} updatePersonajeState={updatePersonajeState} />;
            case 'training-crafting':
                return (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full items-start">
                        <QuestTurnInDialog personaje={personaje} onTurnIn={handleTurnInQuestItems} onAddTestItems={handleAddCraftingMaterials} isTrainingMode={true} />
                        <InventoryHub personaje={personaje} onDropNovicePack={handleDropNovicePack} onUseItem={handleUseItem} onDeleteItem={handleDeleteItem} onEquipItem={handleEquipItem} isTrainingMode={true} />
                    </div>
                );
            case 'merchant-test':
                 return <ShopHub personaje={personaje} isTrainingMode={true} handleBuyItem={handleBuyItem} handleSellItem={handleSellItem} />;
            default:
                return null;
        }
    }

     return (
         <>
          <Header personaje={personaje} onNameChange={handleNameChange} onApodoChange={handleApodoChange} onAvatarChange={handleAvatarChange} onBannerChange={handleBannerChange} isTrainingMode={true}/>
          <main className="container mx-auto p-4 md:p-8 flex-grow flex">
            {renderView()}
          </main>
        </>
    );
};

type RpgDashboardProps = {
    view: 'battle' | 'character' | 'equipment' | 'hub' | 'inventory' | 'training-inventory' | 'training-equipment' | 'crafting-test' | 'training-crafting' | 'merchant-test' | 'shop';
}

export function RpgDashboard({ view }: RpgDashboardProps) {
  const { user } = useAuth();
  const [initialPersonaje, setInitialPersonaje] = useState<Personaje | null>(null);
  const [showIntro, setShowIntro] = useState(false);
  const [showWelcomeGuide, setShowWelcomeGuide] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadPlayerData() {
      if (user) {
        let playerData = await getPlayerData(user.uid);
        let needsUpdate = false;
        
        if (!playerData || playerData.clase === 'Guerrero') { // Condición de purga
            const basePersonaje = getBaseInitialPersonaje(user.uid, user.displayName);
            playerData = getCleanInitialPersonaje(basePersonaje);
            
            // Saneamiento de objetos de misión
            playerData.inventario.objetosClave = [];
            // Saneamiento de códices ilegales
            if (playerData.clase === 'Novato') {
                playerData.inventario.equipamiento = playerData.inventario.equipamiento.filter(item => item.type !== 'codex' || item.id === CODEX_DEL_NOVATO.id);
                if (playerData.equipo.codex && playerData.equipo.codex.id !== CODEX_DEL_NOVATO.id) {
                    playerData.equipo.codex = CODEX_DEL_NOVATO;
                }
            }
            
            needsUpdate = true;
            setShowIntro(true);
        } else {
           if (!playerData.haVistoIntro) {
                setShowIntro(true);
            }
        }
        
        if (needsUpdate) {
            await updatePlayerData(user.uid, playerData);
        }

        setInitialPersonaje(playerData);
        setIsLoading(false);
      }
    }
    loadPlayerData();
  }, [user]);

  const handleDataLoaded = useCallback((personaje: Personaje) => {
    setInitialPersonaje(personaje);
  }, []);

  useEffect(() => {
    if (view === 'hub' && initialPersonaje && !initialPersonaje.haVistoGuiaHub) {
        setShowWelcomeGuide(true);
    }
  }, [initialPersonaje, view]);

  const handleIntroComplete = () => {
    if (initialPersonaje) {
        const updated = { ...initialPersonaje, haVistoIntro: true };
        setInitialPersonaje(updated);
        updatePlayerData(initialPersonaje.userId, updated);
        setShowIntro(false);
        if (view === 'hub' && !updated.haVistoGuiaHub) {
            setShowWelcomeGuide(true);
        }
    }
  };

  const handleGuideComplete = () => {
    if (initialPersonaje && !initialPersonaje.haVistoGuiaHub) {
        const updated = { ...initialPersonaje, haVistoGuiaHub: true };
        setInitialPersonaje(updated);
        updatePlayerData(initialPersonaje.userId, updated);
    }
    setShowWelcomeGuide(false);
  };
  
  if (isLoading || !initialPersonaje) {
     return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-lg">Cargando datos del aventurero...</p>
      </div>
    );
  }

  const isTrainingMode = view.startsWith('training-') || view === 'battle' || view === 'merchant-test';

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
        <WelcomeGuide isOpen={showWelcomeGuide} onGuideComplete={handleGuideComplete} onOpenChange={setShowWelcomeGuide}/>
        {isTrainingMode ? (
            <TrainingModeDashboard baseRealPersonaje={initialPersonaje} />
        ) : (
            <RealModeDashboard initialPersonaje={initialPersonaje} onDataLoaded={handleDataLoaded} />
        )}
      </motion.div>
    </>
  );
}

