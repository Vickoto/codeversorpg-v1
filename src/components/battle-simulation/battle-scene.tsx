/**
 * @fileOverview La Escena de Batalla (v13.0).
 * Se implementa la redimensión individual de cada componente del lienzo.
 */
'use client';

import React, { useState, useEffect } from 'react';
import type { Personaje, Enemy } from '@/lib/types';
import Image from 'next/image';
import { motion, PanInfo } from 'framer-motion';
import { Progress } from '../ui/progress';
import { Button } from '../ui/button';
import { EyeOff, Trash2, RotateCcw, Cog, LayoutReset } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';


const LOCAL_STORAGE_KEY = 'permanentlyHiddenElements';

type CanvasElement = 'player-status' | 'enemy-status' | 'player-sprite' | 'enemy-sprite';

type LayoutState = {
    position?: { x: number, y: number };
    size?: { width: number, height: number };
}

type SetLayouts = {
    setPlayerSpriteLayout: React.Dispatch<React.SetStateAction<LayoutState>>;
    setEnemySpriteLayout: React.Dispatch<React.SetStateAction<LayoutState>>;
    setPlayerStatusLayout: React.Dispatch<React.SetStateAction<LayoutState>>;
    setEnemyStatusLayout: React.Dispatch<React.SetStateAction<LayoutState>>;
}

const CanvasCrucible = ({ trashedItems, onRestore, onEmptyTrash, onResetLayout }: {
    trashedItems: CanvasElement[],
    onRestore: (id: CanvasElement) => void,
    onEmptyTrash: () => void,
    onResetLayout: () => void,
}) => (
    <Dialog>
        <DialogTrigger asChild>
            <Button variant="ghost" size="icon" className="absolute top-4 left-4 z-30">
                <Cog />
            </Button>
        </DialogTrigger>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Crisol del Lienzo</DialogTitle>
                <DialogDescription>
                    Gestiona los elementos visuales de la arena.
                </DialogDescription>
            </DialogHeader>
             <div className="space-y-4">
                 <div>
                    <h3 className="font-semibold mb-2">Restauración</h3>
                     <Button variant="outline" className="w-full" onClick={onResetLayout}>
                        <LayoutReset className="mr-2" /> Reiniciar Posiciones y Tamaños
                    </Button>
                </div>
                <div>
                    <h3 className="font-semibold mb-2">Papelera de Reciclaje</h3>
                    {trashedItems.length > 0 ? (
                        <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                            {trashedItems.map(item => (
                                <div key={item} className="flex justify-between items-center p-2 bg-secondary rounded-md">
                                    <span className="capitalize">{item.replace('-', ' ')}</span>
                                    <Button size="sm" variant="outline" onClick={() => onRestore(item)}>
                                        <RotateCcw className="mr-2" /> Restaurar
                                    </Button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-muted-foreground text-center py-4">La papelera está vacía.</p>
                    )}
                </div>
                 <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="destructive" className="w-full" disabled={trashedItems.length === 0}>
                            <Trash2 className="mr-2" /> Vaciar Papelera
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>¿Confirmas la Purga Permanente?</AlertDialogTitle>
                            <AlertDialogDescription>
                                Esta acción eliminará permanentemente los elementos de la vista. No podrás recuperarlos reiniciando la arena. Esta configuración se guardará en tu navegador.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancelar</AlertDialogCancel>
                            <AlertDialogAction onClick={onEmptyTrash}>Confirmar Purga</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>
        </DialogContent>
    </Dialog>
);


const CombatantStatus = ({ combatant, isPlayer, onHide, isDesignerMode, layout, setLayout }: { 
    combatant: Personaje | Enemy, 
    isPlayer: boolean, 
    onHide: () => void, 
    isDesignerMode: boolean,
    layout: LayoutState,
    setLayout: React.Dispatch<React.SetStateAction<LayoutState>>
}) => {
    const name = isPlayer ? (combatant as Personaje).nombre : (combatant as Enemy).name;
    const hp = isPlayer ? (combatant as Personaje).statsDerivadas.hpActual : (combatant as Enemy).hp;
    const maxHp = isPlayer ? (combatant as Personaje).statsDerivadas.hpMax : (combatant as Enemy).maxHp;
    const hpPercentage = (hp / maxHp) * 100;
    
    return (
        <motion.div
            drag={isDesignerMode}
            dragMomentum={false}
            onDragEnd={(e, info) => setLayout(prev => ({...prev, position: {x: info.offset.x, y: info.offset.y}}))}
            animate={layout}
            className="absolute p-2 text-white text-center bg-black/30 backdrop-blur-sm rounded-md border border-white/10"
            style={{
              width: layout.size?.width || (isPlayer ? 256 : 256),
              height: layout.size?.height,
              top: layout.position?.y || '5%',
              left: layout.position?.x || (isPlayer ? '5%' : undefined),
              right: layout.position?.x === undefined && !isPlayer ? '5%' : undefined,
            }}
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
    setLayout: React.Dispatch<React.SetStateAction<LayoutState>>
}) => {
    const name = isPlayer ? (combatant as Personaje).nombre : (combatant as Enemy).name;
    const spriteUrl = isPlayer ? (combatant as Personaje).battleSpriteUrl : (combatant as Enemy).battleSpriteUrl;

    return (
        <motion.div
            drag={isDesignerMode}
            dragMomentum={false}
            onDragEnd={(e, info) => setLayout(prev => ({...prev, position: {x: info.offset.x, y: info.offset.y}}))}
            animate={layout}
            className={`absolute cursor-grab active:cursor-grabbing`}
            style={{
                width: layout.size?.width || 288,
                height: layout.size?.height || 384,
                bottom: layout.position?.y !== undefined ? undefined : '5rem',
                top: layout.position?.y,
                left: layout.position?.x || (isPlayer ? '2.5rem' : undefined),
                right: layout.position?.x === undefined && !isPlayer ? '2.5rem' : undefined,
            }}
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
    layouts: {
        playerSprite: LayoutState;
        enemySprite: LayoutState;
        playerStatus: LayoutState;
        enemyStatus: LayoutState;
    };
    setLayouts: SetLayouts;
}

export function BattleScene({ player, enemy, isDesignerMode, onResetLayout, layouts, setLayouts }: BattleSceneProps) {
    const [permanentlyHidden, setPermanentlyHidden] = useState<Set<CanvasElement>>(new Set());
    const [trashedElements, setTrashedElements] = useState<Set<CanvasElement>>(new Set());

    useEffect(() => {
        try {
            const storedPermanentlyHidden = localStorage.getItem(LOCAL_STORAGE_KEY);
            if (storedPermanentlyHidden) {
                setPermanentlyHidden(new Set(JSON.parse(storedPermanentlyHidden)));
            }
             const storedSessionHidden = sessionStorage.getItem('sessionHiddenElements');
             if (storedSessionHidden) {
                setTrashedElements(new Set(JSON.parse(storedSessionHidden)));
            }
        } catch (error) {
            console.error("Error al cargar configuración del lienzo:", error);
        }
    }, []);

    const handleHide = (id: CanvasElement) => {
        setTrashedElements(prev => {
            const newSet = new Set(prev).add(id);
            sessionStorage.setItem('sessionHiddenElements', JSON.stringify(Array.from(newSet)));
            return newSet;
        });
    };

    const handleRestore = (id: CanvasElement) => {
        setTrashedElements(prev => {
            const newSet = new Set(prev);
            newSet.delete(id);
            sessionStorage.setItem('sessionHiddenElements', JSON.stringify(Array.from(newSet)));
            return newSet;
        });
    };

    const handleEmptyTrash = () => {
        const newPermanentlyHidden = new Set([...permanentlyHidden, ...trashedElements]);
        setPermanentlyHidden(newPermanentlyHidden);
        setTrashedElements(new Set());
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(Array.from(newPermanentlyHidden)));
        sessionStorage.removeItem('sessionHiddenElements');
    };
    
    const isVisible = (id: CanvasElement) => !permanentlyHidden.has(id) && !trashedElements.has(id);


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
             {isDesignerMode && <CanvasCrucible trashedItems={Array.from(trashedElements)} onRestore={handleRestore} onEmptyTrash={handleEmptyTrash} onResetLayout={onResetLayout} />}
            <div className="absolute inset-0 z-10">
                {player && isVisible('player-sprite') && <CombatantSprite combatant={player} isPlayer={true} onHide={() => handleHide('player-sprite')} isDesignerMode={isDesignerMode} layout={layouts.playerSprite} setLayout={setLayouts.setPlayerSpriteLayout} />}
                {player && isVisible('player-status') && <CombatantStatus combatant={player} isPlayer={true} onHide={() => handleHide('player-status')} isDesignerMode={isDesignerMode} layout={layouts.playerStatus} setLayout={setLayouts.setPlayerStatusLayout} />}
                {enemy && isVisible('enemy-sprite') && <CombatantSprite combatant={enemy} isPlayer={false} onHide={() => handleHide('enemy-sprite')} isDesignerMode={isDesignerMode} layout={layouts.enemySprite} setLayout={setLayouts.setEnemySpriteLayout} />}
                {enemy && isVisible('enemy-status') && <CombatantStatus combatant={enemy} isPlayer={false} onHide={() => handleHide('enemy-status')} isDesignerMode={isDesignerMode} layout={layouts.enemyStatus} setLayout={setLayouts.setEnemyStatusLayout} />}
            </div>
        </>
    )
}
