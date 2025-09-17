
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
};

export function WelcomeGuide({ isOpen, onGuideComplete }: WelcomeGuideProps) {
  const handleClose = () => {
    onGuideComplete();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-xl bg-black/50 backdrop-blur-sm border-white/10">
        <Carousel className="w-full">
          <CarouselContent>
            {/* Slide 1: Welcome */}
            <CarouselItem>
              <div className="p-1 text-center">
                <DialogHeader>
                  <DialogTitle className="text-3xl text-glow-primary">¡Bienvenido al Codeverso, Héroe!</DialogTitle>
                  <DialogDescription className="text-lg text-center">
                    Has sido invocado. Tu aventura para salvar este mundo digital comienza ahora.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-8">
                  <p className="text-base text-muted-foreground text-center">
                    Esta guía te mostrará tus primeros pasos. Usa las flechas para navegar.
                  </p>
                </div>
              </div>
            </CarouselItem>

            {/* Slide 2: Claim Equipment */}
            <CarouselItem>
               <div className="p-1 text-center">
                <DialogHeader>
                  <DialogTitle className="text-2xl">Reclama tu Primer Equipo</DialogTitle>
                  <DialogDescription className="text-center">
                    Todo héroe necesita protección. Tu primer set de armadura te espera.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-6 flex flex-col items-center gap-4">
                    <Shield className="size-16 text-primary"/>
                    <p className="text-muted-foreground text-center">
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
               <div className="p-1 text-center">
                <DialogHeader>
                  <DialogTitle className="text-2xl">Abastécete de Provisiones</DialogTitle>
                  <DialogDescription className="text-center">
                    Pociones y materiales que te ayudarán en tus primeras batallas.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-6 flex flex-col items-center gap-4">
                    <Backpack className="size-16 text-primary"/>
                    <p className="text-muted-foreground text-center">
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
               <div className="p-1 text-center">
                <DialogHeader>
                  <DialogTitle className="text-2xl">Forja tu Identidad</DialogTitle>
                  <DialogDescription className="text-center">
                    Haz tuyo a este héroe. Cambia tu avatar y banner.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-6 flex flex-col items-center gap-4">
                    <UserCircle className="size-16 text-primary"/>
                    <p className="text-muted-foreground text-center">
                       Pasa el ratón sobre tu avatar o banner en la <strong className="text-primary">Hoja de Personaje</strong> para ver el ícono de edición.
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
               <div className="p-1 text-center">
                <DialogHeader>
                  <DialogTitle className="text-2xl">¿Necesitas un Recordatorio?</DialogTitle>
                  <DialogDescription className="text-center">
                    El camino del héroe es complejo y el olvido es un enemigo silencioso.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-6 flex flex-col items-center gap-4">
                    <Info className="size-16 text-primary"/>
                    <p className="text-muted-foreground text-center">
                       Si alguna vez olvidas estos pasos, no te preocupes. En el Hub de Aventura, siempre encontrarás un botón de <strong className="text-primary">"Ver Guía de Inicio"</strong> para volver a consultar esta ayuda.
                    </p>
                </div>
              </div>
            </CarouselItem>

          </CarouselContent>
          <CarouselPrevious className="-left-4" />
          <CarouselNext className="-right-4" />
        </Carousel>
        <DialogFooter className="mt-4">
            <Button variant="secondary" onClick={handleClose}>Cerrar Guía</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
