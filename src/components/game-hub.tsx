
'use client';

import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Swords, BookHeart, MessageCircle, HelpCircle } from 'lucide-react';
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
                            <BookHeart className="size-16 text-primary mb-4" />
                            <CardTitle className="text-3xl">Modo Historia</CardTitle>
                            <CardDescription className="text-base">
                                Embárcate en una aventura épica para salvar el Codeverso.
                            </CardDescription>
                        </CardHeader>
                         <CardContent className="flex-grow flex items-end justify-center">
                            <p className="text-center text-primary font-bold">Comenzar Aventura</p>
                        </CardContent>
                    </Card>
                </Link>
                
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
            </div>
        </div>
    );
}
