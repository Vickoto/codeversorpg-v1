

'use client';

import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Swords, Shield, Backpack, Zap, RotateCcw, ArrowLeft } from 'lucide-react';
import type { Personaje, Enemy, BattleLogEntry } from '@/lib/types';
import { Progress } from './ui/progress';
import { ScrollArea } from './ui/scroll-area';
import { AnimatePresence, motion } from 'framer-motion';

const PlayerStatus = ({ player }: { player: Personaje }) => {
    const hpPercentage = (player.statsDerivadas.hpActual / player.statsDerivadas.hpMax) * 100;
    return (
        <div>
            <p className="font-bold text-lg">{player.nombre}</p>
             <div>
                <div className="flex justify-between font-mono text-sm mb-1">
                    <span>HP</span>
                    <span>{Math.ceil(player.statsDerivadas.hpActual)}/{player.statsDerivadas.hpMax}</span>
                </div>
                <Progress value={hpPercentage} className="h-3" />
            </div>
        </div>
    );
};

const EnemyStatus = ({ enemy }: { enemy: Enemy | null }) => {
    if (!enemy) return null;
    const hpPercentage = (enemy.hp / enemy.maxHp) * 100;
    return (
        <div>
            <p className="font-bold text-lg text-right text-destructive">{enemy.name}</p>
             <div>
                <div className="flex justify-between font-mono text-sm mb-1">
                    <span>HP</span>
                    <span>{Math.ceil(enemy.hp)}/{enemy.maxHp}</span>
                </div>
                <Progress value={hpPercentage} className="h-3 [&>div]:bg-destructive" />
            </div>
        </div>
    );
}

type BattleControlsProps = {
    player: Personaje;
    enemy: Enemy | null;
    onAttack: () => void;
    isPlayerTurn: boolean;
    battleLog: BattleLogEntry[];
    winner: 'player' | 'enemy' | null;
    onRestart: () => void;
    onReturnToHub: () => void;
};

export function BattleControls({ player, enemy, onAttack, isPlayerTurn, battleLog, winner, onRestart, onReturnToHub }: BattleControlsProps) {

    return (
        <Card className="bg-black/40 backdrop-blur-md border-white/10">
            <CardContent className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4 relative">
                 {winner && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute inset-0 bg-black/80 z-10 flex flex-col items-center justify-center gap-4"
                    >
                        <h2 className={`text-6xl font-bold ${winner === 'player' ? 'text-glow-primary' : 'text-destructive'}`}>
                            {winner === 'player' ? '¡VICTORIA!' : 'DERROTA'}
                        </h2>
                        <div className="flex gap-4">
                            <Button onClick={onRestart}><RotateCcw className="mr-2"/>Nueva Batalla</Button>
                            <Button onClick={onReturnToHub} variant="outline"><ArrowLeft className="mr-2"/>Volver a Preparación</Button>
                        </div>
                    </motion.div>
                 )}

                {/* Log de Combate */}
                <div className="md:col-span-1 bg-black/50 rounded-md p-4 text-sm h-48">
                    <ScrollArea className="h-full pr-2">
                        {battleLog.map(entry => (
                           <p key={entry.id}>{entry.message}</p>
                        ))}
                    </ScrollArea>
                </div>
                
                {/* Estado del Jugador y Acciones */}
                <div className="md:col-span-2 grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2 justify-between">
                       <PlayerStatus player={player}/>
                       <EnemyStatus enemy={enemy}/>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                         <Button onClick={onAttack} className="h-full" disabled={!isPlayerTurn || !!winner}>
                            <Swords className="mr-2"/> Atacar
                        </Button>
                         <Button variant="secondary" className="h-full" disabled={!isPlayerTurn || !!winner}>
                            <Zap className="mr-2"/> Habilidades
                        </Button>
                         <Button variant="secondary" className="h-full" disabled>
                            <Backpack className="mr-2"/> Objetos
                        </Button>
                         <Button variant="secondary" className="h-full" disabled>
                            <Shield className="mr-2"/> Defender
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
