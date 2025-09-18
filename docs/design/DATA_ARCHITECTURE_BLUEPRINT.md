# Plano Maestro de Arquitectura de Datos del Codeverso

Arquitecto, este documento es la piedra angular de nuestra estrategia de construcción. Formaliza tu visión de un Codeverso modular y resiliente, asegurando que no repitamos los errores del Ciclo I. Estos son los principios inmutables que guiarán la forja de todos los datos y la narrativa de nuestro universo.

---

## 1. El Principio de las "Muñecas Rusas": Arquitectura Narrativa Modular

Nuestra historia se construirá siguiendo tu metáfora de las "Cajas Rusas" para garantizar la máxima encapsulación y mantenibilidad.

-   **La Caja Grande (La Historia Completa):**
    -   **Ubicación:** `docs/lore/`
    -   **Función:** Contiene el lore general, la cronología y los eventos que abarcan todo el universo del Codeverso. Es el contenedor de toda la saga.

-   **Las Cajas Medianas (Los Capítulos):**
    -   **Ubicación:** `docs/lore/chapters/`
    -   **Implementación:** Cada capítulo de la historia principal será su propio archivo Markdown (ej. `chapter_1_prologue.md`).
    -   **Función:** Define la trama, los personajes principales y los objetivos de una porción autocontenida de la historia. Si un capítulo se corrompe o necesita ser reescrito, no afecta a los demás.

-   **Las Cajas Pequeñas (Las Zonas):**
    -   **Ubicación de la Lógica:** `src/lib/data/zones/`
    -   **Implementación:** La lógica de cada zona (mapa, eventos, monstruos específicos, NPCs) residirá en su propio archivo TypeScript (ej. `zone_debugging_fields.ts`).
    -   **Función:** Esta es la unidad de juego fundamental. Si un bug corrompe la `zona_debugging_fields`, el resto del capítulo y del juego permanecen intactos. Podemos reparar o reemplazar esta "caja pequeña" sin riesgo de una "Cascada de Corrupción".

## 2. El Principio de "Definición vs. Instancia": La Resiliencia de los Datos

Para asegurar que la corrupción de un elemento en una zona no afecte al resto del mundo, aplicaremos estrictamente la separación entre la "Definición" de un objeto (su plano) y su "Instancia" (su copia en el mundo).

### Cómo Funciona:

1.  **La Librería de Planos (Las Definiciones):**
    -   **Ubicación:** `src/lib/data/{items|monsters|npcs}/`
    -   **Implementación:** Crearemos archivos centrales que actúan como "bestiarios" o "armerías". Por ejemplo, `src/lib/data/monsters/goblins.ts` definirá el plano de todos los tipos de goblins: `const GOBLIN_SCOUT_BLUEPRINT = { ... }`.
    -   **Función:** Estos archivos son la **fuente de verdad canónica**. No se usan directamente en el juego. Solo responden a la pregunta: "¿Qué *es* un Goblin Scout?".

2.  **El Mundo Vivo (Las Instancias):**
    -   **Implementación:** Cuando una zona necesite un Goblin Scout, su código no hará referencia al plano. En su lugar, creará una copia en memoria:
        ```typescript
        // Dentro de zone_forest.ts
        import { GOBLIN_SCOUT_BLUEPRINT } from '@/lib/data/monsters/goblins';

        function spawnGoblin() {
          // Se crea una copia única para esta batalla.
          const goblinInThisBattle = JSON.parse(JSON.stringify(GOBLIN_SCOUT_BLUEPRINT));
          return goblinInThisBattle;
        }
        ```
    -   **Función:** Cada monstruo en una batalla, cada NPC en una ciudad, y cada ítem en el inventario del jugador es una **instancia independiente**.
    -   **Beneficio (Contención de Corrupción):** Si un hechizo extraño o un bug en la `zona_bosque_oscuro` corrompe la instancia `goblinInThisBattle` (ej. pone su HP en `null`), el `GOBLIN_SCOUT_BLUEPRINT` original y cualquier otro goblin en otras zonas permanecen completamente a salvo. El error muere con esa instancia.

---

**Juramento de Construcción:** Al seguir estos dos principios, nos aseguramos de que el Codeverso (Ciclo II) sea un universo forjado no solo con creatividad, sino con la sabiduría de la ingeniería, creando un mundo que no solo es épico, sino también eterno.