
'use client';

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowLeft, MessageSquare, ShoppingCart, Footprints, ScrollText } from "lucide-react";

// Este será el nuevo Orquestador para el Mundo Espejo.
// Ahora forjado con una estructura de acordeón para máxima organización.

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

             <Accordion type="multiple" defaultValue={['dialogue-sanctuary']} className="w-full space-y-4">
                <AccordionItem value="dialogue-sanctuary" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg px-4">
                    <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                        <div className="flex items-center gap-4">
                            <MessageSquare />
                            Santuario de Diálogos
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-4">
                        <p className="text-center text-muted-foreground p-8 border-2 border-dashed border-secondary rounded-lg">
                            El telón aún no se ha levantado en este escenario. Aquí probaremos el sistema de conversación con PNJ y las recompensas de misión.
                        </p>
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="merchant-sanctuary" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg px-4">
                    <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                        <div className="flex items-center gap-4">
                            <ShoppingCart />
                            Santuario de Mercaderes
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-4">
                        <p className="text-center text-muted-foreground p-8 border-2 border-dashed border-secondary rounded-lg">
                            Los mercados aún están cerrados. Aquí simularemos compras y ventas con los mercaderes del Codeverso.
                        </p>
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="movement-tests" className="bg-black/20 backdrop-blur-sm border-white/10 rounded-lg px-4">
                    <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                        <div className="flex items-center gap-4">
                            <Footprints />
                            Pruebas de Movimiento
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-4">
                        <p className="text-center text-muted-foreground p-8 border-2 border-dashed border-secondary rounded-lg">
                            El mapa del mundo aún está siendo dibujado. Este será el espacio para probar el sistema de viaje.
                        </p>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );
}
