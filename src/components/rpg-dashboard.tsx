

'use client';

import { useState, useEffect, useCallback } from 'react';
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
import { CODEX_DEL_NOVATO, NoviceGear, NOVICE_DAGGER } from '@/lib/data/items/equipment';
import { PIEL_LOBO } from '@/lib/data/items/materials';
import { POCION_CURACION_PEQUENA } from '@/lib/data/items/consumables';

const getCleanInitialPersonaje = (basePersonaje: Personaje): Personaje => {
    let cleanPersonaje = getInitialPersonaje(basePersonaje.userId, basePersonaje.nombre);
    
    cleanPersonaje.codex = 1000;
    
    cleanPersonaje.inventario.equipamiento = NoviceGear.map(item => JSON.parse(JSON.stringify(item)));
    cleanPersonaje.inventario.consumibles.push({ ...JSON.parse(JSON.stringify(POCION_CURACION_PEQUENA)), cantidad: 10 });
    cleanPersonaje.inventario.materiales.push({ ...JSON.parse(JSON.stringify(PIEL_LOBO)), cantidad: 5 });
    cleanPersonaje.inventario.otro.push(JSON.parse(JSON.stringify(NOVICE_DAGGER)));
    cleanPersonaje.inventario.otro.push(JSON.parse(JSON.stringify(NOVICE_DAGGER)));
    
    cleanPersonaje.haRecibidoEquipoNovato = true;
    cleanPersonaje.haRecibidoPaqueteNovato = true;

    return cleanPersonaje;
};


type RpgDashboardProps = {
    view: 'battle' | 'character' | 'equipment' | 'hub' | 'inventory' | 'shop';
}

export function RpgDashboard({ view }: RpgDashboardProps) {
  const { user } = useAuth();
  const [initialPersonaje, setInitialPersonaje] = useState<Personaje | null>(null);
  const [showIntro, setShowIntro] = useState(false);
  const [showWelcomeGuide, setShowWelcomeGuide] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const {
    personaje,
    updatePersonajeState,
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
  } = useInventoryLogic(updatePersonajeState);

  useEffect(() => {
    async function loadPlayerData() {
      if (user) {
        let playerData = await getPlayerData(user.uid);
        
        if (!playerData || playerData.clase === 'Guerrero') {
            const basePersonaje = getInitialPersonaje(user.uid, user.displayName);
            playerData = getCleanInitialPersonaje(basePersonaje);
            await updatePlayerData(user.uid, playerData);
            setShowIntro(true);
        } else {
           if (!playerData.haVistoIntro) {
                setShowIntro(true);
            }
        }
        
        setInitialPersonaje(playerData);
        setIsLoading(false);
      }
    }
    loadPlayerData();
  }, [user]);
  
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
  
  if (isLoading || !personaje) {
     return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="mt-4 text-lg">Cargando datos del aventurero...</p>
      </div>
    );
  }
  
  const handleNameChange = (newName: string) => updatePersonajeState(p => ({ ...p, nombre: newName }));
  const handleApodoChange = (newApodo: string) => updatePersonajeState(p => ({ ...p, apodo: newApodo }));
  const handleAvatarChange = (newUrl: string) => updatePersonajeState(p => ({ ...p, avatarUrl: newUrl }));
  const handleBannerChange = (newUrl: string) => updatePersonajeState(p => ({ ...p, bannerUrl: newUrl }));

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
          case 'hub':
               return <GameHub onOpenGuide={() => setShowWelcomeGuide(true)} />;
          case 'battle':
                return <BattleArena personaje={personaje} updatePersonajeState={updatePersonajeState} />;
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
            {renderView(view)}
          </main>
        </>
      </motion.div>
    </>
  );
}
