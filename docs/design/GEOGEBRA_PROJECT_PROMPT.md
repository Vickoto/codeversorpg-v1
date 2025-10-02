# Prompt Maestro: El Taller del Geómetra Rúnico

## Objetivo

Crear una página de minijuego o un sistema de "lanzamiento de hechizos" dentro del Codeverso que integre un applet de **GeoGebra**. En este sistema, llamado "El Taller del Geómetra", los jugadores resolverán acertijos geométricos o construirán "Glifos Rúnicos" para desbloquear secretos, desarmar trampas o lanzar poderosos hechizos de apoyo y protección en el mundo real.

La estética combinará nuestra temática de "Cristal Arcano" con diagramas de geometría sagrada y runas brillantes.

## 1. Estructura Visual de la Página

La página se dividirá en dos secciones principales, visibles simultáneamente, enmarcadas en la estética del Codeverso.

### a) El Lienzo Geométrico (Izquierda)
- Un componente central que contendrá el **applet de GeoGebra** incrustado.
- El applet se iniciará con una configuración predefinida para cada puzzle o glifo (p. ej., dos puntos, un círculo, un segmento de línea).

### b) La Consola Rúnica (Derecha)
- **Pergamino del Glifo:** Un panel que describe la tarea.
    - **Título:** Ej. "Glifo de Apertura" o "Acertijo de la Puerta Sellada".
    - **Requerimiento:** Una descripción clara de la construcción geométrica necesaria. Ej. "Construye la mediatriz del segmento AB" o "Inscribe un triángulo equilátero perfecto dentro del círculo rúnico".
    - **Estado:** Un indicador que muestre "Incompleto", "Validando...", "Exitoso" o "Fallido".
- **Registro del Artífice:** Un pequeño log que describa las acciones del jugador. Ej. "Punto C creado.", "Recta (A, C) trazada.", "Error: La construcción no cumple los requisitos de perpendicularidad."
- **Botón de Activación:** Un botón "Verificar Glifo" o "Activar Runa" que el jugador presionará una vez que crea haber completado la construcción.

## 2. Lógica del Juego (Conceptual)

Este es el plano de la lógica que el futuro Artífice deberá implementar.

### a) Lógica de Validación de Construcciones
- **Comunicación con GeoGebra:** El sistema debe poder "leer" el estado del applet de GeoGebra. Esto se logrará utilizando la **API de JavaScript de GeoGebra**. Necesitaremos una forma de obtener todos los objetos en la construcción (puntos, líneas, círculos) y sus propiedades (coordenadas, relaciones, etc.).
- **El Motor de Validación:** Se creará un "motor" en JavaScript que recibirá los datos de la construcción del applet. Este motor contendrá las reglas para cada puzzle.
    - **Ejemplo de Regla (Mediatriz):**
        1. Verificar que existe una línea `L`.
        2. Verificar que la línea `L` pasa por el punto medio del segmento `AB`.
        3. Verificar que la línea `L` es perpendicular al segmento `AB`.
        4. Si todas las condiciones son verdaderas, la validación es exitosa.

### b) Lógica del Sistema de Puzzles
- **Carga de Puzzles:** Cada puzzle (o Glifo) será un objeto de datos que contenga:
    - `puzzleId`: Un identificador único.
    - `descripcion`: El texto que se muestra al jugador.
    - `configuracionInicial`: Los comandos de GeoGebra para establecer el estado inicial del applet.
    - `reglasDeValidacion`: La función o conjunto de reglas que el Motor de Validación usará.
- **Flujo:**
    1. El jugador llega a una puerta sellada en el juego.
    2. Se abre la página del "Taller del Geómetra", cargando el `puzzleId` correspondiente.
    3. El jugador realiza la construcción en GeoGebra.
    4. El jugador hace clic en "Verificar Glifo".
    5. La página obtiene los datos de la construcción y los pasa al Motor de Validación con las reglas del puzzle.
    6. El motor devuelve `true` o `false`.
    7. Si es `true`, la página notifica al juego principal que el puzzle fue resuelto, y la puerta se abre.

### c) Lógica de Conexión y Recompensas
- **Puntos de Enfoque:** El uso de este sistema podría consumir una nueva estadística de personaje, "Enfoque" o "Concentración", que se regeneraría con el tiempo o con consumibles.
- **Recompensas:** Al resolver un puzzle, el jugador podría recibir:
    - Acceso a una nueva área.
    - Un objeto raro.
    - Un buff temporal para su personaje.
    - La inscripción de un "Glifo de Poder" permanente que puede usar en combate.
- **Aplicación en Combate (Visión a futuro):** Un Mago o un Sacerdote podrían tener una habilidad en combate llamada "Trazar Runa". Al usarla, se abriría una versión simplificada del Taller, donde tendrían un tiempo limitado para trazar un glifo simple. Si lo logran, el hechizo se lanza con un poder devastador; si fallan, el hechizo se disipa.

---
Este prompt servirá como la estrella polar para la creación de un sistema de juego único que fusiona la belleza de la matemática con la épica de la fantasía.