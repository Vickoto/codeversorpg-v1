
'use client';

import type { Personaje, EquipmentItem, InventoryItem } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { AMARANTHA_THE_MERCHANT as npc } from '@/lib/data/npcs/merchants/amarantha';
import { AMARANTHA_INVENTORY_CHAPTER_1 } from '@/lib/data/shops/amarantha';
import Image from 'next/image';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Coins, Search, ShoppingCart, HandCoins, Minus, Plus, AlertCircle } from 'lucide-react';
import { useState, useMemo } from 'react';
import { ScrollArea } from './ui/scroll-area';
import { ALL_CONSUMABLES, ALL_MATERIALS } from '@/lib/data/items';
import { NoviceGear } from '@/lib/data/items/equipment';
import { Alert, AlertTitle, AlertDescription } from './ui/alert';
import { Bot } from 'lucide-react';


const ALL_ITEMS_DB: (EquipmentItem | InventoryItem)[] = [...NoviceGear, ...ALL_CONSUMABLES, ...ALL_MATERIALS];

const findItemById = (id: string): EquipmentItem | InventoryItem | undefined => {
    return ALL_ITEMS_DB.find(item => item.id === id);
}

const QuantitySelector = ({ quantity, setQuantity, max }: { quantity: number; setQuantity: (q: number) => void; max?: number }) => {
    const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(e.target.value, 10);
        if (isNaN(value) || value < 1) {
            setQuantity(1);
        } else if (max && value > max) {
            setQuantity(max);
        } else {
            setQuantity(value);
        }
    };
    const increment = () => setQuantity(Math.min(max || 99, quantity + 1));
    const decrement = () => setQuantity(Math.max(1, quantity - 1));

    return (
        <div className="flex items-center justify-center gap-1">
            <Button variant="outline" size="icon" className="size-7" onClick={decrement} disabled={quantity <= 1}>
                <Minus className="h-4 w-4" />
            </Button>
            <Input
                type="number"
                className="w-14 h-7 text-center text-base"
                value={quantity}
                onChange={handleQuantityChange}
                min={1}
                max={max || 99}
            />
            <Button variant="outline" size="icon" className="size-7" onClick={increment} disabled={max ? quantity >= max : false}>
                <Plus className="h-4 w-4" />
            </Button>
        </div>
    );
};


const ShopItem = ({ item, onBuy, balance }: { item: EquipmentItem | InventoryItem, onBuy: (quantity: number) => void, balance: number }) => {
    const [quantity, setQuantity] = useState(1);
    const totalPrice = item.precioCompra * quantity;
    const isAffordable = balance >= totalPrice;

    return (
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
                <QuantitySelector quantity={quantity} setQuantity={setQuantity} />
                <span className="font-bold text-lg text-yellow-400 flex items-center gap-1 w-24 justify-end">
                    <Coins className="size-4" /> {totalPrice}
                </span> 
                <Button size="sm" onClick={() => onBuy(quantity)} disabled={!isAffordable} className="w-24">Comprar</Button>
            </div>
        </div>
    );
};

const SellableItemStack = ({ item, count, onSell }: { item: EquipmentItem | InventoryItem, count: number, onSell: (quantity: number) => void }) => {
    const [quantity, setQuantity] = useState(1);
    const totalPrice = item.precioVenta * quantity;
    const isSellable = item.precioVenta > 0;
    
    return (
         <div className="flex justify-between items-center p-2 rounded-md bg-background/50 hover:bg-background">
            <div>
                <p className="font-semibold">{item.nombre} <span className="text-muted-foreground">(x{count})</span></p>
                 {'stats' in item && (
                    <div className="flex flex-wrap gap-1 mt-1">
                        {Object.entries(item.stats).map(([stat, value]) => (
                            <Badge key={stat} variant="secondary">{stat}: {value}</Badge>
                        ))}
                    </div>
                )}
            </div>
            <div className="flex items-center gap-2">
                <QuantitySelector quantity={quantity} setQuantity={setQuantity} max={count} />
                <span className="font-bold text-lg text-green-400 flex items-center gap-1 w-24 justify-end">
                     <Coins className="size-4" /> {totalPrice}
                </span> 
                <Button size="sm" variant="secondary" onClick={() => onSell(quantity)} disabled={!isSellable} className="w-24">
                  {isSellable ? 'Vender' : 'Invendible'}
                </Button>
            </div>
        </div>
    )
}

type ShopHubProps = {
    personaje: Personaje;
    updatePersonajeState: (updater: (p: Personaje) => Personaje) => void;
    isTrainingMode: boolean;
    handleBuyItem: (item: EquipmentItem | InventoryItem, quantity: number) => void;
    handleSellItem: (item: EquipmentItem | InventoryItem, quantity: number) => void;
};


export function ShopHub({ personaje, updatePersonajeState, isTrainingMode, handleBuyItem, handleSellItem }: ShopHubProps) {
    const [searchTerm, setSearchTerm] = useState('');
    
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
                {filteredItems.map(item => <ShopItem key={item.id} item={item} onBuy={(q) => handleBuyItem(item, q)} balance={personaje.codex} />)}
            </div>
        );
    }

    const sellableItemsGrouped = useMemo(() => {
        const allSellable = [
            ...personaje.inventario.equipamiento,
            ...personaje.inventario.otro,
            ...personaje.inventario.consumibles,
            ...personaje.inventario.materiales,
        ];

        const grouped = allSellable.reduce((acc, item) => {
            if (!acc[item.id]) {
                acc[item.id] = { ...item, count: 0 };
            }
            acc[item.id].count += ('cantidad' in item ? item.cantidad : 1);
            return acc;
        }, {} as Record<string, (EquipmentItem | InventoryItem) & { count: number }>);
        
        return Object.values(grouped);
    }, [personaje.inventario]);


    const filteredSellableItems = sellableItemsGrouped.filter(item => item.nombre.toLowerCase().includes(searchTerm.toLowerCase()));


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
                 {isTrainingMode && (
                    <Alert className="mt-4 border-blue-500/50 bg-blue-500/10 text-blue-300">
                        <Bot className="h-4 w-4 text-blue-400" />
                        <AlertTitle>Modo Simulación</AlertTitle>
                        <AlertDescription>
                        Estás en la tienda de prueba. Tus Codex y tu inventario se reiniciarán al salir.
                        </AlertDescription>
                    </Alert>
                 )}
                 {!isTrainingMode && (
                     <Alert className="mt-4 border-green-500/50 bg-green-500/10 text-green-300">
                        <AlertCircle className="h-4 w-4 text-green-400" />
                        <AlertTitle>Modo Real</AlertTitle>
                        <AlertDescription>
                        Todas las transacciones son permanentes y se guardarán en tu personaje.
                        </AlertDescription>
                    </Alert>
                 )}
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
                                       <SellableItemStack
                                            key={item.id}
                                            item={item}
                                            count={item.count}
                                            onSell={(q) => handleSellItem(item, q)}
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
