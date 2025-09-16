

'use client';

import { useState } from 'react';
import type { Personaje } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Pencil, Shield, Save, Trophy, BarChart3 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import Image from 'next/image';
import { Separator } from './ui/separator';
import { Dialog, DialogTrigger } from './ui/dialog';
import { ImageGenerationDialog } from './image-dialog';
import Link from 'next/link';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { CharacterStatusModal } from './character-status-modal';

type CharacterSheetProps = {
    personaje: Personaje;
    onAttributeIncrease: (attr: keyof Personaje['atributos']) => void;
    onAvatarChange: (newUrl: string) => void;
    onBannerChange: (newUrl: string) => void;
    onNameChange: (newName: string) => void;
    onApodoChange: (newApodo: string) => void;
};


export function CharacterSheet({ personaje, onAttributeIncrease, onAvatarChange, onBannerChange, onNameChange, onApodoChange }: CharacterSheetProps) {
  const hpPercentage = (personaje.statsDerivadas.hpActual / personaje.statsDerivadas.hpMax) * 100;
  const energiaPercentage = (personaje.statsDerivadas.energiaActual / personaje.statsDerivadas.energiaMax) * 100;
  const manaPercentage = (personaje.statsDerivadas.manaActual / personaje.statsDerivadas.manaMax) * 100;
  const xpPercentage = (personaje.xp / personaje.xpSiguienteNivel) * 100;

  const [isAvatarDialogOpen, setIsAvatarDialogOpen] = useState(false);
  const [isBannerDialogOpen, setIsBannerDialogOpen] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [name, setName] = useState(personaje.nombre);

  const handleSaveName = () => {
    onNameChange(name);
    setIsEditingName(false);
  };


  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-3">
             <Card className="bg-black/30 backdrop-blur-sm border-white/10 overflow-hidden">
                <CardHeader className="p-0 relative h-48 group">
                    <Image
                        src={personaje.bannerUrl}
                        alt="Profile background"
                        fill
                        className="w-full h-full object-cover"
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
                        <div className="relative size-32 group/avatar -mb-10">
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
                        <div className="pb-4">
                            {isEditingName ? (
                                <div className="flex items-center gap-2">
                                    <Input
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="text-3xl font-bold"
                                    />
                                    <Button size="icon" onClick={handleSaveName} className='h-9 w-9'>
                                        <Save className='h-4 w-4'/>
                                    </Button>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <h2 className="text-3xl font-bold text-glow-primary">{personaje.nombre}</h2>
                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsEditingName(true)}>
                                        <Pencil className="size-4" />
                                    </Button>
                                </div>
                            )}
                             <p className="text-xl text-muted-foreground">"{personaje.apodo}"</p>
                             <p className="text-lg text-muted-foreground/80 mt-1">{personaje.clase}</p>
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="pt-16 p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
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
                            <div className="flex justify-between font-mono text-lg text-yellow-400">
                                <span>Energía</span>
                                <span>{personaje.statsDerivadas.energiaActual}/{personaje.statsDerivadas.energiaMax}</span>
                            </div>
                            <Progress value={energiaPercentage} className="h-4" />
                         </div>
                         <div>
                            <div className="flex justify-between font-mono text-lg text-blue-400">
                                <span>Maná</span>
                                <span>{personaje.statsDerivadas.manaActual}/{personaje.statsDerivadas.manaMax}</span>
                            </div>
                            <Progress value={manaPercentage} className="h-4" />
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
                     <div className='flex flex-col justify-end'>
                         <Dialog>
                            <DialogTrigger asChild>
                                 <Button className="w-full" variant='secondary'>
                                    <BarChart3 className="mr-2"/>
                                    Ver Atributos Detallados
                                </Button>
                            </DialogTrigger>
                            <CharacterStatusModal personaje={personaje} />
                        </Dialog>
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
                            <span className="font-semibold capitalize">{attr}</span>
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
                            <CardTitle>Equipamiento</CardTitle>
                             <CardContent className="pt-4">
                                <Link href="/equipment" passHref>
                                    <Button className="w-full" variant="outline">
                                        <Shield className="mr-2"/> Ver Círculo de Armamento
                                    </Button>
                                </Link>
                             </CardContent>
                        </div>
                         <div>
                            <CardTitle>Logros Notables</CardTitle>
                            <CardContent className="pt-4 px-0">
                                <ScrollArea className="h-48">
                                    <ul className="space-y-3 pr-4">
                                        {personaje.logros.length > 0 ? (
                                            personaje.logros.map((logro, index) => (
                                                <li key={index} className="flex items-center gap-3 bg-secondary/20 p-2 rounded-md">
                                                    <Trophy className="text-yellow-400 size-5 shrink-0" />
                                                    <span className="text-sm">{logro}</span>
                                                </li>
                                            ))
                                        ) : (
                                            <p className="text-sm text-muted-foreground text-center py-4">Tu crónica aún está por escribirse...</p>
                                        )}
                                    </ul>
                                </ScrollArea>
                            </CardContent>
                        </div>
                    </div>
                </CardContent>
             </Card>
        </div>
    </div>
  );
}

    