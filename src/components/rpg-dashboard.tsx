/**
 * @fileOverview Este es el Orquestador del Mundo Real.
 * Gestiona el estado persistente del personaje que se guarda en Firestore.
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Personaje, Zone, Enemy } from '@/lib/types';
import { useAuth } from './auth-provider';
import { getPlayerData, updatePlayerData, getCleanInitialPersonaje } from '@/lib/player-data';
import { Loader2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ZONE_DEBUGGING_FIELDS } from '@/lib/data/zones/prologue/zone_debugging_fields';
import { ALL_PROLOGUE_MONSTERS } from '@/lib/data/monsters/prologue';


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
import { BattleArena } from './battle-arena';


type RpgDashboardProps = {
    view: 'character' | 'equipment' | 'hub' | 'inventory' | 'shop' | 'dialogue' | 'travel' | 'battle';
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
                // La intro se mostrará la primera vez que se cree el personaje
                setShowIntro(true); 
            } else if (!playerData.haVistoIntro) {
                // O si no la ha visto aún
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
      // No guardar en cada cambio para evitar escrituras constantes,
      // se guardará en puntos clave como al salir de una vista o al completar una misión.
      // Por ahora, lo dejamos para persistir cambios como los de la intro.
      updatePlayerData(personaje.userId, personaje);
    }
  }, [personaje, isInitialLoading]);

  const handleIntroComplete = useCallback(async () => {
    if (user && personaje) {
        // Se crea una copia actualizada para asegurar que el estado es el más reciente.
        const updatedPersonaje = { ...personaje, haVistoIntro: true };
        await updatePlayerData(user.uid, updatedPersonaje);
        setPersonaje(updatedPersonaje); // Actualiza el estado local
        setShowIntro(false);
        if (initialView === 'hub' && !personaje.haVistoGuiaHub) {
            setShowWelcomeGuide(true);
        }
    }
  }, [user, personaje, initialView]);

  const handleGuideComplete = () => {
    if (personaje && !personaje.haVistoGuiaHub) {
        updatePersonajeCallback(p => p ? ({ ...p, haVistoGuiaHub: true }) : null);
    }
    setShowWelcomeGuide(false);
  };

  const handleEncounter = (enemyId: string) => {
    const enemyData = ALL_PROLOGUE_MONSTERS.find(m => m.id === enemyId);
    if (enemyData) {
        setActiveEnemy({ ...enemyData, hp: enemyData.maxHp });
        setCurrentView('battle');
    }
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
              return <EquipmentHub personaje={personaje} equipmentBonuses={equipmentBonuses} onEquipItem={handleEquipItem} onUnequipItem={handleUnequipItem} onDropNoviceGear={handleDropNoviceGear} />;
          case 'inventory':
              return <InventoryHub personaje={personaje} onDropNovicePack={handleDropNovicePack} />;
          case 'shop':
              return <ShopHub personaje={personaje} handleBuyItem={handleBuyItem} handleSellItem={handleSellItem} />;
          case 'dialogue':
              return <DialogueSystem />;
          case 'hub':
               return <GameHub onOpenGuide={() => setShowWelcomeGuide(true)} />;
          case 'travel':
                // Por ahora, forzamos la carga de la primera zona.
                // En el futuro, esto sería dinámico.
                return <TravelSystem personaje={personaje} zone={ZONE_DEBUGGING_FIELDS} onEncounter={handleEncounter} />;
          case 'battle':
            // Esta vista de batalla es para el modo real. Aún no se usa.
            return <BattleArena personaje={personaje} enemy={activeEnemy} battleLog={[]} winner={null} isPlayerTurn={true} handlePlayerAttack={()=>{}} handlePlayerDefend={()=>{}} handleRestartBattle={()=>{}} isBossBattle={false} />;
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
            {renderView(currentView)}
          </main>
        </>
      </motion.div>
    </>
  );
}
