/**
 * @fileOverview El Corazón del Crisol.
 * Este papiro contiene el núcleo reactivo de nuestro universo de simulación.
 * Utiliza 'mitt' para crear un bus de eventos singleton, asegurando que todos los
 * componentes del Crisol escuchen el mismo latido.
 */

import mitt from 'mitt';
import { deepClone } from './utils/deepCopy';

// El emisor de eventos singleton.
const simulationCore = mitt<{ snapshotUpdated: any }>();

// El estado más reciente del universo, accesible globalmente (solo para lectura inicial).
let currentSnapshot: any = null;

/**
 * Emite una nueva versión del snapshot a todos los suscriptores.
 * @param snapshot El nuevo estado del universo de simulación.
 */
export const emitSnapshot = (snapshot: any) => {
  currentSnapshot = deepClone(snapshot);
  simulationCore.emit("snapshotUpdated", currentSnapshot);
};

/**
 * Obtiene una copia del snapshot más reciente. Útil para la inicialización.
 * @returns Una copia profunda del snapshot actual.
 */
export const getCurrentSnapshot = () => {
    return deepClone(currentSnapshot);
}

// Exportamos el núcleo para que los hooks puedan suscribirse y desuscribirse.
export { simulationCore };
