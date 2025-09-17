

'use client';

import { useMemo } from 'react';
import type { Personaje } from '@/lib/types';
import { DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { HelpCircle } from 'lucide-react';

const atributosPrimarios: (keyof Personaje['atributos'])[] = [
    'fuerza',
    'agilidad',
    'destreza',
    'inteligencia',
    'vitalidad',
    'constitucion',
    'suerte',
];

const descriptions: Record<string, { title: string, description: string }> = {
    fuerza: { title: 'Fuerza (STR)', description: 'Aumenta el daño de los ataques y habilidades físicas. Calculado: Atributo Base + Bonos de Equipo.' },
    agilidad: { title: 'Agilidad (AGI)', description: 'Determina el orden de ataque en combate y la probabilidad de evasión. Calculado: Atributo Base + Bonos de Equipo.' },
    destreza: { title: 'Destreza (DEX)', description: 'Aumenta la probabilidad de asestar golpes críticos y el daño de los mismos. Calculado: Atributo Base + Bonos de Equipo.' },
    inteligencia: { title: 'Inteligencia (INT)', description: 'Potencia el daño de los hechizos y habilidades mágicas. Aumenta el Maná máximo. Calculado: Atributo Base + Bonos de Equipo.' },
    vitalidad: { title: 'Vitalidad (VIT)', description: 'Aumenta los Puntos de Vida (HP) máximos. Calculado: Atributo Base + Bonos de Equipo.' },
    constitucion: { title: 'Constitución (CON)', description: 'Aumenta la Defensa Física y la Energía máxima para habilidades físicas. Calculado: Atributo Base + Bonos de Equipo.' },
    suerte: { title: 'Suerte (LUK)', description: 'Afecta ligeramente todas las probabilidades, desde encontrar objetos hasta asestar golpes críticos. Calculado: Atributo Base + Bonos de Equipo.' },
    ataqueFisico: { title: 'Ataque Físico', description: 'El daño base infligido por tus ataques físicos. Calculado a partir de tu Fuerza total.' },
    ataqueMagico: { title: 'Ataque Mágico', description: 'El daño base infligido por tus hechizos y habilidades mágicas. Calculado a partir de tu Inteligencia total.' },
    defensaFisica: { title: 'Defensa Física', description: 'Reduce el daño recibido de ataques físicos. Calculado a partir de tu Constitución y las bonificaciones de tu equipo.' },
    defensaMagica: { title: 'Defensa Mágica', description: 'Reduce el daño recibido de ataques mágicos. Calculado a partir de tu Inteligencia y Sabiduría (próximamente).' },
    precision: { title: 'Precisión', description: 'La probabilidad de que tus ataques acierten al enemigo. Calculado a partir de tu Destreza.' },
    evasion: { title: 'Evasión', description: 'La probabilidad de esquivar un ataque enemigo. Calculado a partir de tu Agilidad.' },
    probCritico: { title: 'Prob. de Crítico', description: 'La probabilidad de que tu ataque sea un golpe crítico, infligiendo daño masivo. Calculado a partir de tu Destreza y Suerte.' },
    dañoCritico: { title: 'Daño Crítico', description: 'El multiplicador de daño aplicado en un golpe crítico. Calculado a partir de tu Destreza.' },
    velocidadAtaque: { title: 'Velocidad de Ataque', description: 'Afecta la frecuencia de tus ataques en combate. Calculado a partir de tu Agilidad.' },
    pasos: { title: 'Pasos', description: 'Determina la distancia de movimiento en el mapa del mundo. Calculado: 1 + piso(Agilidad Total / 15).' },
};


export function CharacterStatusModal({ personaje }: { personaje: Personaje }) {

    const equipmentBonuses = useMemo(() => {
        const bonuses: { [key in keyof Personaje['atributos'] | 'defensaFisica' | 'defensaMagica']: number } = {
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

        const parseStat = (value: string | undefined): number => {
            if (!value) return 0;
            return parseInt(value.replace('+', ''), 10) || 0;
        }

        const equipment = Object.values(personaje.equipo).filter(item => item !== null) as Personaje['equipo'][keyof Personaje['equipo']][];

        for (const item of equipment) {
            if (!item || !item.stats) continue;
            for (const [stat, value] of Object.entries(item.stats)) {
                const numericValue = parseStat(value);
                const lowerStat = stat.toLowerCase();

                if (lowerStat.includes('fuerza') || lowerStat.includes('str')) bonuses.fuerza += numericValue;
                else if (lowerStat.includes('agilidad') || lowerStat.includes('agi')) bonuses.agilidad += numericValue;
                else if (lowerStat.includes('destreza') || lowerStat.includes('dex')) bonuses.destreza += numericValue;
                else if (lowerStat.includes('inteligencia') || lowerStat.includes('int')) bonuses.inteligencia += numericValue;
                else if (lowerStat.includes('sabiduria') || lowerStat.includes('wis')) bonuses.sabiduria += numericValue;
                else if (lowerStat.includes('vitalidad') || lowerStat.includes('vit')) bonuses.vitalidad += numericValue;
                else if (lowerStat.includes('constitucion') || lowerStat.includes('con')) bonuses.constitucion += numericValue;
                else if (lowerStat.includes('suerte') || lowerStat.includes('luk')) bonuses.suerte += numericValue;
                else if (lowerStat.includes('defensa')) bonuses.defensaFisica += numericValue;
            }
        }
        return bonuses;
    }, [personaje.equipo]);
    

    return (
        <DialogContent className="max-w-4xl">
            <DialogHeader>
                <DialogTitle className="text-glow-primary text-2xl">Atributos Detallados de {personaje.nombre}</DialogTitle>
                <DialogDescription>
                    Un desglose completo de tu poder. Pasa el ratón o toca una estadística para más detalles.
                </DialogDescription>
            </DialogHeader>
            <TooltipProvider>
                <ScrollArea className="max-h-[70vh]">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 p-4 pr-6">
                        {/* Atributos Primarios */}
                        <div className="space-y-2">
                            <h3 className="font-bold text-lg text-primary border-b border-primary/50 pb-1 mb-2">Atributos Primarios</h3>
                            {atributosPrimarios.map(attr => (
                                <div key={attr} className="flex justify-between items-center text-sm">
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <span className="capitalize font-semibold flex items-center gap-2 cursor-help">
                                                {attr} <HelpCircle className="size-4 text-muted-foreground" />
                                            </span>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p className="font-bold text-base">{descriptions[attr].title}</p>
                                            <p>{descriptions[attr].description}</p>
                                        </TooltipContent>
                                    </Tooltip>
                                    <span className="font-mono text-right">
                                        {personaje.atributos[attr]} 
                                        <span className="text-green-400"> (+{equipmentBonuses[attr] || 0})</span> 
                                        {' = '}
                                        <span className="font-bold text-lg text-foreground">{(personaje.atributos[attr] || 0) + (equipmentBonuses[attr] || 0)}</span>
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Estadísticas Secundarias */}
                        <div className="space-y-2">
                            <h3 className="font-bold text-lg text-primary border-b border-primary/50 pb-1 mb-2">Estadísticas de Combate</h3>
                            <div className="flex justify-between text-sm">
                                <Tooltip>
                                    <TooltipTrigger asChild><span className='font-semibold flex items-center gap-2 cursor-help'>Ataque Físico <HelpCircle className="size-4 text-muted-foreground" /></span></TooltipTrigger>
                                    <TooltipContent><p className="font-bold text-base">{descriptions.ataqueFisico.title}</p><p>{descriptions.ataqueFisico.description}</p></TooltipContent>
                                </Tooltip>
                                <span className="font-mono font-bold">{personaje.statsDerivadas.ataqueFisico}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <Tooltip>
                                    <TooltipTrigger asChild><span className='font-semibold flex items-center gap-2 cursor-help'>Ataque Mágico <HelpCircle className="size-4 text-muted-foreground" /></span></TooltipTrigger>
                                    <TooltipContent><p className="font-bold text-base">{descriptions.ataqueMagico.title}</p><p>{descriptions.ataqueMagico.description}</p></TooltipContent>
                                </Tooltip>
                                <span className="font-mono font-bold">{personaje.statsDerivadas.ataqueMagico}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <Tooltip>
                                    <TooltipTrigger asChild><span className='font-semibold flex items-center gap-2 cursor-help'>Defensa Física <HelpCircle className="size-4 text-muted-foreground" /></span></TooltipTrigger>
                                    <TooltipContent><p className="font-bold text-base">{descriptions.defensaFisica.title}</p><p>{descriptions.defensaFisica.description}</p></TooltipContent>
                                </Tooltip>
                                <span className="font-mono font-bold">{personaje.statsDerivadas.defensaFisica}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <Tooltip>
                                    <TooltipTrigger asChild><span className='font-semibold flex items-center gap-2 cursor-help'>Defensa Mágica <HelpCircle className="size-4 text-muted-foreground" /></span></TooltipTrigger>
                                    <TooltipContent><p className="font-bold text-base">{descriptions.defensaMagica.title}</p><p>{descriptions.defensaMagica.description}</p></TooltipContent>
                                </Tooltip>
                                <span className="font-mono font-bold">{personaje.statsDerivadas.defensaMagica}</span>
                            </div>
                            <Separator className="my-2" />
                            <div className="flex justify-between text-sm">
                                <Tooltip>
                                    <TooltipTrigger asChild><span className='font-semibold flex items-center gap-2 cursor-help'>Precisión <HelpCircle className="size-4 text-muted-foreground" /></span></TooltipTrigger>
                                    <TooltipContent><p className="font-bold text-base">{descriptions.precision.title}</p><p>{descriptions.precision.description}</p></TooltipContent>
                                </Tooltip>
                                <span className="font-mono font-bold">{personaje.statsDerivadas.precision}%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <Tooltip>
                                    <TooltipTrigger asChild><span className='font-semibold flex items-center gap-2 cursor-help'>Evasión <HelpCircle className="size-4 text-muted-foreground" /></span></TooltipTrigger>
                                    <TooltipContent><p className="font-bold text-base">{descriptions.evasion.title}</p><p>{descriptions.evasion.description}</p></TooltipContent>
                                </Tooltip>
                                <span className="font-mono font-bold">{personaje.statsDerivadas.evasion}%</span>
                            </div>
                            <Separator className="my-2" />
                            <div className="flex justify-between text-sm">
                                <Tooltip>
                                    <TooltipTrigger asChild><span className='font-semibold flex items-center gap-2 cursor-help'>Prob. de Crítico <HelpCircle className="size-4 text-muted-foreground" /></span></TooltipTrigger>
                                    <TooltipContent><p className="font-bold text-base">{descriptions.probCritico.title}</p><p>{descriptions.probCritico.description}</p></TooltipContent>
                                </Tooltip>
                                <span className="font-mono font-bold">{personaje.statsDerivadas.probCritico}%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <Tooltip>
                                    <TooltipTrigger asChild><span className='font-semibold flex items-center gap-2 cursor-help'>Daño Crítico <HelpCircle className="size-4 text-muted-foreground" /></span></TooltipTrigger>
                                    <TooltipContent><p className="font-bold text-base">{descriptions.dañoCritico.title}</p><p>{descriptions.dañoCritico.description}</p></TooltipContent>
                                </Tooltip>
                                <span className="font-mono font-bold">{personaje.statsDerivadas.dañoCritico}%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <Tooltip>
                                    <TooltipTrigger asChild><span className='font-semibold flex items-center gap-2 cursor-help'>Velocidad de Ataque <HelpCircle className="size-4 text-muted-foreground" /></span></TooltipTrigger>
                                    <TooltipContent><p className="font-bold text-base">{descriptions.velocidadAtaque.title}</p><p>{descriptions.velocidadAtaque.description}</p></TooltipContent>
                                </Tooltip>
                                <span className="font-mono font-bold">{(personaje.statsDerivadas.velocidadAtaque || 1.0).toFixed(2)}</span>
                            </div>
                             <Separator className="my-2" />
                             <div className="flex justify-between text-sm">
                                <Tooltip>
                                    <TooltipTrigger asChild><span className='font-semibold flex items-center gap-2 cursor-help'>Pasos <HelpCircle className="size-4 text-muted-foreground" /></span></TooltipTrigger>
                                    <TooltipContent><p className="font-bold text-base">{descriptions.pasos.title}</p><p>{descriptions.pasos.description}</p></TooltipContent>
                                </Tooltip>
                                <span className="font-mono font-bold">{personaje.statsDerivadas.pasos}</span>
                            </div>
                        </div>
                    </div>
                </ScrollArea>
            </TooltipProvider>
        </DialogContent>
    );
}

    
