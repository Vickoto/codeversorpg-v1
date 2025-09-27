/**
 * @fileOverview El Santuario de la Victoria (v7.0 - Botín Estático Puro).
 * Se añade una sección de botín sin iconos ni importaciones.
 */
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Label } from '@/components/ui/label';
import { Separator } from './ui/separator';

type BattleRewardsDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  rewards: {
    xp: { current: number; max: number };
    jobXp: { current: number; max: number };
    masteryXp?: { name: string; current: number; max: number };
    codex?: number;
    loot?: { name: string }[];
  } | null;
};

export function BattleRewardsDialog({ isOpen, onOpenChange, rewards }: BattleRewardsDialogProps) {
  if (!rewards) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-3xl text-center text-glow-primary">¡Victoria!</DialogTitle>
          <DialogDescription className="text-center">Has superado el desafío. Este es el fruto de tu esfuerzo.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div>
            <Label className="text-sm font-medium">Experiencia</Label>
            <Progress value={(rewards.xp.current / rewards.xp.max) * 100} className="w-full" />
            <p className="text-xs text-right text-muted-foreground">{rewards.xp.current} / {rewards.xp.max}</p>
          </div>
          <div>
            <Label className="text-sm font-medium">Maestría de Job</Label>
            <Progress value={(rewards.jobXp.current / rewards.jobXp.max) * 100} className="w-full" />
             <p className="text-xs text-right text-muted-foreground">{rewards.jobXp.current} / {rewards.jobXp.max}</p>
          </div>
          {rewards.masteryXp && (
            <div>
              <Label className="text-sm font-medium">Maestría: {rewards.masteryXp.name}</Label>
              <Progress value={(rewards.masteryXp.current / rewards.masteryXp.max) * 100} className="w-full" />
               <p className="text-xs text-right text-muted-foreground">{rewards.masteryXp.current} / {rewards.masteryXp.max}</p>
            </div>
          )}

          {(rewards.codex || rewards.loot) && <Separator className="my-4" />}

          <div className="grid grid-cols-2 gap-4">
             {rewards.codex && (
                <div className="text-center">
                    <p className="text-sm font-medium text-muted-foreground">Códex</p>
                    <p className="text-2xl font-bold">{rewards.codex}</p>
                </div>
            )}
             {rewards.loot && rewards.loot.length > 0 && (
                <div className="text-center">
                    <p className="text-sm font-medium text-muted-foreground">Botín</p>
                    <ul className="text-lg font-semibold">
                        {rewards.loot.map((item, index) => (
                            <li key={index}>{item.name}</li>
                        ))}
                    </ul>
                </div>
            )}
          </div>
        </div>
        <DialogFooter>
          <Button onClick={() => onOpenChange(false)}>Continuar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
