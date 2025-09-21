
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import type { Personaje, Enemy } from '@/lib/types';

type BattleSceneProps = {
    player: Personaje;
    enemy: Enemy;
    backgroundUrl: string;
};

export function BattleScene({ player, enemy, backgroundUrl }: BattleSceneProps) {

    return (
        <div className="relative w-full aspect-video rounded-lg overflow-hidden border-2 border-primary/50 shadow-lg bg-black">
            <Image 
                src={backgroundUrl}
                alt="Battle background"
                fill
                className="object-cover z-0"
                unoptimized
            />
            <div className="absolute inset-0 flex justify-between items-end p-8">
                {/* Player Sprite (Left) */}
                <motion.div
                    className="relative w-1/3 h-2/3"
                >
                     <Image 
                        src={player.battleSpriteUrl}
                        alt={player.nombre}
                        fill
                        className="object-contain"
                        unoptimized
                    />
                </motion.div>

                {/* Enemy Sprite (Right) */}
                <motion.div
                    className="relative w-1/3 h-2/3"
                >
                    <Image 
                        src={enemy.battleSpriteUrl}
                        alt={enemy.name}
                        fill
                        className="object-contain"
                        unoptimized
                    />
                </motion.div>
            </div>
        </div>
    );
}
