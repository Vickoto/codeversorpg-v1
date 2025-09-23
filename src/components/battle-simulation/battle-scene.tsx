/**
 * @fileOverview La Escena de Batalla (v16.0 - El Ojo del Arquitecto).
 * Implementa un sistema de visibilidad para el Modo Lienzo. Los elementos
 * pueden ser ocultados y su estado se indica con un icono y opacidad.
 * El reset restaura la visibilidad de todos los elementos.
 */
'use client';

import React, { useState } from 'react';
import type { Personaje, Enemy } from '@/lib/types';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Progress } from '../ui/progress';
import { Button } from '../ui/button';
import { EyeOff, RotateCcw, Eye } from 'lucide-react';

export type LayoutState = {
    position?: { x: number, y: number };
    size?: { width: number, height: number };
}

type CombatantComponentProps = {
    combatant: Personaje | Enemy;
    isPlayer: boolean;
    onToggleVisibility: () => void;
    isDesignerMode: boolean;
    isVisible: boolean;
    layout: LayoutState;
    setLayout: (updater: (layouts: LayoutState) => LayoutState) => void;
}

const CombatantStatus = ({ combatant, isPlayer, onToggleVisibility, isDesignerMode, isVisible, layout, setLayout }: CombatantComponentProps) => {
    const name = isPlayer ? (combatant as Personaje).nombre : (combatant as Enemy).name;
    const hp = isPlayer ? (combatant as Personaje).statsDerivadas.hpActual : (combatant as Enemy).hp;
    const maxHp = isPlayer ? (combatant as Personaje).statsDerivadas.hpMax : (combatant as Enemy).maxHp;
    const hpPercentage = (hp / maxHp) * 100;
    
    if (!isDesignerMode && !isVisible) return null;

    const style: React.CSSProperties = {
        width: layout.size?.width || 256,
        height: layout.size?.height || undefined,
        top: layout.position?.y,
        left: layout.position?.x,
    };

    return (
        <motion.div
            drag={isDesignerMode}
            dragMomentum={false}
            onDragEnd={(e, info) => setLayout(prev => ({...prev, position: {x: info.offset.x + (prev.position?.x || e.target.offsetLeft), y: info.offset.y + (prev.position?.y || e.target.offsetTop)}}))}
            initial={false}
            animate={{ 
                x: layout.position ? layout.position.x : (isPlayer ? 50 : window.innerWidth - 306), 
                y: layout.position ? layout.position.y : 50,
                opacity: isDesignerMode && !isVisible ? 0.5 : 1,
            }}
            className="absolute p-2 text-white text-center bg-black/30 backdrop-blur-sm rounded-md border border-white/10"
        >
            {isDesignerMode && (
                <>
                <Button variant={isVisible ? "destructive" : "secondary"} size="icon" className="absolute -top-3 -right-3 h-6 w-6 rounded-full z-10" onClick={onToggleVisibility}>
                    {isVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4 text-green-400" />}
                </Button>
                <motion.div 
                    className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary rounded-full cursor-se-resize z-10"
                    onPan={(e, info) => setLayout(prev => ({...prev, size: { width: Math.max(100, (prev.size?.width || 256) + info.delta.x), height: Math.max(50, (prev.size?.height || 64) + info.delta.y)}}))}
                />
                </>
            )}
            <p className="font-bold drop-shadow-lg truncate">{name}</p>
            <Progress value={hpPercentage} className="h-2 md:h-3 bg-gray-700/80" />
            <p className="text-xs drop-shadow-lg">{Math.ceil(hp)} / {maxHp} HP</p>
        </motion.div>
    );
}

const CombatantSprite = ({ combatant, isPlayer, onToggleVisibility, isDesignerMode, isVisible, layout, setLayout }: CombatantComponentProps) => {
    if (!isDesignerMode && !isVisible) return null;

    const name = isPlayer ? (combatant as Personaje).nombre : (combatant as Enemy).name;
    const spriteUrl = isPlayer ? (combatant as Personaje).battleSpriteUrl : (combatant as Enemy).battleSpriteUrl;

    return (
        <motion.div
            drag={isDesignerMode}
            dragMomentum={false}
            onDragEnd={(e, info) => setLayout(prev => ({...prev, position: {x: info.offset.x + (prev.position?.x || e.target.offsetLeft), y: info.offset.y + (prev.position?.y || e.target.offsetTop)}}))}
            initial={false}
            animate={{ 
                x: layout.position ? layout.position.x : (isPlayer ? 50 : window.innerWidth - 338), 
                y: layout.position ? layout.position.y : window.innerHeight - 464,
                opacity: isDesignerMode && !isVisible ? 0.5 : 1,
            }}
            className={`absolute cursor-grab active:cursor-grabbing`}
            style={{ width: layout.size?.width || 288, height: layout.size?.height || 384 }}
        >
             {isDesignerMode && (
                <>
                <Button variant={isVisible ? "destructive" : "secondary"} size="icon" className="absolute top-0 right-0 h-6 w-6 rounded-full z-10" onClick={onToggleVisibility}>
                    {isVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4 text-green-400" />}
                </Button>
                <motion.div 
                    className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary rounded-full cursor-se-resize z-10"
                    onPan={(e, info) => setLayout(prev => ({...prev, size: { width: Math.max(100, (prev.size?.width || 288) + info.delta.x), height: Math.max(100, (prev.size?.height || 384) + info.delta.y)}}))}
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

interface BattleSceneProps {
    player: Personaje | null;
    enemy: Enemy | null;
    isDesignerMode: boolean;
    onResetLayout: () => void;
    layouts: Record<string, LayoutState>;
    setLayouts: (updater: (layouts: Record<string, LayoutState>) => Record<string, LayoutState>) => void;
}

export function BattleScene({ player, enemy, isDesignerMode, onResetLayout, layouts, setLayouts }: BattleSceneProps) {
    const [hiddenElements, setHiddenElements] = useState<Set<string>>(new Set());

    const handleToggleVisibility = (id: string) => {
        setHiddenElements(prev => {
            const newSet = new Set(prev);
            if (newSet.has(id)) {
                newSet.delete(id);
            } else {
                newSet.add(id);
            }
            return newSet;
        });
    };
    
    const createSetLayoutUpdater = (key: string) => (updater: (layout: LayoutState) => LayoutState) => {
        setLayouts(prev => ({ ...prev, [key]: updater(prev[key] || {}) }));
    };

    const handleResetWithUnhide = () => {
        setHiddenElements(new Set());
        onResetLayout();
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
                {player && <CombatantSprite combatant={player} isPlayer={true} onToggleVisibility={() => handleToggleVisibility('player-sprite')} isDesignerMode={isDesignerMode} isVisible={!hiddenElements.has('player-sprite')} layout={layouts.playerSprite || {}} setLayout={createSetLayoutUpdater('playerSprite')} />}
                {player && <CombatantStatus combatant={player} isPlayer={true} onToggleVisibility={() => handleToggleVisibility('player-status')} isDesignerMode={isDesignerMode} isVisible={!hiddenElements.has('player-status')} layout={layouts.playerStatus || {}} setLayout={createSetLayoutUpdater('playerStatus')} />}
                {enemy && <CombatantSprite combatant={enemy} isPlayer={false} onToggleVisibility={() => handleToggleVisibility('enemy-sprite')} isDesignerMode={isDesignerMode} isVisible={!hiddenElements.has('enemy-sprite')} layout={layouts.enemySprite || {}} setLayout={createSetLayoutUpdater('enemySprite')} />}
                {enemy && <CombatantStatus combatant={enemy} isPlayer={false} onToggleVisibility={() => handleToggleVisibility('enemy-status')} isDesignerMode={isDesignerMode} isVisible={!hiddenElements.has('enemy-status')} layout={layouts.enemyStatus || {}} setLayout={createSetLayoutUpdater('enemyStatus')} />}
            </div>
        </>
    )
}

    