
'use client';

import type { Personaje, Enemy } from '@/lib/types';
import { PlayerStatusCard } from './player-status-card';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Swords, UserCheck, Star, Shield } from 'lucide-react';
import Image from 'next/image';
import { MANNEQUIN_BLUEPRINT } from '@/lib/data/test/personajes/mannequin';
import { PROLOGUE_CHAPTER_BOSS as PROLOGUE_CHAPTER_BOSS_BLUEPRINT } from '@/lib/data/monsters/prologue/chapter_boss';

type AdvancedBattleArenaProps = {
    personaje: Personaje;
    onStartBattle: (enemy: Enemy) => void;
    onViewChange: (view: 'class-builder' | 'skill-academy') => void;
};

const testEnemies: Enemy[] = [
    { 
        ...MANNEQUIN_BLUEPRINT, 
        name: 'Maniquí Físico (Prueba)', 
        id: 'mannequin-physical-test',
        enemyType: 'Constructo',
        enemyMood: 'Estático',
        specialCharacteristics: ['Resistente', 'Predecible'],
        suggestedStrategy: 'Este es un objetivo de práctica. Usa tus habilidades más fuertes para medir tu poder.'
    },
    {
        ...PROLOGUE_CHAPTER_BOSS_BLUEPRINT,
        specialCharacteristics: PROLOGUE_CHAPTER_BOSS_BLUEPRINT.specialCharacteristics || ['Caótico', 'Poderoso'],
        suggestedStrategy: PROLOGUE_CHAPTER_BOSS_BLUEPRINT.suggestedStrategy || 'Prepárate para lo inesperado.'
    },
];


export function AdvancedBattleArena({ personaje, onStartBattle, onViewChange }: AdvancedBattleArenaProps) {
    
    return (
        <div className="w-full max-w-5xl mx-auto">
            <Card className="bg-black/30 backdrop-blur-sm border-white/10">
                <CardHeader>
                    <CardTitle className="text-3xl text-glow-primary flex items-center gap-2"><Swords /> Arena de Combate Avanzada</CardTitle>
                    <CardDescription>
                        Selecciona a tu personaje y un oponente para poner a prueba tus habilidades y estadísticas en un combate simulado.
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Columna del Personaje */}
                    <div className='space-y-4'>
                        <h3 className='text-xl font-bold text-center'>Tu Campeón</h3>
                        <PlayerStatusCard personaje={personaje} />
                        <div className="grid grid-cols-2 gap-2">
                            <Button variant="outline" className="w-full" onClick={() => onViewChange('class-builder')}>
                                <UserCheck className="mr-2"/>
                                Banco de Clases
                            </Button>
                            <Button variant="outline" className="w-full" onClick={() => onViewChange('skill-academy')}>
                                <Star className="mr-2"/>
                                Academia
                            </Button>
                        </div>
                    </div>

                    {/* Columna de Oponentes */}
                    <div className='space-y-4'>
                         <h3 className='text-xl font-bold text-center'>Elige tu Adversario</h3>
                         <div className="space-y-3">
                            {testEnemies.map(enemy => (
                                <Card key={enemy.id} className="bg-secondary/30 flex items-center p-3 gap-4">
                                     <Image
                                        src={enemy.avatarUrl}
                                        alt={enemy.name}
                                        width={64}
                                        height={64}
                                        className="rounded-lg border-2 border-destructive"
                                        data-ai-hint={enemy.imageHint || 'monster'}
                                    />
                                    <div className="flex-grow">
                                        <p className="font-bold">{enemy.name}</p>
                                        <p className="text-sm text-muted-foreground">{enemy.enemyType || 'PNJ'}</p>
                                    </div>
                                    <Button onClick={() => onStartBattle(enemy)}>
                                        <Shield className="mr-2"/>
                                        Luchar
                                    </Button>
                                </Card>
                            ))}
                         </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
