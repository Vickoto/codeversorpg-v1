/**
 * @fileOverview La Escena de Batalla (v9.0).
 * Se introducen tamaños y posiciones responsivas para los sprites y
 * barras de estado, mejorando la visualización en móviles.
 */
'use client';

import React, { useState, useEffect } from 'react';
import type { Personaje, Enemy } from '@/lib/types';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Progress } from '../ui/progress';

const CombatantStatus = ({ combatant, isPlayer, isDesignerMode }: { combatant: Personaje | Enemy, isPlayer: boolean, isDesignerMode: boolean }) => {
    const name = isPlayer ? (combatant as Personaje).nombre : (combatant as Enemy).name;
    const hp = isPlayer ? (combatant as Personaje).statsDerivadas.hpActual : (combatant as Enemy).hp;
    const maxHp = isPlayer ? (combatant as Personaje).statsDerivadas.hpMax : (combatant as Enemy).maxHp;
    const hpPercentage = (hp / maxHp) * 100;
    
    return (
        <motion.div
            drag={isDesignerMode}
            dragMomentum={false}
            className="absolute p-2 text-white text-center bg-black/30 backdrop-blur-sm rounded-md border border-white/10 w-48 md:w-64"
            style={
              isPlayer 
              ? { top: '5%', left: '5%' } 
              : { top: '5%', right: '5%' }
            }
        >
            <p className="font-bold drop-shadow-lg truncate">{name}</p>
            <Progress value={hpPercentage} className="h-2 md:h-3 bg-gray-700/80" />
            <p className="text-xs drop-shadow-lg">{Math.ceil(hp)} / {maxHp} HP</p>
        </motion.div>
    );
}

const CombatantSprite = ({ combatant, isPlayer, isDesignerMode }: { combatant: Personaje | Enemy, isPlayer: boolean, isDesignerMode: boolean }) => {
    const name = isPlayer ? (combatant as Personaje).nombre : (combatant as Enemy).name;
    const spriteUrl = isPlayer ? (combatant as Personaje).battleSpriteUrl : (combatant as Enemy).battleSpriteUrl;

    return (
        <motion.div
            drag={isDesignerMode}
            dragMomentum={false}
            className={`absolute bottom-20 md:bottom-32 ${isPlayer ? 'left-0 md:left-10' : 'right-0 md:right-10'} w-48 h-64 md:w-72 md:h-96 cursor-grab active:cursor-grabbing`}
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
            </div>
        </motion.div>
    );
};

export function BattleScene({ player, enemy, isDesignerMode }: { player: Personaje | null, enemy: Enemy | null, isDesignerMode: boolean }) {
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
            <div className="absolute inset-0 z-10">
                {player && <CombatantSprite combatant={player} isPlayer={true} isDesignerMode={isDesignerMode} />}
                {player && <CombatantStatus combatant={player} isPlayer={true} isDesignerMode={isDesignerMode} />}
                {enemy && <CombatantSprite combatant={enemy} isPlayer={false} isDesignerMode={isDesignerMode} />}
                {enemy && <CombatantStatus combatant={enemy} isPlayer={false} isDesignerMode={isDesignerMode} />}
            </div>
        </>
    )
}
