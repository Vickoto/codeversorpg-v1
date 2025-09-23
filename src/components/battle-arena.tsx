/**
 * @fileOverview El Crisol de Batalla (v5.0 - Lienzo Restaurado).
 * La lógica del botón de reseteo del lienzo se propaga correctamente.
 */
'use client';

import type { Personaje, Enemy, InventoryItem, BattleLogEntry, HabilidadAprendida, DamageType } from '@/lib/types';
import React, { useState, useEffect, useCallback } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { BattleScene, LayoutState } from './battle-simulation/battle-scene';
import { BattleControls } from './battle-simulation/battle-controls';
import { TargetSelection } from './battle-simulation/target-selection';
import { useNotification } from '@/hooks/useNotification';
import { Button } from './ui/button';
import { Swords, RotateCcw, X } from 'lucide-react';
import { DamageNumber } from './damage-numbers';

type BattleArenaProps = {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    personaje: Personaje | null;
    enemy: Enemy | null;
    onSkillExecute: (skillId: string, targets: (Personaje | Enemy)[]) => void;
    onItemExecute: (itemId: string, targets: (Personaje | Enemy)[]) => void;
    onFlee: () => void;
    layouts: Record<string, LayoutState>;
    setLayouts: (updater: (layouts: Record<string, LayoutState>) => Record<string, LayoutState>) => void;
};


export function BattleArena({ 
    isOpen, 
    onOpenChange, 
    personaje, 
    enemy, 
    onSkillExecute,
    onItemExecute,
    onFlee,
    layouts,
    setLayouts
}: BattleArenaProps) {
    const { notify } = useNotification();
    
    const [battlePersonaje, setBattlePersonaje] = useState<Personaje | null>(personaje);
    const [battleEnemy, setBattleEnemy] = useState<Enemy | null>(enemy);
    const [damageEvents, setDamageEvents] = useState<{ id: string, amount: number, type: DamageType, isPlayerTarget: boolean }[]>([]);
    const [isDesignerMode, setIsDesignerMode] = useState(false);

    const [controlsView, setControlsView] = useState<'main' | 'skills' | 'items' | 'targeting'>('main');
    const [actionToConfirm, setActionToConfirm] = useState<{ type: 'skill' | 'item', id: string } | null>(null);


    useEffect(() => {
        if (isOpen) {
            setBattlePersonaje(personaje ? { ...personaje, statsDerivadas: { ...personaje.statsDerivadas, hpActual: personaje.statsDerivadas.hpMax, manaActual: personaje.statsDerivadas.manaMax, energiaActual: personaje.statsDerivadas.energiaMax } } : null);
            setBattleEnemy(enemy ? { ...enemy, hp: enemy.maxHp } : null);
            setControlsView('main');
            setDamageEvents([]);
        }
    }, [isOpen, personaje, enemy]);

    const handleActionSelection = useCallback((type: 'skill' | 'item', id: string) => {
        setControlsView('targeting');
    }, []);
    
    const handleTargetSelection = (target: Personaje | Enemy) => {
        setControlsView('main');
        setActionToConfirm(null);
    };
    
    const handleResetLayout = () => {
        setLayouts(() => ({}));
        notify({ title: "Lienzo Reseteado", description: "Las posiciones y tamaños de la arena han sido restaurados." });
    };

    if (!isOpen || !battlePersonaje || !battleEnemy) {
        return null;
    }

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-none w-screen h-screen p-0 bg-black border-none rounded-none overflow-hidden">
                <div className="relative w-full h-full flex flex-col">
                    <div className="absolute top-2 right-2 z-50 flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => setIsDesignerMode(!isDesignerMode)}>
                            {isDesignerMode ? "Guardar Lienzo" : "Modo Lienzo"}
                        </Button>
                        <Button variant="destructive" size="icon" onClick={onFlee}>
                            <X />
                        </Button>
                    </div>

                    <div className="relative flex-grow">
                        <BattleScene 
                            player={battlePersonaje} 
                            enemy={battleEnemy}
                            isDesignerMode={isDesignerMode}
                            onResetLayout={handleResetLayout}
                            layouts={layouts}
                            setLayouts={setLayouts}
                        />
                         {damageEvents.map(event => (
                            <div key={event.id} className={`absolute w-1/2 h-full top-0 ${event.isPlayerTarget ? 'left-0' : 'right-0'}`}>
                                <DamageNumber amount={event.amount} type={event.type} />
                            </div>
                        ))}
                    </div>

                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20">
                        <Card className="bg-black/50 backdrop-blur-sm border-primary/30">
                            <CardContent className="p-2">
                                <BattleControls
                                    personaje={battlePersonaje}
                                    onSkillSelect={(skillId) => handleActionSelection('skill', skillId)}
                                    onItemSelect={(item) => handleActionSelection('item', item.id)}
                                    onFlee={onFlee}
                                    onShowSkills={() => setControlsView('skills')}
                                    onShowItems={() => setControlsView('items')}
                                    onBackToMain={() => setControlsView('main')}
                                    currentView={controlsView}
                                />
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
