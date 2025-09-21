/**
 * @fileOverview La Escena de Batalla Renacida (v3.0).
 * Este componente es ahora un presentador visual puro, con lógica de barras
 * de estado dinámicas y un layout robusto.
 */
'use client';

import type { Personaje, Enemy, DamageType } from '@/lib/types';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Progress } from '@/components/ui/progress';
import { DamageNumber } from '@/components/damage-numbers';

type DamageEvent = {
    id: string;
    amount: number;
    type: DamageType;
    isPlayerTarget: boolean;
};

type BattleSceneProps = {
    player: Personaje;
    enemy: Enemy;
    damageEvents: DamageEvent[];
};

const CombatantStatus = ({ combatant }: { combatant: Personaje | Enemy }) => {
    const isPlayer = 'userId' in combatant;
    const hp = isPlayer ? combatant.statsDerivadas.hpActual : combatant.hp;
    const maxHp = isPlayer ? combatant.statsDerivadas.hpMax : combatant.maxHp;
    const hpPercentage = maxHp > 0 ? (hp / maxHp) * 100 : 0;
    
    const manaMax = isPlayer ? combatant.statsDerivadas.manaMax : 0;
    const manaActual = isPlayer ? combatant.statsDerivadas.manaActual : 0;
    const manaPercentage = manaMax > 0 ? (manaActual / manaMax) * 100 : 0;

    const energiaMax = isPlayer ? combatant.statsDerivadas.energiaMax : 0;
    const energiaActual = isPlayer ? combatant.statsDerivadas.energiaActual : 0;
    const energiaPercentage = energiaMax > 0 ? (energiaActual / energiaMax) * 100 : 0;

    return (
        <div className={`w-64 rounded-lg p-2 bg-black/50 backdrop-blur-sm border-2 ${isPlayer ? 'border-primary' : 'border-destructive'}`}>
            <div className="flex justify-between items-baseline mb-1">
                <p className={`font-bold truncate ${isPlayer ? 'text-primary' : 'text-destructive'}`}>{combatant.nombre}</p>
                <p className="text-xs font-mono">{Math.ceil(hp)}/{maxHp}</p>
            </div>
            <Progress value={hpPercentage} className="h-3 mb-1" />
            {manaMax > 0 && (
                <Progress value={manaPercentage} className="h-2 [&>div]:bg-blue-500" />
            )}
             {energiaMax > 0 && (
                <Progress value={energiaPercentage} className="h-2 [&>div]:bg-yellow-500" />
            )}
        </div>
    );
};


export function BattleScene({ player, enemy, damageEvents }: BattleSceneProps) {
    // Guardia de seguridad para el array de eventos de daño
    const safeDamageEvents = Array.isArray(damageEvents) ? damageEvents : [];

    return (
        <div className="w-full max-w-7xl aspect-[16/7] bg-black/30 backdrop-blur-sm border-white/10 overflow-hidden relative">
            <Image
                src="/sprites/training_arena_sim.jpg"
                alt="Arena de combate"
                fill
                className="object-cover z-0 opacity-50"
            />
            <div className="relative z-10 w-full h-full flex justify-between items-end p-8">
                {/* --- Player Side --- */}
                <div className="flex flex-col items-center gap-4">
                    <CombatantStatus combatant={player} />
                    <motion.div 
                        className="relative w-64 h-64"
                        animate={{ x: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    >
                         <Image 
                            src={player.battleSpriteUrl || player.avatarUrl} 
                            alt={player.nombre} 
                            fill 
                            className="object-contain drop-shadow-lg"
                         />
                         <AnimatePresence>
                            {safeDamageEvents.filter(dn => dn.isPlayerTarget).map(dn => <DamageNumber key={dn.id} {...dn} />)}
                        </AnimatePresence>
                    </motion.div>
                </div>

                {/* --- Enemy Side --- */}
                <div className="flex flex-col items-center gap-4">
                     <CombatantStatus combatant={enemy as any} />
                    <motion.div 
                        className="relative w-64 h-64"
                        animate={{ x: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    >
                        <Image 
                            src={enemy.battleSpriteUrl || enemy.avatarUrl}
                            alt={enemy.name} 
                            fill 
                            className="object-contain drop-shadow-lg"
                        />
                         <AnimatePresence>
                            {safeDamageEvents.filter(dn => !dn.isPlayerTarget).map(dn => <DamageNumber key={dn.id} {...dn} />)}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
