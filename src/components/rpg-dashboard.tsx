

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Personaje } from '@/lib/types';
import { BattleArena } from '@/components/battle-arena';
import { CharacterSheet } from '@/components/character-sheet';
import { useAuth } from './auth-provider';
import { Header } from './header';
import { EquipmentHub } from './equipment-hub';
import { getPlayerData, updatePlayerData, getCleanInitialPersonaje } from '@/lib/player-data';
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
import { CODEX_DEL_GUERRERO } from '@/lib/data/items/equipment';

type RpgDashboardProps = {
    view: 'battle' | 'character' | 'equipment' | 'hub' | 'inventory' | 'shop' | 'crafting-test';
}

export function RpgDashboard({ view: initialView }: RpgDashboardProps) {
  const { user } = useAuth();
  const [initialPersonaje, setInitialPersonaje] = useState<Personaje | null>(null);
  const [showIntro, setShowIntro] = useState(false);
  const [showWelcomeGuide, setShowWelcomeGuide] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentView, setCurrentView] = useState(initialView);
  
  const {
    personaje,
    setPersonaje,
    equipmentBonuses,
    handleAttributeIncrease,
    handleSaveBuild,
    handleLoadBuild,
  } = useCharacterLogic(initialPersonaje);
  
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
  } = useInventoryLogic(setPersonaje);

  const handleDataLoaded = useCallback((personaje: Personaje) => {
    setInitialPersonaje(personaje);
    setIsLoading(false);
    if (initialView === 'hub' && !personaje.haVistoGuiaHub) {
        setShowWelcomeGuide(true);
    }
  }, [initialView]);

  useEffect(() => {
    async function loadPlayerData() {
      if (user) {
        let playerData = await getPlayerData(user.uid);
        
        if (!playerData) {
            playerData = getCleanInitialPersonaje(user.uid, user.displayName);
            await updatePlayerData(user.uid, playerData);
            setShowIntro(true);
        } else {
            // Saneamiento de datos al cargar
            let needsUpdate = false;
            if (playerData.clase === 'Novato') {
                const hasIllegalCodex = playerData.equipo.codex?.id === CODEX_DEL_GUERRERO.id || playerData.inventario.equipamiento.some(i => i.id === CODEX_DEL_GUERRERO.id);
                if (hasIllegalCodex) {
                    playerData.equipo.codex = null;
                    playerData.inventario.equipamiento = playerData.inventario.equipamiento.filter(i => i.id !== CODEX_DEL_GUERRERO.id);
                    needsUpdate = true;
                }
            }

            if (needsUpdate) {
                await updatePlayerData(user.uid, playerData);
            }

           if (!playerData.haVistoIntro) {
                setShowIntro(true);
            }
        }
        handleDataLoaded(playerData);
      }
    }
    loadPlayerData();
  }, [user, handleDataLoaded]);
  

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
  
  if (isLoading || !personaje) {
     return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-lg">Cargando datos del aventurero...</p>
      </div>
    );
  }
  
  const handleNameChange = useCallback((newName: string) => setPersonaje(p => p ? ({ ...p, nombre: newName }) : null), [setPersonaje]);
  const handleApodoChange = useCallback((newApodo: string) => setPersonaje(p => p ? ({ ...p, apodo: newApodo }) : null), [setPersonaje]);
  const handleAvatarChange = useCallback((newUrl: string) => setPersonaje(p => p ? ({ ...p, avatarUrl: newUrl }) : null), [setPersonaje]);
  const handleBannerChange = useCallback((newUrl: string) => setPersonaje(p => p ? ({ ...p, bannerUrl: newUrl }) : null), [setPersonaje]);

  const renderView = (currentView: RpgDashboardProps['view']) => {
      switch(currentView) {
          case 'character':
              return <CharacterSheet personaje={personaje} equipmentBonuses={equipmentBonuses} onAttributeIncrease={handleAttributeIncrease} onAvatarChange={handleAvatarChange} onBannerChange={handleBannerChange} onNameChange={handleNameChange} onApodoChange={handleApodoChange} onSaveBuild={handleSaveBuild} onLoadBuild={handleLoadBuild} />;
          case 'equipment':
              return <EquipmentHub personaje={personaje} equipmentBonuses={equipmentBonuses} onEquipItem={handleEquipItem} onUnequipItem={handleUnequipItem} onDropNoviceGear={handleDropNoviceGear} />;
          case 'inventory':
              return <InventoryHub personaje={personaje} onDropNovicePack={handleDropNovicePack} onUseItem={handleUseItem} onDeleteItem={handleDeleteItem} onEquipItem={handleEquipItem} />;
          case 'shop':
              return <ShopHub personaje={personaje} handleBuyItem={handleBuyItem} handleSellItem={handleSellItem} />;
          case 'crafting-test':
              return <QuestTurnInDialog personaje={personaje} onTurnIn={handleTurnInQuestItems} onAddTestItems={handleAddCraftingMaterials} />;
          case 'hub':
               return <GameHub onOpenGuide={() => setShowWelcomeGuide(true)} />;
          case 'battle':
                return <BattleArena personaje={personaje} updatePersonajeState={setPersonaje} />;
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
          <Header personaje={personaje} onNameChange={handleNameChange} onApodoChange={handleApodoChange} onAvatarChange={handleAvatarChange} onBannerChange={handleBannerChange} />
          <main className="container mx-auto p-4 md:p-8 flex-grow flex">
            {renderView(currentView)}
          </main>
        </>
      </motion.div>
    </>
  );
}




