
'use client';

import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Swords, BookHeart, Hammer, ShoppingCart, HelpCircle, Map, MessageSquare } from 'lucide-react';
import { Button } from './ui/button';

export function GameHub({ onOpenGuide }: { onOpenGuide: () => void }) {
    const MODO_MANTENIMIENTO_SIMULACION = true;

    return (
        <div className="relative w-full">
            <div className="absolute top-0 right-0 -mt-12 flex gap-2">
                 <Link href="/hub" passHref>
                    <Button variant="outline">
                        <Map className="mr-2" />
                        Mapa del Mundo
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
                {!MODO_MANTENIMIENTO_SIMULACION && (
                    <Link href="/training" passHref>
                        <Card className="bg-black/30 backdrop-blur-sm border-white/10 hover:border-primary transition-all duration-300 transform hover:-translate-y-2 cursor-pointer h-full flex flex-col">
                            <CardHeader className="items-center text-center">
                                <Swords className="size-16 text-primary mb-4" />
                                <CardTitle className="text-3xl">Prólogo (Simulación)</CardTitle>
                                <CardDescription className="text-base">
                                    Juega el capítulo del prólogo en un entorno seguro para probar la progresión.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow flex items-end justify-center">
                                <p className="text-center text-primary font-bold">Comenzar Simulación</p>
                            </CardContent>
                        </Card>
                    </Link>
                )}

                <div className="h-full">
                     <Card className="bg-black/30 backdrop-blur-sm border-white/10 h-full flex flex-col opacity-50 cursor-not-allowed">
                        <CardHeader className="items-center text-center">
                            <BookHeart className="size-16 text-muted-foreground mb-4" />
                            <CardTitle className="text-3xl text-muted-foreground">Modo Historia</CardTitle>
                            <CardDescription className="text-base">
                                Comienza tu verdadera aventura. El progreso se guardará permanentemente.
                            </CardDescription>
                        </CardHeader>
                         <CardContent className="flex-grow flex items-end justify-center">
                            <p className="text-center text-muted-foreground font-bold">Próximamente...</p>
                        </CardContent>
                    </Card>
                </div>

                 {!MODO_MANTENIMIENTO_SIMULACION && (
                    <Link href="/dialogue" passHref>
                        <Card className="bg-black/30 backdrop-blur-sm border-white/10 hover:border-accent transition-all duration-300 transform hover:-translate-y-2 cursor-pointer h-full flex flex-col">
                            <CardHeader className="items-center text-center">
                                <MessageSquare className="size-16 text-accent mb-4" />
                                <CardTitle className="text-3xl">Forja de Diálogos</CardTitle>
                                <CardDescription className="text-base">
                                    Entra a un entorno de prueba para visualizar y refinar el nuevo sistema de diálogos.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow flex items-end justify-center">
                                <p className="text-center text-accent font-bold">Probar Diálogos</p>
                            </CardContent>
                        </Card>
                    </Link>
                 )}
                
                {!MODO_MANTENIMIENTO_SIMULACION && (
                    <Link href="/training/crafting" passHref>
                        <Card className="bg-black/30 backdrop-blur-sm border-white/10 hover:border-primary transition-all duration-300 transform hover:-translate-y-2 cursor-pointer h-full flex flex-col">
                            <CardHeader className="items-center text-center">
                                <Hammer className="size-16 text-primary mb-4" />
                                <CardTitle className="text-3xl">Forja de Simulación</CardTitle>
                                <CardDescription className="text-base">
                                    Entrega objetos de misión y forja artefactos en un entorno de prueba seguro.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow flex items-end justify-center">
                                <p className="text-center text-primary font-bold">Probar Forja</p>
                            </CardContent>
                        </Card>
                    </Link>
                )}

                {!MODO_MANTENIMIENTO_SIMULACION && (
                    <Link href="/merchant-test" passHref>
                        <Card className="bg-black/30 backdrop-blur-sm border-white/10 hover:border-blue-400 transition-all duration-300 transform hover:-translate-y-2 cursor-pointer h-full flex flex-col">
                            <CardHeader className="items-center text-center">
                                <ShoppingCart className="size-16 text-blue-400 mb-4" />
                                <CardTitle className="text-3xl">Tienda (Simulación)</CardTitle>
                                <CardDescription className="text-base">
                                    Visita a Amarantha para comprar y vender en un entorno seguro y sin consecuencias.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow flex items-end justify-center">
                                <p className="text-center text-blue-400 font-bold">Visitar Tienda</p>
                            </CardContent>
                        </Card>
                    </Link>
                )}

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
