/**
 * @fileOverview Este es el Orquestador de Simulación.
 * Es una caja negra completamente aislada para gestionar todos los reinos de prueba.
 * Utiliza sus propios hooks que operan exclusivamente sobre sessionStorage.
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Personaje } from '@/lib/types';
import { useAuth } from './auth-provider';
import { Loader2 } from 'lucide-react';
import { useCharacterLogic } from '@/hooks/useCharacterLogic';
import { useInventoryLogic } from '@/hooks/useInventoryLogic';
import { QuestTurnInDialog } from './quest-turn-in-dialog';
import { InventoryHub } from './inventory-hub';
import { ShopHub } from './shop-hub';
import { BattleArena } from './battle-arena';
import { getPlayerData, getCleanInitialPersonaje } from '@/lib/player-data';
import { Header } from './header';
import { EquipmentHub } from './equipment-hub';

type TrainingDashboardProps = {
    view: 'crafting-test' | 'shop-test' | 'battle' | 'equipment' | 'inventory';
}

const TrainingDashboardContent = ({ view, initialData }: TrainingDashboardProps & { initialData: Personaje }) => {
    const {
        personaje,
        equipmentBonuses,
    } = useCharacterLogic(initialData, true); // isTestMode = true

    const updatePersonajeCallback = useCallback((updater: (p: Personaje | null) => Personaje | null) => {
        // En modo prueba, la lógica de actualización ya está dentro de useCharacterLogic,
        // que escribe en sessionStorage. El hook de inventario solo necesita la función.
    }, []);

    const {
        handleEquipItem,
        handleUnequipItem,
        handleDropNoviceGear,
        handleTurnInQuestItems,
        handleAddCraftingMaterials,
        handleBuyItem,
        handleSellItem,
    } = useInventoryLogic(updatePersonajeCallback);

    if (!personaje) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
                <p className="mt-4 text-lg">Forjando Máscara de Simulación...</p>
            </div>
        );
    }
    
    // Las funciones de cambio de nombre/avatar no son necesarias en la simulación por ahora
    const handleNameChange = () => {};
    const handleApodoChange = () => {};
    const handleAvatarChange = () => {};
    const handleBannerChange = () => {};


    const renderView = (currentView: TrainingDashboardProps['view']) => {
        switch (currentView) {
            case 'crafting-test':
                return (
                    <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        <QuestTurnInDialog personaje={personaje} onTurnIn={handleTurnInQuestItems} onAddTestItems={handleAddCraftingMaterials} isTrainingMode={true} />
                        <InventoryHub personaje={personaje} isTrainingMode={true} />
                    </div>
                );
            case 'shop-test':
                return <ShopHub personaje={personaje} handleBuyItem={handleBuyItem} handleSellItem={handleSellItem} isTestMode={true} />;
            case 'battle':
                return <BattleArena personaje={personaje} updatePersonajeState={updatePersonajeCallback} />;
            case 'equipment':
                return <EquipmentHub personaje={personaje} equipmentBonuses={equipmentBonuses} onEquipItem={handleEquipItem} onUnequipItem={handleUnequipItem} onDropNoviceGear={handleDropNoviceGear} isTrainingMode={true} />;
            case 'inventory':
                return <InventoryHub personaje={personaje} isTrainingMode={true} />;
            default:
                return null;
        }
    }

    return (
        <>
            <Header personaje={personaje} onNameChange={handleNameChange} onApodoChange={handleApodoChange} onAvatarChange={handleAvatarChange} onBannerChange={handleBannerChange} isTrainingMode={true} />
            <main className="container mx-auto p-4 md:p-8 flex-grow flex">
                {renderView(view)}
            </main>
        </>
    );
};


export function TrainingDashboard({ view }: TrainingDashboardProps) {
    const { user } = useAuth();
    const [initialData, setInitialData] = useState<Personaje | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (user && !initialData) {
            setIsLoading(true);
            getPlayerData(user.uid).then(playerData => {
                if (playerData) {
                    setInitialData(playerData);
                } else {
                    const cleanTemplate = getCleanInitialPersonaje(user.uid, user.displayName);
                    setInitialData(cleanTemplate);
                }
                setIsLoading(false);
            });
        }
    }, [user, initialData]);

    if (isLoading || !initialData) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
                <p className="mt-4 text-lg">Cargando datos del aventurero...</p>
            </div>
        );
    }
    
    return <TrainingDashboardContent view={view} initialData={initialData} />
}
