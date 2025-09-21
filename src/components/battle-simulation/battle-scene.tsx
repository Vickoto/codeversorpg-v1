
'use client';

import type { Personaje, Enemy, DamageType } from '@/lib/types';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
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

const CombatantStatus = ({ name, hp, maxHp, isPlayer = false }: { name: string, hp: number, maxHp: number, isPlayer?: boolean }) => {
    const hpPercentage = (hp / maxHp) * 100;
    return (
        <div className={`w-64 rounded-lg p-2 bg-black/40 backdrop-blur-sm border-2 ${isPlayer ? 'border-primary' : 'border-destructive'}`}>
            <div className="flex justify-between items-baseline mb-1">
                <p className={`font-bold truncate ${isPlayer ? 'text-primary' : 'text-destructive'}`}>{name}</p>
                <p className="text-xs font-mono">{Math.ceil(hp)}/{maxHp}</p>
            </div>
            <Progress value={hpPercentage} className="h-3" />
        </div>
    );
};

export function BattleScene({ player, enemy, damageEvents = [] }: BattleSceneProps) {

    return (
        <Card className="w-full max-w-7xl aspect-[16/7] bg-black/30 backdrop-blur-sm border-white/10 overflow-hidden relative">
            <Image
                src="/sprites/training_arena_sim.jpg"
                alt="Arena de combate"
                fill
                className="object-cover z-0 opacity-50"
            />
            <div className="relative z-10 w-full h-full flex justify-between items-end p-8">
                {/* --- Player Side --- */}
                <div className="flex flex-col items-center gap-4">
                    <CombatantStatus name={player.nombre} hp={player.statsDerivadas.hpActual} maxHp={player.statsDerivadas.hpMax} isPlayer={true} />
                    <div className="relative w-64 h-64">
                         <Image 
                            src={player.battleSpriteUrl || player.avatarUrl} 
                            alt={player.nombre} 
                            fill 
                            className="object-contain drop-shadow-lg"
                         />
                         <AnimatePresence>
                            {damageEvents.filter(dn => dn.isPlayerTarget).map(dn => <DamageNumber key={dn.id} {...dn} />)}
                        </AnimatePresence>
                    </div>
                </div>

                {/* --- Enemy Side --- */}
                <div className="flex flex-col items-center gap-4">
                     <CombatantStatus name={enemy.name} hp={enemy.hp} maxHp={enemy.maxHp} />
                    <div className="relative w-64 h-64">
                        <Image 
                            src={enemy.battleSpriteUrl || enemy.avatarUrl}
                            alt={enemy.name} 
                            fill 
                            className="object-contain drop-shadow-lg"
                        />
                         <AnimatePresence>
                            {damageEvents.filter(dn => !dn.isPlayerTarget).map(dn => <DamageNumber key={dn.id} {...dn} />)}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </Card>
    );
}
