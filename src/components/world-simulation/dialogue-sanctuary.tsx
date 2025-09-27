
'use client';

import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { MessageSquare } from "lucide-react";

export function DialogueSanctuary() {
    return (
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
    );
}
