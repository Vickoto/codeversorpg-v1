
'use client';

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { ArrowLeft, MessageSquare, ShoppingCart, Footprints, ScrollText } from "lucide-react";

// Este será el nuevo Orquestador para el Mundo Espejo.
// Por ahora, solo contiene los marcadores de posición.

export default function WorldSimulationPage() {
    return (
        <div className="w-full max-w-screen-lg mx-auto p-4 md:p-6 space-y-6">
             <div className="flex justify-between items-center">
                <div className='flex items-center gap-4'>
                    <div className="size-10 bg-cyan-500/20 flex items-center justify-center rounded-lg border border-cyan-500">
                        <ScrollText className="size-6 text-cyan-400" />
                    </div>
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold text-glow-primary tracking-wider">Mundo Espejo</h1>
                        <p className="text-lg text-muted-foreground">Un universo de simulación para diálogos, misiones y economía.</p>
                    </div>
                </div>
                <Link href="/" passHref><Button variant="outline"><ArrowLeft className="mr-2"/> Volver a la Realidad</Button></Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-black/30 backdrop-blur-sm border-white/10">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><MessageSquare />Santuario de Diálogos</CardTitle>
                        <CardDescription>Prueba aquí el sistema de conversación con PNJ y las recompensas de misión.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <p className="text-center text-muted-foreground p-8">El telón aún no se ha levantado en este escenario.</p>
                    </CardContent>
                </Card>
                 <Card className="bg-black/30 backdrop-blur-sm border-white/10">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><ShoppingCart />Santuario de Mercaderes</CardTitle>
                        <CardDescription>Simula compras y ventas con los mercaderes del Codeverso.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <p className="text-center text-muted-foreground p-8">Los mercados aún están cerrados.</p>
                    </CardContent>
                </Card>
                 <Card className="bg-black/30 backdrop-blur-sm border-white/10 md:col-span-2">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Footprints />Pruebas de Movimiento</CardTitle>
                        <CardDescription>Espacio reservado para el futuro sistema de viaje por el mapa.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <p className="text-center text-muted-foreground p-8">El mapa del mundo aún está siendo dibujado.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
