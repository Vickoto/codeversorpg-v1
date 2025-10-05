
/**
 * @fileOverview Este es el Orquestador del Mundo Real.
 * Gestiona el estado persistente del personaje que se guarda en Firestore.
 * v3.5.4: Se restaura el flujo de datos entre Firestore, el orquestador y los hooks.
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Personaje, Zone, Enemy, InventoryItem } from '@/lib/types';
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
import { TravelSystem } from './travel-system';
import { QuestTurnInDialog } from './quest-turn-in-dialog';
import { TrainingDashboard } from '@/components/training-dashboard';


type RpgDashboardProps = {
    view: 'character' | 'equipment' | 'hub' | 'inventory' | 'shop' | 'dialogue' | 'travel' | 'battle' | 'crafting';
}

export function RpgDashboard({ view: initialView }: RpgDashboardProps) {
  const { user } = useAuth();
  const [currentView, setCurrentView] = useState(initialView);
  const [initialData, setInitialData] = useState<Personaje | null>(null);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [showIntro, setShowIntro] = useState(false);
  const [showWelcomeGuide, setShowWelcomeGuide] = useState(false);
  const [activeZone, setActiveZone] = useState<Zone | null>(null);
  const [activeEnemy, setActiveEnemy] = useState<Enemy | null>(null);
  
  const {
    personaje,
    setPersonaje,
    bonuses: equipmentBonuses,
  } = useCharacterLogic(initialData);

  const handleAttributeIncrease = (attr: keyof Personaje['atributos'], amount: number) => {
    if (!personaje) return;
    setPersonaje(p => {
        if (!p) return null;
        if (p.puntosDisponibles < amount) return p;
        const newAttrs = { ...p.atributos, [attr]: p.atributos[attr] + amount };
        return { ...p, atributos: newAttrs, puntosDisponibles: p.puntosDisponibles - amount };
    });
  };

  const handleSaveBuild = () => {};
  const handleLoadBuild = () => {};

  const updatePersonajeCallback = useCallback((updater: (p: Personaje | null) => Personaje | null) => {
    setPersonaje(updater as (p: Personaje | null) => Personaje | null);
  }, [setPersonaje]);

  const {
    handleEquipItem,
    handleUnequipItem,
    handleDropNoviceGear,
    handleDropNovicePack,
    handleBuyItem,
    handleSellItem,
    handleTurnInQuestItems,
    handleUseItem,
  } = useInventoryLogic(updatePersonajeCallback as (updater: (p: Personaje) => Personaje) => void);

  useEffect(() => {
    if (user) {
        setIsInitialLoading(true);
        const unsubscribe = getPlayerData(user.uid, (data) => {
            setInitialData(data);
            if (data && !data.haVistoIntro) {
                setShowIntro(true);
            }
            if (initialView === 'hub' && data && !data.haVistoGuiaHub) {
                setShowWelcomeGuide(true);
            }
            setIsInitialLoading(false);
        }, () => {
            const cleanPersonaje = getCleanInitialPersonaje(user.uid, user.displayName);
            setInitialData(cleanPersonaje);
            setShowIntro(true);
            setIsInitialLoading(false);
        });

        return () => unsubscribe();
    } else {
        setIsInitialLoading(false);
    }
}, [user, initialView]);

  
  useEffect(() => {
    if (personaje && !isInitialLoading) {
      updatePlayerData(personaje.userId, personaje);
    }
  }, [personaje, isInitialLoading]);

  const handleIntroComplete = useCallback(async () => {
    if (user && initialData) {
        const updatedPersonaje = { ...initialData, haVistoIntro: true };
        await updatePlayerData(user.uid, updatedPersonaje);
        setInitialData(updatedPersonaje);
        setPersonaje(() => updatedPersonaje);
        setShowIntro(false);
        if (initialView === 'hub' && !updatedPersonaje.haVistoGuiaHub) {
            setShowWelcomeGuide(true);
        }
    }
}, [user, initialData, setPersonaje, initialView]);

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
  
  if (isInitialLoading || !personaje || !equipmentBonuses) {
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
              return <CharacterSheet personaje={personaje} equipmentBonuses={equipmentBonuses} onAttributeIncrease={(attr) => handleAttributeIncrease(attr, 1)} onAvatarChange={handleAvatarChange} onBannerChange={handleBannerChange} onNameChange={handleNameChange} onApodoChange={handleApodoChange} onSaveBuild={handleSaveBuild} onLoadBuild={handleLoadBuild} />;
          case 'equipment':
              return <EquipmentHub personaje={personaje} equipmentBonuses={equipmentBonuses} onEquipItem={handleEquipItem} onUnequipItem={handleUnequipItem} onDropNoviceGear={handleDropNoviceGear} />;
          case 'inventory':
              return <InventoryHub personaje={personaje} onDropNovicePack={handleDropNovicePack} onUseItem={handleUseItem} />;
          case 'shop':
              return <ShopHub personaje={personaje} handleBuyItem={handleBuyItem} handleSellItem={handleSellItem} />;
          case 'dialogue':
              return <DialogueSystem />;
          case 'crafting':
              return <QuestTurnInDialog personaje={personaje} onTurnIn={(items, reward) => handleTurnInQuestItems(items, reward as InventoryItem)} onAddTestItems={() => {}} />;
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
        className="w-full flex flex-col min-h-screen"
      >
        <WelcomeGuide isOpen={showWelcomeGuide} onGuideComplete={handleGuideComplete} onOpenChange={setShowWelcomeGuide}/>
        <>
          <Header personaje={personaje} onNameChange={handleNameChange} onApodoChange={handleApodoChange} onAvatarChange={handleAvatarChange} onBannerChange={handleBannerChange} />
          <main className="container mx-auto p-4 md:p-8 flex-grow flex items-center justify-center">
            {renderView(currentView)}
          </main>
        </>
      </motion.div>
    </>
  );
}
