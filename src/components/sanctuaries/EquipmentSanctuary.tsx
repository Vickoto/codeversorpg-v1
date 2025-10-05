"use client";

import React from "react";
import type { Personaje, EquipmentItem } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Shield, CircleOff, Package } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

type EquipmentSanctuaryProps = {
  personaje: Personaje;
  availableItems: EquipmentItem[];
  onEquipItem: (item: EquipmentItem) => void;
  onUnequipItem: (slot: keyof Personaje['equipo']) => void;
};

const EquipmentSlotView = ({
  slot,
  item,
  onUnequip,
}: {
  slot: string;
  item: EquipmentItem | null;
  onUnequip: (slot: keyof Personaje['equipo']) => void;
}) => {
  const formattedSlot = slot.charAt(0).toUpperCase() + slot.slice(1);

  return (
    <div className="flex justify-between items-center p-2 rounded-md bg-black/30">
      <div>
        <p className="text-xs text-muted-foreground capitalize">{formattedSlot}</p>
        <p className="font-semibold">{item ? item.nombre : "Vacío"}</p>
      </div>
      {item && (
        <Button
          size="sm"
          variant="ghost"
          className="text-destructive"
          onClick={() => onUnequip(item.type as keyof Personaje['equipo'])}
        >
          <CircleOff />
        </Button>
      )}
    </div>
  );
};

export function EquipmentSanctuary({
  personaje,
  availableItems,
  onEquipItem,
  onUnequipItem,
}: EquipmentSanctuaryProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Columna de Equipo Equipado */}
      <div>
        <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
          <Shield /> Equipo Equipado
        </h3>
        <ScrollArea className="h-72 pr-4 border bg-black/20 rounded-md p-2">
          <div className="space-y-2">
            {Object.keys(personaje.equipo).map((slot) => {
              if (slot === 'codex') return null;
              return (
                <EquipmentSlotView
                  key={slot}
                  slot={slot}
                  item={personaje.equipo[slot as keyof Personaje['equipo']]}
                  onUnequip={onUnequipItem}
                />
              );
            })}
          </div>
        </ScrollArea>
      </div>
      {/* Columna de la Bolsa */}
      <div>
        <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
          <Package /> Bolsa de Equipo
        </h3>
        <ScrollArea className="h-72 pr-4 border bg-black/20 rounded-md p-2">
          {availableItems.length > 0 ? (
            <div className="space-y-2">
              {availableItems.filter(i => i.type !== 'codex').map((item) => (
                <div
                  key={item.id + Math.random()}
                  className="flex justify-between items-center p-2 rounded-md bg-black/30"
                >
                  <div>
                    <p className="font-semibold">{item.nombre}</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {Object.entries(item.stats).map(([stat, value]) => (
                        <Badge key={stat} variant="outline" className="text-xs">
                          {stat}: {value}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button size="sm" onClick={() => onEquipItem(item)}>
                    Equipar
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground pt-12">
              La bolsa está vacía.
            </p>
          )}
        </ScrollArea>
      </div>
    </div>
  );
}

export default EquipmentSanctuary;
