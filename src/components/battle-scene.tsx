'use client';

import Image from 'next/image';
import type { Personaje, Enemy } from '@/lib/types';

type BattleSceneProps = {
    player: Personaje;
    enemy: Enemy;
    backgroundUrl: string;
};

export function BattleScene({ player, enemy, backgroundUrl }: BattleSceneProps) {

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
                <div className="relative w-1/3 h-2/3">
                    <Image
                        src={player.battleSpriteUrl}
                        alt={player.nombre}
                        fill
                        className="object-contain"
                        data-ai-hint={player.imageHint}
                    />
                </div>

                {/* Lado del Enemigo (Derecha) */}
                <div className="relative w-1/3 h-2/3">
                     <Image
                        src={enemy.battleSpriteUrl}
                        alt={enemy.name}
                        fill
                        className="object-contain"
                        data-ai-hint={enemy.imageHint}
                    />
                </div>
            </div>
        </div>
    );
}
