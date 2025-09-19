

'use client';

import type { Personaje, EquipmentItem, InventoryItem } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FlaskConical, Gem, KeyRound, Inbox, Package, Gift, Coins, ArrowLeft, AlertTriangle, Trash2, BookUp, ShieldCheck, BookHeart, Swords, Sparkles } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PlayerStatusCard } from './player-status-card';

const isValidEquipmentItem = (item: any): item is EquipmentItem => {
    return item && typeof item === 'object' && 'id' in item && 'stats' in item && typeof item.stats === 'object';
}

const EquipmentListItem = ({ item, isEquipped }: { item: EquipmentItem; isEquipped?: boolean; }) => {
    if (!isValidEquipmentItem(item)) {
        return (
            <div className="flex justify-between items-center p-2 rounded-md bg-destructive/20 text-destructive-foreground">
                <div className="flex items-center gap-2">
                    <AlertTriangle className="size-4" />
                    <span>Dato de ítem corrupto</span>
                </div>
            </div>
        );
    }

    return (
        <div className="flex justify-between items-center p-2 rounded-md bg-secondary/20 hover:bg-secondary/40">
            <div className="flex-grow">
                <p className="font-semibold">{item.nombre}</p>
            </div>
            <div className="flex gap-2 items-center">
                <div className="flex gap-1 flex-wrap justify-end">
                    {Object.entries(item.stats).map(([stat, value]) => (
                        <Badge key={stat} variant="secondary" className="text-xs">{stat}: {value}</Badge>
                    ))}
                </div>
                 {isEquipped && (
                    <Button variant="outline" size="sm" disabled>
                        <ShieldCheck className="mr-2 h-4 w-4"/>Equipado
                    </Button>
                )}
            </div>
        </div>
    );
};


const ConsumableListItem = ({ item, onUse, canUse }: { item: InventoryItem; onUse: () => void; canUse: boolean; }) => (
    <div className="flex justify-between items-center p-2 rounded-md bg-secondary/20">
        <div>
            <p className="font-semibold">{item.nombre} (x{item.cantidad})</p>
            <p className="text-xs text-muted-foreground">{item.descripcion}</p>
        </div>
        <Button size="sm" onClick={onUse} disabled={!canUse}>
            <Sparkles className='mr-2' />
            Usar
        </Button>
    </div>
);


export function InventoryHub({ 
    personaje, 
    onDropNovicePack, 
    onUseItem,
    isTrainingMode = false 
}: { 
    personaje: Personaje, 
    onDropNovicePack?: () => void, 
    onUseItem?: (item: InventoryItem) => void,
    isTrainingMode?: boolean 
}) {
    const router = useRouter();

    const groupedBunkerItems = personaje.inventario.otro.reduce((acc, item) => {
        if (!isValidEquipmentItem(item)) return acc;
        if (!acc[item.id]) {
            acc[item.id] = { ...item, cantidad: 0 };
        }
        acc[item.id].cantidad! += 1;
        return acc;
    }, {} as Record<string, EquipmentItem>);
    
    const allPlayerCodex = [
        ...personaje.inventario.equipamiento.filter(i => i.type === 'codex'),
        ...(personaje.equipo.codex ? [personaje.equipo.codex] : [])
    ];
    const uniqueCodex = Array.from(new Map(allPlayerCodex.map(item => [item.id, item])).values());

    const otherEquipment = personaje.inventario.equipamiento.filter(i => i.type !== 'codex');

  return (
    <Card className="bg-black/30 backdrop-blur-sm border-white/10 w-full flex-grow flex flex-col">
      <CardHeader>
        <div className="flex flex-col md:flex-row justify-between items-start gap-4">
            <div>
                <CardTitle className="text-3xl text-glow-primary">Bolsa del Aventurero</CardTitle>
                <CardDescription>Tus posesiones, tesoros y herramientas.</CardDescription>
            </div>
            <div className='flex flex-col sm:flex-row gap-2 w-full md:w-auto'>
                 {isTrainingMode ? (
                    <Button variant="outline" className="w-full" onClick={() => router.back()}>
                        <Swords className="mr-2" />
                        <span className="md:hidden">Volver</span>
                        <span className="hidden md:inline">Volver a la Aventura</span>
                    </Button>
                 ) : (
                    <Link href="/hub" passHref>
                        <Button variant="outline" className="w-full">
                            <ArrowLeft className="mr-2" />
                            Volver al Hub
                        </Button>
                    </Link>
                 )}
                <div className="flex items-center gap-2 justify-center p-2 rounded-md bg-secondary/30">
                    <Coins className="text-yellow-400"/>
                    <span className="text-lg font-bold">{personaje.codex}</span>
                    <span className="text-sm text-muted-foreground">Codex</span>
                </div>
                {onDropNovicePack && !personaje.haRecibidoPaqueteNovato && !isTrainingMode && (
                    <Button onClick={onDropNovicePack} className="w-full">
                        <Gift className="mr-2"/>
                        Reclamar Paquete de Novato
                    </Button>
                )}
            </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col min-h-0">
        <PlayerStatusCard personaje={personaje} />
        <Tabs defaultValue="consumibles" className="w-full flex-grow flex flex-col">
          <TabsList className="grid w-full grid-cols-6 bg-secondary/30 mb-4">
            <TabsTrigger value="consumibles"><FlaskConical className="md:mr-2"/><span className="hidden md:inline">Consumibles</span></TabsTrigger>
            <TabsTrigger value="materiales"><Gem className="md:mr-2"/><span className="hidden md:inline">Materiales</span></TabsTrigger>
            <TabsTrigger value="objetosClave"><KeyRound className="md:mr-2"/><span className="hidden md:inline">Clave</span></TabsTrigger>
            <TabsTrigger value="almas"><BookHeart className="md:mr-2"/><span className="hidden md:inline">Almas</span></TabsTrigger>
            <TabsTrigger value="equipamiento"><Package className="md:mr-2"/><span className="hidden md:inline">Equipo</span></TabsTrigger>
            <TabsTrigger value="excedentes"><Inbox className="md:mr-2"/><span className="hidden md:inline">Excedentes</span></TabsTrigger>
          </TabsList>
          
          <TabsContent value="consumibles" className="flex-grow min-h-0">
            {personaje.inventario.consumibles.length > 0 ? (
                <ScrollArea className="h-full p-4 border-2 border-dashed border-secondary rounded-lg">
                    <div className="space-y-2">
                        {personaje.inventario.consumibles.map(item => {
                            const canUse = onUseItem ? personaje.statsDerivadas.hpActual < personaje.statsDerivadas.hpMax : false;
                            return (
                                <ConsumableListItem 
                                    key={item.id} 
                                    item={item}
                                    onUse={() => onUseItem?.(item)}
                                    canUse={canUse}
                                />
                            )
                        })}
                    </div>
                </ScrollArea>
            ) : (
                <div className="flex h-full flex-col items-center justify-center text-center p-8 border-2 border-dashed border-secondary rounded-lg">
                    <FlaskConical className="size-16 text-muted-foreground" />
                    <h3 className="mt-4 text-xl font-semibold">Bolsa de Consumibles Vacía</h3>
                    <p className="mt-2 text-muted-foreground">Aquí aparecerán tus pociones, elixires y otros ítems de un solo uso.</p>
                </div>
            )}
          </TabsContent>

          <TabsContent value="materiales" className="flex-grow min-h-0">
             {personaje.inventario.materiales.length > 0 ? (
                <ScrollArea className="h-full p-4 border-2 border-dashed border-secondary rounded-lg">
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
                <div className="flex h-full flex-col items-center justify-center text-center p-8 border-2 border-dashed border-secondary rounded-lg">
                    <Gem className="size-16 text-muted-foreground" />
                    <h3 className="mt-4 text-xl font-semibold">Bolsa de Materiales Vacía</h3>
                    <p className="mt-2 text-muted-foreground">Aquí aparecerán los drops de monstruos, minerales y otros componentes de crafteo.</p>
                </div>
            )}
          </TabsContent>
          
          <TabsContent value="objetosClave" className="flex-grow min-h-0">
            {personaje.inventario.objetosClave.length > 0 ? (
                <ScrollArea className="h-full p-4 border-2 border-dashed border-secondary rounded-lg">
                    <div className="space-y-2">
                        {personaje.inventario.objetosClave.map(item => (
                            <div key={item.id} className="p-2 rounded-md bg-secondary/20">
                                <p className="font-semibold">{item.nombre} (x{item.cantidad})</p>
                                <p className="text-xs text-muted-foreground">{item.descripcion}</p>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            ) : (
                <div className="flex h-full flex-col items-center justify-center text-center p-8 border-2 border-dashed border-secondary rounded-lg">
                    <KeyRound className="size-16 text-muted-foreground" />
                    <h3 className="mt-4 text-xl font-semibold">Bolsa de Objetos Clave Vacía</h3>
                    <p className="mt-2 text-muted-foreground">Aquí se guardarán los ítems cruciales para tu aventura.</p>
                </div>
            )}
          </TabsContent>

          <TabsContent value="almas" className="flex-grow min-h-0">
             {uniqueCodex.length > 0 ? (
                <ScrollArea className="h-full p-4 border-2 border-dashed border-secondary rounded-lg">
                    <div className="space-y-2">
                        {uniqueCodex.map((item) => (
                          <EquipmentListItem 
                            key={item.id} 
                            item={item} 
                            isEquipped={personaje.equipo.codex?.id === item.id}
                          />
                        ))}
                    </div>
                </ScrollArea>
             ) : (
                <div className="flex h-full flex-col items-center justify-center text-center p-8 border-2 border-dashed border-secondary rounded-lg">
                    <BookHeart className="size-16 text-muted-foreground" />
                    <h3 className="mt-4 text-xl font-semibold">Santuario de Almas Vacío</h3>
                    <p className="mt-2 text-muted-foreground">Aquí aparecerán los Códices que te permiten cambiar de clase.</p>
                </div>
             )}
          </TabsContent>
          
          <TabsContent value="equipamiento" className="flex-grow min-h-0">
             {otherEquipment.length > 0 ? (
                <ScrollArea className="h-full p-4 border-2 border-dashed border-secondary rounded-lg">
                    <div className="space-y-2">
                        {otherEquipment.map((item, index) => <EquipmentListItem key={`${item.id}-${index}`} item={item} />)}
                    </div>
                </ScrollArea>
             ) : (
                <div className="flex h-full flex-col items-center justify-center text-center p-8 border-2 border-dashed border-secondary rounded-lg">
                    <Package className="size-16 text-muted-foreground" />
                    <h3 className="mt-4 text-xl font-semibold">Reserva de Equipo Vacía</h3>
                    <p className="mt-2 text-muted-foreground">Aquí se guarda el equipo que no tienes puesto.</p>
                </div>
             )}
          </TabsContent>

          <TabsContent value="excedentes" className="flex-grow min-h-0">
             {Object.keys(groupedBunkerItems).length > 0 ? (
                <ScrollArea className="h-full p-4 border-2 border-dashed border-secondary rounded-lg">
                    <div className="space-y-2">
                        {Object.values(groupedBunkerItems).map((item) => (
                           <EquipmentListItem 
                                key={item.id} 
                                item={item} 
                            />
                        ))}
                    </div>
                </ScrollArea>
             ) : (
                <div className="flex h-full flex-col items-center justify-center text-center p-8 border-2 border-dashed border-secondary rounded-lg">
                    <Inbox className="size-16 text-muted-foreground" />
                    <h3 className="mt-4 text-xl font-semibold">Búnker de Excedentes Vacío</h3>
                    <p className="mt-2 text-muted-foreground">Aquí se guardará el equipo repetido que consigas.</p>
                </div>
             )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
