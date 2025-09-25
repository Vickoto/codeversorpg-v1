/**
 * @fileOverview El Crisol de Batalla (v26.0 - El Duelo Real).
 * Se ha refactorizado para que el flujo de turnos sea explícito.
 * El turno del enemigo ahora se invoca desde aquí.
 */
'use client';

import type { Personaje, Enemy, InventoryItem, BattleLogEntry, HabilidadAprendida, DamageType } from '@/lib/types';
import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { BattleScene, LayoutState } from './battle-simulation/battle-scene';
import { BattleControls } from './battle-simulation/battle-controls';
import { TargetSelection } from './battle-simulation/target-selection';
import { useNotification } from '@/hooks/useNotification';
import { Button } from './ui/button';
import { Swords, RotateCcw, X, Sparkles, Package, DoorOpen } from 'lucide-react';
import { DamageNumber } from './damage-numbers';
import { ALL_SKILLS_MAP } from '@/lib/data/test/skills';

type BattleArenaProps = {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    personaje: Personaje | null;
    enemy: Enemy | null;
    onSkillExecute: (skillId: string, targets: (Personaje | Enemy)[]) => { damageEvents: any[], battleLog: BattleLogEntry[], isBattleOver: boolean };
    onItemExecute: (itemId: string, targets: (Personaje | Enemy)[]) => void;
    onEnemyTurn: () => { log: BattleLogEntry[], damage: any[] } | undefined;
    onFlee: () => void;
    layouts: Record<string, LayoutState>;
    setLayouts: (updater: (layouts: Record<string, LayoutState>) => Record<string, LayoutState>) => void;
};

const ActionButton = ({ id, onAction, children, layout, setLayout, isDesignerMode, defaultPosition, disabled }: {
    id: string;
    onAction: () => void;
    children: React.ReactNode;
    layout: LayoutState;
    setLayout: (updater: (layouts: LayoutState) => LayoutState) => void;
    isDesignerMode: boolean;
    defaultPosition: { x: number, y: number };
    disabled?: boolean;
}) => {
    const currentPosition = layout.position || defaultPosition;
    
    return (
        <motion.div
            drag={isDesignerMode}
            dragMomentum={false}
            onDragEnd={(e, info) => setLayout(prev => ({ ...prev, position: { x: info.offset.x + currentPosition.x, y: info.offset.y + currentPosition.y } }))}
            initial={false}
            animate={{ x: currentPosition.x, y: currentPosition.y }}
            className="absolute z-20"
        >
            <Button onClick={isDesignerMode ? undefined : onAction} className="shadow-lg border border-primary/50 bg-black/50 backdrop-blur-sm hover:bg-black/70 text-white" disabled={disabled}>
                {children}
            </Button>
        </motion.div>
    )
}

export function BattleArena({
    isOpen,
    onOpenChange,
    personaje,
    enemy,
    onSkillExecute,
    onItemExecute,
    onEnemyTurn,
    onFlee,
    layouts,
    setLayouts,
}: BattleArenaProps) {
    const { notify } = useNotification();

    const [battlePersonaje, setBattlePersonaje] = useState<Personaje | null>(null);
    const [battleEnemy, setBattleEnemy] = useState<Enemy | null>(null);
    const [battleLog, setBattleLog] = useState<BattleLogEntry[]>([]);
    const [damageEvents, setDamageEvents] = useState<{ id: string, amount: number, type: DamageType, isPlayerTarget: boolean }[]>([]);
    const [isDesignerMode, setIsDesignerMode] = useState(false);
    const [isPlayerTurn, setIsPlayerTurn] = useState(true);

    const [controlsView, setControlsView] = useState<'main' | 'skills' | 'items' | 'targeting'>('main');
    const [actionToConfirm, setActionToConfirm] = useState<{ type: 'skill' | 'item', id: string } | null>(null);

    useEffect(() => {
        if (isOpen) {
            const freshPersonaje = personaje ? { ...personaje, statsDerivadas: { ...personaje.statsDerivadas, hpActual: personaje.statsDerivadas.hpMax, manaActual: personaje.statsDerivadas.manaMax, energiaActual: personaje.statsDerivadas.energiaMax } } : null;
            const freshEnemy = enemy ? { ...enemy, hp: enemy.maxHp } : null;

            setBattlePersonaje(freshPersonaje);
            setBattleEnemy(freshEnemy);
            setBattleLog(freshEnemy ? [{id: crypto.randomUUID(), message: `¡${freshEnemy.name} aparece!`}] : []);
            setDamageEvents([]);
            setIsPlayerTurn(true);
        }
    }, [isOpen, personaje, enemy]);
    
    // Sincroniza el estado de la batalla con el estado principal del personaje
    useEffect(() => {
        if (battlePersonaje) {
             // Este efecto podría causar problemas si el personaje principal se actualiza por otras razones.
             // De momento lo dejamos para reflejar el daño.
        }
    }, [battlePersonaje]);
    

    const executePlayerAction = useCallback((type: 'skill' | 'item', id: string, targets: (Personaje | Enemy)[]) => {
        if (!isPlayerTurn || !battlePersonaje || !battleEnemy) return;

        let result;
        if (type === 'skill') {
            result = onSkillExecute(id, targets);
            setDamageEvents(prev => [...prev, ...result.damageEvents]);
            setBattleLog(prev => [...result.battleLog, ...prev]);

            result.damageEvents.forEach(event => {
                if (event.isPlayerTarget) {
                    setBattlePersonaje(p => p ? {...p, statsDerivadas: {...p.statsDerivadas, hpActual: Math.max(0, p.statsDerivadas.hpActual - event.amount)}} : null);
                } else {
                    setBattleEnemy(e => e ? {...e, hp: Math.max(0, e.hp - event.amount)} : null);
                }
            });
        }
        
        setControlsView('main');
        setActionToConfirm(null);

        if (result && result.isBattleOver) {
            return;
        }

        setIsPlayerTurn(false);

        // Turno del Enemigo
        setTimeout(() => {
            const enemyTurnResult = onEnemyTurn();
            if (enemyTurnResult) {
                setBattleLog(prev => [...enemyTurnResult.log, ...prev]);
                setDamageEvents(prev => [...prev, ...enemyTurnResult.damage]);
            }
            setIsPlayerTurn(true);
        }, 1500);

    }, [isPlayerTurn, battlePersonaje, battleEnemy, onSkillExecute, onEnemyTurn, onFlee]);
    

    const handleActionSelection = useCallback((type: 'skill' | 'item', id: string) => {
        const itemDef = (type === 'item')
            ? personaje?.inventario.consumibles.find(i => i.id === id)
            : null;
            
        const skillDef = (type === 'skill')
            ? ALL_SKILLS_MAP[id]
            : null;
            
        const targetType = itemDef?.objetivo || skillDef?.objetivo;
        
        if (targetType === 'Propio' || targetType === 'Todos los Aliados' || targetType === 'Todos los Enemigos') {
             if (battlePersonaje && battleEnemy) {
                const targets = targetType.includes('Enemigo') ? [battleEnemy] : [battlePersonaje];
                executePlayerAction(type, id, targets as (Personaje|Enemy)[]);
             }
        } else {
            setActionToConfirm({ type, id });
            setControlsView('targeting');
        }

    }, [personaje, battlePersonaje, battleEnemy, executePlayerAction]);

    const handleTargetSelection = (target: Personaje | Enemy) => {
        if (actionToConfirm) {
            executePlayerAction(actionToConfirm.type, actionToConfirm.id, [target]);
        }
    };

    const handleResetLayout = () => {
        setLayouts(() => ({}));
        notify({ title: "Lienzo Reseteado", description: "Las posiciones y tamaños de la arena han sido restaurados." });
    };

    const createSetLayoutUpdater = (key: string) => (updater: (layout: LayoutState) => LayoutState) => {
        setLayouts(prev => ({ ...prev, [key]: updater(prev[key] || {}) }));
    };

    if (!isOpen || !battlePersonaje || !battleEnemy) {
        return null;
    }

    const renderControls = () => {
        const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1024;
        const screenHeight = typeof window !== 'undefined' ? window.innerHeight : 768;
        
        const buttonWidth = 140;
        const buttonSpacing = 20;
        const totalWidth = (4 * buttonWidth) + (3 * buttonSpacing);
        const startX = (screenWidth - totalWidth) / 2;
        const yPos = screenHeight - 80;

        if (controlsView === 'main') {
            return (
                <>
                    <ActionButton id="attack" onAction={() => handleActionSelection('skill', 'skill-novice-first-steps')} layout={layouts.attackButton || {}} setLayout={createSetLayoutUpdater('attackButton')} isDesignerMode={isDesignerMode} defaultPosition={{x: startX, y: yPos}} disabled={!isPlayerTurn}>
                        <Swords /> <span className="ml-2 font-bold text-glow-primary">Ataque</span>
                    </ActionButton>
                    <ActionButton id="skills" onAction={() => setControlsView('skills')} layout={layouts.skillsButton || {}} setLayout={createSetLayoutUpdater('skillsButton')} isDesignerMode={isDesignerMode} defaultPosition={{x: startX + buttonWidth + buttonSpacing, y: yPos}} disabled={!isPlayerTurn}>
                        <Sparkles /> <span className="ml-2 font-bold text-glow-primary">Habilidades</span>
                    </ActionButton>
                    <ActionButton id="items" onAction={() => setControlsView('items')} layout={layouts.itemsButton || {}} setLayout={createSetLayoutUpdater('itemsButton')} isDesignerMode={isDesignerMode} defaultPosition={{x: startX + 2 * (buttonWidth + buttonSpacing), y: yPos}} disabled={!isPlayerTurn}>
                        <Package /> <span className="ml-2 font-bold text-glow-primary">Objetos</span>
                    </ActionButton>
                    <ActionButton id="flee" onAction={onFlee} layout={layouts.fleeButton || {}} setLayout={createSetLayoutUpdater('fleeButton')} isDesignerMode={isDesignerMode} defaultPosition={{x: startX + 3 * (buttonWidth + buttonSpacing), y: yPos}} disabled={!isPlayerTurn}>
                        <DoorOpen /> <span className="ml-2 font-bold text-glow-primary">Huir</span>
                    </ActionButton>
                </>
            )
        }
        
        return (
            <div className="absolute bottom-4 left-4 right-4 z-20">
                <Card className="bg-black/50 backdrop-blur-sm border-primary/30 max-w-xl mx-auto">
                    <CardContent className="p-2 min-h-[12rem]">
                        {controlsView === 'targeting' && (
                             <TargetSelection 
                                allies={[battlePersonaje]} 
                                enemies={[battleEnemy]}
                                onSelect={handleTargetSelection}
                                onCancel={() => setControlsView('main')}
                             />
                        )}
                        {(controlsView === 'skills' || controlsView === 'items') && (
                            <BattleControls
                                personaje={battlePersonaje}
                                onSkillSelect={(skillId) => handleActionSelection('skill', skillId)}
                                onItemSelect={(item) => handleActionSelection('item', item.id)}
                                onFlee={onFlee}
                                onShowSkills={() => {}}
                                onShowItems={() => {}}
                                onBackToMain={() => setControlsView('main')}
                                currentView={controlsView}
                            />
                        )}
                    </CardContent>
                </Card>
            </div>
        )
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
                            battleLog={battleLog}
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

                    {renderControls()}
                </div>
            </DialogContent>
        </Dialog>
    );
}
