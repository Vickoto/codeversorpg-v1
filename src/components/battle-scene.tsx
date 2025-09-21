

'use client';

import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import type { Personaje, Enemy, BattleLogEntry, DamageType } from '@/lib/types';
import { useState, useEffect, useMemo } from 'react';
import { DamageNumber } from './damage-numbers';
import { Progress } from './ui/progress';


const CombatantStatus = ({ combatant, type }: { combatant: Personaje | Enemy, type: 'player' | 'enemy' }) => {
    const hp = 'statsDerivadas' in combatant ? combatant.statsDerivadas.hpActual : combatant.hp;
    const maxHp = 'statsDerivadas' in combatant ? combatant.statsDerivadas.hpMax : combatant.maxHp;
    const hpPercentage = (hp / maxHp) * 100;
    
    const mana = 'statsDerivadas' in combatant ? combatant.statsDerivadas.manaActual : 0;
    const maxMana = 'statsDerivadas' in combatant ? combatant.statsDerivadas.manaMax : 0;
    const manaPercentage = maxMana > 0 ? (mana / maxMana) * 100 : 0;

    const energy = 'statsDerivadas' in combatant ? combatant.statsDerivadas.energiaActual : 0;
    const maxEnergy = 'statsDerivadas' in combatant ? combatant.statsDerivadas.energiaMax : 0;
    const energyPercentage = maxEnergy > 0 ? (energy / maxEnergy) * 100 : 0;

    const showMana = maxMana > 0;
    const showEnergy = maxEnergy > 0;

    return (
        <div className="w-full max-w-xs bg-black/50 p-2 rounded-md border border-white/10 backdrop-blur-sm">
            <p className={`font-bold text-sm truncate ${type === 'player' ? 'text-primary' : 'text-destructive'}`}>
                {'nombre' in combatant ? combatant.nombre : combatant.name}
            </p>
            <div className="space-y-1 mt-1">
                {/* HP Bar */}
                <div className="relative">
                     <Progress value={hpPercentage} className="h-4" indicatorClassName={type === 'player' ? 'bg-green-500' : 'bg-red-600'} />
                     <div className="absolute inset-0 flex items-center justify-center text-xs font-mono text-white mix-blend-difference">
                        {Math.ceil(hp)} / {maxHp}
                    </div>
                </div>
                {/* Mana & Energy Bars for Player */}
                {type === 'player' && 'statsDerivadas' in combatant && (
                    <>
                        {showMana && (
                            <div className="relative">
                                <Progress value={manaPercentage} className="h-3" indicatorClassName="bg-blue-500"/>
                                 <div className="absolute inset-0 flex items-center justify-center text-xs font-mono text-white mix-blend-difference">
                                    {mana} / {maxMana}
                                </div>
                            </div>
                        )}
                        {showEnergy && (
                            <div className="relative">
                                 <Progress value={energyPercentage} className="h-3" indicatorClassName="bg-yellow-500"/>
                                 <div className="absolute inset-0 flex items-center justify-center text-xs font-mono text-white mix-blend-difference">
                                    {energy} / {maxEnergy}
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    )
}


type BattleSceneProps = {
    player: Personaje;
    enemy: Enemy;
    backgroundUrl: string;
    battleLog: BattleLogEntry[];
};

export function BattleScene({ player, enemy, backgroundUrl, battleLog }: BattleSceneProps) {
    const [lastLogId, setLastLogId] = useState<string | null>(null);
    const [combatActions, setCombatActions] = useState<{ id: string; target: 'player' | 'enemy'; type: DamageType; amount: number; }[]>([]);

    const lastLogEntry = useMemo(() => {
        if (!battleLog || battleLog.length === 0) return null;
        return battleLog[0];
    }, [battleLog]);
    
    useEffect(() => {
        if (lastLogEntry && lastLogEntry.id !== lastLogId) {
            setLastLogId(lastLogEntry.id);
            const message = lastLogEntry.message;
            
            const damageMatch = message.match(/inflige (\d+)/);
            const healMatch = message.match(/recupera (\d+)/);
            
            const id = crypto.randomUUID();

            if (damageMatch) {
                const damage = parseInt(damageMatch[1], 10);
                const isPlayerTheSource = message.startsWith(player.nombre);
                const target = isPlayerTheSource ? 'enemy' : 'player';
                let damageType: DamageType = 'damage-min';
                if(message.includes('¡CRÍTICO!')) damageType = 'damage-crit';
                else if (message.includes('¡potente!')) damageType = 'damage-max';

                setCombatActions(prev => [...prev, { id, target, type: damageType, amount: damage }]);
            } else if (healMatch) {
                const amount = parseInt(healMatch[1], 10);
                const target = message.startsWith(player.nombre) ? 'player' : 'enemy';
                let healType: DamageType = 'heal';
                if(message.includes('¡CURACIÓN CRÍTICA!')) healType = 'heal-crit';

                setCombatActions(prev => [...prev, { id, target, type: healType, amount: amount }]);
            }
        }
    }, [lastLogEntry, lastLogId, player.nombre, enemy.name]);


    return (
        <div className="relative w-full aspect-video rounded-lg overflow-hidden border-2 border-primary/50 shadow-lg bg-black">
            <Image
                src={backgroundUrl}
                alt="Fondo de batalla"
                fill
                className="object-cover z-0"
                data-ai-hint="battle arena background"
            />
            
            <div className="absolute top-2 left-2 right-2 flex justify-between z-20 pointer-events-none">
                <div className="flex gap-2">
                    {/* Placeholder para futuros aliados */}
                    <CombatantStatus combatant={player} type="player" />
                </div>
                <div className="flex gap-2">
                    {/* Placeholder para futuros enemigos */}
                     <CombatantStatus combatant={enemy} type="enemy" />
                </div>
            </div>

            <div className="absolute inset-0 flex justify-between items-end p-4">
                <motion.div 
                  className="relative w-1/3 h-2/3"
                  animate={{ x: lastLogEntry?.message.includes(player.nombre) && lastLogEntry?.message.includes('inflige') ? [0, 50, 0] : 0 }}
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
                            <DamageNumber key={action.id} amount={action.amount} type={action.type} />
                         ))}
                    </AnimatePresence>
                </motion.div>

                <motion.div 
                  className="relative w-1/3 h-2/3"
                  animate={{ x: lastLogEntry?.message.includes(enemy.name) && lastLogEntry?.message.includes('inflige') ? [0, -50, 0] : 0 }}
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
                            <DamageNumber key={action.id} amount={action.amount} type={action.type} />
                         ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
}
