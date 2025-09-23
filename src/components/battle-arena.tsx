/**
 * @fileOverview La Arena de Batalla (v1.0).
 * Un lienzo en blanco, listo para ser forjado con las nuevas reglas de combate del Arquitecto.
 */
'use client';

import React from 'react';
import type { Personaje, Enemy, BattleLogEntry, DamageType } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export function BattleArena() {
    return (
        <Card className="bg-black/30 backdrop-blur-sm border-white/10">
            <CardHeader>
                <CardTitle>Crisol de Batalla</CardTitle>
                <CardDescription>
                    La arena espera ser reconstruida bajo una nueva ley.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground p-8">En espera de la directiva del Arquitecto...</p>
            </CardContent>
        </Card>
    );
}
