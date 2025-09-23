/**
 * @fileOverview La Escena de Batalla (v15.0 - Orden Restaurado).
 * El botón de resetear ahora funciona correctamente, volviendo los elementos
 * a su posición original predefinida. Se corrigió el bug que hacía desaparecer
 * los elementos al arrastrarlos.
 */
'use client';

import React, { useState, useEffect } from 'react';
import type { Personaje, Enemy } from '@/lib/types';
import Image from 'next/image';
import { motion, PanInfo } from 'framer-motion';
import { Progress } from '../ui/progress';
import { Button } from '../ui/button';
import { EyeOff, Trash2, RotateCcw } from 'lucide-react';

export type LayoutState = {
    position?: { x: number, y: number };
    size?: { width: number, height: number };
}

type SetLayouts = (updater: (layouts: Record<string, LayoutState>) => Record<string, LayoutState>) => void;


const CombatantStatus = ({ combatant, isPlayer, onHide, isDesignerMode, layout, setLayout }: { 
    combatant: Personaje | Enemy, 
    isPlayer: boolean, 
    onHide: () => void, 
    isDesignerMode: boolean,
    layout: LayoutState,
    setLayout: (updater: (layouts: LayoutState) => LayoutState) => void,
}) => {
    const name = isPlayer ? (combatant as Personaje).nombre : (combatant as Enemy).name;
    const hp = isPlayer ? (combatant as Personaje).statsDerivadas.hpActual : (combatant as Enemy).hp;
    const maxHp = isPlayer ? (combatant as Personaje).statsDerivadas.hpMax : (combatant as Enemy).maxHp;
    const hpPercentage = (hp / maxHp) * 100;
    
    const style: React.CSSProperties = {
        width: layout.size?.width || 256,
        height: layout.size?.height || undefined,
        top: layout.position ? layout.position.y : '5%',
        left: layout.position ? layout.position.x : (isPlayer ? '5%' : 'auto'),
        right: layout.position ? 'auto' : (isPlayer ? 'auto' : '5%'),
    };

    return (
        <motion.div
            drag={isDesignerMode}
            dragMomentum={false}
            onDragEnd={(e, info) => setLayout(prev => ({...prev, position: {x: info.offset.x + (prev.position?.x || e.target.offsetLeft), y: info.offset.y + (prev.position?.y || e.target.offsetTop)}}))}
            initial={false} // Evitar animación al cargar
            animate={{ x: layout.position?.x || 0, y: layout.position?.y || 0}}
            className="absolute p-2 text-white text-center bg-black/30 backdrop-blur-sm rounded-md border border-white/10"
            style={style}
        >
            {isDesignerMode && (
                <>
                <Button variant="destructive" size="icon" className="absolute -top-3 -right-3 h-6 w-6 rounded-full z-10" onClick={onHide}>
                    <EyeOff className="h-4 w-4" />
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

const CombatantSprite = ({ combatant, isPlayer, onHide, isDesignerMode, layout, setLayout }: { 
    combatant: Personaje | Enemy, 
    isPlayer: boolean, 
    onHide: () => void, 
    isDesignerMode: boolean,
    layout: LayoutState,
    setLayout: (updater: (layouts: LayoutState) => LayoutState) => void,
}) => {
    const name = isPlayer ? (combatant as Personaje).nombre : (combatant as Enemy).name;
    const spriteUrl = isPlayer ? (combatant as Personaje).battleSpriteUrl : (combatant as Enemy).battleSpriteUrl;

    const style: React.CSSProperties = {
        width: layout.size?.width || 288,
        height: layout.size?.height || 384,
        bottom: layout.position ? 'auto' : '5rem',
        top: layout.position?.y,
        left: layout.position ? layout.position.x : (isPlayer ? '2.5rem' : 'auto'),
        right: layout.position ? 'auto' : (isPlayer ? 'auto' : '2.5rem'),
    };

    return (
        <motion.div
            drag={isDesignerMode}
            dragMomentum={false}
            onDragEnd={(e, info) => setLayout(prev => ({...prev, position: {x: info.offset.x + (prev.position?.x || e.target.offsetLeft), y: info.offset.y + (prev.position?.y || e.target.offsetTop)}}))}
            initial={false} // Evitar animación al cargar
            animate={{ x: layout.position?.x || 0, y: layout.position?.y || 0}}
            className={`absolute cursor-grab active:cursor-grabbing`}
            style={style}
        >
             {isDesignerMode && (
                <>
                <Button variant="destructive" size="icon" className="absolute top-0 right-0 h-6 w-6 rounded-full z-10" onClick={onHide}>
                    <EyeOff className="h-4 w-4" />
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

    const handleHide = (id: string) => {
        setHiddenElements(prev => new Set(prev).add(id));
    };

    const isVisible = (id: string) => !hiddenElements.has(id);
    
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
                {player && isVisible('player-sprite') && <CombatantSprite combatant={player} isPlayer={true} onHide={() => handleHide('player-sprite')} isDesignerMode={isDesignerMode} layout={layouts.playerSprite || {}} setLayout={createSetLayoutUpdater('playerSprite')} />}
                {player && isVisible('player-status') && <CombatantStatus combatant={player} isPlayer={true} onHide={() => handleHide('player-status')} isDesignerMode={isDesignerMode} layout={layouts.playerStatus || {}} setLayout={createSetLayoutUpdater('playerStatus')} />}
                {enemy && isVisible('enemy-sprite') && <CombatantSprite combatant={enemy} isPlayer={false} onHide={() => handleHide('enemy-sprite')} isDesignerMode={isDesignerMode} layout={layouts.enemySprite || {}} setLayout={createSetLayoutUpdater('enemySprite')} />}
                {enemy && isVisible('enemy-status') && <CombatantStatus combatant={enemy} isPlayer={false} onHide={() => handleHide('enemy-status')} isDesignerMode={isDesignerMode} layout={layouts.enemyStatus || {}} setLayout={createSetLayoutUpdater('enemyStatus')} />}
            </div>
        </>
    )
}