# Papiro de Construcción Unificado del Codeverso

Compañero, este es nuestro mapa viviente. Nuestra única fuente de verdad. Aquí inscribiremos cada paso de nuestro viaje, adaptándolo a medida que nuestra visión se expande.

---

## **PRIORIDAD MÁXIMA: FASE 0 - LA GRAN RE-ARQUITECTURA**

**Objetivo:** Desmantelar el monolito `training-dashboard.tsx` en "Papiros de Lógica Especializada" (Custom Hooks) para garantizar la estabilidad, mantenibilidad y reutilización del código en el Mundo Real. **NO SE AVANZARÁ A NINGUNA OTRA FASE HASTA QUE ESTA ESTÉ 100% COMPLETADA Y VALIDADA.**

1.  **0.1. Forjar `useCharacterLogic.ts` (Simulación):**
    *   Extraer la lógica de estado del `personaje` de simulación.
    *   Incluir `initializeMannequin`, `handleClassChange`, `handleAttributeIncrease`, `handleResetAttributes`, `handleSaveBuild`, `handleLoadBuild` y la gestión de niveles.

2.  **0.2. Forjar `useInventoryLogic.ts` (Simulación):**
    *   Extraer `handleEquipItem`, `handleUnequipItem`, `onCheatGiveSet`, `onUnequipAll`, `onClearInventory`.
    *   Debe recibir el `updatePersonajeState` del hook principal.

3.  **0.3. Forjar `useSkillLogic.ts` (Simulación):**
    *   Extraer `handleLearnSkill`, `handleUpgradeSkill`, `handleDowngradeSkill`, `handleForgetSkill`, `handleEquipSkill`, `handleUnequipSkill`.
    *   Debe recibir el `updatePersonajeState` y `puntosJob` del hook principal.

4.  **0.4. Forjar `useBattleLogic.ts` (Simulación):**
    *   Extraer `handleStartBattle`, `handleSkillExecute`, `handleItemExecute`, `handleFleeBattle`.
    *   Gestionará el estado interno de la batalla (enemigo, log, etc.).
    *   Debe recibir el `updatePersonajeState` para aplicar el daño, las recompensas y la progresión de maestría al final del combate.

5.  **0.5. Reensamblar el `TrainingDashboard`:**
    *   Convertir el `training-dashboard.tsx` en un "Orquestador" limpio.
    *   Invocará los 4 hooks anteriores, conectará sus dependencias y pasará los estados y funciones a los componentes de la UI.

---

## **Fase I: La Ley de la Maestría Ascendente (En Pausa)**

### **1. EL MOTOR DE LA PRÁCTICA (Lógica de Progresión)**
*   **1.1. Forjar la Memoria de Combate:** En el estado de la batalla, registrar cada habilidad usada.
*   **1.2. Forjar la Función de Ascensión (`handleBattleEnd`):** Al finalizar la batalla, otorgar `xpMaestria` y procesar ascensos y evoluciones.
*   **1.3. Generar Notificaciones de Maestría:** Crear un array de eventos de maestría para la UI.

### **2. EL REFLEJO DEL PODER (Interfaz de Usuario)**
*   **2.1. Crear la Pantalla de Recompensas de Maestría:** Diseñar un modal que muestre de forma espectacular los eventos de maestría generados.

---

## **Siguientes Pasos (En Pausa)**

*   **Sistema de Balance:** La Ley del Sacrificio Ascendente (coste de maná por maestría).
*   **Sinergia de Habilidades:** Refundación del Hielo.
*   **Núcleo Lógico del Combate:** IA del enemigo, tiradas de ataque, fases de jefes, etc.
