

'use client';

import type { Personaje, EquipmentItem, InventoryItem } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FlaskConical, Gem, KeyRound, Inbox, Package, Gift, Coins, ArrowLeft, AlertTriangle, Trash2, Minus, Plus, Shield, BookUp, ShieldCheck, BookHeart } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import Link from 'next/link';
import { useState } from 'react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';
import { Input } from './ui/input';

type InventoryHubProps = {
    personaje: Personaje;
    onDropNovicePack: () => void;
    onUseItem: (itemId: string) => void;
    onDeleteItem: (itemId: string, quantity: number) => void;
    onEquipItem: (item: EquipmentItem, slot: keyof Personaje['equipo']) => void;
    isTrainingMode?: boolean;
};

const isValidEquipmentItem = (item: any): item is EquipmentItem => {
    return item && typeof item === 'object' && 'id' in item && 'stats' in item && typeof item.stats === 'object';
}

const DeleteConfirmationDialog = ({ item, count, onDelete }: { item: EquipmentItem; count: number; onDelete: (itemId: string, quantity: number) => void }) => {
    const [quantity, setQuantity] = useState(1);

    const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(e.target.value, 10);
        if (isNaN(value)) {
            setQuantity(1);
        } else if (value > count) {
            setQuantity(count);
        } else if (value < 1) {
            setQuantity(1);
        } else {
            setQuantity(value);
        }
    };

    const increment = () => setQuantity(q => Math.min(count, q + 1));
    const decrement = () => setQuantity(q => Math.max(1, q - 1));

    const handleDelete = () => {
        onDelete(item.id, quantity);
    };

    return (
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>Destruir Ítems Excedentes</AlertDialogTitle>
                <AlertDialogDescription>
                    Vas a destruir <strong className='text-primary'>{item.nombre}</strong>. Posees un total de <strong className='text-primary'>{count}</strong>. Selecciona cuántos quieres destruir. Esta acción es irreversible.
                </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="flex items-center justify-center gap-2 py-4">
                <Button variant="outline" size="icon" onClick={decrement} disabled={quantity <= 1}>
                    <Minus className="h-4 w-4" />
                </Button>
                <Input
                    type="number"
                    className="w-24 text-center text-lg"
                    value={quantity}
                    onChange={handleQuantityChange}
                    min={1}
                    max={count}
                />
                <Button variant="outline" size="icon" onClick={increment} disabled={quantity >= count}>
                    <Plus className="h-4 w-4" />
                </Button>
            </div>
            <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete} className='bg-destructive text-destructive-foreground hover:bg-destructive/90'>Destruir {quantity} {quantity > 1 ? 'ítems' : 'ítem'}</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    );
}

const EquipmentListItem = ({ item, cantidad = 1, onDelete, onEquip, isEquipped }: { item: EquipmentItem; cantidad?: number; onDelete: (itemId: string, quantity: number) => void; onEquip?: () => void; isEquipped?: boolean; }) => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);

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
                <p className="font-semibold">{item.nombre} {cantidad > 1 && <span className='text-muted-foreground'>(x{cantidad})</span>}</p>
            </div>
            <div className="flex gap-2 items-center">
                <div className="flex gap-1 flex-wrap justify-end">
                    {Object.entries(item.stats).map(([stat, value]) => (
                        <Badge key={stat} variant="secondary" className="text-xs">{stat}: {value}</Badge>
                    ))}
                </div>
                 {onEquip && (
                    isEquipped ? (
                        <Button variant="outline" size="sm" disabled>
                            <ShieldCheck className="mr-2 h-4 w-4"/>Equipado
                        </Button>
                    ) : (
                        <Button variant="default" size="sm" onClick={onEquip}>
                            <BookUp className="mr-2 h-4 w-4"/>Equipar
                        </Button>
                    )
                )}
                 {item.type !== 'codex' && (
                  <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                      <AlertDialogTrigger asChild>
                           <Button variant="destructive" size="icon" className="h-8 w-8">
                              <Trash2 className="h-4 w-4" />
                          </Button>
                      </AlertDialogTrigger>
                     <DeleteConfirmationDialog item={item} count={cantidad} onDelete={(id, quant) => { onDelete(id, quant); setIsDialogOpen(false); }} />
                  </AlertDialog>
                )}
            </div>
        </div>
    );
};


const ConsumableListItem = ({ item, onUseItem }: { item: InventoryItem, onUseItem: (itemId: string) => void }) => (
    <div className="flex justify-between items-center p-2 rounded-md bg-secondary/20">
        <div>
            <p className="font-semibold">{item.nombre} (x{item.cantidad})</p>
            <p className="text-xs text-muted-foreground">{item.descripcion}</p>
        </div>
        <Button size="sm" onClick={() => onUseItem(item.id)}>Usar</Button>
    </div>
);


export function InventoryHub({ personaje, onDropNovicePack, onUseItem, onDeleteItem, onEquipItem, isTrainingMode = false }: InventoryHubProps) {

    const groupedBunkerItems = personaje.inventario.otro.reduce((acc, item) => {
        if (!isValidEquipmentItem(item)) return acc;
        if (!acc[item.id]) {
            acc[item.id] = { ...item, cantidad: 0 };
        }
        acc[item.id].cantidad! += 1;
        return acc;
    }, {} as Record<string, EquipmentItem>);
    
    // Lista completa de todos los codex que posee el personaje
    const allPlayerCodex = [
        ...personaje.inventario.equipamiento.filter(i => i.type === 'codex'),
        ...(personaje.equipo.codex ? [personaje.equipo.codex] : [])
    ];
    // Eliminar duplicados por si acaso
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
                 {isTrainingMode && (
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
                {!personaje.haRecibidoPaqueteNovato && !isTrainingMode && (
                    <Button onClick={onDropNovicePack} className="w-full">
                        <Gift className="mr-2"/>
                        Reclamar Paquete de Novato
                    </Button>
                )}
            </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col min-h-0">
        <Tabs defaultValue="consumibles" className="w-full flex-grow flex flex-col">
          <TabsList className="grid w-full grid-cols-6 bg-secondary/30 mb-4">
            <TabsTrigger value="consumibles"><FlaskConical className="mr-2"/>Consumibles</TabsTrigger>
            <TabsTrigger value="materiales"><Gem className="mr-2"/>Materiales</TabsTrigger>
            <TabsTrigger value="objetosClave"><KeyRound className="mr-2"/>Clave</TabsTrigger>
            <TabsTrigger value="almas"><BookHeart className="mr-2"/>Almas</TabsTrigger>
            <TabsTrigger value="equipamiento"><Package className="mr-2"/>Equipamiento</TabsTrigger>
            <TabsTrigger value="excedentes"><Inbox className="mr-2"/>Excedentes</TabsTrigger>
          </TabsList>
          
          <TabsContent value="consumibles" className="flex-grow min-h-0">
            {personaje.inventario.consumibles.length > 0 ? (
                <ScrollArea className="h-full p-4 border-2 border-dashed border-secondary rounded-lg">
                    <div className="space-y-2">
                        {personaje.inventario.consumibles.map(item => (
                             <ConsumableListItem key={item.id} item={item} onUseItem={onUseItem} />
                        ))}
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
                            onDelete={onDeleteItem}
                            onEquip={() => onEquipItem(item, 'codex')}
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
                        {otherEquipment.map((item, index) => <EquipmentListItem key={`${item.id}-${index}`} item={item} onDelete={onDeleteItem} />)}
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
                                cantidad={item.cantidad}
                                onDelete={onDeleteItem} 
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
