# Papiro de Construcción Unificado del Codeverso

Compañero, este es nuestro mapa viviente. Nuestra única fuente de verdad. Aquí inscribiremos cada paso de nuestro viaje, adaptándolo a medida que nuestra visión se expande.

---

## **PRIORIDAD MÁXIMA: FASE 0 - LA GRAN RE-ARQUITECTURA [COMPLETADO]**

**Objetivo:** Desmantelar el monolito `training-dashboard.tsx` en "Papiros de Lógica Especializada" (Custom Hooks) y **garantizar que la funcionalidad total del sistema sea restaurada al 100% antes de proceder.**

1.  **0.1. Forjar `useCharacterLogic.ts` (Simulación):** [COMPLETADO]
2.  **0.2. Forjar `useInventoryLogic.ts` (Simulación):** [COMPLETADO]
3.  **0.3. Forjar `useSkillLogic.ts` (Simulación):** [COMPLETADO]
4.  **0.4. Forjar `useBattleLogic.ts` (Simulación):** [COMPLETADO]
5.  **0.5. Reensamblar el `TrainingDashboard`:** [COMPLETADO]
6.  **0.6. El Ritual de Verificación y Saneamiento:** [COMPLETADO]

---

## **Fase I: La Ley de la Maestría Ascendente [COMPLETADO]**

### **1. EL MOTOR DE LA PRÁCTICA (Lógica de Progresión) [COMPLETADO]**
*   **1.1. Forjar la Memoria de Combate:** En el estado de la batalla, registrar cada habilidad usada. [COMPLETADO]
*   **1.2. Forjar la Función de Ascensión (`handleBattleEnd`):** Al finalizar la batalla, otorgar `xpMaestria` y procesar ascensos y evoluciones. [COMPLETADO]

### **2. EL REFLEJO DEL PODER (Interfaz de Usuario) [COMPLETADO]**
*   **2.1. Crear la Cámara de Recompensas:** Diseñar y forjar la ventana modal que muestre las ganancias de XP, Job XP, Maestría de Habilidad, Códex y Botín después de un combate, con barras de progreso animadas. [COMPLETADO - AHORA COMO BANCO DE PRUEBAS AISLADO]
*   **2.2. Implementar Notificaciones de Ascenso:** Crear la fanfarria visual y sonora para los ascensos de nivel de personaje y maestría de habilidad. [COMPLETADO]

---

## **Fase II: El Linaje del Poder (EN PROGRESO)**

**Objetivo:** Implementar un sistema donde las habilidades no se reemplazan, sino que desbloquean sus formas evolucionadas, creando un "árbol" de habilidades dentro de una misma línea.

*   **1. El Árbol de Habilidades (UI):** [EN PROGRESO] Crear un componente "Contenedor de Linaje" que muestre la habilidad base y sus evoluciones desbloqueadas de forma anidada.
*   **2. Lógica de Desbloqueo (Hooks):** [EN PROGRESO] Modificar `useSkillLogic` para que, al alcanzar la maestría máxima, se añada la nueva habilidad a la lista de `habilidadesAprendidas` sin eliminar la anterior.
*   **3. La Experiencia Residual (Hooks):** [PENDIENTE] Implementar la lógica de "XP en Cascada" en `useBattleLogic`, donde usar una habilidad base contribuye a la maestría de sus evoluciones.
*   **4. La Armería de Almas (UI):** [PENDIENTE] Rediseñar la `SkillArmory` para que sea un grimorio de todas las habilidades aprendidas, eliminando el concepto de "ranuras" de equipamiento.
*   **5. Selección Táctica en Combate (UI - Futuro):** [EN LISTA DE ESPERA] Diseñar el sub-menú en la interfaz de batalla que permita elegir qué nivel de una habilidad (Piro, Piro+, etc.) lanzar en cada turno.

---

## **Siguientes Fases (En Pausa)**

*   **Sistema de Balance:** La Ley del Sacrificio Ascendente (coste de maná por maestría).
*   **Sinergia de Habilidades:** Refundación del Hielo.
*   **Núcleo Lógico del Combate:** IA del enemigo, tiradas de ataque, fases de jefes, etc.
