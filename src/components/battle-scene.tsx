'use client';

import type { Personaje, Enemy, BattleLogEntry, DamageType } from '@/lib/types';
import Image from 'next/image';
import { Progress } from './ui/progress';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

// --- Subcomponentes de la Escena ---

type CombatantStatusProps = {
    combatant: Personaje | Enemy;
    isPlayer: boolean;
};

const CombatantStatus = ({ combatant, isPlayer }: CombatantStatusProps) => {
    const hp = 'statsDerivadas' in combatant ? combatant.statsDerivadas.hpActual : combatant.hp;
    const maxHp = 'statsDerivadas' in combatant ? combatant.statsDerivadas.hpMax : combatant.maxHp;
    const hpPercentage = (hp / maxHp) * 100;
    
    const energy = 'statsDerivadas' in combatant ? combatant.statsDerivadas.energiaActual : 0;
    const maxEnergy = 'statsDerivadas' in combatant ? combatant.statsDerivadas.energiaMax : 0;
    const energyPercentage = maxEnergy > 0 ? (energy / maxEnergy) * 100 : 0;
    
    const mana = 'statsDerivadas' in combatant ? combatant.statsDerivadas.manaActual : 0;
    const maxMana = 'statsDerivadas' in combatant ? combatant.statsDerivadas.manaMax : 0;
    const manaPercentage = maxMana > 0 ? (mana / maxMana) * 100 : 0;

    const name = 'nombre' in combatant ? combatant.nombre : combatant.name;

    return (
        <div className="w-64 bg-black/50 backdrop-blur-sm p-3 rounded-lg border border-white/10">
            <h3 className={`font-bold truncate ${isPlayer ? 'text-primary' : 'text-destructive'}`}>{name}</h3>
            {/* HP Bar */}
            <div>
                <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-white">HP</span>
                    <span>{Math.ceil(hp)}/{maxHp}</span>
                </div>
                <Progress value={hpPercentage} className="h-2 [&>div]:bg-green-500" />
            </div>
            {/* Energy Bar (Conditional) */}
            {maxEnergy > 0 && (
                 <div>
                    <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-yellow-400">EN</span>
                        <span>{energy}/{maxEnergy}</span>
                    </div>
                    <Progress value={energyPercentage} className="h-2 [&>div]:bg-yellow-400" />
                </div>
            )}
            {/* Mana Bar (Conditional) */}
            {maxMana > 0 && (
                 <div>
                    <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-blue-400">MP</span>
                        <span>{mana}/{maxMana}</span>
                    </div>
                    <Progress value={manaPercentage} className="h-2" />
                </div>
            )}
        </div>
    );
};


type DamageNumberProps = {
    id: string;
    amount: number;
    type: DamageType;
    isPlayerTarget: boolean;
};

const DamageNumber = ({ amount, type, isPlayerTarget }: DamageNumberProps) => {
    const colorClasses: Record<DamageType, string> = {
        'damage-min': 'text-white',
        'damage-max': 'text-yellow-300',
        'damage-crit': 'text-red-500 font-black text-5xl',
        'heal': 'text-green-400',
        'heal-crit': 'text-lime-300 font-black text-5xl',
        'miss': 'text-gray-400',
    };
    
    const color = colorClasses[type] || 'text-white';
    const isCrit = type.includes('crit');

    let text: string;
    if (type.startsWith('damage')) {
        text = `-${amount}`;
    } else if (type.startsWith('heal')) {
        text = `+${amount}`;
    } else {
        text = 'Fallo';
    }

    return (
        <motion.div
            initial={{ y: 0, opacity: 1, scale: 1 }}
            animate={{ y: -150, opacity: 0, scale: isCrit ? 1.8 : 1.5 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className={`absolute top-1/4 left-1/2 -translate-x-1/2 text-4xl font-bold [text-shadow:_3px_3px_3px_rgb(0_0_0_/_80%)] ${color}`}
        >
            {text} {isCrit && <span className="text-2xl align-top block">CRÍTICO</span>}
        </motion.div>
    );
};


// --- Componente Principal ---

type BattleSceneProps = {
    player: Personaje;
    enemy: Enemy;
    battleLog: BattleLogEntry[];
};

export function BattleScene({ player, enemy, battleLog }: BattleSceneProps) {
    const [playerAnimation, setPlayerAnimation] = useState("idle");
    const [enemyAnimation, setEnemyAnimation] = useState("idle");
    const [damageNumbers, setDamageNumbers] = useState<DamageNumberProps[]>([]);

    useEffect(() => {
        if (battleLog.length === 0) return;
        
        const lastEntry = battleLog[0];
        const { message } = lastEntry;
        const id = lastEntry.id;
        
        const damageRegex = /inflige (\d+) de daño/;
        const healRegex = /recupera (\d+) HP/;

        const damageMatch = message.match(damageRegex);
        const healMatch = message.match(healRegex);

        let amount = 0;
        let type: DamageType | null = null;
        let isPlayerTarget = false;

        if (damageMatch) {
            amount = parseInt(damageMatch[1], 10);
            if(message.includes('CRÍTICO')) type = 'damage-crit';
            else if (amount > 50) type = 'damage-max'; // Lógica placeholder para el color
            else type = 'damage-min';

            if (message.startsWith(player.nombre)) { // Player attacks enemy
                setPlayerAnimation("attack");
                setEnemyAnimation("hit");
                isPlayerTarget = false;
            } else { // Enemy attacks player
                setEnemyAnimation("attack");
                setPlayerAnimation("hit");
                isPlayerTarget = true;
            }
        } else if (healMatch) {
            amount = parseInt(healMatch[1], 10);
            if (message.includes('CRÍTICA')) type = 'heal-crit';
            else type = 'heal';

            if (message.startsWith(player.nombre)) {
                isPlayerTarget = true;
            }
        }

        if (type && amount > 0) {
            setDamageNumbers(prev => [...prev, { id, amount, type: type!, isPlayerTarget }]);
        }
        
        setTimeout(() => {
            setPlayerAnimation("idle");
            setEnemyAnimation("idle");
        }, 500);

        setTimeout(() => {
            setDamageNumbers(prev => prev.filter(dn => dn.id !== id));
        }, 2000);

    }, [battleLog, player.nombre]);

    const playerAnimVariants = {
        idle: { x: 0 },
        attack: { x: [0, 100, 0], transition: { duration: 0.4 } },
        hit: { x: [0, -10, 10, -5, 5, 0], transition: { duration: 0.5 } },
    };

    const enemyAnimVariants = {
        idle: { x: 0 },
        attack: { x: [0, -100, 0], transition: { duration: 0.4 } },
        hit: { x: [0, 10, -10, 5, -5, 0], transition: { duration: 0.5 } },
    };

    return (
        <div className="w-full aspect-video rounded-lg overflow-hidden border-2 border-primary/50 shadow-lg relative bg-black">
            <Image 
                src={player.battleSpriteUrl.includes('picsum') ? player.battleSpriteUrl : '/sprites/training_arena_sim.jpg'} 
                alt="Fondo de Batalla" 
                fill 
                className="object-cover z-0"
                data-ai-hint="pixel art battle arena"
            />

            {/* Combatant Status Bars (Top) */}
            <div className="absolute top-4 left-4 right-4 z-20 flex justify-between">
                <div className="flex gap-2">
                    <CombatantStatus combatant={player} isPlayer={true} />
                    {/* Placeholder for allies */}
                </div>
                <div className="flex gap-2">
                     {/* Placeholder for other enemies */}
                    <CombatantStatus combatant={enemy} isPlayer={false} />
                </div>
            </div>

            {/* Combatant Sprites */}
            <div className="absolute inset-0 z-10 flex items-center justify-between px-20">
                {/* Player Sprite */}
                <motion.div
                    className="relative w-48 h-48"
                    animate={playerAnimation}
                    variants={playerAnimVariants}
                >
                    <Image src={player.battleSpriteUrl} alt={player.nombre} fill className="object-contain drop-shadow-lg" />
                     <AnimatePresence>
                        {damageNumbers.filter(dn => dn.isPlayerTarget).map(dn => <DamageNumber key={dn.id} {...dn} />)}
                    </AnimatePresence>
                </motion.div>

                {/* Enemy Sprite */}
                <motion.div
                    className="relative w-48 h-48"
                    animate={enemyAnimation}
                    variants={enemyAnimVariants}
                >
                    <Image src={enemy.battleSpriteUrl} alt={enemy.name} fill className="object-contain drop-shadow-lg" />
                     <AnimatePresence>
                        {damageNumbers.filter(dn => !dn.isPlayerTarget).map(dn => <DamageNumber key={dn.id} {...dn} />)}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
}