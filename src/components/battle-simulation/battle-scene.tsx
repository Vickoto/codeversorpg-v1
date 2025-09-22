/**
 * @fileOverview La Escena de Batalla (v7.0).
 * Ahora los sprites y sus paneles de estado son elementos independientes y
 * arrastrables en el "Modo Arquitecto". Se corrigió la ruta del fondo.
 */
'use client';

import React, { useState, useEffect } from 'react';
import type { Personaje, Enemy } from '@/lib/types';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Progress } from '../ui/progress';

const CombatantStatus = ({ combatant, isPlayer, isDesignerMode }: { combatant: Personaje | Enemy, isPlayer: boolean, isDesignerMode: boolean }) => {
    const name = isPlayer ? (combatant as Personaje).clase : (combatant as Enemy).name;
    const hp = isPlayer ? (combatant as Personaje).statsDerivadas.hpActual : (combatant as Enemy).hp;
    const maxHp = isPlayer ? (combatant as Personaje).statsDerivadas.hpMax : (combatant as Enemy).maxHp;
    const hpPercentage = (hp / maxHp) * 100;
    
    const [initialPosition, setInitialPosition] = useState<{ x: number; y: number } | null>(null);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setInitialPosition({
                x: isPlayer ? 150 : window.innerWidth - 450,
                y: 100,
            });
        }
    }, [isPlayer]);

    if (!initialPosition) return null;

    return (
        <motion.div
            drag={isDesignerMode}
            dragMomentum={false}
            initial={initialPosition}
            className="absolute cursor-grab active:cursor-grabbing w-64 p-2 text-white text-center bg-black/30 backdrop-blur-sm rounded-md border border-white/10"
        >
            <p className="font-bold drop-shadow-lg">{name}</p>
            <Progress value={hpPercentage} className="h-3 bg-gray-700/80" />
            <p className="text-xs drop-shadow-lg">{Math.ceil(hp)} / {maxHp} HP</p>
        </motion.div>
    );
}

const CombatantSprite = ({ combatant, isPlayer, isDesignerMode }: { combatant: Personaje | Enemy, isPlayer: boolean, isDesignerMode: boolean }) => {
    const name = isPlayer ? (combatant as Personaje).nombre : (combatant as Enemy).name;
    const spriteUrl = isPlayer ? (combatant as Personaje).battleSpriteUrl : (combatant as Enemy).battleSpriteUrl;

    const [size, setSize] = useState({ width: 300, height: 400 });
    const [initialPosition, setInitialPosition] = useState<{ x: number; y: number } | null>(null);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setInitialPosition({
                x: isPlayer ? 100 : window.innerWidth - size.width - 100,
                y: window.innerHeight - size.height - 200,
            });
        }
    }, [isPlayer, size.width, size.height]);

    if (!initialPosition) return null;

    return (
        <motion.div
            drag={isDesignerMode}
            dragMomentum={false}
            initial={initialPosition}
            className="absolute cursor-grab active:cursor-grabbing"
            style={{ width: size.width, height: size.height }}
        >
            <div className={`relative w-full h-full ${isDesignerMode ? 'border-2 border-dashed border-primary/50' : ''}`}>
                <Image
                    src={spriteUrl}
                    alt={name}
                    layout="fill"
                    objectFit="contain"
                    objectPosition="bottom center"
                    draggable={false}
                />
                {isDesignerMode && (
                     <motion.div
                        className="absolute -bottom-2 -right-2 w-4 h-4 bg-primary rounded-full cursor-se-resize"
                        onPan={(event, info) => {
                            setSize(prev => ({
                                width: Math.max(100, prev.width + info.delta.x),
                                height: Math.max(100, prev.height + info.delta.y),
                            }));
                        }}
                    />
                )}
            </div>
        </motion.div>
    );
};

export function BattleScene({ player, enemy, isDesignerMode }: { player: Personaje | null, enemy: Enemy | null, isDesignerMode: boolean }) {
    return (
        <>
            <Image
                src="/sprites/training_arena_sim.jpg"
                alt="Arena de batalla"
                layout="fill"
                objectFit="cover"
                className="z-0"
                priority
            />
            <div className="absolute inset-0 z-10">
                {player && <CombatantSprite combatant={player} isPlayer={true} isDesignerMode={isDesignerMode} />}
                {player && <CombatantStatus combatant={player} isPlayer={true} isDesignerMode={isDesignerMode} />}
                {enemy && <CombatantSprite combatant={enemy} isPlayer={false} isDesignerMode={isDesignerMode} />}
                {enemy && <CombatantStatus combatant={enemy} isPlayer={false} isDesignerMode={isDesignerMode} />}
            </div>
        </>
    )
}
