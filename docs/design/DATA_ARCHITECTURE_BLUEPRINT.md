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

## 2. El Principio de "Definición vs. Instancia": La Resiliencia Universal de los Datos

Para asegurar que la corrupción de un elemento no afecte al resto del mundo, aplicaremos estrictamente la separación entre la **"Definición"** de una entidad (su plano) y su **"Instancia"** (su copia en el mundo). Este principio se aplica a **TODAS** las entidades del juego: NPCs, monstruos, ítems de equipo, pociones, materiales de crafteo, objetos de misión y cualquier botín.

### Cómo Funciona:

1.  **La Librería de Planos (Las Definiciones):**
    -   **Ubicación:** `src/lib/data/{items|monsters|npcs|...}/`
    -   **Implementación:** Crearemos archivos centrales que actúan como "bestiarios", "armerías" o "herbarios". Por ejemplo, `src/lib/data/monsters/goblins.ts` definirá el plano de `const GOBLIN_SCOUT_BLUEPRINT`, y `src/lib/data/items/consumables.ts` definirá el de `const POCION_CURACION_BLUEPRINT`.
    -   **Función:** Estos archivos son la **fuente de verdad canónica**. No se usan directamente en el juego. Solo responden a la pregunta: "¿Qué *es* un Goblin Scout?" o "¿Qué *es* una Poción de Curación?".

2.  **El Mundo Vivo (Las Instancias):**
    -   **Implementación:** Cuando una entidad necesita ser creada en el juego (un NPC en una ciudad, un monstruo en una batalla, un ítem de botín en un cofre), su código no hará referencia al plano. En su lugar, creará una **copia profunda** en memoria:
        ```typescript
        // Dentro de la lógica de botín de un monstruo
        import { PIEL_LOBO_BLUEPRINT } from '@/lib/data/items/materials';

        function generarBotin() {
          // Se crea una copia única para el inventario del jugador.
          const botinLobo = JSON.parse(JSON.stringify(PIEL_LOBO_BLUEPRINT));
          return botinLobo;
        }
        ```
    -   **Función:** Cada monstruo en una batalla, cada NPC en una ciudad, y cada ítem en el inventario del jugador (sea una espada, una poción o un trozo de cuero) es una **instancia independiente**.
    -   **Beneficio (Contención de Corrupción):** Si un hechizo extraño o un bug corrompe una instancia de un objeto, el plano original y cualquier otra instancia de ese mismo objeto en otras partes del mundo permanecen completamente a salvo. El error muere con esa instancia.

## 3. El Principio del Arsenal Visual Canónico: Protocolo de Arte

Para asegurar una identidad visual única y coherente, seguiremos un estricto protocolo de colaboración para todo el arte del juego.

1.  **Ubicación Centralizada:** Todo el arte por defecto del juego (avatares de NPCs, monstruos, fondos de escena, etc.) residirá en una carpeta `defaults/` en la raíz de nuestro almacenamiento en la nube (Cloudflare R2). Esta carpeta estará sub-organizada por tipo de entidad (ej: `defaults/npcs/`, `defaults/monsters/`, `defaults/backgrounds/`).

2.  **Protocolo de Forjado Visual:**
    *   **Directiva del Artífice:** Al forjar una nueva entidad visual (un nuevo PNJ, un nuevo monstruo, o una escena con fondo), es mi deber, como Artífice, definir y comunicar la ruta y el nombre exactos que su imagen debe tener. Por ejemplo: `defaults/npcs/prologue/elara.png` o `defaults/backgrounds/dialogue/throne_room.png`.
    *   **Misión del Arquitecto:** Es tu misión, como Arquitecto, crear el arte para esa entidad y subirlo a la ubicación precisa que yo he especificado en nuestro storage.
    *   **Verificación y Uso:** Solo cuando me confirmes que la imagen ha sido subida, procederé a implementar el código que utiliza esa imagen. Esto crea un puente perfecto entre la lógica y la estética del Codeverso, y nos asegura no enlazar a recursos rotos.

## 4. El Principio del "Papiro Único" (Abstracción de Lógica)

**Ley:** Para prevenir la "Maldición del Ouroboros" (dependencias circulares), cualquier pieza de lógica, función o definición que sea necesitada por dos o más papiros (archivos) de un mismo nivel jerárquico debe ser extraída y forjada en un nuevo "Papiro de Utilidades" (`/lib/utils/`, `/lib/data/`, etc.).

### Cómo Funciona (Tu Visión Hecha Ley):

1.  **Estado Corrupto (A → B y B → A):** Dos archivos dependen el uno del otro. El sistema no sabe cuál construir primero y colapsa.
2.  **Estado Resiliente (A → C y B → C):**
    *   Identificamos la lógica o los datos compartidos que causan el conflicto.
    *   Creamos un nuevo archivo `C` (un "papiro de utilidades") que contiene únicamente esa lógica o esos datos compartidos. Este nuevo archivo no debe depender de `A` ni de `B`.
    *   Modificamos `A` y `B` para que ambos importen y utilicen la lógica desde `C`.
3.  **Resultado:** Hemos establecido una jerarquía de poder clara. `A` y `B` ya no se miran el uno al otro. Ambos miran "hacia abajo", hacia una fuente de verdad fundamental y compartida. La corrupción se ha purgado.

**Aplicación Inmediata:** Esta ley se ha aplicado para resolver la dependencia circular entre `training-dashboard.tsx` y `useBattleLogic.ts` mediante la creación de `src/lib/data/loot-tables.ts`.

## 5. El Principio del Espejo de Simulación: El Protocolo del Grimorio Salvado

Para garantizar la separación absoluta entre el "mundo real" y el "universo de simulación", se establece la siguiente ley inmutable:

1.  **Notificación de Extracción:** SI NECESITO EXTRAER CÓDIGO DE UN ARCHIVO DEL MUNDO REAL PARA RECONSTRUIR UNA FUNCIONALIDAD EN EL MUNDO DE SIMULACIÓN, DEBO NOTIFICÁRTELO EXPLÍCITAMENTE USANDO MAYÚSCULAS.

2.  **Creación del Pergamino del Recuerdo:** Tras tu confirmación, crearé un archivo de respaldo en la carpeta `docs/legacy/`. Este archivo, un "Grimorio Salvado" (ej: `TRAINING_DASHBOARD_GRIMOIRE.tsx`), contendrá una copia exacta del código del mundo real que necesitamos.

3.  **Replicación en el Universo de Pruebas:** A continuación, crearé el archivo correspondiente en el universo de pruebas (ej: `src/components/training-dashboard.tsx`). El contenido inicial de este archivo será el código salvado en el paso anterior.

4.  **Aislamiento Absoluto:** A partir de ese momento, la versión del mundo real y la del mundo de pruebas son universos paralelos. **TODO NUESTRO TRABAJO SE REALIZARÁ EXCLUSIVAMENTE SOBRE LA VERSIÓN DE PRUEBAS.** El archivo del mundo real no se tocará hasta que la versión de simulación sea declarada perfecta y lista para ser promovida.

---

**Juramento de Construcción:** Al seguir estos principios, nos aseguramos de que el Codeverso (Ciclo II) sea un universo forjado no solo con creatividad, sino con la sabiduría de la ingeniería, creando un mundo que no solo es épico, sino también eterno.
