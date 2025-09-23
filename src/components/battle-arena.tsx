/**
 * @fileOverview El Crisol de Batalla (v3.0 - El Dialogo Forjado).
 * Reconstruido como un componente Dialog para funcionar como una ventana modal.
 */
'use client';

import type { Personaje, Enemy, InventoryItem, BattleLogEntry, HabilidadAprendida, DamageType } from '@/lib/types';
import React, { useState, useEffect, useCallback } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { BattleScene, LayoutState } from './battle-simulation/battle-scene';
import { BattleControls } from './battle-simulation/battle-controls';
import { TargetSelection } from './battle-simulation/target-selection';
import { ScrollArea } from './ui/scroll-area';
import { useNotification } from '@/hooks/useNotification';
import { calculateSkillDamage } from '@/lib/combat';
import { ALL_SKILLS_MAP } from '@/lib/data/test/skills';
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
    const [log, setLog] = useState<BattleLogEntry[]>([]);
    const [damageEvents, setDamageEvents] = useState<{ id: string, amount: number, type: DamageType, isPlayerTarget: boolean }[]>([]);
    const [isPlayerTurn, setIsPlayerTurn] = useState(true);
    const [winner, setWinner] = useState<'player' | 'enemy' | null>(null);
    const [cooldowns, setCooldowns] = useState<Record<string, number>>({});
    const [isDesignerMode, setIsDesignerMode] = useState(false);

    const [controlsView, setControlsView] = useState<'main' | 'skills' | 'items' | 'targeting'>('main');
    const [actionToConfirm, setActionToConfirm] = useState<{ type: 'skill' | 'item', id: string } | null>(null);


    useEffect(() => {
        if (isOpen) {
            setBattlePersonaje(personaje ? { ...personaje, statsDerivadas: { ...personaje.statsDerivadas, hpActual: personaje.statsDerivadas.hpMax, manaActual: personaje.statsDerivadas.manaMax, energiaActual: personaje.statsDerivadas.energiaMax } } : null);
            setBattleEnemy(enemy ? { ...enemy, hp: enemy.maxHp } : null);
            setLog([{ id: crypto.randomUUID(), message: `¡Comienza la simulación contra ${enemy?.name}!` }]);
            setWinner(null);
            setIsPlayerTurn(true);
            setCooldowns({});
            setControlsView('main');
            setDamageEvents([]);
        }
    }, [isOpen, personaje, enemy]);

    const addLog = (message: string) => setLog(prev => [{ id: crypto.randomUUID(), message }, ...prev].slice(0, 50));
    
    const addDamageEvent = (amount: number, type: DamageType, isPlayerTarget: boolean) => {
        const id = crypto.randomUUID();
        setDamageEvents(prev => [...prev, { id, amount, type, isPlayerTarget }]);
        setTimeout(() => {
            setDamageEvents(prev => prev.filter(event => event.id !== id));
        }, 2000);
    };

    const handleActionSelection = useCallback((type: 'skill' | 'item', id: string) => {
        const data = type === 'skill' ? ALL_SKILLS_MAP[id] : personaje?.inventario.consumibles.find(i => i.id === id);
        if (!data) return;

        if (data.objetivo && data.objetivo !== 'Propio') {
            setActionToConfirm({ type, id });
            setControlsView('targeting');
        } else {
            // Ejecutar directamente si el objetivo es "Propio" o no definido
            const target = type === 'item' ? battlePersonaje : battleEnemy;
            if (target) {
                // executeAction(type, id, [target]);
                // Provisional
                 addLog("Acción auto-dirigida ejecutada.");
            }
        }
    }, [battlePersonaje, battleEnemy]);
    
    const handleTargetSelection = (target: Personaje | Enemy) => {
        if (actionToConfirm) {
            // executeAction(actionToConfirm.type, actionToConfirm.id, [target]);
            // Provisional
            const actionName = actionToConfirm.type === 'skill' ? ALL_SKILLS_MAP[actionToConfirm.id].nombre : 'un objeto';
            addLog(`Usaste ${actionName} en ${'nombre' in target ? target.nombre : target.name}.`);
            setControlsView('main');
            setActionToConfirm(null);
        }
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

                    <div className="flex-shrink-0 bg-black/60 backdrop-blur-sm border-t-2 border-primary/50 p-2 flex gap-2 h-40 md:h-48">
                        <div className="w-2/3 bg-black/40 rounded-lg p-2 flex flex-col">
                            <h3 className="text-base font-semibold text-primary mb-1 flex items-center gap-2">
                                <Swords /> Registro de Batalla
                            </h3>
                            <ScrollArea className="flex-grow pr-2">
                                {log.map((entry) => (
                                    <p key={entry.id} className="text-xs text-white/90 mb-1">{entry.message}</p>
                                ))}
                            </ScrollArea>
                        </div>
                        <div className="w-1/3 bg-black/40 rounded-lg p-2 flex flex-col">
                            <h3 className="text-base font-semibold text-primary mb-1">
                                Acciones de {battlePersonaje.nombre}
                            </h3>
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
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
