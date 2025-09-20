
'use client';

import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { BookHeart, ShoppingCart, HelpCircle, Map, UserCheck, Swords } from 'lucide-react';
import { Button } from './ui/button';

export function GameHub({ onOpenGuide }: { onOpenGuide: () => void }) {
    return (
        <div className="relative w-full">
            <div className="absolute top-0 right-0 -mt-12 flex gap-2">
                 <Link href="/training" passHref>
                    <Button variant="outline">
                        <Map className="mr-2" />
                        Mapa del Mundo (Sim)
                    </Button>
                </Link>
                <Button variant="outline" onClick={onOpenGuide}>
                    <HelpCircle className="mr-2" />
                    Guía de Inicio
                </Button>
            </div>

            <div className="text-center mb-12">
                <h1 className="text-5xl font-bold text-glow-primary tracking-wider">Hub de Aventura</h1>
                <p className="text-xl text-muted-foreground mt-2">Elige tu camino, forja tu leyenda.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {/* 
                <Link href="/training/class-builder" passHref>
                     <Card className="bg-black/30 backdrop-blur-sm border-white/10 hover:border-primary transition-all duration-300 transform hover:-translate-y-2 cursor-pointer h-full flex flex-col">
                        <CardHeader className="items-center text-center">
                            <UserCheck className="size-16 text-primary mb-4" />
                            <CardTitle className="text-3xl text-glow-primary">Banco de Clases</CardTitle>
                            <CardDescription className="text-base">
                                Prueba clases, asigna atributos y guarda tus builds.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow flex items-end justify-center">
                            <p className="text-center text-primary font-bold">Modo Simulación</p>
                        </CardContent>
                    </Card>
                </Link>
                */}

                 <Link href="/training/skill-academy" passHref>
                    <Card className="bg-black/30 backdrop-blur-sm border-white/10 hover:border-primary transition-all duration-300 transform hover:-translate-y-2 cursor-pointer h-full flex flex-col">
                        <CardHeader className="items-center text-center">
                            <Swords className="size-16 text-primary mb-4" />
                            <CardTitle className="text-3xl text-glow-primary">Academia de Habilidades</CardTitle>
                            <CardDescription className="text-base">
                                Aprende, mejora y equipa habilidades para tu clase.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow flex items-end justify-center">
                            <p className="text-center text-primary font-bold">Modo Simulación</p>
                        </CardContent>
                    </Card>
                </Link>

                <div className="h-full">
                     <Card className="bg-black/30 backdrop-blur-sm border-white/10 h-full flex flex-col opacity-50 cursor-not-allowed">
                        <CardHeader className="items-center text-center">
                            <ShoppingCart className="size-16 text-muted-foreground mb-4" />
                            <CardTitle className="text-3xl text-muted-foreground">Tienda (Real)</CardTitle>
                            <CardDescription className="text-base">
                                Comercia con Amarantha. Todas las transacciones son permanentes.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow flex items-end justify-center">
                             <p className="text-center text-muted-foreground font-bold">Próximamente...</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
