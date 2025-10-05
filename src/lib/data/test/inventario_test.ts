/**
 * @fileOverview Define el inventario inicial para el Maniquí de Pruebas.
 * Contiene todas las almas de prueba y un paquete de consumibles y equipo inicial.
 */
import type { Personaje, InventoryItem, EquipmentItem } from '@/lib/types';
import { ALL_TEST_CODEX } from './codex_test';
import { POCION_CURACION_PEQUENA } from '@/lib/data/items/consumables';
import { NoviceGear } from '@/lib/data/items/equipment';

const initialSouls: EquipmentItem[] = [
    ...JSON.parse(JSON.stringify(ALL_TEST_CODEX))
];

const pocionDePrueba: InventoryItem = {
    ...JSON.parse(JSON.stringify(POCION_CURACION_PEQUENA)),
    cantidad: 10,
};

const initialConsumables: InventoryItem[] = [
    pocionDePrueba
];

const initialEquipment: EquipmentItem[] = [
    ...initialSouls,
    ...JSON.parse(JSON.stringify(NoviceGear))
];


export const INVENTARIO_PRUEBA_INICIAL: Personaje['inventario'] = {
    consumibles: initialConsumables,
    materiales: [],
    objetosClave: [],
    equipamiento: initialEquipment,
    otro: [],
};
