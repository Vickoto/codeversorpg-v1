/**
 * @fileOverview Este es el Orquestador del Mundo Real.
 * Gestiona el estado persistente del personaje que se guarda en Firestore.
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Personaje } from '@/lib/types';
import { useAuth } from './auth-provider';
import { getPlayerData, updatePlayerData, getCleanInitialPersonaje } from '@/lib/player-data';
import { Loader2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import { useCharacterLogic } from '@/hooks/useCharacterLogic';
import { useInventoryLogic } from '@/hooks/useInventoryLogic';

import { Header } from './header';
import { CharacterSheet } from './character-sheet';
import { EquipmentHub } from './equipment-hub';
import { GameHub } from './game-hub';
import { InventoryHub } from './inventory-hub';
import { ShopHub } from './shop-hub';
import { GameIntroduction } from './game-introduction';
import { WelcomeGuide } from './welcome-guide';
import { DialogueSystem } from './dialogue-system';


type RpgDashboardProps = {
    view: 'character' | 'equipment' | 'hub' | 'inventory' | 'shop' | 'dialogue';
}

export function RpgDashboard({ view: initialView }: RpgDashboardProps) {
  const { user } = useAuth();
  const [initialData, setInitialData] = useState<Personaje | null>(null);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [showIntro, setShowIntro] = useState(false);
  const [showWelcomeGuide, setShowWelcomeGuide] = useState(false);
  
  const {
    personaje,
    setPersonaje,
    equipmentBonuses,
    handleAttributeIncrease,
    handleSaveBuild,
    handleLoadBuild,
  } = useCharacterLogic(initialData);

  const updatePersonajeCallback = useCallback((updater: (p: Personaje | null) => Personaje | null) => {
    setPersonaje(updater);
  }, [setPersonaje]);

  const {
    handleEquipItem,
    handleUnequipItem,
    handleDropNoviceGear,
    handleDropNovicePack,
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
    }
  }, [user, initialView, initialData]);
  
  useEffect(() => {
    if (personaje && !isInitialLoading) {
      updatePlayerData(personaje.userId, personaje);
    }
  }, [personaje, isInitialLoading]);

  const handleIntroComplete = () => {
    if (personaje) {
        updatePersonajeCallback(p => p ? ({ ...p, haVistoIntro: true }) : null);
        setShowIntro(false);
        if (initialView === 'hub' && !personaje.haVistoGuiaHub) {
            setShowWelcomeGuide(true);
        }
    }
  };

  const handleGuideComplete = () => {
    if (personaje && !personaje.haVistoGuiaHub) {
        updatePersonajeCallback(p => p ? ({ ...p, haVistoGuiaHub: true }) : null);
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
      // Forzar el diálogo inicial si es la primera misión
    if (personaje && personaje.logros.length === 0 && initialView === 'hub') {
        return <DialogueSystem />;
    }

      switch(currentView) {
          case 'character':
              return <CharacterSheet personaje={personaje} equipmentBonuses={equipmentBonuses} onAttributeIncrease={handleAttributeIncrease} onAvatarChange={handleAvatarChange} onBannerChange={handleBannerChange} onNameChange={handleNameChange} onApodoChange={handleApodoChange} onSaveBuild={handleSaveBuild} onLoadBuild={handleLoadBuild} />;
          case 'equipment':
              return <EquipmentHub personaje={personaje} equipmentBonuses={equipmentBonuses} onEquipItem={handleEquipItem} onUnequipItem={handleUnequipItem} onDropNoviceGear={handleDropNoviceGear} />;
          case 'inventory':
              return <InventoryHub personaje={personaje} onDropNovicePack={handleDropNovicePack} />;
          case 'shop':
              return <ShopHub personaje={personaje} handleBuyItem={handleBuyItem} handleSellItem={handleSellItem} />;
          case 'dialogue':
              return <DialogueSystem />;
          case 'hub':
               return <GameHub onOpenGuide={() => setShowWelcomeGuide(true)} />;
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
          <main className="container mx-auto p-4 md:p-8 flex-grow flex items-center justify-center">
            {renderView(initialView)}
          </main>
        </>
      </motion.div>
    </>
  );
}
