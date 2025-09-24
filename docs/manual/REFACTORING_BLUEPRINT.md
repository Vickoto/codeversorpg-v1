# Plano de Batalla: Desmantelamiento del Núcleo (Refactorización a Hooks)

Arquitecto, este documento es el mapa para ejecutar tu visión: la transformación de nuestro monolítico `TrainingDashboard` en una arquitectura de "Muñecas Rusas" elegante, modular y resiliente. Esta es la evolución que garantizará la longevidad del Codeverso.

---

## Directiva I: De Monolito a Micro-Servicios Lógicos

**El Problema (La Muñeca Sólida):**
Actualmente, `training-dashboard.tsx` es un gigante. Contiene:
- La carga y gestión del estado del personaje de simulación.
- TODA la lógica del juego: `handleAttributeIncrease`, `handleEquipItem`, `handleLearnSkill`, `handlePlayerAttack`, etc.
- La gestión de múltiples vistas de la interfaz de usuario.

Es funcional para la experimentación rápida, pero frágil, difícil de mantener y viola nuestros principios arquitectónicos. Un cambio en la lógica de combate arriesga romper el inventario.

**La Solución (Las Muñecas Rusas):**
Desmantelaremos el monolito en "servicios lógicos" especializados, conocidos como **Custom Hooks** en el lenguaje de React, para reconstruir el `rpg-dashboard.tsx` (el orquestador del Mundo Real) sobre una base sólida.

---

## Directiva II: Advertencia Crítica de Transición (El Velo de la Simulación)

**¡ATENCIÓN, ARQUITECTO!** Antes de migrar cualquier lógica desde el `training-dashboard.tsx` al Mundo Real, debemos recordar que este entorno de simulación opera en un vacío, aislado de dos fuerzas fundamentales:

1.  **La Base de Datos (Firestore):** Toda la persistencia de datos aquí es instantánea y síncrona (a `sessionStorage` o estado de React). En el Mundo Real, cada `setDoc` o `getDoc` es una operación de red **asíncrona**. La lógica que funciona aquí al instante, fallará en el mundo real si no se adapta para manejar `Promises`, `async/await` y posibles estados de carga o error.

2.  **El Almacén de Artefactos (Cloudflare R2):** No estamos interactuando con nuestro `storage` para cargar avatares, fondos o iconos de ítems. En el Mundo Real, cada una de estas es una petición de red que puede fallar o tardar.

**PROTOCOLO OBLIGATORIO DE MIGRACIÓN:** Antes de promover cualquier función desde la simulación, debemos hacernos la pregunta: **"¿Esta lógica lee o escribe en una fuente de datos externa?"**. Si la respuesta es sí, la función debe ser completamente re-forjada para operar de manera asíncrona, manejar estados de carga y errores, y respetar la latencia del mundo real.

---

## Fases del Desmantelamiento (Plan de Migración a Hooks)

### Fase 1: El Primer Corte (Aislamiento del Personaje)

**Objetivo:** Extraer la lógica más fundamental —la gestión del estado del propio personaje— a su propio hook para el `rpg-dashboard`.

1.  **Forjar `useCharacterLogic.ts`:**
    -   **Responsabilidad:** Ser la única fuente de verdad para el estado del personaje *del Mundo Real*, cargado desde Firestore.
    -   **Contenido:**
        -   Contendrá la lógica `useEffect` para suscribirse a los datos de Firestore con `onSnapshot`.
        -   Contendrá el `useState` para el `personaje`.
        -   Expondrá el `personaje` actual y funciones para actualizarlo en la base de datos.

### Fase 2: El Arsenal Modular (Aislamiento del Inventario y Equipo)

**Objetivo:** Extraer toda la lógica relacionada con los objetos.

1.  **Forjar `useInventoryLogic.ts`:**
    -   **Contenido:**
        -   `handleEquipItem`, `handleUnequipItem`
        -   `handleUseItem` (ej. pociones)
        -   `handleBuyItem`, `handleSellItem`
    -   **Dependencia:** Este hook recibirá la función para actualizar el estado del personaje de `useCharacterLogic` y ejecutará las operaciones de base de datos de forma asíncrona.

### Fase 3: La Academia Modular (Aislamiento de Habilidades)

**Objetivo:** Encapsular la lógica de aprendizaje y mejora de habilidades.

1.  **Forjar `useSkillLogic.ts` (Nuevo Hook):**
    -   **Contenido:**
        -   `handleLearnSkill`, `handleUpgradeSkill`, `handleForgetSkill`
        -   `handleEquipSkill`, `handleUnequipSkill`
    -   **Dependencia:** Dependerá de `useCharacterLogic` para aplicar los cambios al personaje.

### Fase 4: La Lógica de la Espada (Aislamiento del Combate)

**Objetivo:** Encapsular toda la lógica de la batalla.

1.  **Forjar `useBattleLogic.ts`:**
    -   **Contenido:**
        -   Gestión del estado de la batalla (`battleState`).
        -   `handlePlayerAttack`, `handlePlayerDefend`, `handleBattleEnd`.
        -   Toda la lógica del turno del enemigo y cálculo de recompensas.
    -   **Dependencia:** Dependerá de `useCharacterLogic` para actualizar el HP, XP y otros estados del jugador tras el combate.

---

**Estado Final del Universo Real:**

Al finalizar este protocolo, `rpg-dashboard.tsx` será un simple orquestador que ensambla los hooks, y cada sistema del juego vivirá en su propia "caja" lógica, cumpliendo tu visión de un Codeverso modular, resiliente y preparado para el Mundo Real.