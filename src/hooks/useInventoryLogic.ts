/**
 * @fileOverview Papiro de Lógica del Inventario (Simulación).
 * Este hook encapsula la lógica de equipamiento, inventario y transacciones
 * para el Maniquí de pruebas.
 */

'use client';

import { useCallback } from 'react';
import type { Personaje, EquipmentItem, InventoryItem } from '@/lib/types';
import { useNotification } from '@/hooks/useNotification';

export function useInventoryLogic(
  updatePersonajeState: (updater: (p: Personaje) => Personaje) => void
) {
  const { notify } = useNotification();

  const handleEquipItem = useCallback((itemToEquip: EquipmentItem) => {
      updatePersonajeState(p => {
          let p_copy = JSON.parse(JSON.stringify(p));
          const slot = itemToEquip.type as keyof Personaje['equipo'];
          const currentItem = p_copy.equipo[slot];
          
          p_copy.inventario.equipamiento = p_copy.inventario.equipamiento.filter((i: EquipmentItem) => i.id !== itemToEquip.id);
          if (currentItem) p_copy.inventario.equipamiento.push(currentItem);
          p_copy.equipo[slot] = itemToEquip;
          
          if (itemToEquip.type === 'armaDosManos') {
            if (p_copy.equipo.arma) { p_copy.inventario.equipamiento.push(p_copy.equipo.arma); p_copy.equipo.arma = null; }
            if (p_copy.equipo.escudo) { p_copy.inventario.equipamiento.push(p_copy.equipo.escudo); p_copy.equipo.escudo = null; }
          } else if (itemToEquip.type === 'arma' || itemToEquip.type === 'escudo') {
            if (p_copy.equipo.armaDosManos) { p_copy.inventario.equipamiento.push(p_copy.equipo.armaDosManos); p_copy.equipo.armaDosManos = null; }
          }

          notify({ title: 'Equipo Simulado', description: `${itemToEquip.nombre} equipado.` });
          return p_copy;
      });
  }, [notify, updatePersonajeState]);

  const handleUnequipItem = useCallback((slot: keyof Personaje['equipo']) => {
      updatePersonajeState(p => {
          const item = p.equipo[slot];
          if (!item) return p;
          let p_copy = JSON.parse(JSON.stringify(p));
          p_copy.equipo[slot] = null;
          p_copy.inventario.equipamiento.push(item);
          
          notify({ title: 'Equipo Desequipado', description: `${item.nombre} devuelto a la bolsa.` });
          return p_copy;
      });
  }, [notify, updatePersonajeState]);

  const handleUnequipAll = useCallback(() => {
      updatePersonajeState(p => {
          let p_copy = JSON.parse(JSON.stringify(p));
          let itemsUnequipped = 0;
          for (const slot in p_copy.equipo) {
              const key = slot as keyof Personaje['equipo'];
              if (key !== 'codex' && p_copy.equipo[key]) {
                  p_copy.inventario.equipamiento.push(p_copy.equipo[key]);
                  p_copy.equipo[key] = null;
                  itemsUnequipped++;
              }
          }
          if (itemsUnequipped > 0) {
              notify({ title: 'Protocolo de Purga', description: 'Todo el equipo ha sido devuelto a la bolsa.' });
          } else {
              notify({ title: 'Sin Equipo', description: 'No había nada que desequipar.' });
          }
          return p_copy;
      });
  }, [notify, updatePersonajeState]);

  const handleClearInventory = useCallback(() => {
      updatePersonajeState(p => {
          let p_copy = JSON.parse(JSON.stringify(p));
          const itemCount = p_copy.inventario.equipamiento.filter((i: EquipmentItem) => i.type !== 'codex').length;
          p_copy.inventario.equipamiento = p_copy.inventario.equipamiento.filter((i: EquipmentItem) => i.type === 'codex');

          if (itemCount > 0) {
              notify({ title: 'Bolsa Vaciada', description: `Se han eliminado ${itemCount} objetos de la bolsa.` });
          } else {
              notify({ title: 'Bolsa Vacía', description: 'No había objetos de equipo para eliminar.' });
          }
          return p_copy;
      });
  }, [notify, updatePersonajeState]);
  
  const handleCheatGiveSet = useCallback((set: EquipmentItem[]) => {
      updatePersonajeState(p => {
          const p_copy = JSON.parse(JSON.stringify(p));
          p_copy.inventario.equipamiento.push(...set);
          notify({ title: 'Set de Equipo Añadido', description: 'El nuevo set está en tu bolsa.' });
          return p_copy;
      });
  }, [notify, updatePersonajeState]);
  
  const handleBuyItem = useCallback((item: EquipmentItem | InventoryItem, quantity: number) => {
    updatePersonajeState(p => {
        const p_copy = JSON.parse(JSON.stringify(p));
        const totalPrice = item.precioCompra * quantity;
        
        if (p_copy.codex < totalPrice) {
            notify({ variant: 'destructive', title: 'Fondos Insuficientes', description: 'No tienes suficiente Códex.' });
            return p_copy;
        }

        p_copy.codex -= totalPrice;

        if ('stats' in item) { // Es EquipmentItem
             for (let i = 0; i < quantity; i++) {
                p_copy.inventario.equipamiento.push({ ...item });
            }
        } else { // Es InventoryItem
            let existing = p_copy.inventario.consumibles.find((i: InventoryItem) => i.id === item.id) || p_copy.inventario.materiales.find((i: InventoryItem) => i.id === item.id);
            if (existing) {
                existing.cantidad += quantity;
            } else {
                 if (item.id.includes('consumable')) {
                    p_copy.inventario.consumibles.push({ ...item, cantidad: quantity });
                } else if (item.id.includes('material')) {
                    p_copy.inventario.materiales.push({ ...item, cantidad: quantity });
                }
            }
        }
        notify({ title: 'Compra Realizada (Sim)', description: `Has comprado ${quantity}x ${item.nombre}.` });
        return p_copy;
    });
}, [notify, updatePersonajeState]);

  const handleSellItem = useCallback((item: EquipmentItem | InventoryItem, quantity: number) => {
    updatePersonajeState(p => {
      const p_copy = JSON.parse(JSON.stringify(p));
      const totalPrice = item.precioVenta * quantity;

      if ('stats' in item) { // EquipmentItem
        let count = 0;
        p_copy.inventario.equipamiento = p_copy.inventario.equipamiento.filter((i: EquipmentItem) => {
          if (i.id === item.id && count < quantity) {
            count++;
            return false;
          }
          return true;
        });
      } else { // InventoryItem
        const existing = p_copy.inventario.consumibles.find((i: InventoryItem) => i.id === item.id) || p_copy.inventario.materiales.find((i: InventoryItem) => i.id === item.id);
        if (existing) {
          if (existing.cantidad < quantity) {
             notify({ variant: 'destructive', title: 'Venta Fallida', description: 'No tienes tantos objetos para vender.' });
             return p_copy;
          }
          existing.cantidad -= quantity;
        }
      }

      p_copy.codex += totalPrice;
      notify({ title: 'Venta Exitosa (Sim)', description: `Has vendido ${quantity}x ${item.nombre} por ${totalPrice} Códex.` });
      return p_copy;
    });
  }, [notify, updatePersonajeState]);

  return {
    handleEquipItem,
    handleUnequipItem,
    handleUnequipAll,
    handleClearInventory,
    handleCheatGiveSet,
    handleBuyItem,
    handleSellItem,
  };
}
