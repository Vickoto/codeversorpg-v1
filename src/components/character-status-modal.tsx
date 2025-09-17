
'use client';

import { useMemo } from 'react';
import type { Personaje } from '@/lib/types';
import { DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';

export function CharacterStatusModal({ personaje }: { personaje: Personaje }) {

    const equipmentBonuses = useMemo(() => {
        const bonuses: { [key in keyof Personaje['atributos']]: number } & { defensaFisica: number; defensaMagica: number } = {
            fuerza: 0,
            agilidad: 0,
            destreza: 0,
            inteligencia: 0,
            sabiduria: 0,
            vitalidad: 0,
            constitucion: 0,
            suerte: 0,
            defensaFisica: 0,
            defensaMagica: 0,
        };

        const equipment = Object.values(personaje.equipo).filter(item => item !== null) as Personaje['equipo'][keyof Personaje['equipo']][];

        const parseStat = (statValue: string | undefined): number => {
            if (!statValue) return 0;
            const parsed = parseInt(statValue.replace('+', '').split('-')[0], 10);
            return isNaN(parsed) ? 0 : parsed;
        };
        
        for (const item of equipment) {
            if (!item || !item.stats) continue;
            for (const [stat, value] of Object.entries(item.stats)) {
                const numericValue = parseStat(value);
                const lowerStat = stat.toLowerCase();

                if (lowerStat.includes('fuerza')) bonuses.fuerza += numericValue;
                else if (lowerStat.includes('agilidad')) bonuses.agilidad += numericValue;
                else if (lowerStat.includes('destreza')) bonuses.destreza += numericValue;
                else if (lowerStat.includes('inteligencia') || lowerStat.includes('int')) bonuses.inteligencia += numericValue;
                else if (lowerStat.includes('sabiduria')) bonuses.sabiduria += numericValue;
                else if (lowerStat.includes('vitalidad') || lowerStat.includes('vit')) bonuses.vitalidad += numericValue;
                else if (lowerStat.includes('constitucion')) bonuses.constitucion += numericValue;
                else if (lowerStat.includes('suerte')) bonuses.suerte += numericValue;
                else if (lowerStat.includes('defensa')) bonuses.defensaFisica += numericValue;
            }
        }
        return bonuses;
    }, [personaje.equipo]);
    
    const totalAtributos = useMemo(() => {
        const total = { ...personaje.atributos };
        for(const key in total) {
            const attrKey = key as keyof Personaje['atributos'];
            total[attrKey] += equipmentBonuses[attrKey] || 0;
        }
        return total;
    }, [personaje.atributos, equipmentBonuses]);

    return (
        <DialogContent className="max-w-4xl">
            <DialogHeader>
                <DialogTitle className="text-glow-primary text-2xl">Atributos Detallados de {personaje.nombre}</DialogTitle>
                <DialogDescription>
                    Un desglose completo de tu poder, combinando tus atributos base con las bonificaciones de tu equipo.
                </DialogDescription>
            </DialogHeader>
            <ScrollArea className="max-h-[70vh]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 p-4 pr-6">
                    {/* Atributos Primarios */}
                    <div className="space-y-2">
                        <h3 className="font-bold text-lg text-primary border-b border-primary/50 pb-1 mb-2">Atributos Primarios</h3>
                        {(Object.keys(personaje.atributos) as Array<keyof typeof personaje.atributos>).map(attr => (
                            <div key={attr} className="flex justify-between items-center text-sm">
                                <span className="capitalize font-semibold">{attr}</span>
                                <span className="font-mono text-right">
                                    {personaje.atributos[attr]} 
                                    <span className="text-green-400"> (+{equipmentBonuses[attr] || 0})</span> 
                                    {' = '}
                                    <span className="font-bold text-lg text-foreground">{totalAtributos[attr]}</span>
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Estadísticas Secundarias */}
                    <div className="space-y-2">
                        <h3 className="font-bold text-lg text-primary border-b border-primary/50 pb-1 mb-2">Estadísticas de Combate</h3>
                         <div className="flex justify-between text-sm"><span className='font-semibold'>Ataque Físico:</span> <span className="font-mono font-bold">{personaje.statsDerivadas.ataqueFisico}</span></div>
                         <div className="flex justify-between text-sm"><span className='font-semibold'>Ataque Mágico:</span> <span className="font-mono font-bold">{personaje.statsDerivadas.ataqueMagico}</span></div>
                         <div className="flex justify-between text-sm"><span className='font-semibold'>Defensa Física:</span> <span className="font-mono font-bold">{(personaje.statsDerivadas.defensaFisica || 0) + (equipmentBonuses.defensaFisica || 0)}</span></div>
                         <div className="flex justify-between text-sm"><span className='font-semibold'>Defensa Mágica:</span> <span className="font-mono font-bold">{(personaje.statsDerivadas.defensaMagica || 0) + (equipmentBonuses.defensaMagica || 0)}</span></div>
                         <Separator className="my-2" />
                         <div className="flex justify-between text-sm"><span className='font-semibold'>Precisión:</span> <span className="font-mono font-bold">{personaje.statsDerivadas.precision}%</span></div>
                         <div className="flex justify-between text-sm"><span className='font-semibold'>Evasión:</span> <span className="font-mono font-bold">{personaje.statsDerivadas.evasion}%</span></div>
                         <Separator className="my-2" />
                         <div className="flex justify-between text-sm"><span className='font-semibold'>Prob. de Crítico:</span> <span className="font-mono font-bold">{personaje.statsDerivadas.probCritico}%</span></div>
                         <div className="flex justify-between text-sm"><span className='font-semibold'>Daño Crítico:</span> <span className="font-mono font-bold">{personaje.statsDerivadas.dañoCritico}%</span></div>
                         <div className="flex justify-between text-sm"><span className='font-semibold'>Velocidad de Ataque:</span> <span className="font-mono font-bold">{(personaje.statsDerivadas.velocidadAtaque || 1.0).toFixed(2)}</span></div>
                    </div>
                </div>
            </ScrollArea>
        </DialogContent>
    );
}
