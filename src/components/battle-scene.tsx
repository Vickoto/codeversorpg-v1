

'use client';

import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import type { Personaje, Enemy, BattleLogEntry } from '@/lib/types';
import { useState, useEffect, useMemo } from 'react';
import { DamageNumber } from './damage-numbers';

type BattleSceneProps = {
    player: Personaje;
    enemy: Enemy;
    backgroundUrl: string;
    battleLog: BattleLogEntry[];
};

type CombatAction = {
    target: 'player' | 'enemy';
    type: 'damage' | 'heal' | 'miss';
    amount: number;
    isCritical: boolean;
};

export function BattleScene({ player, enemy, backgroundUrl, battleLog }: BattleSceneProps) {
    const [lastLogId, setLastLogId] = useState<string | null>(null);
    const [combatActions, setCombatActions] = useState<{ id: string; target: 'player' | 'enemy'; type: string; amount: number; }[]>([]);

    const lastLogEntry = useMemo(() => {
        if (!battleLog || battleLog.length === 0) return null;
        return battleLog[0];
    }, [battleLog]);
    
    useEffect(() => {
        if (lastLogEntry && lastLogEntry.id !== lastLogId) {
            setLastLogId(lastLogEntry.id);
            const message = lastLogEntry.message.toLowerCase();
            
            let target: 'player' | 'enemy' | null = null;
            if (message.includes(player.nombre.toLowerCase())) target = 'player';
            else if (message.includes(enemy.name.toLowerCase())) target = 'enemy';

            if (!target && !message.includes('todos')) return;
            
            const damageMatch = message.match(/inflige (\d+)/);
            const healMatch = message.match(/recupera (\d+)|se cura (\d+)/);
            
            const id = crypto.randomUUID();

            if (damageMatch) {
                // Si el mensaje dice "El jugador X inflige daño a Y", el objetivo del daño es Y.
                // Si el mensaje dice "El enemigo Y inflige daño a X", el objetivo es X.
                const finalTarget = message.includes(player.nombre.toLowerCase() + " ataca") ? 'enemy' : 'player';
                setCombatActions(prev => [...prev, { id, target: finalTarget, type: 'damage', amount: parseInt(damageMatch[1], 10) }]);
            } else if (healMatch) {
                const amount = parseInt(healMatch[1] || healMatch[2], 10);
                const finalTarget = message.includes(player.nombre.toLowerCase()) ? 'player' : 'enemy';
                setCombatActions(prev => [...prev, { id, target: finalTarget, type: 'heal', amount }]);
            }
        }
    }, [lastLogEntry, lastLogId, player.nombre, enemy.name]);


    return (
        <div className="relative w-full aspect-video rounded-lg overflow-hidden border-2 border-primary/50 shadow-lg bg-black">
            {/* Fondo de la Escena */}
            <Image
                src={backgroundUrl}
                alt="Fondo de batalla"
                fill
                className="object-cover z-0"
                data-ai-hint="battle arena background"
            />
            
            {/* Contenedor de Combatientes */}
            <div className="absolute inset-0 flex justify-between items-end p-4">
                
                {/* Lado del Héroe (Izquierda) */}
                <motion.div 
                  className="relative w-1/3 h-2/3"
                  animate={{ x: lastLogEntry?.message.includes(player.nombre) && lastLogEntry?.message.includes('ataca') ? [0, 50, 0] : 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                    <Image
                        src={player.battleSpriteUrl}
                        alt={player.nombre}
                        fill
                        className="object-contain"
                        data-ai-hint={player.imageHint}
                    />
                    <AnimatePresence>
                         {combatActions.filter(a => a.target === 'player').map(action => (
                            <DamageNumber key={action.id} amount={action.amount} type={action.type as any} />
                         ))}
                    </AnimatePresence>
                </motion.div>

                {/* Lado del Enemigo (Derecha) */}
                <motion.div 
                  className="relative w-1/3 h-2/3"
                  animate={{ x: lastLogEntry?.message.includes(enemy.name) && lastLogEntry?.message.includes('ataca') ? [0, -50, 0] : 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                     <Image
                        src={enemy.battleSpriteUrl}
                        alt={enemy.name}
                        fill
                        className="object-contain"
                        data-ai-hint={enemy.imageHint}
                    />
                    <AnimatePresence>
                         {combatActions.filter(a => a.target === 'enemy').map(action => (
                            <DamageNumber key={action.id} amount={action.amount} type={action.type as any} />
                         ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
}
