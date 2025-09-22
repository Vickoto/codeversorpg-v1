/**
 * @fileOverview La Escena de Batalla (v5.0).
 * Corregido el error de arrastre usando useEffect para calcular la posición
 * inicial solo en el lado del cliente, evitando conflictos de renderizado.
 */
'use client';

import React from 'react';
import type { Personaje, Enemy } from '@/lib/types';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Progress } from '../ui/progress';

const CombatantStatus = ({ combatant, isPlayer, isDesignerMode }: { combatant: Personaje | Enemy, isPlayer: boolean, isDesignerMode: boolean }) => {
    const name = isPlayer ? (combatant as Personaje).nombre : (combatant as Enemy).name;
    const hp = isPlayer ? (combatant as Personaje).statsDerivadas.hpActual : (combatant as Enemy).hp;
    const maxHp = isPlayer ? (combatant as Personaje).statsDerivadas.hpMax : (combatant as Enemy).maxHp;
    const hpPercentage = (hp / maxHp) * 100;
    const spriteUrl = isPlayer ? (combatant as Personaje).battleSpriteUrl : (combatant as Enemy).battleSpriteUrl;

    const [size, setSize] = React.useState({ width: 300, height: 400 });
    const [initialPosition, setInitialPosition] = React.useState<{ x: number; y: number } | null>(null);

    React.useEffect(() => {
        // Este efecto solo se ejecuta en el cliente
        if (typeof window !== 'undefined') {
            setInitialPosition({
                x: isPlayer ? 100 : window.innerWidth - size.width - 100,
                y: window.innerHeight - size.height - 200,
            });
        }
    }, [isPlayer, size.width, size.height]);


    if (!initialPosition) {
        return null; // No renderizar nada hasta que la posición inicial esté calculada en el cliente
    }

    return (
        <motion.div
            drag={isDesignerMode}
            dragMomentum={false}
            initial={initialPosition}
            className="absolute cursor-grab active:cursor-grabbing"
            style={{ 
                width: size.width, 
                height: size.height,
            }}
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
                
                <div className="absolute -top-12 left-0 right-0 p-2 text-white text-center">
                    <p className="font-bold drop-shadow-lg">{name}</p>
                    <Progress value={hpPercentage} className="h-3 bg-gray-700/80" />
                    <p className="text-xs drop-shadow-lg">{Math.ceil(hp)} / {maxHp} HP</p>
                </div>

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
            {/* Fondo de la Arena */}
            <Image
                src="/sprites/training_arena_sim.jpg"
                alt="Arena de batalla"
                layout="fill"
                objectFit="cover"
                className="z-0"
                priority
            />
            {/* Contenedor de Combatientes */}
            <div className="absolute inset-0 z-10">
                {player && <CombatantStatus combatant={player} isPlayer={true} isDesignerMode={isDesignerMode} />}
                {enemy && <CombatantStatus combatant={enemy} isPlayer={false} isDesignerMode={isDesignerMode} />}
            </div>
        </>
    )
}
