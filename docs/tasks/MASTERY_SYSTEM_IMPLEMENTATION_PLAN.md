# Plano de Implementación: La Ley de la Maestría Ascendente

Arquitecto, este es nuestro plan de acción detallado para forjar tu visión del sistema de progresión por práctica.

---

### **FASE I: LA ARQUITECTURA DEL ALMA (Estructura de Datos)**
*Aquí sentamos las bases invisibles sobre las que crecerá el poder de nuestros héroes.*

1.  **Expandir el Alma de la Habilidad (`types.ts`):**
    *   Modificar el tipo `HabilidadAprendida` para que, además de `habilidadId` y `nivelMaestria`, contenga:
        *   `xpMaestria: number`
        *   `xpProximoNivelMaestria: number`

2.  **Expandir el Motor de Estadísticas (`stats.ts`):**
    *   Enseñar a `recalculateStats` a leer el `nivelMaestria` de las habilidades activas equipadas (si es necesario para algún cálculo de bono pasivo futuro).

3.  **Expandir el Motor de Combate (`combat.ts`):**
    *   Modificar `calculateSkillDamage` para que el poder final de una habilidad se calcule usando su `nivelMaestria` actual, aplicando los bonos correspondientes definidos en el plano de la habilidad.

### **FASE II: EL MOTOR DE LA PRÁCTICA (Lógica de Progresión)**
*Aquí forjamos el corazón del sistema: la lógica que recompensa la acción del jugador.*

4.  **Forjar la Función de Práctica (`training-dashboard.tsx`):**
    *   Crear una nueva función, `handleSkillUsed(skillId: string)`, que será invocada después de que una habilidad se use con éxito en un combate simulado.

5.  **Implementar la Ganancia de XP:**
    *   Dentro de `handleSkillUsed`, la lógica encontrará la habilidad correspondiente en `personaje.habilidadesAprendidas`.
    *   Calculará la ganancia de XP según nuestra "Ley del Esfuerzo Ascendente" (ej. 10 XP para Nivel 1, 8 XP para Nivel 2, etc.).
    *   Sumará el XP al campo `xpMaestria` de la habilidad.

6.  **Implementar el Ascenso de Nivel:**
    *   La función `handleSkillUsed` comprobará si `xpMaestria >= xpProximoNivelMaestria`.
    *   Si es así:
        *   Incrementará `nivelMaestria`.
        *   Restará el XP del umbral anterior del `xpMaestria` actual.
        *   Calculará el nuevo `xpProximoNivelMaestria` (ej. 150 para Nivel 2 -> 3).

7.  **Implementar la Evolución:**
    *   Añadir la lógica que, al alcanzar el hito de maestría (ej. Nivel 4) y llenar la barra de XP, transforme la habilidad.
    *   Esto implicará buscar la habilidad evolucionada (ej. `Piro+`) en nuestros datos y reemplazar la habilidad base en el array de `habilidadesAprendidas`.

### **FASE III: EL REFLEJO DEL PODER (Interfaz de Usuario)**
*Aquí hacemos visible el progreso para el jugador.*

8.  **Forjar la Barra de Maestría (`skill-academy.tsx`):**
    *   Dentro de `SkillCardComponent`, añadir un nuevo elemento visual (probablemente un componente `Progress` de ShadCN) que muestre el progreso de `xpMaestria` / `xpProximoNivelMaestria`.

9.  **Mostrar el Nivel de Maestría:**
    *   La tarjeta de la habilidad ahora mostrará claramente su `Nivel de Maestría` actual.

10. **Reflejar la Evolución:**
    *   La interfaz deberá actualizarse dinámicamente para mostrar los nuevos datos de la habilidad evolucionada (nuevo nombre, poder, etc.) cuando la transformación ocurra.
