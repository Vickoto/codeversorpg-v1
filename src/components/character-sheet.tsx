
'use client';

import type { Player, Personaje } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Star } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import Image from 'next/image';
import { Separator } from './ui/separator';

type CharacterSheetProps = {
    personaje: Personaje;
    onAttributeIncrease: (attr: keyof Personaje['atributos']) => void;
};


export function CharacterSheet({ personaje, onAttributeIncrease }: CharacterSheetProps) {
  const hpPercentage = (personaje.statsDerivadas.hpActual / personaje.statsDerivadas.hpMax) * 100;
  const ppPercentage = (personaje.statsDerivadas.ppActual / personaje.statsDerivadas.ppMax) * 100;
  const xpPercentage = (personaje.xp / personaje.xpSiguienteNivel) * 100;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-3">
             <Card className="bg-black/30 backdrop-blur-sm border-white/10">
                <CardContent className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Columna 1: Avatar e Info Básica */}
                    <div className="flex flex-col items-center md:items-start space-y-4">
                         <Image
                            src={personaje.avatarUrl}
                            alt={personaje.nombre}
                            width={128}
                            height={128}
                            className="rounded-lg border-4 border-primary"
                         />
                         <div className="text-center md:text-left">
                            <h2 className="text-3xl font-bold text-glow-primary">{personaje.nombre}</h2>
                            <p className="text-xl text-muted-foreground">{personaje.clase}</p>
                         </div>
                    </div>

                    {/* Columna 2: Stats y Barras */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-baseline">
                            <span className="text-lg font-bold">Nivel</span>
                            <span className="text-4xl font-bold text-primary">{personaje.nivel}</span>
                        </div>
                        <Separator />
                         <div>
                            <div className="flex justify-between font-mono text-lg">
                                <span>HP</span>
                                <span>{personaje.statsDerivadas.hpActual}/{personaje.statsDerivadas.hpMax}</span>
                            </div>
                            <Progress value={hpPercentage} className="h-4" />
                         </div>
                         <div>
                            <div className="flex justify-between font-mono text-lg">
                                <span>PP</span>
                                <span>{personaje.statsDerivadas.ppActual}/{personaje.statsDerivadas.ppMax}</span>
                            </div>
                            <Progress value={ppPercentage} className="h-4" />
                         </div>
                    </div>
                    
                    {/* Columna 3: Experiencia */}
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between items-baseline">
                                <span className="font-semibold text-muted-foreground">XP Actual</span>
                                <span className="font-mono text-lg">{personaje.xp}</span>
                            </div>
                            <div className="flex justify-between items-baseline">
                                <span className="font-semibold text-muted-foreground">Siguiente Nivel</span>
                                <span className="font-mono text-lg">{personaje.xpSiguienteNivel}</span>
                            </div>
                        </div>
                        <Progress value={xpPercentage} className="h-2" />
                    </div>

                </CardContent>
                <Separator />
                <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                    {/* Columna de Atributos */}
                    <div className="space-y-3">
                         <CardTitle>Atributos Primarios</CardTitle>
                         <CardDescription>Puntos para Asignar: {personaje.puntosDisponibles}</CardDescription>
                         {(Object.keys(personaje.atributos) as Array<keyof typeof personaje.atributos>).map((attr) => (
                            <div key={attr} className="flex items-center justify-between p-2 rounded-md bg-secondary/30">
                            <span className="font-semibold">{attr}</span>
                            <div className="flex items-center gap-4">
                                <span className="text-primary font-bold text-lg w-8 text-center">{personaje.atributos[attr]}</span>
                                <Button 
                                size="icon" 
                                className="size-7" 
                                disabled={personaje.puntosDisponibles === 0}
                                onClick={() => onAttributeIncrease(attr)}
                                >
                                <PlusCircle className="size-4" />
                                </Button>
                            </div>
                            </div>
                        ))}
                    </div>

                    {/* Columna de Stats Derivadas y Equipo */}
                    <div className="space-y-6">
                        <div>
                             <CardTitle>Estadísticas Derivadas</CardTitle>
                             <CardContent className="space-y-3 text-sm pt-4">
                                <div className="flex justify-between"><span>Daño de Ataque:</span> <span className="font-mono">{personaje.statsDerivadas.dañoMin} - {personaje.statsDerivadas.dañoMax}</span></div>
                                <div className="flex justify-between"><span>Prob. de Crítico:</span> <span className="font-mono">{personaje.statsDerivadas.probCritico}%</span></div>
                             </CardContent>
                        </div>
                        <div>
                            <CardTitle>Equipo Equipado</CardTitle>
                             <CardContent className="space-y-3 pt-4">
                                <TooltipProvider>
                                    {Object.entries(personaje.equipo).map(([slot, item]) => (
                                        <Tooltip key={slot}>
                                        <TooltipTrigger asChild>
                                            <div className="flex items-center justify-between p-2 rounded-md bg-secondary/30 cursor-pointer">
                                            <span className="capitalize font-semibold">{slot}:</span>
                                            <span className="text-primary">{item.nombre}</span>
                                            </div>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p className="font-bold">{item.nombre}</p>
                                            {Object.entries(item.stats).map(([stat, value]) => (
                                            <p key={stat}>{stat}: {value}</p>
                                            ))}
                                        </TooltipContent>
                                        </Tooltip>
                                    ))}
                                    </TooltipProvider>
                             </CardContent>
                        </div>
                    </div>
                </CardContent>
             </Card>
        </div>
    </div>
  );
}
