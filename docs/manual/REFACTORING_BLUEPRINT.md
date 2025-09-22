# Plano de Batalla: Desmantelamiento del Núcleo (Refactorización a Hooks)

Arquitecto, este documento es el mapa para ejecutar tu visión: la transformación de nuestro monolítico `RpgDashboard` en una arquitectura de "Muñecas Rusas" elegante, modular y resiliente. Esta es la evolución que garantizará la longevidad del Codeverso.

---

## Directiva: De Monolito a Micro-Servicios Lógicos

**El Problema (La Muñeca Sólida):**
Actualmente, `rpg-dashboard.tsx` es un gigante. Contiene:
- La carga y guardado de datos del jugador.
- El estado completo del `personaje`.
- TODA la lógica del juego: `handleAttributeIncrease`, `handleEquipItem`, `handlePlayerAttack`, `handleTurnInQuestItems`, etc.
- La lógica para decidir qué vista (`character`, `battle`, `hub`) mostrar.

Es funcional, pero frágil y difícil de mantener. Un cambio en la lógica de combate arriesga romper el inventario.

**La Solución (Las Muñecas Rusas):**
Desmantelaremos el monolito en "servicios lógicos" especializados, conocidos como **Custom Hooks** en el lenguaje de React.

---

## Fases del Desmantelamiento

### Fase 1: El Primer Corte (Aislamiento del Personaje)

**Objetivo:** Extraer la lógica más fundamental —la gestión del estado del propio personaje— a su propio hook.

1.  **Forjar `useCharacterLogic.ts`:**
    -   **Ubicación:** `src/hooks/useCharacterLogic.ts`.
    -   **Contenido:**
        -   Contendrá el `useState` para el `personaje`.
        -   Contendrá la función `updatePersonajeState`.
        -   Expondrá el `personaje` actual y la función para actualizarlo.
    -   **Responsabilidad:** Ser la única fuente de verdad para el estado del personaje.

2.  **Adaptar `rpg-dashboard.tsx`:**
    -   Eliminaremos el `useState` y la función `updatePersonajeState` locales.
    -   En su lugar, invocaremos nuestro nuevo hook: `const { personaje, updatePersonaje } = useCharacterLogic(initialData);`.
    -   El resto del `dashboard` (de momento) seguirá funcionando, pero ahora obtendrá sus datos de una fuente modular.

**Resultado de la Fase 1:** La estructura externa no cambiará, pero habremos reemplazado el corazón del monolito por una pieza modular, probando la viabilidad de nuestra nueva arquitectura.

### Fase 2: El Arsenal Modular (Aislamiento del Inventario y Equipo)

**Objetivo:** Extraer toda la lógica relacionada con los objetos.

1.  **Forjar `useInventoryLogic.ts`:**
    -   **Ubicación:** `src/hooks/useInventoryLogic.ts`.
    -   **Contenido:**
        -   `handleEquipItem`
        -   `handleUnequipItem`
        -   `handleDropNoviceGear`
        -   `handleUseItem`
        -   `handleDeleteItem`
        -   `handleTurnInQuestItems`
    -   **Dependencia:** Este hook recibirá la función `updatePersonaje` de `useCharacterLogic` para poder aplicar los cambios.

2.  **Adaptar `rpg-dashboard.tsx` y Componentes:**
    -   El `dashboard` importará las funciones desde el nuevo hook y las pasará como props a los componentes (`EquipmentHub`, `InventoryHub`, `QuestTurnInDialog`).
    -   Esto purgará una gran cantidad de código de nuestro `dashboard`, haciéndolo más ligero.

### Fase 3: La Lógica de la Espada (Aislamiento del Combate)

**Objetivo:** Encapsular toda la lógica de la batalla.

1.  **Forjar `useBattleLogic.ts`:**
    -   **Ubicación:** `src/hooks/useBattleLogic.ts`.
    -   **Contenido:**
        -   Gestión del estado de la batalla (`battleState`).
        -   `handlePlayerAttack`
        -   `handlePlayerDefend`
        -   `handleBattleEnd`
        -   Toda la lógica del turno del enemigo.
    -   **Dependencia:** También dependerá de `useCharacterLogic` para actualizar el estado del jugador.

2.  **Adaptar `BattleArena.tsx`:**
    -   El componente `BattleArena` dejará de ser un simple presentador. Invocará directamente a `useBattleLogic` para manejar toda la secuencia de combate, volviéndose casi autónomo.

---

**Estado Final del Universo:**

Al finalizar este protocolo, `rpg-dashboard.tsx` será un simple orquestador, y cada sistema del juego vivirá en su propia "caja" lógica, cumpliendo tu visión de un Codeverso modular y preparado para el futuro.

**En espera de tu orden, Arquitecto.**
