
'use client';

import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { BookHeart, ShoppingCart, HelpCircle, UserCheck, Swords, Star, Bot, TestTube2, MessageSquare, ScrollText } from 'lucide-react';
import { Button } from './ui/button';

export function GameHub({ onOpenGuide }: { onOpenGuide: () => void }) {
    const simulationPortals = [
        {
            href: '/training/class-builder',
            icon: <UserCheck className="size-16 text-primary mb-4" />,
            title: 'Banco de Clases (Sim)',
            description: 'Accede al Maniquí del Héroe para probar las 5 clases base y sus builds.'
        },
        {
            href: '/training/skill-academy',
            icon: <Star className="size-16 text-primary mb-4" />,
            title: 'Academia de Habilidades (Sim)',
            description: 'Explora y mejora el árbol de habilidades completo de cada clase.'
        },
        {
            href: '/training/functionality-test',
            icon: <TestTube2 className="size-16 text-primary mb-4" />,
            title: 'Prueba de Funcionalidad',
            description: 'Un universo aislado para reconstruir y validar las mecánicas de combate.'
        },
    ];

    const worldSimulationPortals = [
        {
            href: '/training/world-simulation',
            icon: <ScrollText className="size-16 text-cyan-400 mb-4" />,
            title: 'Santuario de Pruebas de Mundo',
            description: 'Un entorno aislado para validar diálogos, misiones y mercaderes sin riesgo.'
        }
    ];

    return (
        <div className="relative w-full">
            <div className="absolute top-0 right-0 -mt-16 md:-mt-12 flex gap-2">
                <Button variant="outline" onClick={onOpenGuide}>
                    <HelpCircle className="mr-2" />
                    Guía
                </Button>
            </div>

            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-glow-primary tracking-wider">Hub de Aventura</h1>
                <p className="text-lg md:text-xl text-muted-foreground mt-2">Elige tu camino, forja tu leyenda.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                
                {simulationPortals.map(portal => (
                    <Card key={portal.href} className="bg-black/30 backdrop-blur-sm border-white/10 h-full flex flex-col hover:border-primary transform hover:-translate-y-1 transition-all">
                        <CardHeader className="items-center text-center">
                            {portal.icon}
                            <CardTitle className="text-3xl">{portal.title}</CardTitle>
                            <CardDescription className="text-base min-h-[48px]">
                                {portal.description}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow flex items-end justify-center">
                            <Link href={portal.href} passHref className='w-full'>
                                <Button className="w-full">
                                    <Bot className="mr-2" />
                                    Entrar a Simulación
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                ))}
                 {worldSimulationPortals.map(portal => (
                    <Card key={portal.href} className="bg-black/30 backdrop-blur-sm border-cyan-400/50 h-full flex flex-col hover:border-cyan-400 transform hover:-translate-y-1 transition-all">
                        <CardHeader className="items-center text-center">
                            {portal.icon}
                            <CardTitle className="text-3xl text-cyan-300">{portal.title}</CardTitle>
                            <CardDescription className="text-base min-h-[48px]">
                                {portal.description}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow flex items-end justify-center">
                            <Link href={portal.href} passHref className='w-full'>
                                <Button className="w-full" variant="secondary">
                                    <Bot className="mr-2" />
                                    Entrar a Simulación
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                ))}

                <Card className="bg-black/30 backdrop-blur-sm border-white/10 h-full flex flex-col opacity-50 cursor-not-allowed">
                    <CardHeader className="items-center text-center">
                        <BookHeart className="size-16 text-muted-foreground mb-4" />
                        <CardTitle className="text-3xl text-muted-foreground">Gremio de Misiones</CardTitle>
                        <CardDescription className="text-base">
                            Acepta contratos, gana reputación y forja tu leyenda.
                        </CardDescription>
                    </CardHeader>
                     <CardContent className="flex-grow flex items-end justify-center">
                            <p className="text-center text-muted-foreground font-bold">Próximamente...</p>
                    </CardContent>
                </Card>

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
    );
}
