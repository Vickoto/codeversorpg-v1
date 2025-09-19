

/**
 * @fileOverview Este hook encapsula toda la lógica de gestión de inventario y equipo.
 */

'use client';

import { useCallback } from 'react';
import type { Personaje, EquipmentItem, InventoryItem } from '@/lib/types';
import { LOGROS } from '@/lib/data/logros/logros';
import { NoviceGear } from '@/lib/data/items/equipment';
import { POCION_CURACION_PEQUENA, POCION_MANA_PEQUENA } from '@/lib/data/items/consumables';
import { HIERBA_COMUN, PIEL_LOBO } from '@/lib/data/items/materials';
import { NUCLEO_GOLEM, FRAGMENTO_ALMA_ACERO } from '@/lib/data/items/mission';
import { useNotification } from './useNotification';


export function useInventoryLogic(
  updatePersonajeState: (updater: (p: Personaje | null) => Personaje | null) => void
) {
  const { notify } = useNotification();
  
  const handleEquipItem = useCallback((itemToEquip: EquipmentItem, slot: keyof Personaje['equipo']) => {
    updatePersonajeState(p => {
      if (!p) return null;
      let p_copy = JSON.parse(JSON.stringify(p));
      const hasAchievement = p_copy.logros.includes(LOGROS.PRIMER_EQUIPO.id);
      
      let newEquipo = { ...p_copy.equipo };
      const newInventory = p_copy.inventario.equipamiento.filter((i: EquipmentItem) => i.id !== itemToEquip.id);
      const currentEquippedItem = newEquipo[slot];
      
      if (itemToEquip.type === 'codex') {
          if (newEquipo.codex) {
              newInventory.push(newEquipo.codex);
          }
          newEquipo.codex = itemToEquip;
          p_copy.clase = itemToEquip.class === 'any' ? p_copy.clase : itemToEquip.class;
          notify({ title: `Clase Cambiada a ${p_copy.clase}`, description: "Tu alma resuena con un nuevo poder." });
      } else {
        if (currentEquippedItem) {
            newInventory.push(currentEquippedItem);
        }
        newEquipo[slot] = itemToEquip;
      }
      
      notify({ title: 'Objeto Equipado', description: `${itemToEquip.nombre} ha sido equipado.` });

      let unequipped: string[] = [];
      if (itemToEquip.type === 'armaDosManos') {
          if (newEquipo.arma) { unequipped.push(newEquipo.arma.nombre); newInventory.push(newEquipo.arma); newEquipo.arma = null; }
          if (newEquipo.escudo) { unequipped.push(newEquipo.escudo.nombre); newInventory.push(newEquipo.escudo); newEquipo.escudo = null; }
      } else if (itemToEquip.type === 'arma' || itemToEquip.type === 'escudo') {
          if (newEquipo.armaDosManos) {
              const unequippedName = newEquipo.armaDosManos.nombre;
              notify({ title: "Arma a dos manos guardada", description: `Se guardó ${unequippedName} en la reserva.` });
              newInventory.push(newEquipo.armaDosManos);
              newEquipo.armaDosManos = null;
          }
      }
      
      if (unequipped.length > 0) notify({ title: "Manos Ocupadas", description: `Se guardó ${unequipped.join(' y ')} en la reserva.` });
      
      if (!hasAchievement) {
        notify({ title: "¡Logro Desbloqueado!", description: LOGROS.PRIMER_EQUIPO.descripcion });
        p_copy.logros.push(LOGROS.PRIMER_EQUIPO.id);
      }

      p_copy.equipo = newEquipo;
      p_copy.inventario.equipamiento = newInventory;
      
      return p_copy;
    });
  }, [updatePersonajeState, notify]);

  const handleUnequipItem = useCallback((slot: keyof Personaje['equipo']) => {
    updatePersonajeState(p => {
      if (!p) return null;
      const itemToUnequip = p.equipo[slot];
      if (!itemToUnequip) return p;

      const newEquipo = { ...p.equipo, [slot]: null };
      const newInventory = [...p.inventario.equipamiento, itemToUnequip];
      
      let p_copy = { ...p, equipo: newEquipo, inventario: { ...p.inventario, equipamiento: newInventory }};
      
      notify({ title: 'Objeto Desequipado', description: `${itemToUnequip.nombre} ha sido movido a la reserva.` });

      if (itemToUnequip.type === 'codex') {
          p_copy.clase = 'Novato';
          notify({ title: 'Alma Reseteada', description: 'Has vuelto a la senda del Novato.' });
      }

      return p_copy;
    });
  }, [updatePersonajeState, notify]);

  const handleDropNoviceGear = useCallback(() => {
    updatePersonajeState(p => {
      if (!p) return null;
      const hasAchievement = p.logros.includes(LOGROS.EQUIPO_NOVATO_FORJADO.id);
      if (p.haRecibidoEquipoNovato) {
          notify({ title: "Paquete ya reclamado", description: "Lo siento, aventurero, pero ya se te entregó el paquete inicial." });
          return p;
      }

      const itemsToAdd: EquipmentItem[] = [];
      const itemsToBunker: EquipmentItem[] = [];

      const possessedItemIds = new Set([
          ...Object.values(p.equipo).filter(Boolean).map(item => item!.id),
          ...p.inventario.equipamiento.map(item => item.id),
          ...p.inventario.otro.map(item => item.id),
      ]);

      for(const item of NoviceGear) {
          const itemCopy = JSON.parse(JSON.stringify(item));
          if(possessedItemIds.has(itemCopy.id)) {
              itemsToBunker.push(itemCopy);
          } else {
              itemsToAdd.push(itemCopy);
          }
      }
      
      if (!hasAchievement) {
        notify({ title: "¡Logro Desbloqueado!", description: LOGROS.EQUIPO_NOVATO_FORJADO.descripcion });
      }
      if (itemsToAdd.length > 0) {
          notify({ title: "¡Equipo Forjado!", description: `${itemsToAdd.length} nuevas piezas de equipo de novato añadidas a tu reserva.` });
      }
      if (itemsToBunker.length > 0) {
          notify({ title: "Equipo Duplicado", description: `${itemsToBunker.length} piezas duplicadas enviadas al Búnker de Excedentes.` });
      }
      
      return {
          ...p,
          inventario: {
              ...p.inventario,
              equipamiento: [...p.inventario.equipamiento, ...itemsToAdd],
              otro: [...p.inventario.otro, ...itemsToBunker]
          },
          haRecibidoEquipoNovato: true,
          logros: hasAchievement ? p.logros : [...p.logros, LOGROS.EQUIPO_NOVATO_FORJADO.id],
      };
    });
  }, [updatePersonajeState, notify]);
  
  const handleDropNovicePack = useCallback(() => {
    updatePersonajeState(p => {
        if (!p) return null;
        const hasAchievement = p.logros.includes(LOGROS.PAQUETE_NOVATO_RECLAMADO.id);

        if (p.haRecibidoPaqueteNovato) {
            notify({ title: "Paquete ya reclamado", description: "Ya has recibido tu paquete de supervivencia." });
            return p;
        }
        
        const noviceConsumables = [{...POCION_CURACION_PEQUENA, cantidad: 5}, {...POCION_MANA_PEQUENA, cantidad: 3}];
        const noviceMaterials = [{...PIEL_LOBO, cantidad: 3}, {...HIERBA_COMUN, cantidad: 10}];
        const newConsumables = [...p.inventario.consumibles];
        const newMaterials = [...p.inventario.materiales];

        [...noviceConsumables, ...noviceMaterials].forEach(item => {
            const category = item.id.startsWith('consumable') ? newConsumables : newMaterials;
            const existing = category.find(i => i.id === item.id);
            if(existing) existing.cantidad += item.cantidad;
            else category.push(item as any);
        });
        
        if (!hasAchievement) {
              notify({ title: "¡Logro Desbloqueado!", description: LOGROS.PAQUETE_NOVATO_RECLAMADO.descripcion });
          }
        notify({ title: "Paquete de Novato Reclamado", description: "Pociones y materiales han sido añadidos a tu bolsa." });

        return { ...p, 
            inventario: { ...p.inventario, consumibles: newConsumables, materiales: newMaterials },
            haRecibidoPaqueteNovato: true,
            logros: hasAchievement ? p.logros : [...p.logros, LOGROS.PAQUETE_NOVATO_RECLAMADO.id]
        };
    });
  }, [updatePersonajeState, notify]);

  const handleUseItem = useCallback((itemId: string) => {
    updatePersonajeState(p => {
        if (!p) return null;
        const item = p.inventario.consumibles.find(i => i.id === itemId);
        if (!item || item.cantidad <= 0) return p;

        let hpHealed = 0;
        if (itemId === POCION_CURACION_PEQUENA.id) hpHealed = 50;
        
        const newHp = Math.min(p.statsDerivadas.hpMax, p.statsDerivadas.hpActual + hpHealed);

        const newConsumables = p.inventario.consumibles.map(i => 
            i.id === itemId ? { ...i, cantidad: i.cantidad - 1 } : i
        ).filter(i => i.cantidad > 0);
        
        if (newHp > p.statsDerivadas.hpActual) {
            notify({ title: 'Objeto Usado', description: `Te has curado ${newHp - p.statsDerivadas.hpActual} puntos de vida.` });
        }

        return { ...p,
            statsDerivadas: { ...p.statsDerivadas, hpActual: newHp },
            inventario: { ...p.inventario, consumibles: newConsumables }
        };
    });
  }, [updatePersonajeState, notify]);

  const handleDeleteItem = useCallback((itemId: string, quantity: number) => {
    updatePersonajeState(p => {
        if (!p) return null;
        const newOtro = [...p.inventario.otro];
        let itemsRemovedCount = 0;
        const itemsToKeep = [];
        const itemToDelete = newOtro.find(item => item.id === itemId);
        if (!itemToDelete) return p;

        for (const item of newOtro) {
            if (item.id === itemId && itemsRemovedCount < quantity) {
                itemsRemovedCount++;
            } else {
                itemsToKeep.push(item);
            }
        }
        
        notify({ title: 'Ítems Destruidos', description: `Has destruido ${itemsRemovedCount} x ${itemToDelete.nombre}.` });
        
        return {
            ...p,
            inventario: {
                ...p.inventario,
                otro: itemsToKeep,
            }
        };
    });
  }, [updatePersonajeState, notify]);
  
  const handleBuyItem = useCallback((itemToBuy: EquipmentItem | InventoryItem, quantity: number) => {
    updatePersonajeState(p => {
      if (!p) return null;
      const totalPrice = itemToBuy.precioCompra * quantity;
      if (p.codex < totalPrice) {
        notify({ variant: 'destructive', title: 'Fondos Insuficientes' });
        return p;
      }
      
      const p_copy = JSON.parse(JSON.stringify(p));
      p_copy.codex -= totalPrice;

      if ('stats' in itemToBuy) { // EquipmentItem
        for (let i = 0; i < quantity; i++) {
          p_copy.inventario.equipamiento.push(JSON.parse(JSON.stringify(itemToBuy)));
        }
      } else { // InventoryItem
        const category = itemToBuy.id.startsWith('consumable') ? 'consumibles' : 'materiales';
        const existing = p_copy.inventario[category].find((i: InventoryItem) => i.id === itemToBuy.id);
        if (existing) {
          existing.cantidad += quantity;
        } else {
          p_copy.inventario[category].push({ ...JSON.parse(JSON.stringify(itemToBuy)), cantidad: quantity });
        }
      }
      notify({ title: 'Compra Exitosa', description: `Has comprado ${quantity}x ${itemToBuy.nombre} por ${totalPrice} Codex.` });
      return p_copy;
    });
  }, [updatePersonajeState, notify]);

  const handleSellItem = useCallback((itemToSell: EquipmentItem | InventoryItem, quantity: number) => {
    updatePersonajeState(p => {
        if (!p) return null;
        const totalPrice = itemToSell.precioVenta * quantity;
        const p_copy = JSON.parse(JSON.stringify(p));
        p_copy.codex += totalPrice;

        if ('stats' in itemToSell) { // EquipmentItem
            let soldCount = 0;
            const newEquipamiento = [];
            for (const item of p_copy.inventario.equipamiento) {
                if (item.id === itemToSell.id && soldCount < quantity) {
                    soldCount++;
                } else {
                    newEquipamiento.push(item);
                }
            }
            p_copy.inventario.equipamiento = newEquipamiento;

            const newOtro = [];
            for (const item of p_copy.inventario.otro) {
                 if (item.id === itemToSell.id && soldCount < quantity) {
                    soldCount++;
                } else {
                    newOtro.push(item);
                }
            }
            p_copy.inventario.otro = newOtro;
        } else { // InventoryItem
            const category = itemToSell.id.startsWith('consumable') ? 'consumibles' : 'materiales';
            const existing = p_copy.inventario[category].find((i: InventoryItem) => i.id === itemToSell.id);
            if (existing) {
                existing.cantidad -= quantity;
                if (existing.cantidad <= 0) {
                    p_copy.inventario[category] = p_copy.inventario[category].filter((i: InventoryItem) => i.id !== itemToSell.id);
                }
            }
        }
        notify({ title: 'Venta Exitosa', description: `Has vendido ${quantity}x ${itemToSell.nombre} por ${totalPrice} Codex.` });
        return p_copy;
    });
  }, [updatePersonajeState, notify]);

  const handleTurnInQuestItems = useCallback((itemsToTurnIn: InventoryItem[], rewardItem: EquipmentItem) => {
    updatePersonajeState(p => {
        if (!p) return null;
        let p_copy = JSON.parse(JSON.stringify(p));

        // 1. Remove quest items
        for (const itemToTurnIn of itemsToTurnIn) {
            const existingQuestItem = p_copy.inventario.objetosClave.find((i: InventoryItem) => i.id === itemToTurnIn.id);
            if (existingQuestItem) {
                existingQuestItem.cantidad -= itemToTurnIn.cantidad;
            }
        }
        p_copy.inventario.objetosClave = p_copy.inventario.objetosClave.filter((i: InventoryItem) => i.cantidad > 0);

        // 2. Add reward item
        const rewardItemCopy = JSON.parse(JSON.stringify(rewardItem));
        p_copy.inventario.equipamiento.push(rewardItemCopy);
        
        notify({
            title: "¡Misión Completada!",
            description: `Has entregado los materiales y recibido: ${rewardItem.nombre}.`
        });
        
        // 3. Automatically equip the new codex
        const itemToEquip = rewardItemCopy;
        let newEquipo = { ...p_copy.equipo };
        const newInventory = p_copy.inventario.equipamiento.filter((i: EquipmentItem) => i.id !== itemToEquip.id);
      
        if (newEquipo.codex) {
            newInventory.push(newEquipo.codex);
        }
        newEquipo.codex = itemToEquip;
        p_copy.clase = itemToEquip.class === 'any' ? p_copy.clase : itemToEquip.class;
        notify({ title: `Clase Cambiada a ${p_copy.clase}`, description: "Tu alma resuena con un nuevo poder." });
        
        p_copy.equipo = newEquipo;
        p_copy.inventario.equipamiento = newInventory;
        
        return p_copy;
    });
}, [updatePersonajeState, notify]);

  const handleAddCraftingMaterials = useCallback(() => {
    updatePersonajeState(p => {
        if (!p) return null;
        let p_copy = { ...p };
        const requiredMaterials: InventoryItem[] = [
            { ...NUCLEO_GOLEM, cantidad: 5 },
            { ...FRAGMENTO_ALMA_ACERO, cantidad: 1 },
        ];
        
        requiredMaterials.forEach(mat => {
            const existing = p_copy.inventario.objetosClave.find((i: InventoryItem) => i.id === mat.id);
            if (!existing) {
                p_copy.inventario.objetosClave.push(JSON.parse(JSON.stringify(mat)));
            } else if (existing.cantidad < mat.cantidad) {
                existing.cantidad = mat.cantidad;
            }
        });
        notify({ title: 'Materiales de Prueba Añadidos', description: 'Se han añadido los objetos de misión a tu inventario.' });
        return p_copy;
    });
  }, [updatePersonajeState, notify]);

  return {
    handleEquipItem,
    handleUnequipItem,
    handleDropNoviceGear,
    handleDropNovicePack,
    handleUseItem,
    handleDeleteItem,
    handleTurnInQuestItems,
    handleAddCraftingMaterials,
    handleBuyItem,
    handleSellItem,
  };
}
