
'use client';

import { useState } from 'react';
import type { Personaje } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Pencil } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import Image from 'next/image';
import { Separator } from './ui/separator';
import { Dialog, DialogTrigger } from './ui/dialog';
import { ImageGenerationDialog } from './image-dialog';

type CharacterSheetProps = {
    personaje: Personaje;
    onAttributeIncrease: (attr: keyof Personaje['atributos']) => void;
    onAvatarChange: (newUrl: string) => void;
    onBannerChange: (newUrl: string) => void;
};


export function CharacterSheet({ personaje, onAttributeIncrease, onAvatarChange, onBannerChange }: CharacterSheetProps) {
  const hpPercentage = (personaje.statsDerivadas.hpActual / personaje.statsDerivadas.hpMax) * 100;
  const ppPercentage = (personaje.statsDerivadas.ppActual / personaje.statsDerivadas.ppMax) * 100;
  const xpPercentage = (personaje.xp / personaje.xpSiguienteNivel) * 100;

  const [isAvatarDialogOpen, setIsAvatarDialogOpen] = useState(false);
  const [isBannerDialogOpen, setIsBannerDialogOpen] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-3">
             <Card className="bg-black/30 backdrop-blur-sm border-white/10 overflow-hidden">
                <CardHeader className="p-0 relative h-48 group">
                    <Image
                        src={personaje.bannerUrl}
                        alt="Profile background"
                        width={1000}
                        height={400}
                        className="w-full h-full object-contain"
                        data-ai-hint="fantasy landscape"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <Dialog open={isBannerDialogOpen} onOpenChange={setIsBannerDialogOpen}>
                        <DialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 hover:bg-black/80">
                                <Pencil />
                            </Button>
                        </DialogTrigger>
                        <ImageGenerationDialog fileName="banner.png" title="Cambiar Banner" onImageReady={(url) => { onBannerChange(url); setIsBannerDialogOpen(false); }} />
                    </Dialog>

                    <div className="absolute bottom-0 left-6 flex items-end gap-4">
                        <div className="relative size-32 group/avatar -mb-12">
                             <Image
                                src={personaje.avatarUrl}
                                alt={personaje.nombre}
                                fill
                                className="rounded-lg border-4 border-background object-cover"
                                data-ai-hint={personaje.imageHint}
                            />
                            <Dialog open={isAvatarDialogOpen} onOpenChange={setIsAvatarDialogOpen}>
                                <DialogTrigger asChild>
                                    <div className="absolute inset-0 bg-black/50 rounded-md flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 transition-opacity cursor-pointer">
                                        <Pencil className="text-white" />
                                    </div>
                                </DialogTrigger>
                                <ImageGenerationDialog fileName="avatar.png" title="Cambiar Avatar" onImageReady={(url) => { onAvatarChange(url); setIsAvatarDialogOpen(false); }} />
                            </Dialog>
                        </div>
                        <div className="pb-2">
                             <h2 className="text-3xl font-bold text-glow-primary">{personaje.nombre}</h2>
                             <p className="text-xl text-muted-foreground">{personaje.clase}</p>
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="pt-20 p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Columna 1: Stats y Barras */}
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
                    
                    {/* Columna 2: Experiencia */}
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
                     {/* Columna 3: Placeholder o Stats secundarios */}
                     <div></div>

                </CardContent>
                <Separator />
                <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                    {/* Columna de Atributos */}
                    <div className="space-y-3">
                         <CardTitle>Atributos Primarios</CardTitle>
                         <CardDescription>Puntos para Asignar: {personaje.puntosDisponibles}</CardDescription>
                         {(Object.keys(personaje.atributos) as Array<keyof typeof personaje.atributos>).map((attr) => (
                            <div key={attr} className="flex items-center justify-between p-2 rounded-md bg-secondary/30">
                            <span className="font-semibold">{attr.toUpperCase()}</span>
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
