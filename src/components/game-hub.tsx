
'use client';

import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Swords, BookHeart, Lock, HelpCircle, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';

export function GameHub({ onOpenGuide }: { onOpenGuide: () => void }) {
    return (
        <div className="relative">
            <div className="absolute top-0 right-0">
                <Button variant="outline" onClick={onOpenGuide}>
                    <HelpCircle className="mr-2" />
                    Ver Guía de Inicio
                </Button>
            </div>

            <div className="text-center mb-12">
                <h1 className="text-5xl font-bold text-glow-primary tracking-wider">Hub de Aventura</h1>
                <p className="text-xl text-muted-foreground mt-2">Elige tu camino, forja tu leyenda.</p>
            </div>
            

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                <Link href="/training" passHref>
                     <Card className="bg-black/30 backdrop-blur-sm border-white/10 hover:border-primary transition-all duration-300 transform hover:-translate-y-2 cursor-pointer h-full flex flex-col">
                        <CardHeader className="items-center text-center">
                            <Swords className="size-16 text-primary mb-4" />
                            <CardTitle className="text-3xl">Arena de Combate</CardTitle>
                            <CardDescription className="text-base">
                                Pon a prueba tu poder y enfréntate a enemigos en la simulación.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow flex items-end justify-center">
                             <p className="text-center text-primary font-bold">Disponible</p>
                        </CardContent>
                    </Card>
                </Link>

                <Link href="/dialogue" passHref>
                     <Card className="bg-black/30 backdrop-blur-sm border-white/10 hover:border-primary transition-all duration-300 transform hover:-translate-y-2 cursor-pointer h-full flex flex-col">
                        <CardHeader className="items-center text-center">
                            <MessageCircle className="size-16 text-primary mb-4" />
                            <CardTitle className="text-3xl">Sala de Diálogos</CardTitle>
                            <CardDescription className="text-base">
                                Interactúa con los personajes y da forma a la historia del Codeverso.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow flex items-end justify-center">
                             <p className="text-center text-primary font-bold">En Desarrollo</p>
                        </CardContent>
                    </Card>
                </Link>
                
                <Card className="bg-black/50 backdrop-blur-sm border-white/10 relative overflow-hidden cursor-not-allowed h-full flex flex-col">
                    <div className="absolute inset-0 bg-black/40 z-10 flex flex-col items-center justify-center">
                        <Lock className="size-12 text-muted-foreground mb-4" />
                        <p className="text-xl font-bold text-muted-foreground">Próximamente</p>
                    </div>
                    <CardHeader className="items-center text-center filter blur-sm">
                        <BookHeart className="size-16 text-muted-foreground mb-4" />
                        <CardTitle className="text-3xl text-muted-foreground">Modo Historia</CardTitle>
                        <CardDescription className="text-base text-muted-foreground">
                            Embárcate en una aventura épica para salvar el Codeverso.
                        </CardDescription>
                    </CardHeader>
                     <CardContent className="flex-grow flex items-end justify-center filter blur-sm">
                        <p className="text-center text-muted-foreground font-bold">Bloqueado</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
