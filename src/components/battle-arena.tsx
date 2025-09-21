
/**
 * @fileOverview El "Lobby" de la Arena.
 * Permite seleccionar al héroe, al enemigo e iniciar la simulación.
 */
'use client';

import type { Personaje, Enemy, BattleLogEntry } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Swords, UserCheck, Bot, Sparkles, User, Shield } from 'lucide-react';
import { PlayerStatusCard } from './player-status-card';
import { BattleScene } from './battle-simulation/battle-scene';
import { BattleControls } from './battle-simulation/battle-controls';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';

import { GOBLIN_DUMMY } from '@/lib/data/monsters/test/goblin_dummy';
import { INFERNAL_DRAGON_DUMMY } from '@/lib/data/monsters/test/infernal_dragon_dummy';

const ENEMY_SOULS = [GOBLIN_DUMMY, INFERNAL_DRAGON_DUMMY];

type BattleArenaProps = {
    personaje: Personaje;
    selectedEnemy: Enemy | null;
    onSelectEnemy: (enemy: Enemy) => void;
    onStartBattle: (enemy: Enemy) => void;
    currentView: 'arena' | 'battle';
    onPlayerAttack: (skillId?: string) => void;
    battleLog: BattleLogEntry[];
    damageEvents: any[];
    winner: 'player' | 'enemy' | null;
    isPlayerTurn: boolean;
    onReturnToArena: () => void;
};

const EnemySelector = ({ onSelect, currentEnemy }: { onSelect: (enemy: Enemy) => void, currentEnemy: Enemy | null }) => (
    <Card className='bg-secondary/30'>
        <CardHeader>
            <CardTitle className='flex items-center gap-2'><Bot />Alma del Adversario</CardTitle>
            <CardDescription>Elige el alma que poseerá al Maniquí enemigo.</CardDescription>
        </CardHeader>
        <CardContent className='flex flex-col gap-2'>
            {ENEMY_SOULS.map(soul => (
                <Button 
                    key={soul.id}
                    variant={currentEnemy?.id === soul.id ? 'default' : 'outline'}
                    onClick={() => onSelect(soul)}
                >
                    {soul.name}
                </Button>
            ))}
        </CardContent>
    </Card>
);

export function BattleArena({
    personaje, selectedEnemy, onSelectEnemy, onStartBattle, currentView,
    onPlayerAttack, battleLog, damageEvents, winner, isPlayerTurn, onReturnToArena
}: BattleArenaProps) {

    if (currentView === 'battle' && selectedEnemy) {
        return (
            <div className="w-full h-full flex flex-col gap-4 items-center">
                <BattleScene player={personaje} enemy={selectedEnemy} damageEvents={damageEvents} />
                <div className='w-full max-w-7xl grid grid-cols-3 gap-4'>
                    <Card className='col-span-1 bg-black/30 backdrop-blur-sm border-white/10'>
                        <CardHeader><CardTitle>Log de Combate</CardTitle></CardHeader>
                        <CardContent>
                            <ScrollArea className="h-48 pr-4">
                                {battleLog.map(entry => <p key={entry.id} className='text-sm mb-1'>{entry.message}</p>)}
                            </ScrollArea>
                        </CardContent>
                    </Card>
                    <div className='col-span-2'>
                       <BattleControls 
                            personaje={personaje} 
                            onAttack={onPlayerAttack} 
                            onDefend={() => {}} 
                            onUseItem={() => {}}
                            onFlee={onReturnToArena}
                            isPlayerTurn={isPlayerTurn}
                            winner={winner}
                            onRestart={onReturnToArena}
                        />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <Card className="w-full max-w-4xl mx-auto bg-black/30 backdrop-blur-sm border-white/10">
            <CardHeader>
                <CardTitle className="text-3xl text-glow-primary flex items-center gap-2"><Swords /> Arena de Pruebas</CardTitle>
                <CardDescription>
                    Configura tu simulación de combate. Elige el alma del héroe y del adversario, y luego ¡a luchar!
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h3 className='text-xl font-bold mb-2 flex items-center gap-2'><User />Héroe Actual</h3>
                        <PlayerStatusCard personaje={personaje} />
                    </div>
                     <div>
                        <h3 className='text-xl font-bold mb-2 flex items-center gap-2'><Shield />Adversario Seleccionado</h3>
                        {selectedEnemy ? <PlayerStatusCard personaje={{...selectedEnemy, nombre: selectedEnemy.name, nivel: 0, job: {nivelJob:0, xpJob:0, xpSiguienteNivelJob: 0, puntosJob: 0}, statsDerivadas: {hpActual: selectedEnemy.hp, hpMax: selectedEnemy.maxHp, energiaMax:0, energiaActual: 0, manaMax:0, manaActual: 0, ppMax:0, ppActual: 0, ataqueFisicoMin: 0, ataqueFisicoMax: 0, ataqueMagicoMin: 0, ataqueMagicoMax: 0, defensaFisica: 0, defensaMagica: 0, evasion: 0, precision: 0, probCritico: 0, dañoCritico: 0, velocidadAtaque: 0, pasos: 0, resistenciaVeneno: 0, resistenciaParalisis: 0, resistenciaPetrificacion: 0, resistenciaSangrado: 0, resistenciaQuemadura: 0, resistenciaSilencio: 0, resistenciaCeguera: 0, resistenciaConfusion: 0, resistenciaSueño: 0, resistenciaMaldicion: 0 }, xpSiguienteNivel: 0, apodo:'', clase: selectedEnemy.enemyType, raza:'', xp:0 } as any} /> : <p>Ninguno</p>}
                    </div>
                </div>
                 <Separator/>
                <EnemySelector onSelect={onSelectEnemy} currentEnemy={selectedEnemy} />
            </CardContent>
            <CardFooter>
                <Button className="w-full" disabled={!selectedEnemy} onClick={() => onStartBattle(selectedEnemy!)}>
                    <Sparkles className="mr-2" />
                    Iniciar Simulación de Combate
                </Button>
            </CardFooter>
        </Card>
    );
}
