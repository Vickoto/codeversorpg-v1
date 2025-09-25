/**
 * @fileOverview El Santuario de la Victoria (v1.0 - El Cuerpo).
 * Este es el nuevo hogar para la ventana de recompensas de batalla, forjado como un
 * componente aislado para garantizar la estabilidad y la modularidad.
 * Por ahora, solo contiene la estructura visual (el cuerpo) sin lógica (el alma).
 */

'use client';

import type { BattleResult, Personaje, InventoryItem, EquipmentItem } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Progress } from '@/components/ui/progress';
import { Award, Star, Coins, TreasureChest, ArrowRight, Sparkles } from 'lucide-react';
import { Separator } from './ui/separator';

type BattleRewardsDialogProps = {
    isOpen: boolean;
    onClose: () => void;
    result: BattleResult | null;
};

// Placeholder para la barra de progreso de maestría
const MasteryAward = ({ update }: { update: BattleResult['masteryUpdates'][0] }) => (
    <div className="p-3 rounded-lg bg-secondary/30">
        <div className="flex justify-between items-center mb-1">
            <h4 className="font-semibold text-primary flex items-center gap-2"><Sparkles className="size-4" />{update.skillName}</h4>
            <span className="text-xs text-muted-foreground">
                Maestría {update.oldLevel} <ArrowRight className="inline size-3" /> {update.newLevel}
            </span>
        </div>
        <Progress value={50} className="h-2 [&>div]:bg-purple-500" />
        <div className="flex justify-between text-xs mt-1 text-muted-foreground">
            <span>{update.newXp} / {update.xpToNextLevel} XP</span>
        </div>
         {update.evolution && (
            <p className="text-center text-sm mt-2 font-bold text-yellow-400">¡HA EVOLUCIONADO A {update.evolution.toUpperCase()}!</p>
        )}
    </div>
);


export function BattleRewardsDialog({ isOpen, onClose, result }: BattleRewardsDialogProps) {
    if (!isOpen || !result) {
        return null;
    }
    
    // --- DATOS DE PRUEBA (EL ALMA FUTURA) ---
    // Esta lógica se llenará con los datos reales del `result` prop.
    const { rewards } = result;
    const xpPercentage = 50; 
    const jobXpPercentage = 75;
    // --- FIN DE DATOS DE PRUEBA ---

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
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span>Nivel Personaje</span>
                                            <span>+{rewards.xpGained} XP</span>
                                        </div>
                                        <Progress value={xpPercentage} className="h-3" />
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span>Nivel de Job</span>
                                            <span>+{rewards.xpJobGained} XP</span>
                                        </div>
                                        <Progress value={jobXpPercentage} className="h-3 [&>div]:bg-sky-400" />
                                    </div>
                                </div>
                            </div>
                            
                            {/* Maestría */}
                            {result.masteryUpdates.length > 0 && (
                                <div>
                                    <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><Sparkles />Maestría de Habilidad</h3>
                                    <div className="space-y-2">
                                        {result.masteryUpdates.map((update, index) => (
                                            <MasteryAward key={index} update={update} />
                                        ))}
                                    </div>
                                </div>
                            )}

                            <Separator className="bg-white/10" />

                            {/* Códex y Botín */}
                             <div className='grid grid-cols-2 gap-4'>
                                <div>
                                    <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><Coins />Códex</h3>
                                    <div className="p-3 rounded-lg bg-secondary/30 text-center">
                                        <p className="text-2xl font-bold text-yellow-400">+{rewards.codexGained}</p>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><TreasureChest />Botín</h3>
                                    <div className="p-3 rounded-lg bg-secondary/30 text-center min-h-[58px]">
                                        {rewards.loot.map((item, index) => (
                                            <p key={index} className="font-semibold">{item.nombre} x{item.cantidad || 1}</p>
                                        ))}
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
