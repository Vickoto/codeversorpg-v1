
'use client';

import { useState, useEffect } from 'react';
import type { Personaje } from '@/lib/types';
import { BattleArena } from '@/components/battle-arena';
import { CharacterSheet } from '@/components/character-sheet';
import { useAuth } from './auth-provider';
import { Header } from './header';
import { EquipmentHub } from './equipment-hub';
import { getPlayerData, getInitialPersonaje, updatePlayerData } from '@/lib/player-data';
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


type RpgDashboardProps = {
    view: 'battle' | 'character' | 'equipment' | 'hub' | 'inventory' | 'training-inventory' | 'training-equipment' | 'crafting-test' | 'training-crafting' | 'merchant-test' | 'shop';
}

function DashboardContent({ view, initialPersonaje }: RpgDashboardProps & { initialPersonaje: Personaje }) {
  const isTrainingMode = view === 'battle' || view.startsWith('training-') || view === 'merchant-test';
  
  const {
    personaje,
    updatePersonajeState,
    equipmentBonuses,
    handleAttributeIncrease,
    handleSaveBuild,
    handleLoadBuild,
  } = useCharacterLogic(initialPersonaje, isTrainingMode);
  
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
  } = useInventoryLogic(updatePersonajeState, isTrainingMode);
  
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

  if (!personaje) {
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
                personaje={personaje}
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
        case 'training-equipment':
            return <EquipmentHub personaje={personaje} equipmentBonuses={equipmentBonuses} onEquipItem={handleEquipItem} onUnequipItem={handleUnequipItem} onDropNoviceGear={handleDropNoviceGear} isTrainingMode={isTrainingMode} />;
        case 'inventory':
        case 'training-inventory':
            return <InventoryHub personaje={personaje} onDropNovicePack={handleDropNovicePack} onUseItem={handleUseItem} onDeleteItem={handleDeleteItem} onEquipItem={handleEquipItem} isTrainingMode={isTrainingMode} />;
        case 'hub':
            return <GameHub onOpenGuide={() => {}} />;
        case 'battle':
             return <BattleArena personaje={personaje} updatePersonajeState={updatePersonajeState} />;
        case 'crafting-test':
             return (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full items-start">
                    <QuestTurnInDialog personaje={personaje} onTurnIn={handleTurnInQuestItems} onAddTestItems={() => {}} />
                    <InventoryHub personaje={personaje} onDropNovicePack={() => {}} onUseItem={handleUseItem} onDeleteItem={handleDeleteItem} onEquipItem={handleEquipItem} />
                </div>
            )
        case 'training-crafting':
            return (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full items-start">
                    <QuestTurnInDialog personaje={personaje} onTurnIn={handleTurnInQuestItems} onAddTestItems={handleAddCraftingMaterials} isTrainingMode={isTrainingMode} />
                    <InventoryHub personaje={personaje} onDropNovicePack={handleDropNovicePack} onUseItem={handleUseItem} onDeleteItem={handleDeleteItem} onEquipItem={handleEquipItem} isTrainingMode={isTrainingMode}/>
                </div>
            )
        case 'merchant-test':
        case 'shop':
            return <ShopHub personaje={personaje} updatePersonajeState={updatePersonajeState} isTrainingMode={isTrainingMode} handleBuyItem={handleBuyItem} handleSellItem={handleSellItem} />;
        default:
            return <GameHub onOpenGuide={() => {}} />;
    }
  }

  return (
    <>
      <Header 
        personaje={personaje}
        onNameChange={handleNameChange}
        onApodoChange={handleApodoChange}
        onAvatarChange={handleAvatarChange}
        onBannerChange={handleBannerChange}
        isTrainingMode={isTrainingMode}
      />
      <main className="container mx-auto p-4 md:p-8 flex-grow flex">
        {renderView()}
      </main>
    </>
  );
}


export function RpgDashboard({ view }: RpgDashboardProps) {
  const { user } = useAuth();
  
  const [initialPersonaje, setInitialPersonaje] = useState<Personaje | null>(null);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [showIntro, setShowIntro] = useState(false);
  const [showWelcomeGuide, setShowWelcomeGuide] = useState(false);

  useEffect(() => {
    async function loadPlayerData() {
      if (user && !dataLoaded) {
        let playerData = await getPlayerData(user.uid);
        if (!playerData) {
            playerData = getInitialPersonaje(user.uid, user.displayName);
            await updatePlayerData(user.uid, playerData);
            setShowIntro(true);
        } else {
            if (playerData.codex < 300) {
                playerData.codex = 300;
                await updatePlayerData(user.uid, playerData);
            }
        }
        
        setInitialPersonaje(playerData);
        setDataLoaded(true);

        if (!playerData.haVistoIntro) {
            setShowIntro(true);
        }
      }
    }
    loadPlayerData();
  }, [user, dataLoaded]);

  useEffect(() => {
    if (view === 'hub' && initialPersonaje && !initialPersonaje.haVistoGuiaHub) {
        setShowWelcomeGuide(true);
    }
    
    if (view === 'merchant-test' || view === 'battle') {
        if (typeof window !== 'undefined') {
            const currentTrainingSession = sessionStorage.getItem('trainingSessionId');
            if (currentTrainingSession !== view) {
                sessionStorage.removeItem('trainingPersonaje');
                sessionStorage.setItem('trainingSessionId', view);
            }
        }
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
  
  if (!initialPersonaje) {
     return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-lg">Cargando datos del aventurero...</p>
      </div>
    );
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
        <WelcomeGuide isOpen={showWelcomeGuide} onGuideComplete={handleGuideComplete} />
        <DashboardContent view={view} initialPersonaje={initialPersonaje} />
      </motion.div>
    </>
  );
}
