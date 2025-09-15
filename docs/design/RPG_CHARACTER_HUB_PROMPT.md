# Prompt: Página del Panel de Personaje (Hub) del Code RPG Verso

## Objetivo

Crear una página de panel de control (Hub) visualmente atractiva y funcional para el "Code RPG Verso". Esta página será la "Hoja de Personaje" principal, donde el jugador puede ver toda la información relevante de su aventurero de un solo vistazo. La página debe ser un prototipo autocontenido, usando datos simulados.

La estética debe ser coherente con el resto de la aplicación: un estilo "pixel art retro" con elementos de "glassmorphism" (cristal esmerilado).

## 1. Estructura Visual y Layout

La página debe tener un layout de tres columnas sobre un fondo oscuro y temático.

### a) Columna Izquierda: Identidad y Progreso

Esta sección contiene la información fundamental del personaje.
- **Avatar:** Una imagen grande del avatar del personaje en la parte superior. Debajo, un botón "Cambiar Avatar" que (para este prototipo) simplemente cambia la imagen a otro placeholder.
- **Identidad:**
    - **Nombre:** Grande y prominente.
    - **Apodo:** Justo debajo del nombre, entre comillas.
    - **Raza y Clase:** Mostradas juntas (ej: "Elfo Mago").
- **Nivel y Experiencia:**
    - **Nivel:** Mostrado de forma clara (ej: "Nivel 5").
    - **Barra de XP:** Una barra de progreso visual que muestre la experiencia actual y la necesaria para el siguiente nivel (ej: 150/400 XP).
- **Botones de Navegación:** Botones estilizados para "Inventario Completo", "Libro de Misiones" y "Árbol de Habilidades".

### b) Columna Central: Atributos y Estadísticas

El corazón de la página, donde el jugador gestiona su poder.
- **Título:** "Atributos Primarios".
- **Lista de Atributos:** Una lista clara de los 7 atributos (VIT, STR, AGI, INT, DEX, CON, LUK).
    - Cada fila debe mostrar: `[Nombre del Atributo] [Valor Actual] [+]`. El botón `[+]` estaría deshabilitado si no hay puntos para asignar.
- **Puntos Disponibles:** Un contador visible que muestre "Puntos para Asignar: X".
- **Estadísticas Derivadas:** Debajo de los atributos primarios, muestra estadísticas calculadas importantes:
    - **Puntos de Vida (HP):** ej: 85 / 120
    - **Puntos de Poder (PP):** (Esto es conceptual, muestra un valor general, ej: 100/100)
    - **Daño de Ataque:** (ej: 25-40)
    - **Prob. de Crítico:** (ej: 5%)

### c) Columna Derecha: Equipo y Logros

Un resumen del equipo actual y los hitos importantes.
- **Título:** "Equipo Equipado".
- **Ranuras de Equipo:** Una representación visual de las ranuras de equipo del personaje. Usa iconos placeholder para cada ranura:
    - `Cabeza:` [Nombre del Casco]
    - `Torso:` [Nombre de la Armadura]
    - `Arma:` [Nombre del Arma]
    - `...` (y otras ranuras como piernas, pies, accesorios).
    - Al pasar el ratón sobre un ítem, debería aparecer un tooltip con sus estadísticas.
- **Título:** "Logros Notables".
- **Lista de Logros:** Una lista desplazable de los logros más importantes desbloqueados por el jugador (ej: "Asesino de Orcos", "Maestro de Python: Nivel 3", "Acceso al Bosque Negro: CONCEDIDO").

## 2. Lógica y Datos (Simulados)

Para construir esta página, utiliza un único objeto de personaje simulado en el código. Esto desacopla la UI de la base de datos. Guía a la IA para que cree y use un objeto similar a este:

```javascript
// Objeto de datos simulado para el personaje
const personajeSimulado = {
  nombre: "Aerith",
  apodo: "La Tejedora de Código",
  raza: "Elfa del Código",
  clase: "Mago",
  nivel: 8,
  xp: 150,
  xpSiguienteNivel: 400,
  puntosDisponibles: 3,
  atributos: {
    VIT: 12,
    STR: 8,
    AGI: 14,
    INT: 22,
    DEX: 15,
    CON: 10,
    LUK: 13,
  },
  statsDerivadas: {
    hpActual: 110,
    hpMax: 150,
    dañoMin: 30,
    dañoMax: 55,
  },
  equipo: {
    cabeza: { nombre: "Capucha de Iniciado", stats: { INT: "+2" } },
    torso: { nombre: "Túnica de Tejido Rúnico", stats: { VIT: "+5" } },
    arma: { nombre: "Vara de Cristal", stats: { "Daño Mágico": "+10" } },
  },
  logros: [
    "Maestro de Python: Nivel 1 Derrotado",
    "Acceso a la Ciudad de Sintaxis: CONCEDIDO",
    "Asesino de Goblins",
  ],
  avatarUrl: "https://picsum.photos/seed/1/200/200",
};
```

Esta estructura de datos debe ser la única fuente de verdad para renderizar toda la información en la página del Hub.
