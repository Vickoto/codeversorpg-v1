

'use client';

import type { Personaje, EquipmentBonuses } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { HelpCircle } from 'lucide-react';
import { attributeIcons } from '@/lib/icons';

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
    ataqueFisico: { title: 'Ataque Físico', description: 'El rango de daño infligido por tus ataques físicos. Calculado a partir de tu Fuerza, daño de armas y otros bonos.' },
    ataqueMagico: { title: 'Ataque Mágico', description: 'El rango de daño infligido por tus hechizos. Calculado a partir de tu Inteligencia, daño de armas y otros bonos.' },
    defensaFisica: { title: 'Defensa Física', description: 'Reduce el daño recibido de ataques físicos. Calculado a partir de tu Constitución y las bonificaciones de tu equipo.' },
    defensaMagica: { title: 'Defensa Mágica', description: 'Reduce el daño recibido de ataques mágicos. Calculado a partir de tu Inteligencia.' },
    precision: { title: 'Precisión', description: 'La probabilidad de que tus ataques acierten al enemigo. Calculado a partir de tu Destreza.' },
    evasion: { title: 'Evasión', description: 'La probabilidad de esquivar un ataque enemigo. Calculado a partir de tu Agilidad.' },
    probCritico: { title: 'Prob. de Crítico', description: 'La probabilidad de que tu ataque sea un golpe crítico, infligiendo daño masivo. Calculado a partir de tu Destreza y Suerte.' },
    dañoCritico: { title: 'Daño Crítico', description: 'El multiplicador de daño aplicado en un golpe crítico. Calculado a partir de tu Destreza.' },
    velocidadAtaque: { title: 'Velocidad de Ataque', description: 'Afecta la frecuencia de tus ataques en combate. Calculado a partir de tu Agilidad.' },
    pasos: { title: 'Pasos', description: 'Determina la distancia de movimiento en el mapa del mundo. Calculado: 1 + piso(Agilidad Total / 15).' },
    resistenciaVeneno: { title: 'Resistencia al Veneno', description: 'Probabilidad de resistir el efecto Veneno. Aumenta con Constitución y Suerte.' },
    resistenciaParalisis: { title: 'Resistencia a la Parálisis', description: 'Probabilidad de resistir el efecto Parálisis/Stun. Aumenta con Fuerza y Suerte.' },
    resistenciaPetrificacion: { title: 'Resistencia a la Petrificación', description: 'Probabilidad de resistir el efecto Petrificación. Aumenta con Inteligencia y Suerte.' },
    resistenciaSangrado: { title: 'Resistencia al Sangrado', description: 'Probabilidad de resistir el efecto Sangrado. Aumenta con Vitalidad y Suerte.' },
};


export function CharacterStatusModal({ personaje, equipmentBonuses }: { personaje: Personaje, equipmentBonuses: EquipmentBonuses }) {
    
    return (
        <Card className="bg-secondary/30 h-full">
            <CardHeader>
                <CardTitle className="text-glow-primary text-xl">Atributos Detallados</CardTitle>
                <CardDescription>
                    Pasa el ratón sobre una estadística para más detalles.
                </CardDescription>
            </CardHeader>
            <TooltipProvider>
                <CardContent>
                    <ScrollArea className="h-96 pr-2">
                        <div className="space-y-4">
                            {/* Atributos Primarios */}
                            <div className="space-y-1">
                                <h3 className="font-bold text-lg text-primary border-b border-primary/50 pb-1 mb-2">Atributos Primarios</h3>
                                {atributosPrimarios.map(attr => (
                                    <div key={attr} className="flex justify-between items-center text-xs">
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <span className="capitalize font-semibold flex items-center gap-1 cursor-help">
                                                    {attributeIcons[attr]}
                                                    {attr} <HelpCircle className="size-3 text-muted-foreground" />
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
                                            <span className="font-bold text-base text-foreground">{(personaje.atributos[attr] || 0) + (equipmentBonuses[attr] || 0)}</span>
                                        </span>
                                    </div>
                                ))}
                            </div>

                            {/* Estadísticas Secundarias */}
                            <div className="space-y-1">
                                <h3 className="font-bold text-lg text-primary border-b border-primary/50 pb-1 mb-2">Estadísticas de Combate</h3>
                                <div className="flex justify-between text-xs">
                                    <Tooltip>
                                        <TooltipTrigger asChild><span className='font-semibold flex items-center gap-1 cursor-help'>Ataque Físico <HelpCircle className="size-3 text-muted-foreground" /></span></TooltipTrigger>
                                        <TooltipContent><p className="font-bold text-base">{descriptions.ataqueFisico.title}</p><p>{descriptions.ataqueFisico.description}</p></TooltipContent>
                                    </Tooltip>
                                    <span className="font-mono font-bold">{personaje.statsDerivadas.ataqueFisicoMin} - {personaje.statsDerivadas.ataqueFisicoMax}</span>
                                </div>
                                <div className="flex justify-between text-xs">
                                    <Tooltip>
                                        <TooltipTrigger asChild><span className='font-semibold flex items-center gap-1 cursor-help'>Ataque Mágico <HelpCircle className="size-3 text-muted-foreground" /></span></TooltipTrigger>
                                        <TooltipContent><p className="font-bold text-base">{descriptions.ataqueMagico.title}</p><p>{descriptions.ataqueMagico.description}</p></TooltipContent>
                                    </Tooltip>
                                    <span className="font-mono font-bold">{personaje.statsDerivadas.ataqueMagicoMin} - {personaje.statsDerivadas.ataqueMagicoMax}</span>
                                </div>
                                <div className="flex justify-between text-xs">
                                    <Tooltip>
                                        <TooltipTrigger asChild><span className='font-semibold flex items-center gap-1 cursor-help'>Defensa Física <HelpCircle className="size-3 text-muted-foreground" /></span></TooltipTrigger>
                                        <TooltipContent><p className="font-bold text-base">{descriptions.defensaFisica.title}</p><p>{descriptions.defensaFisica.description}</p></TooltipContent>
                                    </Tooltip>
                                    <span className="font-mono font-bold">{personaje.statsDerivadas.defensaFisica}</span>
                                </div>
                                <div className="flex justify-between text-xs">
                                    <Tooltip>
                                        <TooltipTrigger asChild><span className='font-semibold flex items-center gap-1 cursor-help'>Defensa Mágica <HelpCircle className="size-3 text-muted-foreground" /></span></TooltipTrigger>
                                        <TooltipContent><p className="font-bold text-base">{descriptions.defensaMagica.title}</p><p>{descriptions.defensaMagica.description}</p></TooltipContent>
                                    </Tooltip>
                                    <span className="font-mono font-bold">{personaje.statsDerivadas.defensaMagica}</span>
                                </div>
                                <Separator className="my-2" />
                                <div className="flex justify-between text-xs">
                                    <Tooltip>
                                        <TooltipTrigger asChild><span className='font-semibold flex items-center gap-1 cursor-help'>Precisión <HelpCircle className="size-3 text-muted-foreground" /></span></TooltipTrigger>
                                        <TooltipContent><p className="font-bold text-base">{descriptions.precision.title}</p><p>{descriptions.precision.description}</p></TooltipContent>
                                    </Tooltip>
                                    <span className="font-mono font-bold">{personaje.statsDerivadas.precision}%</span>
                                </div>
                                <div className="flex justify-between text-xs">
                                    <Tooltip>
                                        <TooltipTrigger asChild><span className='font-semibold flex items-center gap-1 cursor-help'>Evasión <HelpCircle className="size-3 text-muted-foreground" /></span></TooltipTrigger>
                                        <TooltipContent><p className="font-bold text-base">{descriptions.evasion.title}</p><p>{descriptions.evasion.description}</p></TooltipContent>
                                    </Tooltip>
                                    <span className="font-mono font-bold">{personaje.statsDerivadas.evasion}%</span>
                                </div>
                                <Separator className="my-2" />
                                <div className="flex justify-between text-xs">
                                    <Tooltip>
                                        <TooltipTrigger asChild><span className='font-semibold flex items-center gap-1 cursor-help'>Prob. Crítico <HelpCircle className="size-3 text-muted-foreground" /></span></TooltipTrigger>
                                        <TooltipContent><p className="font-bold text-base">{descriptions.probCritico.title}</p><p>{descriptions.probCritico.description}</p></TooltipContent>
                                    </Tooltip>
                                    <span className="font-mono font-bold">{personaje.statsDerivadas.probCritico}%</span>
                                </div>
                                <div className="flex justify-between text-xs">
                                    <Tooltip>
                                        <TooltipTrigger asChild><span className='font-semibold flex items-center gap-1 cursor-help'>Daño Crítico <HelpCircle className="size-3 text-muted-foreground" /></span></TooltipTrigger>
                                        <TooltipContent><p className="font-bold text-base">{descriptions.dañoCritico.title}</p><p>{descriptions.dañoCritico.description}</p></TooltipContent>
                                    </Tooltip>
                                    <span className="font-mono font-bold">{personaje.statsDerivadas.dañoCritico}%</span>
                                </div>
                                <div className="flex justify-between text-xs">
                                    <Tooltip>
                                        <TooltipTrigger asChild><span className='font-semibold flex items-center gap-1 cursor-help'>Vel. Ataque <HelpCircle className="size-3 text-muted-foreground" /></span></TooltipTrigger>
                                        <TooltipContent><p className="font-bold text-base">{descriptions.velocidadAtaque.title}</p><p>{descriptions.velocidadAtaque.description}</p></TooltipContent>
                                    </Tooltip>
                                    <span className="font-mono font-bold">{(personaje.statsDerivadas.velocidadAtaque || 1.0).toFixed(2)}</span>
                                </div>
                                <Separator className="my-2" />
                                <div className="flex justify-between text-xs">
                                    <Tooltip>
                                        <TooltipTrigger asChild><span className='font-semibold flex items-center gap-1 cursor-help'>Pasos <HelpCircle className="size-3 text-muted-foreground" /></span></TooltipTrigger>
                                        <TooltipContent><p className="font-bold text-base">{descriptions.pasos.title}</p><p>{descriptions.pasos.description}</p></TooltipContent>
                                    </Tooltip>
                                    <span className="font-mono font-bold">{personaje.statsDerivadas.pasos}</span>
                                </div>
                            </div>
                            
                            {/* Resistencias a Estados Alterados */}
                            <div className="space-y-1">
                                <h3 className="font-bold text-lg text-primary border-b border-primary/50 pb-1 mb-2">Resistencias</h3>
                                 <div className="flex justify-between text-xs">
                                    <Tooltip>
                                        <TooltipTrigger asChild><span className='font-semibold flex items-center gap-1 cursor-help'>Resistencia al Veneno <HelpCircle className="size-3 text-muted-foreground" /></span></TooltipTrigger>
                                        <TooltipContent><p className="font-bold text-base">{descriptions.resistenciaVeneno.title}</p><p>{descriptions.resistenciaVeneno.description}</p></TooltipContent>
                                    </Tooltip>
                                    <span className="font-mono font-bold">{personaje.statsDerivadas.resistenciaVeneno}%</span>
                                </div>
                                 <div className="flex justify-between text-xs">
                                    <Tooltip>
                                        <TooltipTrigger asChild><span className='font-semibold flex items-center gap-1 cursor-help'>Resistencia a Parálisis <HelpCircle className="size-3 text-muted-foreground" /></span></TooltipTrigger>
                                        <TooltipContent><p className="font-bold text-base">{descriptions.resistenciaParalisis.title}</p><p>{descriptions.resistenciaParalisis.description}</p></TooltipContent>
                                    </Tooltip>
                                    <span className="font-mono font-bold">{personaje.statsDerivadas.resistenciaParalisis}%</span>
                                </div>
                                 <div className="flex justify-between text-xs">
                                    <Tooltip>
                                        <TooltipTrigger asChild><span className='font-semibold flex items-center gap-1 cursor-help'>Resistencia a Petrificación <HelpCircle className="size-3 text-muted-foreground" /></span></TooltipTrigger>
                                        <TooltipContent><p className="font-bold text-base">{descriptions.resistenciaPetrificacion.title}</p><p>{descriptions.resistenciaPetrificacion.description}</p></TooltipContent>
                                    </Tooltip>
                                    <span className="font-mono font-bold">{personaje.statsDerivadas.resistenciaPetrificacion}%</span>
                                </div>
                                 <div className="flex justify-between text-xs">
                                    <Tooltip>
                                        <TooltipTrigger asChild><span className='font-semibold flex items-center gap-1 cursor-help'>Resistencia al Sangrado <HelpCircle className="size-3 text-muted-foreground" /></span></TooltipTrigger>
                                        <TooltipContent><p className="font-bold text-base">{descriptions.resistenciaSangrado.title}</p><p>{descriptions.resistenciaSangrado.description}</p></TooltipContent>
                                    </Tooltip>
                                    <span className="font-mono font-bold">{personaje.statsDerivadas.resistenciaSangrado}%</span>
                                </div>
                            </div>
                        </div>
                    </ScrollArea>
                </CardContent>
            </TooltipProvider>
        </Card>
    );
}
