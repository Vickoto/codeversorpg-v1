# Papiro de Batalla: La Senda del Erudito

Arquitecto, este es nuestro mapa para la refundación completa del sistema de progresión de habilidades. Cada fase se ejecutará de forma secuencial y verificada para garantizar la estabilidad de la Forja.

---

### **FASE I: LA PURGA DE LA PRÁCTICA (Eliminar el Sistema de Maestría por Uso)**

*Objetivo: Desmantelar por completo la lógica de ganancia de XP por uso de habilidades, dejando el sistema listo para la nueva ley.*

1.  **Aniquilar la Memoria de Combate (`useBattleLogic.ts`):**
    *   **Acción:** Entrar en el papiro `useBattleLogic.ts` y purgar toda la lógica relacionada con la ganancia de `xpMaestria`.
    *   **Detalles:**
        *   Eliminar el estado `usedSkills`.
        *   Modificar la función `handleBattleEnd` para que ya no procese `masteryUpdates`. Su única responsabilidad será otorgar XP de personaje, XP de Job, Códex y botín.

2.  **Purgar los Planos de Habilidad (`/src/lib/data/skills/...`):**
    *   **Acción:** Recorrer todos los grimorios de habilidades activas (ej. `ignis.ts`, `glacies.ts`, etc.).
    *   **Detalles:**
        *   Eliminar la propiedad `evoluciones`, ya que la lógica de evolución ya no estará en el plano de la habilidad, sino en el motor de mejora.
        *   Añadir una propiedad `costeMejora` a la sección `maestria`, definiendo el coste en PJ para subir cada nivel de maestría (si no existe).

---

### **FASE II: LA FORJA DE LA SABIDURÍA (Construir el Sistema de Inversión de PJ)**

*Objetivo: Implementar el nuevo sistema donde los Puntos de Job son el único motor de la progresión de habilidades.*

1.  **Refundar el Motor de Habilidades (`useSkillLogic.ts`):**
    *   **Acción:** Reforjar completamente el `useSkillLogic.ts`.
    *   **Nuevas Funciones:**
        *   **`handleUpgradeSkill` (La Función Maestra):** Esta función recibirá el ID de una habilidad. Verificará si el jugador tiene suficientes PJ, incrementará el `nivelMaestria` de la habilidad, y restará el coste.
        *   **`handleDowngradeSkill`:** Hará lo inverso: reducirá el nivel de maestría y devolverá los PJ.
        *   **Lógica de Evolución Centralizada:** Dentro de `handleUpgradeSkill`, después de cada mejora, se comprobará si la habilidad ha alcanzado un hito (ej. Nivel 5, 10). Si es así, se desbloqueará automáticamente la siguiente forma (`.Pro`, `.Max`) en la lista `habilidadesAprendidas` del personaje.

2.  **Adaptar la Academia de Habilidades (`skill-academy.tsx`):**
    *   **Acción:** Modificar el componente `SkillCardComponent`.
    *   **Detalles:**
        *   Eliminar por completo la barra de progreso de `xpMaestria`.
        *   Los botones de `+` y `-` que antes simulaban la ganancia de XP, ahora se conectarán a las nuevas funciones `handleUpgradeSkill` y `handleDowngradeSkill`.
        *   La interfaz mostrará claramente el nivel de maestría actual y el coste en PJ para la siguiente mejora.
