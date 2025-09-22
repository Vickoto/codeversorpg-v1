/**
 * @fileOverview La Escena de Batalla (v2.0).
 * Renderiza a los combatientes y el fondo.
 */
'use client';

import type { Personaje, Enemy } from '@/lib/types';
import Image from 'next/image';

const CombatantStatus = ({ combatant }: { combatant: Personaje | Enemy }) => {
    const isPlayer = 'userId' in combatant;
    const name = isPlayer ? combatant.nombre : combatant.name;
    const hp = isPlayer ? combatant.statsDerivadas.hpActual : combatant.hp;
    const maxHp = isPlayer ? combatant.statsDerivadas.hpMax : combatant.maxHp;

    return (
        <div className="absolute bottom-0 left-0 right-0 bg-black/50 p-2 text-white text-center">
            <p className="font-bold">{name}</p>
            <p className="text-sm">{Math.ceil(hp)} / {maxHp} HP</p>
        </div>
    )
}

export function BattleScene({ player, enemy }: { player: Personaje | null, enemy: Enemy | null }) {
    return (
        <>
            {/* Fondo de la Arena */}
            <Image
                src="/sprites/training_arena_sim.jpg"
                alt="Arena de batalla"
                layout="fill"
                objectFit="cover"
                className="z-0"
            />
            {/* Contenedor de Combatientes */}
            <div className="absolute inset-0 z-10 flex justify-between items-end p-8">
                {/* Héroe */}
                <div className="relative w-1/3 h-2/3">
                    {player && (
                        <div className="relative w-full h-full">
                            <Image
                                src={player.battleSpriteUrl || player.avatarUrl}
                                alt={player.nombre}
                                layout="fill"
                                objectFit="contain"
                                objectPosition="bottom left"
                            />
                            <CombatantStatus combatant={player} />
                        </div>
                    )}
                </div>

                {/* Enemigo */}
                <div className="relative w-1/3 h-2/3">
                     {enemy && (
                        <div className="relative w-full h-full">
                            <Image
                                src={enemy.battleSpriteUrl || enemy.avatarUrl}
                                alt={enemy.name}
                                layout="fill"
                                objectFit="contain"
                                objectPosition="bottom right"
                            />
                            <CombatantStatus combatant={enemy} />
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}