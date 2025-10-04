/**
 * @file EquipmentSanctuary.tsx
 * Santuario del Armamento - Permite equipar, quitar y visualizar el impacto directo en los atributos.
 */

'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Swords, Shield, Sparkles, BookOpen, Gem, Star } from 'lucide-react';
import type { Personaje, EquipmentItem } from '@/lib/types';
import { attributeIcons } from '@/lib/icons';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

type EquipmentSanctuaryProps = {
  personaje: Personaje;
  onEquipItem: (item: EquipmentItem) => void;
  onUnequipItem: (slot: keyof Personaje['equipo']) => void;
  availableItems: EquipmentItem[];
};

const slotIcons: Record<string, JSX.Element> = {
  arma: <Swords className="size-4 text-primary" />,
  pecho: <Shield className="size-4 text-blue-400" />,
  accesorio: <Gem className="size-4 text-pink-400" />,
  codex: <BookOpen className="size-4 text-amber-300" />,
};

export function EquipmentSanctuary({ personaje, onEquipItem, onUnequipItem, availableItems }: EquipmentSanctuaryProps) {
  const equipped = personaje.equipo || {};

  const renderBonus = (item: EquipmentItem) => {
    const bonuses: JSX.Element[] = [];
    const stats = item.stats || {};

    Object.entries(stats).forEach(([stat, value]) => {
      const icon = attributeIcons[stat as keyof typeof attributeIcons] || <Star className="size-3" />;
      bonuses.push(
        <div key={stat} className="flex items-center gap-1 text-xs text-muted-foreground">
          {icon}
          <span className="font-semibold text-green-400">
            {typeof value === 'number' && value > 0 ? '+' : ''}{value} {stat.toUpperCase()}
          </span>
        </div>
      );
    });

    return <div className="mt-1 flex flex-wrap gap-x-2">{bonuses}</div>;
  };

  return (
    <TooltipProvider>
      <Card className="bg-black/30 backdrop-blur-sm border-white/10">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2 text-glow-primary">
            <Swords /> Santuario del Armamento
          </CardTitle>
        </CardHeader>

        <CardContent>
          <h3 className="text-lg font-semibold mb-2 text-primary">Equipo Actual</h3>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(equipped).map(([slot, item]) => (
              <div key={slot} className="p-2 border border-white/10 rounded-lg bg-black/20">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm font-semibold capitalize">
                    {slotIcons[slot] || <Star className="size-4" />} {slot.replace('1','')}
                  </span>
                  {item ? (
                    <Button variant="destructive" size="sm" onClick={() => onUnequipItem(slot as keyof Personaje['equipo'])}>
                      Quitar
                    </Button>
                  ) : (
                    <span className="text-muted-foreground text-xs">Vacío</span>
                  )}
                </div>

                {item && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="mt-1 p-1 bg-black/30 rounded-md border border-white/10">
                        <p className="text-sm text-white font-semibold">{item.nombre}</p>
                        {renderBonus(item)}
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="text-sm">{item.descripcion || 'Sin descripción.'}</p>
                    </TooltipContent>
                  </Tooltip>
                )}
              </div>
            ))}
          </div>

          <h3 className="text-lg font-semibold mt-4 mb-2 text-primary">Inventario Disponible</h3>
          <ScrollArea className="h-48 pr-2">
            {availableItems.length > 0 ? (
              <div className="space-y-2">
                {availableItems.map((item) => (
                  <Card key={item.id} className="p-2 bg-black/20 border border-white/10">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">{item.nombre}</span>
                      <Button size="sm" variant="outline" onClick={() => onEquipItem(item)}>
                        Equipar
                      </Button>
                    </div>
                    {renderBonus(item)}
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground">No hay objetos disponibles.</p>
            )}
          </ScrollArea>
        </CardContent>
      </Card>
    </TooltipProvider>
  );
}
