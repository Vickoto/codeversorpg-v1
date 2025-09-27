
'use client';

import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ShoppingCart } from "lucide-react";

export function MerchantSanctuary() {
    return (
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
    );
}
