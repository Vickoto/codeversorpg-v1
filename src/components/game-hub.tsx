
'use client';

import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { BookHeart, ShoppingCart, HelpCircle, UserCheck, Swords, Star, Bot } from 'lucide-react';
import { Button } from './ui/button';

export function GameHub({ onOpenGuide }: { onOpenGuide: () => void }) {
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

                <Card className="bg-black/30 backdrop-blur-sm border-white/10 h-full flex flex-col opacity-50 cursor-not-allowed">
                    <CardHeader className="items-center text-center">
                        <Swords className="size-16 text-muted-foreground mb-4" />
                        <CardTitle className="text-3xl text-muted-foreground">Arena de Combate</CardTitle>
                        <CardDescription className="text-base">
                            Pon a prueba tus habilidades contra poderosos enemigos.
                        </CardDescription>
                    </CardHeader>
                     <CardContent className="flex-grow flex items-end justify-center">
                            <p className="text-center text-muted-foreground font-bold">Próximamente...</p>
                    </CardContent>
                </Card>
                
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
