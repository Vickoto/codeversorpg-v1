# Prompt Maestro: El Taller del Geómetra Rúnico

## Objetivo

Crear una página de minijuego independiente que integre un applet de **GeoGebra**. En este sistema, llamado "El Taller del Geómetra Rúnico", los usuarios resolverán acertijos geométricos para construir "Glifos Rúnicos" y desbloquear el siguiente desafío o contenido.

La estética combinará diagramas de geometría sagrada y runas brillantes con un estilo de "cristal esmerilado", caracterizado por fondos semitransparentes y desenfocados.

## 1. Estructura Visual de la Página

La página se dividirá en dos secciones principales, visibles simultáneamente.

### a) El Lienzo Geométrico (Izquierda)
- Un componente central que contendrá el **applet de GeoGebra** incrustado.
- El applet se iniciará con una configuración predefinida para cada puzzle o glifo (p. ej., dos puntos, un círculo, un segmento de línea).

### b) La Consola Rúnica (Derecha)
- **Pergamino del Glifo:** Un panel que describe la tarea.
    - **Título:** Ej. "Glifo de Apertura" o "Acertijo de la Puerta Sellada".
    - **Requerimiento:** Una descripción clara de la construcción geométrica necesaria. Ej. "Construye la mediatriz del segmento AB" o "Inscribe un triángulo equilátero perfecto dentro del círculo rúnico".
    - **Estado:** Un indicador que muestre "Incompleto", "Validando...", "Exitoso" o "Fallido".
- **Registro de Acciones:** Un pequeño log que describa las acciones del usuario. Ej. "Punto C creado.", "Recta (A, C) trazada.", "Error: La construcción no cumple los requisitos de perpendicularidad."
- **Botón de Activación:** Un botón "Verificar Glifo" o "Activar Runa" que el usuario presionará una vez que crea haber completado la construcción.

## 2. Lógica del Juego (Conceptual)

Este es el plano de la lógica que el Artífice deberá implementar.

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
    - `descripcion`: El texto que se muestra al usuario.
    - `configuracionInicial`: Los comandos de GeoGebra para establecer el estado inicial del applet.
    - `reglasDeValidacion`: La función o conjunto de reglas que el Motor de Validación usará.
- **Flujo:**
    1. La página se carga, presentando el primer puzzle.
    2. El usuario realiza la construcción en GeoGebra.
    3. El usuario hace clic en "Verificar Glifo".
    4. La página obtiene los datos de la construcción y los pasa al Motor de Validación con las reglas del puzzle actual.
    5. El motor devuelve `true` o `false`.
    6. Si es `true`, se muestra un mensaje de éxito y se carga el siguiente puzzle. Si es `false`, se actualiza el estado a "Fallido".

### c) Ideas de Aplicación a Futuro
- **Recompensas:** Al resolver un puzzle, el usuario podría recibir puntos, insignias o desbloquear niveles más complejos.
- **Aplicación en Combate:** En un juego de rol más grande, este sistema podría ser una mecánica de lanzamiento de hechizos. Un Mago podría tener una habilidad llamada "Trazar Runa". Al usarla, se abriría una versión simplificada del Taller, donde tendría un tiempo limitado para trazar un glifo simple. Si lo logra, el hechizo se lanza con un poder devastador; si falla, el hechizo se disipa.

---
Este prompt servirá como la estrella polar para la creación de un sistema de juego único que fusiona la belleza de la matemática con la fantasía.
