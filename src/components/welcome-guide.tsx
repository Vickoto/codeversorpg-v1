
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { Shield, Backpack, UserCircle, ArrowRight, Info } from 'lucide-react';

type WelcomeGuideProps = {
  isOpen: boolean;
  onGuideComplete: () => void;
  onOpenChange: (open: boolean) => void;
};

export function WelcomeGuide({ isOpen, onGuideComplete, onOpenChange }: WelcomeGuideProps) {
  const handleClose = () => {
    onGuideComplete();
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl bg-black/50 backdrop-blur-sm border-white/10">
        <DialogHeader>
            <DialogTitle className="text-3xl text-glow-primary text-center">¡Bienvenido al Codeverso, Héroe!</DialogTitle>
            <DialogDescription className="text-lg text-center">
                Tu aventura para salvar este mundo digital comienza ahora.
            </DialogDescription>
        </DialogHeader>
        <Carousel className="w-full max-w-md mx-auto">
          <CarouselContent>
            {/* Slide 1: Welcome */}
            <CarouselItem>
              <div className="p-1">
                <div className="py-8">
                  <p className="text-muted-foreground text-center">
                    Esta guía te mostrará tus primeros pasos. Usa las flechas para navegar.
                  </p>
                </div>
              </div>
            </CarouselItem>

            {/* Slide 2: Claim Equipment */}
            <CarouselItem>
               <div className="p-1">
                <div className="text-center py-6 flex flex-col items-center gap-4">
                    <Shield className="size-16 text-primary"/>
                    <h3 className="text-2xl font-semibold">Reclama tu Primer Equipo</h3>
                    <p className="text-muted-foreground">
                        Ve a la sección de <strong className="text-primary">Equipamiento</strong> y busca el botón <strong className="text-primary">"Forjar Equipo de Novato"</strong>.
                    </p>
                    <Link href="/equipment" passHref>
                        <Button onClick={handleClose}>
                            Ir a Equipamiento <ArrowRight className="ml-2"/>
                        </Button>
                    </Link>
                </div>
              </div>
            </CarouselItem>

            {/* Slide 3: Claim Consumables */}
             <CarouselItem>
               <div className="p-1">
                <div className="text-center py-6 flex flex-col items-center gap-4">
                    <Backpack className="size-16 text-primary"/>
                    <h3 className="text-2xl font-semibold">Abastécete de Provisiones</h3>
                    <p className="text-muted-foreground">
                        Ve a tu <strong className="text-primary">Inventario</strong> y reclama tu <strong className="text-primary">"Paquete de Novato"</strong>.
                    </p>
                    <Link href="/inventory" passHref>
                        <Button onClick={handleClose}>
                           Ir a Inventario <ArrowRight className="ml-2"/>
                        </Button>
                    </Link>
                </div>
              </div>
            </CarouselItem>
            
             {/* Slide 4: Customize Profile */}
             <CarouselItem>
               <div className="p-1">
                <div className="text-center py-6 flex flex-col items-center gap-4">
                    <UserCircle className="size-16 text-primary"/>
                    <h3 className="text-2xl font-semibold">Forja tu Identidad</h3>
                    <p className="text-muted-foreground">
                       Pasa el ratón sobre tu avatar o banner en la <strong className="text-primary">Hoja de Personaje</strong> para editarlos.
                    </p>
                    <Link href="/character" passHref>
                        <Button onClick={handleClose}>
                           Ir a Hoja de Personaje <ArrowRight className="ml-2"/>
                        </Button>
                    </Link>
                </div>
              </div>
            </CarouselItem>

             {/* Slide 5: Final Tip */}
             <CarouselItem>
               <div className="p-1">
                <div className="text-center py-6 flex flex-col items-center gap-4">
                    <Info className="size-16 text-primary"/>
                    <h3 className="text-2xl font-semibold">¿Necesitas un Recordatorio?</h3>
                    <p className="text-muted-foreground">
                       En el Hub de Aventura, siempre encontrarás un botón de <strong className="text-primary">"Ver Guía de Inicio"</strong> para volver a consultar esta ayuda.
                    </p>
                </div>
              </div>
            </CarouselItem>

          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
        <DialogFooter className="mt-4">
            <Button variant="secondary" onClick={handleClose}>Cerrar Guía</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
