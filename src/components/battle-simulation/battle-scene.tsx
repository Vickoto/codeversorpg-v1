/**
 * @fileOverview La Escena de Batalla (v19.0 - La Crónica Flotante).
 * Se ha forjado la nueva consola de batalla flotante. Ya no se usan toasts.
 */
'use client';

import React, { useState } from 'react';
import type { Personaje, Enemy, BattleLogEntry } from '@/lib/types';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Progress } from '../ui/progress';
import { Button } from '../ui/button';
import { EyeOff, RotateCcw, Eye, HeartPulse, Sparkles, Hammer } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';

export type LayoutState = {
    position?: { x: number, y: number };
    size?: { width: number, height: number };
    visible?: boolean;
}

const DraggableBattleElement = ({
    id,
    defaultPosition,
    defaultSize,
    isDesignerMode,
    layout,
    setLayout,
    children
}: {
    id: string;
    defaultPosition: { x: number, y: number };
    defaultSize: { width: number, height: number };
    isDesignerMode: boolean;
    layout: LayoutState;
    setLayout: (updater: (layout: LayoutState) => LayoutState) => void;
    children: React.ReactNode;
}) => {
    const isVisible = layout.visible ?? true;

    if (!isDesignerMode && !isVisible) return null;

    const currentPosition = layout.position || defaultPosition;
    const currentSize = layout.size || defaultSize;

    return (
        <motion.div
            drag={isDesignerMode}
            dragMomentum={false}
            onDragEnd={(e, info) => setLayout(prev => ({ ...prev, position: { x: info.offset.x + currentPosition.x, y: info.offset.y + currentPosition.y } }))}
            initial={false}
            animate={{ 
                x: currentPosition.x, 
                y: currentPosition.y,
                opacity: isDesignerMode && !isVisible ? 0.5 : 1,
            }}
            className="absolute p-2 text-white text-center bg-black/30 backdrop-blur-sm rounded-md border border-white/10"
            style={{ width: currentSize.width, height: currentSize.height }}
        >
             {isDesignerMode && (
                <>
                    <Button variant={isVisible ? "destructive" : "secondary"} size="icon" className="absolute -top-3 -right-3 h-6 w-6 rounded-full z-10" onClick={() => setLayout(p => ({...p, visible: !isVisible}))}>
                        {isVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4 text-green-400" />}
                    </Button>
                    <motion.div
                        className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary rounded-full cursor-se-resize z-10"
                        onPan={(e, info) => setLayout(prev => ({...prev, size: { width: Math.max(50, currentSize.width + info.delta.x), height: Math.max(20, currentSize.height + info.delta.y)}}))}
                    />
                </>
            )}
            {children}
        </motion.div>
    )
}

const CombatantSprite = ({ combatant, isPlayer, isDesignerMode, layout, setLayout }: any) => {
    const isVisible = layout.visible ?? true;

    if (!isDesignerMode && !isVisible) return null;

    const name = isPlayer ? (combatant as Personaje).nombre : (combatant as Enemy).name;
    const spriteUrl = isPlayer ? (combatant as Personaje).battleSpriteUrl : (combatant as Enemy).battleSpriteUrl;
    const defaultPosition = { x: isPlayer ? 50 : window.innerWidth - 338, y: window.innerHeight - 464 };
    const defaultSize = { width: 288, height: 384 };
    const currentPosition = layout.position || defaultPosition;
    const currentSize = layout.size || defaultSize;

    return (
        <motion.div
            drag={isDesignerMode}
            dragMomentum={false}
            onDragEnd={(e, info) => setLayout(prev => ({...prev, position: {x: info.offset.x + currentPosition.x, y: info.offset.y + currentPosition.y}}))}
            initial={false}
            animate={{ 
                x: currentPosition.x, 
                y: currentPosition.y,
                opacity: isDesignerMode && !isVisible ? 0.5 : 1,
            }}
            className={`absolute cursor-grab active:cursor-grabbing`}
            style={{ width: currentSize.width, height: currentSize.height }}
        >
             {isDesignerMode && (
                <>
                <Button variant={isVisible ? "destructive" : "secondary"} size="icon" className="absolute top-0 right-0 h-6 w-6 rounded-full z-10" onClick={() => setLayout(p => ({...p, visible: !isVisible}))}>
                    {isVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4 text-green-400" />}
                </Button>
                <motion.div 
                    className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary rounded-full cursor-se-resize z-10"
                    onPan={(e, info) => setLayout(prev => ({...prev, size: { width: Math.max(100, currentSize.width + info.delta.x), height: Math.max(100, currentSize.height + info.delta.y)}}))}
                />
                </>
            )}
            <div className={`relative w-full h-full ${isDesignerMode ? 'border-2 border-dashed border-primary/50' : ''}`}>
                <Image
                    src={spriteUrl}
                    alt={name}
                    layout="fill"
                    objectFit="contain"
                    objectPosition="bottom center"
                    draggable={false}
                />
            </div>
        </motion.div>
    );
};

const BattleLogConsole = ({ battleLog, isDesignerMode, layout, setLayout }: any) => {
    const isVisible = layout.visible ?? true;
    if (!isDesignerMode && !isVisible) return null;

    const defaultPosition = { x: 20, y: window.innerHeight - 180 };
    const defaultSize = { width: 400, height: 160 };
    const currentPosition = layout.position || defaultPosition;
    const currentSize = layout.size || defaultSize;

     return (
        <motion.div
            drag={isDesignerMode}
            dragMomentum={false}
            onDragEnd={(e, info) => setLayout(prev => ({...prev, position: {x: info.offset.x + currentPosition.x, y: info.offset.y + currentPosition.y}}))}
            initial={false}
            animate={{ 
                x: currentPosition.x, 
                y: currentPosition.y,
                opacity: isDesignerMode && !isVisible ? 0.5 : 1,
            }}
            className="absolute p-2 text-white bg-black/50 backdrop-blur-sm rounded-md border border-white/10 flex flex-col"
            style={{ width: currentSize.width, height: currentSize.height }}
        >
             {isDesignerMode && (
                <>
                    <Button variant={isVisible ? "destructive" : "secondary"} size="icon" className="absolute -top-3 -right-3 h-6 w-6 rounded-full z-10" onClick={() => setLayout(p => ({...p, visible: !isVisible}))}>
                        {isVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4 text-green-400" />}
                    </Button>
                    <motion.div
                        className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary rounded-full cursor-se-resize z-10"
                        onPan={(e, info) => setLayout(prev => ({...prev, size: { width: Math.max(150, currentSize.width + info.delta.x), height: Math.max(50, currentSize.height + info.delta.y)}}))}
                    />
                </>
            )}
             <ScrollArea className="h-full w-full">
                <div className="flex flex-col-reverse">
                    {battleLog.slice(0, 10).map((entry: BattleLogEntry) => (
                        <p key={entry.id} className="text-sm font-mono">{`> ${entry.message}`}</p>
                    ))}
                </div>
            </ScrollArea>
        </motion.div>
    );
};

interface BattleSceneProps {
    player: Personaje | null;
    enemy: Enemy | null;
    battleLog: BattleLogEntry[];
    isDesignerMode: boolean;
    onResetLayout: () => void;
    layouts: Record<string, LayoutState>;
    setLayouts: (updater: (layouts: Record<string, LayoutState>) => Record<string, LayoutState>) => void;
}

export function BattleScene({ player, enemy, battleLog, isDesignerMode, onResetLayout, layouts, setLayouts }: BattleSceneProps) {

    const createSetLayoutUpdater = (key: string) => (updater: (layout: LayoutState) => LayoutState) => {
        setLayouts(prev => ({ ...prev, [key]: updater(prev[key] || {}) }));
    };

    const handleResetWithUnhide = () => {
        setLayouts(prev => {
            const newLayouts = { ...prev };
            Object.keys(newLayouts).forEach(key => {
                newLayouts[key].visible = true;
            });
            return newLayouts;
        });
        onResetLayout();
    };

    const renderCombatantUI = (combatant: Personaje | Enemy, isPlayer: boolean) => {
        const idPrefix = isPlayer ? 'player' : 'enemy';
        const name = isPlayer ? (combatant as Personaje).nombre : (combatant as Enemy).name;
        const hp = isPlayer ? (combatant as Personaje).statsDerivadas.hpActual : (combatant as Enemy).hp;
        const maxHp = isPlayer ? (combatant as Personaje).statsDerivadas.hpMax : (combatant as Enemy).maxHp;
        const hpPercentage = (hp / maxHp) * 100;

        const mana = isPlayer ? (combatant as Personaje).statsDerivadas.manaActual : 0;
        const maxMana = isPlayer ? (combatant as Personaje).statsDerivadas.manaMax : 0;
        const manaPercentage = maxMana > 0 ? (mana / maxMana) * 100 : 0;
        const isMagicClass = isPlayer && ['Mago', 'Sacerdote'].includes((combatant as Personaje).clase);

        const energy = isPlayer ? (combatant as Personaje).statsDerivadas.energiaActual : 0;
        const maxEnergy = isPlayer ? (combatant as Personaje).statsDerivadas.energiaMax : 0;
        const energyPercentage = maxEnergy > 0 ? (energy / maxEnergy) * 100 : 0;
        const isPhysicalClass = isPlayer && ['Guerrero', 'Guardabosques', 'Asesino'].includes((combatant as Personaje).clase);


        const defaultX = isPlayer ? 50 : window.innerWidth - 306;

        return(
            <>
                <CombatantSprite combatant={combatant} isPlayer={isPlayer} isDesignerMode={isDesignerMode} layout={layouts[`${idPrefix}Sprite`] || {}} setLayout={createSetLayoutUpdater(`${idPrefix}Sprite`)} />

                <DraggableBattleElement id={`${idPrefix}-name`} defaultPosition={{x: defaultX, y: 50}} defaultSize={{width: 256, height: 40}} isDesignerMode={isDesignerMode} layout={layouts[`${idPrefix}Name`] || {}} setLayout={createSetLayoutUpdater(`${idPrefix}Name`)}>
                    <p className="font-bold drop-shadow-lg truncate">{name}</p>
                </DraggableBattleElement>

                <DraggableBattleElement id={`${idPrefix}-hp`} defaultPosition={{x: defaultX, y: 95}} defaultSize={{width: 256, height: 40}} isDesignerMode={isDesignerMode} layout={layouts[`${idPrefix}HPBar`] || {}} setLayout={createSetLayoutUpdater(`${idPrefix}HPBar`)}>
                    <div className="flex items-center gap-2 w-full">
                       <HeartPulse className="text-red-400 size-5" />
                       <div className="relative w-full">
                          <Progress value={hpPercentage} className="h-4 bg-gray-700/80 [&>div]:bg-red-500" />
                          <p className="absolute inset-0 text-xs font-bold text-white flex items-center justify-center [text-shadow:0_0_4px_black]">{Math.ceil(hp)} / {maxHp}</p>
                       </div>
                    </div>
                </DraggableBattleElement>

                {isMagicClass && (
                    <DraggableBattleElement id={`${idPrefix}-mana`} defaultPosition={{x: defaultX, y: 140}} defaultSize={{width: 256, height: 40}} isDesignerMode={isDesignerMode} layout={layouts[`${idPrefix}ManaBar`] || {}} setLayout={createSetLayoutUpdater(`${idPrefix}ManaBar`)}>
                         <div className="flex items-center gap-2 w-full">
                           <Sparkles className="text-blue-400 size-5" />
                           <div className="relative w-full">
                              <Progress value={manaPercentage} className="h-4 bg-gray-700/80 [&>div]:bg-blue-500" />
                              <p className="absolute inset-0 text-xs font-bold text-white flex items-center justify-center [text-shadow:0_0_4px_black]">{Math.ceil(mana)} / {maxMana}</p>
                           </div>
                        </div>
                    </DraggableBattleElement>
                )}

                 {isPhysicalClass && (
                    <DraggableBattleElement id={`${idPrefix}-energy`} defaultPosition={{x: defaultX, y: 140}} defaultSize={{width: 256, height: 40}} isDesignerMode={isDesignerMode} layout={layouts[`${idPrefix}EnergyBar`] || {}} setLayout={createSetLayoutUpdater(`${idPrefix}EnergyBar`)}>
                         <div className="flex items-center gap-2 w-full">
                           <Hammer className="text-yellow-400 size-5" />
                           <div className="relative w-full">
                              <Progress value={energyPercentage} className="h-4 bg-gray-700/80 [&>div]:bg-yellow-500" />
                              <p className="absolute inset-0 text-xs font-bold text-white flex items-center justify-center [text-shadow:0_0_4px_black]">{Math.ceil(energy)} / {maxEnergy}</p>
                           </div>
                        </div>
                    </DraggableBattleElement>
                )}
            </>
        )
    }

    return (
        <>
            <Image
                src="/sprites/training_arena_sim.png"
                alt="Arena de batalla"
                layout="fill"
                objectFit="cover"
                className="z-0"
                priority
            />
             {isDesignerMode && (
                 <div className="absolute top-2 left-2 z-50">
                    <Button variant="outline" size="sm" onClick={handleResetWithUnhide}>
                        <RotateCcw className="mr-2 h-4 w-4" /> Resetear Lienzo
                    </Button>
                </div>
            )}
            <div className="absolute inset-0 z-10">
                {player && renderCombatantUI(player, true)}
                {enemy && renderCombatantUI(enemy, false)}
                <BattleLogConsole battleLog={battleLog} isDesignerMode={isDesignerMode} layout={layouts['battleLog'] || {}} setLayout={createSetLayoutUpdater('battleLog')} />
            </div>
        </>
    )
}
