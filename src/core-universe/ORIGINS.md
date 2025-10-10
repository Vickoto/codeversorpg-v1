# Manifiesto de Origen del Arca

Arquitecto, este documento es el registro canónico de cada papiro contenido en esta arca. Detalla su origen y su propósito fundamental dentro del núcleo del universo de simulación.

---

### **Núcleo Lógico y Definiciones**

-   **Archivo:** `src/core-universe/types.ts`
    -   **Origen:** `src/lib/types.ts`
    -   **Propósito:** Es el "ADN" del universo. Define todas las estructuras de datos (`Personaje`, `Habilidad`, `Enemy`, etc.). Sin este archivo, nada tiene forma ni significado. Es la base de todo.

-   **Archivo:** `src/core-universe/combat.ts`
    -   **Origen:** `src/lib/combat.ts`
    -   **Propósito:** Contiene el "Motor de Combate". Define las fórmulas de daño, curación y la lógica para aplicar efectos de estado. Es el grimorio de las leyes físicas y arcanas de la batalla.

-   **Archivo:** `src/core-universe/stats.ts`
    -   **Origen:** `src/lib/stats.ts`
    -   **Propósito:** Contiene el "Motor de Estadísticas". Su única responsabilidad es calcular los atributos finales de un personaje a partir de su estado base, equipo y habilidades pasivas. Garantiza una única fuente de verdad para el poder de un personaje.

-   **Archivo:** `src/core-universe/hooks/useBattleLogic.ts`
    -   **Origen:** `src/hooks/useBattleLogic.ts`
    -   **Propósito:** Es el "Orquestador de la Batalla". Gestiona el estado completo de una sesión de combate: turnos, estado de los combatientes, resultados, y comunicación entre la UI y el motor de combate.

### **Componentes de Interfaz Esenciales (UI)**

-   **Archivo:** `src/core-universe/components/BattleArena.tsx`
    -   **Origen:** `src/app/training/battle/page.tsx`
    -   **Propósito:** Es la "Arena" misma. El componente principal que renderiza la escena de batalla, los combatientes y la interfaz de control. Es el escenario donde todo ocurre.
    -   **Nota de Lógica:** Este componente contiene la lógica principal del estado de la batalla (`useState` para héroes, enemigos, etc.). En una arquitectura final, podría ser dividido en un componente "contenedor" (lógica) y componentes de "presentación" (visuales).

-   **Archivo:** `src/core-universe/components/CharacterCard.tsx`
    -   **Origen:** `src/components/CharacterCard.tsx`
    -   **Propósito:** Componente de UI reutilizable que muestra la información vital de un combatiente (avatar, HP, etc.). Es la "tarjeta de identidad" de cada participante.

-   **Archivo:** `src/core-universe/components/FloatingNumber.tsx`
    -   **Origen:** `src/components/FloatingNumber.tsx`
    -   **Propósito:** Gestiona el feedback visual de daño y curación. Es crucial para que el jugador entienda el resultado de cada acción en tiempo real.

-   **Archivo:** `src/core-universe/components/BattleResultModal.tsx`
    -   **Origen:** `src/components/BattleResultModal.tsx`
    -   **Propósito:** Muestra la pantalla de Victoria o Derrota al finalizar el combate. Es el heraldo que anuncia el resultado final.

### **Datos Mínimos (Placeholders y Blueprints)**

-   **Archivo:** `src/core-universe/data/mock_character.ts`
    -   **Origen:** `src/lib/data/test/mock_character.ts`
    -   **Propósito:** Proporciona un "Maniquí de Héroe" de prueba. Un personaje base funcional para que la simulación pueda iniciarse sin dependencias externas.

-   **Archivo:** `src/core-universe/data/mock_enemy.ts`
    -   **Origen:** `src/lib/data/monsters/test/goblin_dummy.ts` (Adaptado)
    -   **Propósito:** Proporciona un "Maniquí de Enemigo" de prueba. Un adversario base para que la Arena tenga un oponente.
