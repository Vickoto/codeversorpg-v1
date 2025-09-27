
'use client';

import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Footprints } from "lucide-react";

export function MovementSanctuary() {
    return (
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
    );
}
