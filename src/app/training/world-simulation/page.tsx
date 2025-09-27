
'use client';

import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { Accordion } from "@/components/ui/accordion";
import { ArrowLeft, ScrollText } from "lucide-react";
import { DialogueSanctuary } from "@/components/world-simulation/dialogue-sanctuary";
import { MerchantSanctuary } from "@/components/world-simulation/merchant-sanctuary";
import { MovementSanctuary } from "@/components/world-simulation/movement-sanctuary";

// Este es el nuevo Orquestador para el Mundo Espejo.
// Ahora invoca componentes especializados para cada santuario de pruebas.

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
                        <p className="text-lg text-muted-foreground">Universo de simulación para diálogos, misiones y economía.</p>
                    </div>
                </div>
                <Link href="/" passHref><Button variant="outline"><ArrowLeft className="mr-2"/> Volver a la Realidad</Button></Link>
            </div>

             <Accordion type="multiple" defaultValue={['dialogue-sanctuary']} className="w-full space-y-4">
                <DialogueSanctuary />
                <MerchantSanctuary />
                <MovementSanctuary />
            </Accordion>
        </div>
    );
}
