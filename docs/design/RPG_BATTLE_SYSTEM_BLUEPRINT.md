# Prompt Maestro: El Núcleo del Sistema de Combate

## Objetivo

Este documento es el plano lógico y funcional para implementar cualquier batalla por turnos en el Codeverso. Define las reglas, los estados y los flujos de datos necesarios para un sistema de combate robusto, escalable y coherente. Este es el núcleo que se debe invocar para crear encuentros, ya sea contra un simple goblin o un jefe de capítulo.

La estética debe seguir la visión "pixel art retro" y de "Cristal Arcano" de la aplicación.

## 1. Estructura de Datos Fundamentales

### a) El Personaje (`Personaje`)
El objeto `Personaje` es la fuente de verdad para el poder y el estado del jugador. Debe contener, como mínimo:
- Atributos (fuerza, inteligencia, etc.)
- Estadísticas Derivadas (HP, Maná, Ataque, Defensa)
- Equipo (`equipo`)
- Inventario (`inventario`)

### b) El Enemigo (`Enemy`)
El objeto `Enemy` define al adversario. Debe contener:
- Nombre, Nivel, HP actual y máximo.
- Estadísticas de combate (Ataque, Defensa).
- Habilidades (una lista de acciones que puede realizar).
- **Tabla de Recompensas (`battleRewards`):** Un objeto que define la `xpGained`, `codexGained` y el `loot` (una lista de ítems `EquipmentItem` o `InventoryItem`) que se otorga al ser derrotado.

### c) El Estado de la Batalla
Un objeto de estado que gestione la batalla actual. Debe incluir:
- El objeto `Enemy` actual.
- Una lista de `BattleLogEntry` para el registro de combate.
- Un indicador del ganador (`winner: 'player' | 'enemy' | null`).
- Un booleano para controlar el turno (`isPlayerTurn: boolean`).

## 2. Flujo Lógico del Combate

### a) Inicio de la Batalla
1.  **Invocación:** Se genera una instancia del `Enemy` y se inicializa el estado de la batalla.
2.  **Restauración (Para Simulaciones):** Si es una batalla de entrenamiento, el HP, Maná y Energía del personaje se restauran a sus valores máximos. Para batallas reales, el personaje entra con su estado actual.
3.  **Determinación del Primer Turno:** Se compara la `agilidad` del jugador con la del enemigo. Por defecto, el jugador ataca primero, a menos que la agilidad del enemigo sea significativamente mayor. `isPlayerTurn` se establece en `true`.
4.  **Registro Inicial:** Se añade un mensaje al log de combate: "¡Un [Nombre del Enemigo] aparece!".

### b) Turno del Jugador
1.  La interfaz de usuario está habilitada. El jugador puede seleccionar una acción (Atacar, Habilidad, Objeto, Huir).
2.  **Si el jugador ataca:**
    *   Se ejecuta una tirada de dados simulada (ej. 1-7) para determinar el tipo de golpe (normal, potente, crítico).
    *   Se calcula el daño final basado en el `ataqueFisico` o `ataqueMagico` del personaje y el tipo de golpe.
    *   Se resta el daño al HP del enemigo.
    *   Se añade un mensaje detallado al log de combate.
3.  **Transición de Turno:** `isPlayerTurn` se establece en `false`.

### c) Turno del Enemigo
1.  La interfaz de usuario del jugador está deshabilitada.
2.  Se introduce un breve retraso (ej. 1.5 segundos) para simular la "decisión" del enemigo.
3.  **El enemigo ataca:**
    *   La IA del enemigo elige una acción (ataque básico, habilidad especial).
    *   Se calcula el daño basado en las estadísticas del enemigo.
    *   Se resta el daño al `hpActual` del personaje del jugador.
    *   Se añade un mensaje detallado al log de combate.
4.  **Transición de Turno:** `isPlayerTurn` se establece en `true`.

### d) Fin de la Batalla
La batalla termina cuando el HP del jugador o del enemigo llega a 0.

1.  **Victoria del Jugador (`enemy.hp <= 0`):**
    *   Se establece `winner: 'player'`.
    *   Se llama a la función `handleBattleEnd`.
    *   Se procesan las `battleRewards` del enemigo:
        *   Se añade XP y Codex al personaje.
        *   Se itera sobre la lista `loot`. Para cada ítem:
            *   **Clonación Profunda:** Se crea una copia única del ítem (`JSON.parse(JSON.stringify(item))`) para evitar errores de referencia.
            *   **Lógica de Duplicados:** Se comprueba si un ítem con el mismo `id` ya existe en el inventario o equipo del jugador.
            *   Si no existe, se añade a `inventario.equipamiento`.
            *   Si ya existe, se añade al `inventario.otro` (el Búnker de Excedentes).
    *   Se comprueba si se ha desbloqueado algún logro (ej. "Primera Victoria").
    *   Se muestran notificaciones (`toast`) al jugador por las recompensas y logros.

2.  **Derrota del Jugador (`personaje.hp <= 0`):**
    *   Se establece `winner: 'enemy'`.
    *   Se aplican las penalizaciones por derrota (ej. pérdida de XP, reaparición en la última iglesia).
    *   Se muestra una notificación de derrota.

## 3. Lógica de Estado Persistente (Simulación vs. Real)

### a) Batallas Reales (Modo Historia)
- El estado del `Personaje` es siempre el que está guardado en la base de datos (Firestore).
- Cada cambio (daño recibido, ítem usado) se debe persistir en la base de datos al final de la batalla o en puntos de guardado.

### b) Batallas de Simulación (Entrenamiento)
- Para evitar escribir en la base de datos constantemente, la simulación debe usar `sessionStorage` para mantener un estado temporal.
- **Inicio de Simulación:** Se comprueba `sessionStorage` por un `trainingPersonaje`. Si existe, se carga. Si no, se crea una copia vacía del personaje real.
- **Durante la Simulación:** Tras cada cambio en el `trainingPersonaje` (botín ganado, HP perdido), el objeto completo se guarda en `sessionStorage`.
- **Fin de la Simulación:** El usuario debe tener un botón para "Finalizar Simulación". Este botón debe limpiar los datos (`trainingPersonaje` y `trainingBattleState`) de `sessionStorage`.

Este prompt maestro servirá como nuestra guía canónica para asegurar que cada nueva batalla que forjemos sea tan robusta y funcional como la que acabamos de perfeccionar.
