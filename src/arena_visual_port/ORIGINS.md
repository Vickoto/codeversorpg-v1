# Manifiesto de Origen del Arca Visual

Arquitecto, este documento es el registro canónico de cada papiro contenido en esta arca visual. Detalla su origen y su propósito fundamental dentro del núcleo del universo de simulación.

---

### **Componentes de Interfaz Esenciales (UI)**

-   **Archivo:** `src/arena_visual_port/ArenaLayout.tsx`
    -   **Origen:** Lógica visual de `src/app/training/battle/page.tsx`.
    -   **Propósito:** Es el "Lienzo de la Arena". Renderiza la disposición de los combatientes (héroes y enemigos) y los elementos base de la UI. Contiene la lógica de porte dinámico para ajustar el tamaño de los personajes.

-   **Archivo:** `src/arena_visual_port/CharacterCard.tsx`
    -   **Origen:** `src/components/CharacterCard.tsx` (con modificaciones).
    -   **Propósito:** Componente de UI reutilizable que muestra la información vital de un combatiente (avatar, HP, etc.). Ha sido modificado para aceptar un `groupSize` y ajustar su tamaño dinámicamente.

-   **Archivo:** `src/arena_visual_port/AttackScreen.tsx`
    -   **Origen:** Lógica de UI de `src/app/training/battle/page.tsx`.
    -   **Propósito:** La "Consola de Mando". Muestra los botones de acción principales (Atacar, Habilidades) y gestiona la visibilidad de la ventana de habilidades.

-   **Archivo:** `src/arena_visual_port/SkillsWindow.tsx`
    -   **Origen:** `src/components/SkillsWindow.tsx`.
    -   **Propósito:** El "Grimorio de Combate". Muestra la lista de habilidades del personaje activo para que el jugador pueda seleccionarlas.

-   **Archivo:** `src/arena_visual_port/EffectsHandler.tsx`
    -   **Origen:** Lógica de efectos de `src/app/training/battle/page.tsx`.
    -   **Propósito:** El "Orquestador de Efectos". Es una capa que se encarga de renderizar todos los efectos visuales flotantes (números de daño, curación) sobre la arena.

-   **Archivo:** `src/arena_visual_port/FloatingNumber.tsx`
    -   **Origen:** `src/components/FloatingNumber.tsx`.
    -   **Propósito:** El "Sello Flotante". Representa un único número de daño o curación que aparece y se desvanece.

-   **Archivo:** `src/arena_visual_port/types.ts`
    -   **Origen:** `src/core-universe/types.ts` (adaptado).
    -   **Propósito:** El "ADN de la Arena Visual". Define las estructuras de datos mínimas (`Character`, `Skill`, `Effect`) necesarias para que los componentes visuales funcionen de manera aislada.
