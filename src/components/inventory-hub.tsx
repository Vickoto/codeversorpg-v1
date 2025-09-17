

'use client';

import type { Personaje, EquipmentItem, InventoryItem } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FlaskConical, Gem, KeyRound, Inbox, Package, Gift, Coins } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

type InventoryHubProps = {
    personaje: Personaje;
    onDropNovicePack: () => void;
    onUseItem: (itemId: string) => void;
};

const EquipmentListItem = ({ item }: { item: EquipmentItem }) => (
    <div className="flex justify-between items-center p-2 rounded-md bg-secondary/20 hover:bg-secondary/40">
        <div className="flex-grow">
            <p className="font-semibold">{item.nombre}</p>
        </div>
        <div className="flex gap-1 flex-wrap justify-end">
            {Object.entries(item.stats).map(([stat, value]) => (
                <Badge key={stat} variant="secondary" className="text-xs">{stat}: {value}</Badge>
            ))}
        </div>
    </div>
);

const ConsumableListItem = ({ item, onUseItem }: { item: InventoryItem, onUseItem: (itemId: string) => void }) => (
    <div className="flex justify-between items-center p-2 rounded-md bg-secondary/20">
        <div>
            <p className="font-semibold">{item.nombre} (x{item.cantidad})</p>
            <p className="text-xs text-muted-foreground">{item.descripcion}</p>
        </div>
        <Button size="sm" onClick={() => onUseItem(item.id)}>Usar</Button>
    </div>
);


export function InventoryHub({ personaje, onDropNovicePack, onUseItem }: InventoryHubProps) {
  return (
    <Card className="bg-black/30 backdrop-blur-sm border-white/10 w-full">
      <CardHeader>
        <div className="flex flex-col md:flex-row justify-between items-start gap-4">
            <div>
                <CardTitle className="text-3xl text-glow-primary">Bolsa del Aventurero</CardTitle>
                <CardDescription>Tus posesiones, tesoros y herramientas.</CardDescription>
            </div>
            <div className='flex flex-col sm:flex-row gap-2 w-full md:w-auto'>
                <div className="flex items-center gap-2 justify-center p-2 rounded-md bg-secondary/30">
                    <Coins className="text-yellow-400"/>
                    <span className="text-lg font-bold">{personaje.codex}</span>
                    <span className="text-sm text-muted-foreground">Codex</span>
                </div>
                {!personaje.haRecibidoPaqueteNovato && (
                    <Button onClick={onDropNovicePack} className="w-full">
                        <Gift className="mr-2"/>
                        Reclamar Paquete de Novato
                    </Button>
                )}
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="consumibles" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-secondary/30 mb-4">
            <TabsTrigger value="consumibles"><FlaskConical className="mr-2"/>Consumibles</TabsTrigger>
            <TabsTrigger value="materiales"><Gem className="mr-2"/>Materiales</TabsTrigger>
            <TabsTrigger value="objetosClave"><KeyRound className="mr-2"/>Objetos Clave</TabsTrigger>
            <TabsTrigger value="excedentes"><Package className="mr-2"/>Excedentes</TabsTrigger>
          </TabsList>
          
          <TabsContent value="consumibles">
            {personaje.inventario.consumibles.length > 0 ? (
                <ScrollArea className="h-[40vh] p-4 border-2 border-dashed border-secondary rounded-lg">
                    <div className="space-y-2">
                        {personaje.inventario.consumibles.map(item => (
                             <ConsumableListItem key={item.id} item={item} onUseItem={onUseItem} />
                        ))}
                    </div>
                </ScrollArea>
            ) : (
                <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-secondary rounded-lg">
                    <Inbox className="size-16 text-muted-foreground" />
                    <h3 className="mt-4 text-xl font-semibold">Bolsa de Consumibles Vacía</h3>
                    <p className="mt-2 text-muted-foreground">Aquí aparecerán tus pociones, elixires y otros ítems de un solo uso.</p>
                </div>
            )}
          </TabsContent>

          <TabsContent value="materiales">
             {personaje.inventario.materiales.length > 0 ? (
                <ScrollArea className="h-[40vh] p-4 border-2 border-dashed border-secondary rounded-lg">
                    <div className="space-y-2">
                        {personaje.inventario.materiales.map(item => (
                             <div key={item.id} className="flex justify-between items-center p-2 rounded-md bg-secondary/20">
                                <div>
                                    <p className="font-semibold">{item.nombre} (x{item.cantidad})</p>
                                    <p className="text-xs text-muted-foreground">{item.descripcion}</p>
                                </div>
                             </div>
                        ))}
                    </div>
                </ScrollArea>
            ) : (
                <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-secondary rounded-lg">
                    <Inbox className="size-16 text-muted-foreground" />
                    <h3 className="mt-4 text-xl font-semibold">Bolsa de Materiales Vacía</h3>
                    <p className="mt-2 text-muted-foreground">Aquí aparecerán los drops de monstruos, minerales y otros componentes de crafteo.</p>
                </div>
            )}
          </TabsContent>

          <TabsContent value="objetosClave">
             <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-secondary rounded-lg">
                <Inbox className="size-16 text-muted-foreground" />
                <h3 className="mt-4 text-xl font-semibold">Bolsa de Objetos Clave Vacía</h3>
                <p className="mt-2 text-muted-foreground">Aquí aparecerán las llaves, mapas y otros objetos cruciales para tus misiones.</p>
            </div>
          </TabsContent>

          <TabsContent value="excedentes">
             {personaje.inventario.otro.length > 0 ? (
                <ScrollArea className="h-[40vh] p-4 border-2 border-dashed border-secondary rounded-lg">
                    <div className="space-y-2">
                        {personaje.inventario.otro.map(item => <EquipmentListItem key={item.id + Math.random()} item={item} />)}
                    </div>
                </ScrollArea>
             ) : (
                <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-secondary rounded-lg">
                    <Inbox className="size-16 text-muted-foreground" />
                    <h3 className="mt-4 text-xl font-semibold">Búnker de Excedentes Vacío</h3>
                    <p className="mt-2 text-muted-foreground">Aquí se guardará el equipo repetido que consigas en tus aventuras.</p>
                </div>
             )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
