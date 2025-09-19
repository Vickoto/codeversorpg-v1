
'use client';

import type { Personaje, ShopInventory, EquipmentItem, InventoryItem } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { AMARANTHA_THE_MERCHANT as npc } from '@/lib/data/npcs/merchants/amarantha';
import { AMARANTHA_INVENTORY_CHAPTER_1 } from '@/lib/data/shops/amarantha';
import { NoviceGear } from '@/lib/data/items/equipment';
import Image from 'next/image';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Coins, Search, ShoppingCart, HandCoins } from 'lucide-react';
import { useState } from 'react';
import { ScrollArea } from './ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { ALL_CONSUMABLES, ALL_MATERIALS } from '@/lib/data/items';

const ALL_ITEMS_DB = [...NoviceGear, ...ALL_CONSUMABLES, ...ALL_MATERIALS];

const findItemById = (id: string): EquipmentItem | InventoryItem | undefined => {
    return ALL_ITEMS_DB.find(item => item.id === id);
}

const ShopItem = ({ item, onBuy, canAfford }: { item: EquipmentItem | InventoryItem, onBuy: () => void, canAfford: boolean }) => (
    <div className="flex justify-between items-center p-2 rounded-md bg-background/50 hover:bg-background">
        <div>
            <p className="font-semibold">{item.nombre}</p>
            {'stats' in item && (
                <div className="flex flex-wrap gap-1 mt-1">
                    {Object.entries(item.stats).map(([stat, value]) => (
                        <Badge key={stat} variant="secondary">{stat}: {value}</Badge>
                    ))}
                </div>
            )}
        </div>
        <div className="flex items-center gap-2">
            <span className="font-bold text-lg text-yellow-400 flex items-center gap-1">
                <Coins className="size-4" /> {item.precioCompra}
            </span> 
            <Button size="sm" onClick={onBuy} disabled={!canAfford}>Comprar</Button>
        </div>
    </div>
);

const SellableItem = ({ item, onSell }: { item: EquipmentItem | InventoryItem, onSell: () => void }) => (
     <div className="flex justify-between items-center p-2 rounded-md bg-background/50 hover:bg-background">
        <div>
            <p className="font-semibold">{item.nombre} {'cantidad' in item && item.cantidad > 1 && `(x${item.cantidad})`}</p>
            {'stats' in item && (
                <div className="flex flex-wrap gap-1 mt-1">
                    {Object.entries(item.stats).map(([stat, value]) => (
                        <Badge key={stat} variant="secondary">{stat}: {value}</Badge>
                    ))}
                </div>
            )}
        </div>
        <div className="flex items-center gap-2">
            <span className="font-bold text-lg text-green-400 flex items-center gap-1">
                 <Coins className="size-4" /> {item.precioVenta}
            </span> 
            <Button size="sm" variant="secondary" onClick={onSell} disabled={item.precioVenta === 0}>Vender</Button>
        </div>
    </div>
)


export function ShopHub({ personaje, updatePersonajeState }: { personaje: Personaje, updatePersonajeState: (updater: (p: Personaje) => Personaje) => void }) {
    const [searchTerm, setSearchTerm] = useState('');
    const { toast } = useToast();

    const handleBuy = (itemId: string) => {
        const itemToBuy = findItemById(itemId);
        if (!itemToBuy) return;

        if (personaje.codex < itemToBuy.precioCompra) {
            toast({ variant: 'destructive', title: 'Fondos Insuficientes', description: 'No tienes suficientes Codex para comprar este objeto.' });
            return;
        }

        updatePersonajeState(p => {
            const p_copy = JSON.parse(JSON.stringify(p));
            p_copy.codex -= itemToBuy.precioCompra;

            if ('stats' in itemToBuy) { // Es EquipmentItem
                p_copy.inventario.equipamiento.push(JSON.parse(JSON.stringify(itemToBuy)));
            } else { // Es InventoryItem
                const category = itemToBuy.id.startsWith('consumable') ? 'consumibles' : 'materiales';
                const existing = p_copy.inventario[category].find((i: InventoryItem) => i.id === itemToBuy.id);
                if (existing) {
                    existing.cantidad += 1;
                } else {
                    p_copy.inventario[category].push({ ...itemToBuy, cantidad: 1 });
                }
            }
            
            toast({ title: 'Compra Exitosa', description: `Has comprado ${itemToBuy.nombre}.` });
            return p_copy;
        });
    };

    const handleSell = (itemToSell: EquipmentItem | InventoryItem) => {
        if (itemToSell.precioVenta === 0) {
            toast({ variant: 'destructive', title: 'Objeto no Vendible', description: 'Este objeto es demasiado importante para venderlo.' });
            return;
        }

        updatePersonajeState(p => {
            const p_copy = JSON.parse(JSON.stringify(p));
            p_copy.codex += itemToSell.precioVenta;
            
            if ('stats' in itemToSell) { // EquipmentItem
                let foundInBunker = false;
                let itemIndex = p_copy.inventario.otro.findIndex((i: EquipmentItem) => i.id === itemToSell.id);

                if(itemIndex > -1) {
                    foundInBunker = true;
                    p_copy.inventario.otro.splice(itemIndex, 1);
                } else {
                    itemIndex = p_copy.inventario.equipamiento.findIndex((i: EquipmentItem) => i.id === itemToSell.id);
                    if (itemIndex > -1) {
                       p_copy.inventario.equipamiento.splice(itemIndex, 1);
                    }
                }
            } else { // InventoryItem
                 const category = itemToSell.id.startsWith('consumable') ? 'consumibles' : 'materiales';
                 const existing = p_copy.inventario[category].find((i: InventoryItem) => i.id === itemToSell.id);
                 if (existing) {
                     existing.cantidad -= 1;
                     if (existing.cantidad <= 0) {
                         p_copy.inventario[category] = p_copy.inventario[category].filter((i: InventoryItem) => i.id !== itemToSell.id);
                     }
                 }
            }
            
            toast({ title: 'Venta Exitosa', description: `Has vendido ${itemToSell.nombre} por ${itemToSell.precioVenta} Codex.` });
            return p_copy;
        });
    };

    const renderSubCategoryItems = (itemIds: string[]) => {
        const items = itemIds.map(findItemById).filter((item): item is EquipmentItem | InventoryItem => !!item);
        
        const filteredItems = items.filter(item => 
            item.nombre.toLowerCase().includes(searchTerm.toLowerCase())
        );

        if (filteredItems.length === 0) {
            return <p className="text-sm text-muted-foreground text-center p-4">No se encontraron objetos que coincidan con la búsqueda.</p>;
        }

        return (
            <div className="space-y-2">
                {filteredItems.map(item => <ShopItem key={item.id} item={item} onBuy={() => handleBuy(item.id)} canAfford={personaje.codex >= item.precioCompra} />)}
            </div>
        );
    }

    const allSellableItems = [
        ...personaje.inventario.equipamiento,
        ...personaje.inventario.otro,
        ...personaje.inventario.consumibles,
        ...personaje.inventario.materiales,
    ].filter(item => item.precioVenta > 0);

    const filteredSellableItems = allSellableItems.filter(item => item.nombre.toLowerCase().includes(searchTerm.toLowerCase()));


    return (
        <Card className="bg-black/30 backdrop-blur-sm border-white/10 w-full flex-grow flex flex-col">
            <CardHeader>
                 <div className="flex flex-row items-center gap-4">
                    <Image src={npc.avatarUrl} alt={npc.name} width={80} height={80} className="rounded-full border-2 border-primary" data-ai-hint={npc.imageHint} />
                    <div>
                        <CardTitle className="text-3xl text-glow-primary">{npc.name}</CardTitle>
                        <CardDescription>Curiosa coleccionista de artefactos y tesoros.</CardDescription>
                    </div>
                </div>
                 <div className="flex items-center gap-4 pt-4">
                    <div className="relative flex-grow">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                        <Input 
                            placeholder="Buscar objeto por nombre..."
                            className="pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                     <div className="flex items-center gap-2 justify-center p-2 rounded-md bg-secondary/30">
                        <Coins className="text-yellow-400"/>
                        <span className="text-lg font-bold">{personaje.codex}</span>
                        <span className="text-sm text-muted-foreground">Codex</span>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-grow min-h-0">
                 <Tabs defaultValue="comprar" className="w-full flex-grow flex flex-col">
                    <TabsList className="grid w-full grid-cols-2 bg-secondary/30 mb-4">
                        <TabsTrigger value="comprar"><ShoppingCart className="mr-2"/>Comprar</TabsTrigger>
                        <TabsTrigger value="vender"><HandCoins className="mr-2"/>Vender</TabsTrigger>
                    </TabsList>
                    <TabsContent value="comprar" className="flex-grow min-h-0">
                        <ScrollArea className="h-full pr-4">
                            <Accordion type="multiple" defaultValue={['Equipo']} className="w-full">
                                {AMARANTHA_INVENTORY_CHAPTER_1.map(category => (
                                    <AccordionItem value={category.category} key={category.category}>
                                        <AccordionTrigger className="text-xl font-bold">{category.category}</AccordionTrigger>
                                        <AccordionContent>
                                            <Accordion type="multiple" className="w-full pl-4">
                                                {Object.entries(category.subCategories).map(([subCategory, itemIds]) => (
                                                    <AccordionItem value={subCategory} key={subCategory}>
                                                        <AccordionTrigger>{subCategory}</AccordionTrigger>
                                                        <AccordionContent>
                                                            {renderSubCategoryItems(itemIds)}
                                                        </AccordionContent>
                                                    </AccordionItem>
                                                ))}
                                            </Accordion>
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </ScrollArea>
                    </TabsContent>
                    <TabsContent value="vender" className="flex-grow min-h-0">
                         <ScrollArea className="h-full pr-4">
                            {filteredSellableItems.length > 0 ? (
                                <div className="space-y-2">
                                    {filteredSellableItems.map(item => (
                                        <SellableItem 
                                            key={item.id + ('stats' in item ? 'eq' : 'inv') + ('cantidad' in item ? item.cantidad : '')} 
                                            item={item} 
                                            onSell={() => handleSell(item)} 
                                        />
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground text-center p-8">No tienes objetos vendibles o que coincidan con la búsqueda.</p>
                            )}
                        </ScrollArea>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}
