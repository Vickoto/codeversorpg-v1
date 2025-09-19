
'use client';

import { useState, useEffect } from 'react';
import type { Personaje, EquipmentItem, InventoryItem } from '@/lib/types';
import { BattleArena } from '@/components/battle-arena';
import { CharacterSheet } from '@/components/character-sheet';
import { useAuth } from './auth-provider';
import { Header } from './header';
import { EquipmentHub } from './equipment-hub';
import { getPlayerData } from '@/lib/player-data';
import { Loader2 } from 'lucide-react';
import { GameHub } from './game-hub';
import { InventoryHub } from './inventory-hub';
import { GameIntroduction } from './game-introduction';
import { AnimatePresence, motion } from 'framer-motion';
import { WelcomeGuide } from './welcome-guide';
import { QuestTurnInDialog } from './quest-turn-in-dialog';
import { useCharacterLogic, getInitialPersonaje } from '@/hooks/useCharacterLogic';
import { useInventoryLogic } from '@/hooks/useInventoryLogic';
import { NUCLEO_GOLEM, FRAGMENTO_ALMA_ACERO } from '@/lib/data/items/mission';


type RpgDashboardProps = {
    view: 'battle' | 'character' | 'equipment' | 'hub' | 'inventory' | 'training-inventory' | 'training-equipment' | 'crafting-test' | 'training-crafting';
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
        const playerData = await getPlayerData(user.uid);
        const finalData = playerData || getInitialPersonaje(user.uid, user.displayName);
        setInitialPersonaje(finalData);
        setDataLoaded(true);
        if (!finalData.haVistoIntro) {
            setShowIntro(true);
        }
      }
    }
    loadPlayerData();
  }, [user, dataLoaded]);


  useEffect(() => {
    if (initialPersonaje && view === 'hub' && initialPersonaje.haVistoGuiaHub === false) {
        setShowWelcomeGuide(true);
    }
  }, [initialPersonaje, view]);
  
  const isTrainingMode = view === 'battle' || view.startsWith('training-');

  const {
      personaje,
      updatePersonajeState,
      equipmentBonuses,
      handleAttributeIncrease,
      handleSaveBuild,
      handleLoadBuild,
  } = useCharacterLogic(
      isTrainingMode ? null : initialPersonaje,
      isTrainingMode,
      initialPersonaje
  );
  
  const {
    handleEquipItem,
    handleUnequipItem,
    handleDropNoviceGear,
    handleDropNovicePack,
    handleUseItem,
    handleDeleteItem,
    handleTurnInQuestItems,
  } = useInventoryLogic(updatePersonajeState, isTrainingMode);

  // Hook para añadir materiales de crafteo en modo simulación
  const useCraftingTestLogic = (updateFn: any, isTraining: boolean) => {
    return () => {
        if (!isTraining) return;
        updateFn((p: Personaje | null) => {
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
                } else if (existing.cantidad < mat.cantidad) {
                    existing.cantidad = mat.cantidad;
                }
            });
            return p_copy;
        });
    }
  };
  
  const handleAddCraftingMaterials = useCraftingTestLogic(updatePersonajeState, isTrainingMode);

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
            return <InventoryHub personaje={personaje} onDropNovicePack={handleDropNovicePack} onUseItem={handleUseItem} onDeleteItem={handleDeleteItem} isTrainingMode={isTrainingMode} />;
        case 'hub':
            return (
                <>
                    <GameHub onOpenGuide={() => setShowWelcomeGuide(true)} />
                    <WelcomeGuide isOpen={showWelcomeGuide} onGuideComplete={handleGuideComplete} />
                </>
            );
        case 'battle':
             return <BattleArena personaje={personaje} updatePersonajeState={updatePersonajeState} />;
        case 'crafting-test': // Vista real
             return (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full items-start">
                    <QuestTurnInDialog personaje={personaje} onTurnIn={handleTurnInQuestItems} />
                    <InventoryHub personaje={personaje} onDropNovicePack={() => {}} onUseItem={handleUseItem} onDeleteItem={handleDeleteItem} />
                </div>
            )
        case 'training-crafting': // Vista de simulación
            return (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full items-start">
                    <QuestTurnInDialog personaje={personaje} onTurnIn={isTrainingMode ? handleAddCraftingMaterials : handleTurnInQuestItems} isTrainingMode={isTrainingMode} />
                    <InventoryHub personaje={personaje} onDropNovicePack={handleDropNovicePack} onUseItem={handleUseItem} onDeleteItem={handleDeleteItem} isTrainingMode={isTrainingMode}/>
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
      </motion.div>
    </>
  );
}
