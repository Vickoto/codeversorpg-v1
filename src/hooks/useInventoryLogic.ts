
/**
 * @fileOverview Este hook encapsula toda la lógica de gestión de inventario y equipo para el MUNDO REAL.
 * Ya no contiene lógica de simulación.
 */

'use client';

import { useCallback } from 'react';
import type { Personaje, EquipmentItem, InventoryItem } from '@/lib/types';
import { LOGROS } from '@/lib/data/logros/logros';
import { NoviceGear } from '@/lib/data/items/equipment';
import { POCION_CURACION_PEQUENA, POCION_MANA_PEQUENA } from '@/lib/data/items/consumables';
import { HIERBA_COMUN, PIEL_LOBO } from '@/lib/data/items/materials';
import { useNotification } from './useNotification';
import { LLAVE_CAPITULO_1 } from '@/lib/data/items';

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
          if (newEquipo.codex) newInventory.push(newEquipo.codex);
          newEquipo.codex = itemToEquip;
          p_copy.clase = itemToEquip.class === 'any' ? p_copy.clase : itemToEquip.class;
          notify({ title: `Clase Cambiada a ${p_copy.clase}`, description: "Tu alma resuena con un nuevo poder." });
          
          const classAchievementId = `${p_copy.clase.toUpperCase()}_CLASS_UNLOCKED`;
          if (LOGROS[classAchievementId] && !p_copy.logros.includes(LOGROS[classAchievementId].id)) {
              p_copy.logros.push(LOGROS[classAchievementId].id);
              notify({ title: '¡Logro Desbloqueado!', description: LOGROS[classAchievementId].descripcion });
          }

      } else {
        if (currentEquippedItem) newInventory.push(currentEquippedItem);
        newEquipo[slot] = itemToEquip;
      }
      
      notify({ title: 'Objeto Equipado', description: `${itemToEquip.nombre} ha sido equipado.` });

      if (itemToEquip.type === 'armaDosManos') {
          if (newEquipo.arma) { newInventory.push(newEquipo.arma); newEquipo.arma = null; }
          if (newEquipo.escudo) { newInventory.push(newEquipo.escudo); newEquipo.escudo = null; }
      } else if (itemToEquip.type === 'arma' || itemToEquip.type === 'escudo') {
          if (newEquipo.armaDosManos) {
              notify({ title: "Arma a dos manos guardada", description: `Se guardó ${newEquipo.armaDosManos.nombre} en la reserva.` });
              newInventory.push(newEquipo.armaDosManos);
              newEquipo.armaDosManos = null;
          }
      }
      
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
      const possessedItemIds = new Set([...Object.values(p.equipo).filter(Boolean).map(item => item!.id), ...p.inventario.equipamiento.map(item => item.id), ...p.inventario.otro.map(item => item.id)]);

      for(const item of NoviceGear) {
          const itemCopy = JSON.parse(JSON.stringify(item));
          if(possessedItemIds.has(itemCopy.id)) itemsToBunker.push(itemCopy);
          else itemsToAdd.push(itemCopy);
      }
      
      if (!hasAchievement) notify({ title: "¡Logro Desbloqueado!", description: LOGROS.EQUIPO_NOVATO_FORJADO.descripcion });
      if (itemsToAdd.length > 0) notify({ title: "¡Equipo Forjado!", description: `${itemsToAdd.length} nuevas piezas añadidas a tu reserva.` });
      if (itemsToBunker.length > 0) notify({ title: "Equipo Duplicado", description: `${itemsToBunker.length} piezas duplicadas enviadas al Búnker.` });
      
      return { ...p, inventario: { ...p.inventario, equipamiento: [...p.inventario.equipamiento, ...itemsToAdd], otro: [...p.inventario.otro, ...itemsToBunker] }, haRecibidoEquipoNovato: true, logros: hasAchievement ? p.logros : [...p.logros, LOGROS.EQUIPO_NOVATO_FORJADO.id] };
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
        
        if (!hasAchievement) notify({ title: "¡Logro Desbloqueado!", description: LOGROS.PAQUETE_NOVATO_RECLAMADO.descripcion });
        notify({ title: "Paquete de Novato Reclamado", description: "Pociones y materiales han sido añadidos a tu bolsa." });

        return { ...p, inventario: { ...p.inventario, consumibles: newConsumables, materiales: newMaterials }, haRecibidoPaqueteNovato: true, logros: hasAchievement ? p.logros : [...p.logros, LOGROS.PAQUETE_NOVATO_RECLAMADO.id] };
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
      const newCodex = p_copy.codex - totalPrice;

      if ('stats' in itemToBuy) {
        for (let i = 0; i < quantity; i++) p_copy.inventario.equipamiento.push(JSON.parse(JSON.stringify(itemToBuy)));
      } else {
        const category = itemToBuy.id.startsWith('consumable') ? 'consumibles' : 'materiales';
        const existing = p_copy.inventario[category].find((i: InventoryItem) => i.id === itemToBuy.id);
        if (existing) existing.cantidad += quantity;
        else p_copy.inventario[category].push({ ...JSON.parse(JSON.stringify(itemToBuy)), cantidad: quantity });
      }

      if (newCodex >= 10000 && p.codex < 10000) {
        if (!p_copy.logros.includes(LOGROS.RICH_ADVENTURER_1.id)) {
            p_copy.logros.push(LOGROS.RICH_ADVENTURER_1.id);
            notify({ title: "¡Logro Desbloqueado!", description: LOGROS.RICH_ADVENTURER_1.descripcion });
        }
      }
      p_copy.codex = newCodex;
      notify({ title: 'Compra Exitosa', description: `Has comprado ${quantity}x ${itemToBuy.nombre} por ${totalPrice} Codex.` });
      return p_copy;
    });
  }, [updatePersonajeState, notify]);

  const handleSellItem = useCallback((itemToSell: EquipmentItem | InventoryItem, quantity: number) => {
    updatePersonajeState(p => {
        if (!p) return null;
        const totalPrice = itemToSell.precioVenta * quantity;
        const p_copy = JSON.parse(JSON.stringify(p));
        const newCodex = p_copy.codex + totalPrice;

        if ('stats' in itemToSell) {
            let soldCount = 0;
            p_copy.inventario.equipamiento = p_copy.inventario.equipamiento.filter((item: EquipmentItem) => {
                if (item.id === itemToSell.id && soldCount < quantity) { soldCount++; return false; }
                return true;
            });
            p_copy.inventario.otro = p_copy.inventario.otro.filter((item: EquipmentItem) => {
                 if (item.id === itemToSell.id && soldCount < quantity) { soldCount++; return false; }
                return true;
            });
        } else {
            const category = itemToSell.id.startsWith('consumable') ? 'consumibles' : 'materiales';
            const existing = p_copy.inventario[category].find((i: InventoryItem) => i.id === itemToSell.id);
            if (existing) {
                existing.cantidad -= quantity;
                if (existing.cantidad <= 0) p_copy.inventario[category] = p_copy.inventario[category].filter((i: InventoryItem) => i.id !== itemToSell.id);
            }
        }
        
        if (newCodex >= 10000 && p.codex < 10000) {
            if (!p_copy.logros.includes(LOGROS.RICH_ADVENTURER_1.id)) {
                p_copy.logros.push(LOGROS.RICH_ADVENTURER_1.id);
                notify({ title: "¡Logro Desbloqueado!", description: LOGROS.RICH_ADVENTURER_1.descripcion });
            }
        }
        p_copy.codex = newCodex;

        notify({ title: 'Venta Exitosa', description: `Has vendido ${quantity}x ${itemToSell.nombre} por ${totalPrice} Codex.` });
        return p_copy;
    });
  }, [updatePersonajeState, notify]);
  
  const handleTurnInQuestItems = useCallback((itemsToTurnIn: InventoryItem[], rewardItem: InventoryItem) => {
    updatePersonajeState(p => {
        if (!p) return null;
        let p_copy = JSON.parse(JSON.stringify(p));

        for (const itemToTurnIn of itemsToTurnIn) {
            const existingQuestItem = p_copy.inventario.objetosClave.find((i: InventoryItem) => i.id === itemToTurnIn.id);
            if (existingQuestItem) existingQuestItem.cantidad -= itemToTurnIn.cantidad;
        }
        p_copy.inventario.objetosClave = p_copy.inventario.objetosClave.filter((i: InventoryItem) => i.cantidad > 0);

        const rewardItemCopy = JSON.parse(JSON.stringify(rewardItem));
        const existingReward = p_copy.inventario.objetosClave.find((i: InventoryItem) => i.id === rewardItemCopy.id);
        if (existingReward) {
            existingReward.cantidad += rewardItemCopy.cantidad;
        } else {
            p_copy.inventario.objetosClave.push(rewardItemCopy);
        }
        
        if (rewardItem.id === LLAVE_CAPITULO_1.id) {
            if (!p_copy.logros.includes(LOGROS.CRAFTED_CHAPTER_1_KEY.id)) {
                p_copy.logros.push(LOGROS.CRAFTED_CHAPTER_1_KEY.id);
                notify({ title: "¡Logro Desbloqueado!", description: LOGROS.CRAFTED_CHAPTER_1_KEY.descripcion });
            }
        }

        notify({ title: "¡Forja Completada!", description: `Has recibido: ${rewardItem.nombre}.` });
        
        return p_copy;
    });
  }, [updatePersonajeState, notify]);
  
  const handleUseItem = useCallback((itemToUse: InventoryItem) => {
    updatePersonajeState(p => {
      if (!p) return null;

      let p_copy = JSON.parse(JSON.stringify(p));
      let itemUsed = false;
      let effectApplied = false;

      // Lógica para poción de vida
      if (itemToUse.id.includes('hp-potion')) {
        if (p_copy.statsDerivadas.hpActual < p_copy.statsDerivadas.hpMax) {
          const healAmount = 30; // Valor harcodeado por ahora
          p_copy.statsDerivadas.hpActual = Math.min(p_copy.statsDerivadas.hpMax, p_copy.statsDerivadas.hpActual + healAmount);
          notify({ title: '¡Salud restaurada!', description: `Has recuperado ${healAmount} HP.` });
          effectApplied = true;
        } else {
          notify({ variant: 'destructive', title: 'Salud al Máximo', description: 'No puedes usar esta poción ahora.' });
        }
      }
      // Aquí se podrían añadir más lógicas para otros tipos de pociones (maná, energía, etc.)
      
      if (effectApplied) {
        const existing = p_copy.inventario.consumibles.find((i: InventoryItem) => i.id === itemToUse.id);
        if (existing && existing.cantidad > 0) {
          existing.cantidad -= 1;
          itemUsed = true;
        }
      }

      if (itemUsed) {
        p_copy.inventario.consumibles = p_copy.inventario.consumibles.filter((i: InventoryItem) => i.cantidad > 0);
      }

      return p_copy;
    });
  }, [updatePersonajeState, notify]);
  
  const handleUnlockChapter = useCallback((keyId: string, achievementId: string) => {
    updatePersonajeState(p => {
      if (!p) return null;

      const keyItem = p.inventario.objetosClave.find(item => item.id === keyId);

      if (!keyItem) {
        notify({ variant: 'destructive', title: 'Llave Requerida', description: 'No posees la llave para abrir este camino.' });
        return p;
      }
      
      const p_copy = JSON.parse(JSON.stringify(p));
      p_copy.inventario.objetosClave = p_copy.inventario.objetosClave.filter((item: InventoryItem) => item.id !== keyId);
      
      if (!p_copy.logros.includes(achievementId)) {
          p_copy.logros.push(achievementId);
      }
      
      notify({ title: "¡Camino Desbloqueado!", description: "La llave ha sido consumida y un nuevo capítulo de tu aventura comienza." });
      
      return p_copy;
    });
  }, [updatePersonajeState, notify]);
  
  const handleCheatGiveKey = useCallback(() => {
    updatePersonajeState(p => {
      if (!p) return null;
      
      const keyItem = p.inventario.objetosClave.find(item => item.id === LLAVE_CAPITULO_1.id);
      if (keyItem) {
        notify({ title: 'Llave ya en posesión', description: 'Ya tienes la Llave del Capítulo 1 en tus objetos clave.' });
        return p;
      }

      const p_copy = JSON.parse(JSON.stringify(p));
      p_copy.inventario.objetosClave.push(JSON.parse(JSON.stringify(LLAVE_CAPITULO_1)));
      
      notify({ title: '¡Poder del Arquitecto!', description: 'Has recibido la Llave del Capítulo 1.' });
      
      return p_copy;
    });
  }, [updatePersonajeState, notify]);


  return {
    handleEquipItem,
    handleUnequipItem,
    handleDropNoviceGear,
    handleDropNovicePack,
    handleBuyItem,
    handleSellItem,
    handleTurnInQuestItems,
    handleUseItem,
    handleUnlockChapter,
    handleCheatGiveKey,
  };
}
