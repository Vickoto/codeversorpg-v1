
'use client';

import type { Personaje, Enemy, DamageType } from '@/lib/types';
import Image from 'next/image';
import { Progress } from './ui/progress';
import { AnimatePresence, motion } from 'framer-motion';
import { DamageNumber } from './damage-numbers';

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
                <div className="flex justify-between items-center text-xs text-white">
                    <span className="font-bold">HP</span>
                    <span>{Math.ceil(hp)}/{maxHp}</span>
                </div>
                <Progress value={hpPercentage} className="h-2 [&>div]:bg-green-500" />
            </div>
            {/* Energy Bar (Conditional) */}
            {maxEnergy > 0 && (
                 <div>
                    <div className="flex justify-between items-center text-xs text-yellow-400">
                        <span className="font-bold">EN</span>
                        <span>{energy}/{maxEnergy}</span>
                    </div>
                    <Progress value={energyPercentage} className="h-2 [&>div]:bg-yellow-400" />
                </div>
            )}
            {/* Mana Bar (Conditional) */}
            {maxMana > 0 && (
                 <div>
                    <div className="flex justify-between items-center text-xs text-blue-400">
                        <span className="font-bold">MP</span>
                        <span>{mana}/{maxMana}</span>
                    </div>
                    <Progress value={manaPercentage} className="h-2" />
                </div>
            )}
        </div>
    );
};

// --- Componente Principal ---

type BattleSceneProps = {
    player: Personaje;
    enemy: Enemy;
    damageEvents: { id: string; amount: number; type: DamageType; isPlayerTarget: boolean }[];
};

export function BattleScene({ player, enemy, damageEvents = [] }: BattleSceneProps) {

    return (
        <div className="w-full aspect-video rounded-lg overflow-hidden border-2 border-primary/50 shadow-lg relative bg-black">
            <Image 
                src={player.bannerUrl || 'https://picsum.photos/seed/battlebg/1920/1080'}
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
            <div className="absolute inset-0 z-10 flex items-end justify-between px-20 pb-10">
                {/* Player Sprite */}
                <motion.div 
                    className="relative w-48 h-48"
                    animate={damageEvents.some(d => d.isPlayerTarget) ? { x: [0, -10, 10, -5, 5, 0] } : {}}
                    transition={{ duration: 0.5 }}
                >
                    <Image src={player.battleSpriteUrl} alt={player.nombre} fill className="object-contain drop-shadow-lg" />
                     <AnimatePresence>
                        {damageEvents.filter(dn => dn.isPlayerTarget).map(dn => <DamageNumber key={dn.id} {...dn} />)}
                    </AnimatePresence>
                </motion.div>

                {/* Enemy Sprite */}
                <motion.div 
                    className="relative w-48 h-48"
                    animate={damageEvents.some(d => !d.isPlayerTarget) ? { x: [0, -10, 10, -5, 5, 0] } : {}}
                    transition={{ duration: 0.5 }}
                >
                    <Image src={enemy.battleSpriteUrl} alt={enemy.name} fill className="object-contain drop-shadow-lg" />
                     <AnimatePresence>
                        {damageEvents.filter(dn => !dn.isPlayerTarget).map(dn => <DamageNumber key={dn.id} {...dn} />)}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
}
