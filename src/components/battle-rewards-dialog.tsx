/**
 * @fileOverview El Santuario de la Victoria (v2.0 - El Alma Animada).
 * La Cámara del Ascenso ahora muestra barras de progreso que reflejan la
 * experiencia ganada en tiempo real, cumpliendo la visión del Arquitecto.
 */

'use client';

import type { BattleResult, Personaje, InventoryItem, EquipmentItem } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Progress } from '@/components/ui/progress';
import { Award, Star, Coins, TreasureChest, ArrowRight, Sparkles, BookHeart } from 'lucide-react';
import { Separator } from './ui/separator';
import { motion } from 'framer-motion';

type BattleRewardsDialogProps = {
    isOpen: boolean;
    onClose: () => void;
    result: BattleResult | null;
};

// --- Sub-componentes para cada tipo de recompensa ---

const XPAward = ({ oldState, newState }: { oldState: Personaje, newState: Personaje }) => {
    const oldXpPercentage = (oldState.xp / oldState.xpSiguienteNivel) * 100;
    const newXpPercentage = (newState.xp / newState.xpSiguienteNivel) * 100;
    const levelUp = newState.nivel > oldState.nivel;

    return (
        <div>
            <div className="flex justify-between text-sm mb-1">
                <span>Nivel Personaje (Nv. {oldState.nivel} {levelUp && `-> Nv. ${newState.nivel}`})</span>
                <span>+{newState.xp - oldState.xp} XP</span>
            </div>
            <div className="relative h-3">
                <Progress value={oldXpPercentage} className="absolute h-3" />
                <motion.div initial={{ width: `${oldXpPercentage}%`}} animate={{ width: `${newXpPercentage}%` }} transition={{ duration: 1, delay: 0.5 }}>
                     <Progress value={100} className="h-3 [&>div]:bg-yellow-400" />
                </motion.div>
            </div>
        </div>
    );
};

const JobXPAward = ({ oldState, newState }: { oldState: Personaje, newState: Personaje }) => {
    const oldJobXpPercentage = (oldState.job.xpJob / oldState.job.xpSiguienteNivelJob) * 100;
    const newJobXpPercentage = (newState.job.xpJob / newState.job.xpSiguienteNivelJob) * 100;
    const levelUp = newState.job.nivelJob > oldState.job.nivelJob;
    
    return (
         <div>
            <div className="flex justify-between text-sm mb-1">
                <span>Nivel Job (Nv. {oldState.job.nivelJob} {levelUp && `-> Nv. ${newState.job.nivelJob}`})</span>
                <span>+{newState.job.xpJob - oldState.job.xpJob} XP</span>
            </div>
             <div className="relative h-3">
                <Progress value={oldJobXpPercentage} className="absolute h-3" />
                <motion.div initial={{ width: `${oldJobXpPercentage}%`}} animate={{ width: `${newJobXpPercentage}%` }} transition={{ duration: 1, delay: 0.7 }}>
                    <Progress value={100} className="h-3 [&>div]:bg-sky-400" />
                </motion.div>
            </div>
        </div>
    );
};


const MasteryAward = ({ update }: { update: BattleResult['masteryUpdates'][0] }) => {
    const oldMasteryPercentage = (update.oldXp / update.xpToNextLevel) * 100;
    const newMasteryPercentage = (update.newXp / update.xpToNextLevel) * 100;
    const levelUp = update.newLevel > update.oldLevel;

    return (
        <div className="p-3 rounded-lg bg-secondary/30">
            <div className="flex justify-between items-center mb-1">
                <h4 className="font-semibold text-primary flex items-center gap-2"><Sparkles className="size-4" />{update.skillName}</h4>
                <span className="text-xs text-muted-foreground">
                    Maestría {update.oldLevel} {levelUp && <><ArrowRight className="inline size-3" /> {update.newLevel}</>}
                </span>
            </div>
             <div className="relative h-2">
                <Progress value={oldMasteryPercentage} className="absolute h-2" />
                <motion.div initial={{ width: `${oldMasteryPercentage}%`}} animate={{ width: `${newMasteryPercentage}%` }} transition={{ duration: 1, delay: 0.9 }}>
                    <Progress value={100} className="h-2 [&>div]:bg-purple-500" />
                </motion.div>
            </div>
            <div className="flex justify-between text-xs mt-1 text-muted-foreground">
                <span>{update.newXp} / {update.xpToNextLevel} XP</span>
            </div>
             {update.evolution && (
                <p className="text-center text-sm mt-2 font-bold text-yellow-400">¡HA EVOLUCIONADO A {update.evolution.toUpperCase()}!</p>
            )}
        </div>
    );
};


export function BattleRewardsDialog({ isOpen, onClose, result }: BattleRewardsDialogProps) {
    if (!isOpen || !result) {
        return null;
    }
    
    const { rewards, oldState, newState, masteryUpdates } = result;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-md bg-black/40 backdrop-blur-sm border-white/10">
                <DialogHeader className="text-center">
                    <DialogTitle className="text-4xl font-bold text-yellow-400 [text-shadow:0_0_10px_#facc15] flex items-center justify-center gap-3">
                        <Award className="size-10" />
                        ¡VICTORIA!
                    </DialogTitle>
                    <DialogDescription>Has superado el desafío. Recoge tus recompensas.</DialogDescription>
                </DialogHeader>
                
                <div className="max-h-[60vh] space-y-4 pr-2 -mr-2">
                    <ScrollArea className="h-full">
                         <div className="space-y-4 p-1">
                            {/* Experiencia */}
                            <div>
                                <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><Star />Experiencia Obtenida</h3>
                                <div className="p-3 rounded-lg bg-secondary/30 space-y-3">
                                    <XPAward oldState={oldState} newState={newState} />
                                    <JobXPAward oldState={oldState} newState={newState} />
                                </div>
                            </div>
                            
                            {/* Maestría */}
                            {masteryUpdates.length > 0 && (
                                <div>
                                    <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><Sparkles />Maestría de Habilidad</h3>
                                    <div className="space-y-2">
                                        {masteryUpdates.map((update, index) => (
                                            <MasteryAward key={index} update={update} />
                                        ))}
                                    </div>
                                </div>
                            )}

                            <Separator className="bg-white/10" />

                            {/* Códex y Botín */}
                             <div className='grid grid-cols-2 gap-4'>
                                <div>
                                    <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><BookHeart />Códex</h3>
                                    <div className="p-3 rounded-lg bg-secondary/30 text-center">
                                        <p className="text-2xl font-bold text-yellow-400">+{rewards.codexGained}</p>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><TreasureChest />Botín</h3>
                                    <div className="p-3 rounded-lg bg-secondary/30 text-center min-h-[58px]">
                                        {rewards.loot.length > 0 ? rewards.loot.map((item, index) => (
                                            <p key={index} className="font-semibold">{item.nombre} x{item.cantidad || 1}</p>
                                        )) : <p className="text-sm text-muted-foreground">Sin botín.</p>}
                                    </div>
                                </div>
                             </div>
                        </div>
                    </ScrollArea>
                </div>

                <DialogFooter>
                    <Button onClick={onClose} className="w-full">Continuar</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
