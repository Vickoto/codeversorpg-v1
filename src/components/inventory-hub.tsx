
'use client';

import type { Personaje } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FlaskConical, Gem, KeyRound, HelpCircle, Inbox } from 'lucide-react';

type InventoryHubProps = {
    personaje: Personaje;
};

export function InventoryHub({ personaje }: InventoryHubProps) {
  return (
    <Card className="bg-black/30 backdrop-blur-sm border-white/10 w-full">
      <CardHeader>
        <CardTitle className="text-3xl text-glow-primary">Bolsa del Aventurero</CardTitle>
        <CardDescription>Tus posesiones, tesoros y herramientas.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="consumibles" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-secondary/30 mb-4">
            <TabsTrigger value="consumibles"><FlaskConical className="mr-2"/>Consumibles</TabsTrigger>
            <TabsTrigger value="materiales"><Gem className="mr-2"/>Materiales</TabsTrigger>
            <TabsTrigger value="objetosClave"><KeyRound className="mr-2"/>Objetos Clave</TabsTrigger>
            <TabsTrigger value="otro"><HelpCircle className="mr-2"/>?????</TabsTrigger>
          </TabsList>
          
          <TabsContent value="consumibles">
            <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-secondary rounded-lg">
                <Inbox className="size-16 text-muted-foreground" />
                <h3 className="mt-4 text-xl font-semibold">Bolsa de Consumibles Vacía</h3>
                <p className="mt-2 text-muted-foreground">Aquí aparecerán tus pociones, elixires y otros ítems de un solo uso.</p>
            </div>
          </TabsContent>

          <TabsContent value="materiales">
            <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-secondary rounded-lg">
                <Inbox className="size-16 text-muted-foreground" />
                <h3 className="mt-4 text-xl font-semibold">Bolsa de Materiales Vacía</h3>
                <p className="mt-2 text-muted-foreground">Aquí aparecerán los drops de monstruos, minerales y otros componentes de crafteo.</p>
            </div>
          </TabsContent>

          <TabsContent value="objetosClave">
             <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-secondary rounded-lg">
                <Inbox className="size-16 text-muted-foreground" />
                <h3 className="mt-4 text-xl font-semibold">Bolsa de Objetos Clave Vacía</h3>
                <p className="mt-2 text-muted-foreground">Aquí aparecerán las llaves, mapas y otros objetos cruciales para tus misiones.</p>
            </div>
          </TabsContent>

          <TabsContent value="otro">
             <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-secondary rounded-lg">
                <Inbox className="size-16 text-muted-foreground" />
                <h3 className="mt-4 text-xl font-semibold">Compartimento Misterioso Vacío</h3>
                <p className="mt-2 text-muted-foreground">El propósito de este espacio aún no ha sido revelado...</p>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
