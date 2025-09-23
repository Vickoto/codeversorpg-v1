/**
 * @fileOverview El Crisol de Batalla (v2.0 - El Lienzo Forjado).
 * Se crea la estructura visual básica de la arena de batalla.
 */
'use client';

import type { Personaje, Enemy, BattleLogEntry, InventoryItem, HabilidadAprendida } from '@/lib/types';
import React from 'react';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { Button } from './ui/button';
import { Swords, X } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

export function BattleArena() {
    return (
        <div className="relative w-full h-full flex flex-col bg-black">
            {/* Fondo de la Escena */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/sprites/training_arena_sim.png"
                    alt="Arena de batalla"
                    layout="fill"
                    objectFit="cover"
                    priority
                />
            </div>

            {/* Contenido de la Batalla */}
            <div className="relative w-full h-full flex flex-col z-10">
                {/* Escena de Combate (2/3 superiores) */}
                <div className="flex-[2_2_0%]">
                    {/* Sprites y Barras de Vida irán aquí */}
                </div>
                
                {/* Consola de Combate (1/3 inferior) */}
                <div className="flex-[1_1_0%] bg-black/50 backdrop-blur-sm border-t-2 border-primary/50 p-4 flex gap-4">
                    {/* Log de Batalla (Izquierda) */}
                    <div className="w-2/3 bg-black/40 rounded-lg p-2 flex flex-col">
                        <h3 className="text-lg font-semibold text-primary mb-2 flex items-center gap-2">
                            <Swords /> Registro de Batalla
                        </h3>
                        <div className="flex-grow relative">
                           <ScrollArea className="absolute inset-0 p-2 text-sm">
                                {/* Las entradas del log irán aquí */}
                           </ScrollArea>
                        </div>
                    </div>

                    {/* Panel de Acciones (Derecha) */}
                    <div className="w-1/3 bg-black/40 rounded-lg p-2">
                         <h3 className="text-lg font-semibold text-primary mb-2">
                            Acciones
                        </h3>
                        <div className="h-full flex items-center justify-center text-muted-foreground">
                            Los botones de acción irán aquí...
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
