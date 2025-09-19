

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Personaje } from '@/lib/types';
import { BattleArena } from '@/components/battle-arena';
import { CharacterSheet } from '@/components/character-sheet';
import { useAuth } from './auth-provider';
import { Header } from './header';
import { EquipmentHub } from './equipment-hub';
import { getPlayerData, updatePlayerData } from '@/lib/player-data';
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
    view: 'battle' | 'character' | 'equipment' | 'hub' | 'inventory' | 'shop' | 'crafting-test' | 'shop-test';
}

export function RpgDashboard({ view: initialView }: RpgDashboardProps) {
  const { user } = useAuth();
  const [initialData, setInitialData] = useState<Personaje | null>(null);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [showIntro, setShowIntro] = useState(false);
  const [showWelcomeGuide, setShowWelcomeGuide] = useState(false);

  const isTestMode = initialView === 'shop-test' || initialView === 'battle' || initialView === 'crafting-test';

  const {
    personaje,
    setPersonaje,
    equipmentBonuses,
    handleAttributeIncrease,
    handleSaveBuild,
    handleLoadBuild,
  } = useCharacterLogic(initialData, isTestMode);

  const updatePersonajeCallback = useCallback((updater: (p: Personaje | null) => Personaje | null) => {
    setPersonaje(p => {
        if (!p && !updater(p)) return null;
        const newState = updater(p);
        if (newState) {
            if (isTestMode) {
                sessionStorage.setItem('trainingPersonaje', JSON.stringify(newState));
            } else {
                updatePlayerData(newState.userId, newState);
            }
        }
        return newState;
    });
  }, [setPersonaje, isTestMode]);
  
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
  } = useInventoryLogic(updatePersonajeCallback);

  useEffect(() => {
    if (user && !initialData) {
        const loadInitialData = async () => {
            setIsInitialLoading(true);
            let playerData = await getPlayerData(user.uid);
            if (!playerData) {
                playerData = getCleanInitialPersonaje(user.uid, user.displayName);
                await updatePlayerData(user.uid, playerData);
                setShowIntro(true);
            } else if (!playerData.haVistoIntro) {
                setShowIntro(true);
            }
            setInitialData(playerData);
            setIsInitialLoading(false);

            if (initialView === 'hub' && !playerData.haVistoGuiaHub) {
                setShowWelcomeGuide(true);
            }
        };
        loadInitialData();
    } else if (!user) {
      setInitialData(null);
      setPersonaje(null);
    }
  }, [user, initialView, initialData]);
  
  useEffect(() => {
    if (personaje && !isTestMode) {
      updatePlayerData(personaje.userId, personaje);
    }
  }, [personaje, isTestMode]);

  const handleIntroComplete = () => {
    if (personaje) {
        const updated = { ...personaje, haVistoIntro: true };
        setPersonaje(updated);
        updatePlayerData(personaje.userId, updated);
        setShowIntro(false);
        if (initialView === 'hub' && !updated.haVistoGuiaHub) {
            setShowWelcomeGuide(true);
        }
    }
  };

  const handleGuideComplete = () => {
    if (personaje && !personaje.haVistoGuiaHub) {
        const updated = { ...personaje, haVistoGuiaHub: true };
        setPersonaje(updated);
        updatePlayerData(personaje.userId, updated);
    }
    setShowWelcomeGuide(false);
  };

  const handleNameChange = (newName: string) => updatePersonajeCallback(p => p ? ({ ...p, nombre: newName }) : null);
  const handleApodoChange = (newApodo: string) => updatePersonajeCallback(p => p ? ({ ...p, apodo: newApodo }) : null);
  const handleAvatarChange = (newUrl: string) => updatePersonajeCallback(p => p ? ({ ...p, avatarUrl: newUrl }) : null);
  const handleBannerChange = (newUrl: string) => updatePersonajeCallback(p => p ? ({ ...p, bannerUrl: newUrl }) : null);
  
  if (isInitialLoading || !personaje) {
     return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-lg">Cargando datos del aventurero...</p>
      </div>
    );
  }
  
  const renderView = (currentView: RpgDashboardProps['view']) => {
      switch(currentView) {
          case 'character':
              return <CharacterSheet personaje={personaje} equipmentBonuses={equipmentBonuses} onAttributeIncrease={handleAttributeIncrease} onAvatarChange={handleAvatarChange} onBannerChange={handleBannerChange} onNameChange={handleNameChange} onApodoChange={handleApodoChange} onSaveBuild={handleSaveBuild} onLoadBuild={handleLoadBuild} />;
          case 'equipment':
              return <EquipmentHub personaje={personaje} equipmentBonuses={equipmentBonuses} onEquipItem={handleEquipItem} onUnequipItem={handleUnequipItem} onDropNoviceGear={handleDropNoviceGear} isTrainingMode={isTestMode} />;
          case 'inventory':
              return <InventoryHub personaje={personaje} onDropNovicePack={handleDropNovicePack} onUseItem={handleUseItem} onDeleteItem={handleDeleteItem} onEquipItem={handleEquipItem} isTrainingMode={isTestMode} />;
          case 'shop':
              return <ShopHub personaje={personaje} handleBuyItem={handleBuyItem} handleSellItem={handleSellItem} />;
          case 'shop-test':
              return <ShopHub personaje={personaje} handleBuyItem={handleBuyItem} handleSellItem={handleSellItem} isTestMode={true} />;
          case 'crafting-test':
              return (
                <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    <QuestTurnInDialog personaje={personaje} onTurnIn={handleTurnInQuestItems} onAddTestItems={handleAddCraftingMaterials} isTrainingMode={true} />
                    <InventoryHub personaje={personaje} onDropNovicePack={handleDropNovicePack} onUseItem={handleUseItem} onDeleteItem={handleDeleteItem} onEquipItem={handleEquipItem} isTrainingMode={true} />
                </div>
              );
          case 'hub':
               return <GameHub onOpenGuide={() => setShowWelcomeGuide(true)} />;
          case 'battle':
                return <BattleArena personaje={personaje} updatePersonajeState={updatePersonajeCallback} />;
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
        <WelcomeGuide isOpen={showWelcomeGuide} onGuideComplete={handleGuideComplete} onOpenChange={setShowWelcomeGuide}/>
         <>
          <Header personaje={personaje} onNameChange={handleNameChange} onApodoChange={handleApodoChange} onAvatarChange={handleAvatarChange} onBannerChange={handleBannerChange} isTrainingMode={isTestMode} />
          <main className="container mx-auto p-4 md:p-8 flex-grow flex">
            {renderView(initialView)}
          </main>
        </>
      </motion.div>
    </>
  );
}
