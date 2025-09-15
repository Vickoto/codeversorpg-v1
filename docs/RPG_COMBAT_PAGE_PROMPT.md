# Prompt: Página de Demostración del Sistema de Combate del Code RPG Verso

## Objetivo

Crear una única página web visualmente atractiva y funcional que sirva como una demostración completa del sistema de combate y la lógica de personaje del "Code RPG Verso". La página debe ser un prototipo autocontenido que muestre todas las mecánicas clave sin necesidad de una base de datos real (puedes usar objetos de datos simulados en el código).

La estética debe seguir la visión "pixel art retro" de la aplicación.

## 1. Estructura Visual de la Página

La página se dividirá en tres secciones principales, visibles al mismo tiempo:

### a) La Arena (Sección Superior)
- Un área visual que muestre al **Avatar del Jugador** a la izquierda y a un **Monstruo Jefe** a la derecha. Utiliza placeholders para estas imágenes, pero deja el espacio claramente definido.
- Debajo de cada personaje, muestra su **Nombre**, **Nivel**, y una **barra de HP (Puntos de Vida)**.
- El fondo de esta sección debe ser una imagen de una arena de combate épica. Deja un placeholder para esta imagen.

### b) La Consola de Combate (Sección Inferior Izquierda)
- **Log de Combate:** Un cuadro de texto que se actualice turno por turno, describiendo las acciones. Ej: "Aragorn ataca. ¡Golpe Crítico! Inflige 150 de daño a Orco Jefe.", "Orco Jefe usa 'Golpe Brutal'. Falla.".
- **Menú de Acciones del Jugador:** Una lista de botones para las 5 habilidades equipadas (1 ataque normal, 4 especiales). Cada botón debe mostrar el nombre de la habilidad y sus PP (Puntos de Poder) restantes. Ej: "Corte Rápido (8/10 PP)". También debe haber botones para "Inventario" y "Huir".

### c) El Panel de Personaje (Sección Inferior Derecha)
- Una vista detallada y en tiempo real del personaje del jugador.
- **Identidad:** Avatar del personaje (debe haber un botón para "cambiar avatar" que simplemente cambie la imagen del placeholder), Nombre, Raza, Clase y Nivel.
- **Estadísticas Primarias:** Muestra los 7 atributos (VIT, STR, AGI, INT, DEX, CON, LUK) y su valor actual.
- **Logros Clave:** Una pequeña sección que muestre logros importantes. Por ejemplo, "Maestro de Python: Nivel 3", "Jefe de Zona: Bosque Negro Derrotado".

## 2. Lógica del Juego a Implementar (Sin Código)

Ahora, guía a la IA para que implemente la lógica. No le des el código, explícale las reglas que debe seguir.

### a) Lógica del Combate por Turnos
- El combate comienza. El jugador ataca primero por defecto (a menos que la AGI del monstruo sea más del doble que la del jugador).
- **Turno del Jugador:** Al hacer clic en una habilidad, simula una tirada de dados (1-7) para determinar el daño (1-4: Mínimo, 5-6: Máximo, 7: Crítico). Calcula el daño final basándote en las fórmulas de nuestro diseño. Reduce el HP del monstruo y actualiza su barra de vida. Actualiza el log de combate.
- **Turno del Monstruo:** Si el HP del monstruo es > 0, él ataca. Simula la misma tirada de dados y reduce el HP del jugador. Actualiza la barra de vida del jugador y el log.
- El combate termina cuando el HP de uno de los dos llega a 0. Muestra un mensaje de "VICTORIA" o "DERROTA".

### b) Lógica de Progresión y Requisitos
- **Niveles de Zona:** No implementes el mapa, pero simula la lógica. Haz que en la sección "Logros" se muestre "Acceso al Bosque Negro: REQUERIDO". Cuando el jefe sea derrotado (simulado), este logro debe cambiar a "Acceso al Bosque Negro: CONCEDIDO". Esto demuestra el sistema de prerrequisitos para viajar entre zonas.
- **Logros:** Simula un sistema de logros. Al derrotar al jefe, añade "Asesino de Orcos" a la lista de logros en el panel del personaje.

### c) Lógica del Inventario (Conceptual)
- **Bases de Datos Imaginarias:** Dile a la IA que imagine el inventario como una base de datos relacional, sin implementarla.
- **Asociación de Equipo:** La lógica debe entender que un ítem de tipo "Casco" solo puede equiparse en la ranura de la cabeza, un "Peto" en la del torso, etc. Al mostrar las estadísticas del personaje, estas deben reflejar los bonos del equipo "equipado" (simulado). Crea un objeto de datos para el personaje que tenga una sección `equipo` con claves como `cabeza`, `torso`, `arma`, etc.
- **Ejemplo:** Si el personaje tiene equipado un `cascoDeHierro: { defensa: +5 }`, el stat de `Defensa` total en el panel debe mostrar el valor base + 5.

### d) Lógica de Estados
- El personaje debe tener un estado (por ejemplo, en un objeto de datos) que refleje si está `enCombate`, `explorando`, `enCiudad`. La UI debe reaccionar a esto (aunque en esta página, siempre estará `enCombate`).

### e) Sistema de Clases y Habilidades (Detallado)
- **Especialización:** El jugador comienza como "Novato del Código". Al llegar al **Nivel 10** y completar una misión, elige una de las clases avanzadas.
- **Árbol de Habilidades Dual:** Cada clase tiene dos árboles de habilidades. Al subir de nivel, el jugador puede elegir qué habilidad aprender, permitiendo especialización en daño, defensa, curación, etc.
- **Crea 5 habilidades para cada clase**, demostrando la dualidad de sus árboles de habilidades.

#### 1. Novato del Código (Clase Inicial)
*   **Ataque Básico (Daño):** Un golpe simple.
*   **Estudiar Manual (Buff):** Aumenta la INT en un 10% durante 3 turnos.
*   **Primer Auxilio (Curación):** Restaura una pequeña cantidad de HP.
*   **Tirar Piedra (Daño):** Un ataque a distancia de bajo daño.
*   **Posición Defensiva (Buff):** Aumenta la defensa en un 10% durante 3 turnos.

#### 2. Guerrero (STR/VIT)
*   **Árbol de Daño:**
    *   **Corte Poderoso:** Un ataque físico potente.
    *   **Grito de Guerra:** Aumenta el STR del guerrero durante 3 turnos.
*   **Árbol de Defensa:**
    *   **Provocar:** Obliga al enemigo a atacarte durante 2 turnos.
    *   **Escudo de Hierro:** Reduce el próximo daño recibido en un 50%.
    *   **Segundo Aliento:** Restaura un 20% del HP si la vida está por debajo del 30%.

#### 3. Sacerdote (INT/VIT)
*   **Árbol de Curación:**
    *   **Luz Sanadora:** Restaura una cantidad moderada de HP a un aliado.
    *   **Regeneración:** Aplica una curación por turno durante 3 turnos.
    *   **Resurrección (Ultimate):** Revive a un aliado caído con 25% de HP.
*   **Árbol de Daño Mágico:**
    *   **Castigo Divino:** Un ataque de luz con daño moderado.
    *   **Palabra de Dolor:** Aplica un daño por turno (DoT) de tipo sagrado.

#### 4. Mago (INT/DEX)
*   **Árbol de Fuego (Daño Directo):**
    *   **Bola de Fuego:** Daño de fuego instantáneo. Puede causar `Quemadura`.
*   **Árbol de Hielo (Control):**
    *   **Rayo de Escarcha:** Daño de hielo bajo. Puede `Congelar` al enemigo por 1 turno.
*   **Árbol de Rayo (Debuff):**
    *   **Descarga Eléctrica:** Daño de rayo moderado. Puede `Paralizar`, reduciendo la agilidad del enemigo.
*   **Habilidades Mixtas:**
    *   **Muro de Hielo:** Aumenta la defensa de todo el grupo por 2 turnos.
    *   **Lluvia de Meteoros (Ultimate):** Inflige gran daño de fuego a todos los enemigos.

#### 5. Chamán (INT/CON)
*   **Árbol de Invocación:**
    *   **Invocar Lobo Espiritual:** Invoca un lobo manejado por IA que ataca aleatoriamente con "Mordisco" o "Aullido" (que puede reducir la defensa enemiga).
    *   **Invocar Golem de Raíces:** Invoca un golem defensivo que puede usar "Provocar".
*   **Árbol de Aflicción:**
    *   **Dardo Venenoso:** Daño de naturaleza bajo. Alta probabilidad de `Envenenar`.
    *   **Nube de Oscuridad:** Ataque de sombra. Puede causar `Ceguera`, reduciendo la precisión del enemigo.
    *   **Plaga de Insectos (DoT):** Daño de oscuridad por turno.

#### 6. Guardabosques (AGI/DEX)
*   **Árbol de Puntería (Daño a un solo objetivo):**
    *   **Disparo Preciso:** Ataque con alta probabilidad de crítico.
    *   **Tiro Triple:** Lanza 3 flechas en un turno, cada una con un 50% del daño normal.
    - **Flecha Elemental:** El daño cambia según la flecha equipada (fuego, hielo, etc.).
*   **Árbol de Supervivencia (Control y Utilidad):**
    *   **Trampa de Osos:** Coloca una trampa. Si el enemigo ataca físicamente, queda `Aturdido` por 1 turno y recibe daño.
    *   **Ojo de Halcón:** Aumenta la DEX y la probabilidad de crítico del grupo durante 3 turnos.

#### 7. Asesino (AGI/STR)
*   **Árbol de Agilidad (Ataques Rápidos):**
    *   **Ataque Furtivo:** Si se usa en el primer turno, el daño se duplica.
    *   **Daga Veloz:** Un ataque de bajo daño pero con muy alta prioridad de turno (ignora la AGI del enemigo).
*   **Árbol de Venenos (Daño por Turno):**
    *   **Cuchillo Envenenado:** Ataque físico que aplica `Veneno` de larga duración.
    *   **Bomba de Humo:** Reduce la precisión de todos los enemigos.
    - **Golpe Mortal (Ultimate):** Inflige un daño masivo si el HP del enemigo está por debajo del 20%.

---

Este prompt debe guiar la creación de una página que no solo se vea bien, sino que demuestre que la arquitectura lógica fundamental del RPG está bien pensada y lista para ser implementada a gran escala.


## 3. Funcionalidades de Expansión (Para tener en cuenta en el diseño)

Estas ideas no necesitan ser implementadas en este prototipo, pero el diseño debe ser lo suficientemente flexible para poder añadirlas en el futuro.

### a) Mascotas de Código (Code Companions)
- **Cómo sería:** El jugador podría encontrar "huevos de código" al derrotar jefes o en cofres raros. Al "incubar" estos huevos (completando una serie de desafíos de código), nacería una mascota. Cada mascota estaría asociada a un concepto de programación (ej: una mascota "Recursiva" que se parece a un Ouroboros, una mascota "Array" que es un ciempiés mecánico).
- **Funcionalidad:** En combate, la mascota podría ofrecer un bono pasivo (ej: +5% de INT) o tener una habilidad activa que el jugador puede usar una vez por batalla (ej: "Optimizar": el próximo hechizo del jugador cuesta 0 PP).

### b) Duelos de Invocación (PvP Asíncrono)
- **Cómo sería:** En la "Arena", los jugadores no lucharían directamente. En su lugar, "invocarían un eco" de su personaje. El sistema guardaría una instantánea de las estadísticas y habilidades de un jugador en el momento en que entra a la arena.
- **Funcionalidad:** Otros jugadores podrían desafiar a este "eco", que sería controlado por una IA básica. El combate se resolvería en el servidor. Si ganas, subes en un ranking semanal/mensual. Si pierdes, bajas. Las recompensas podrían ser títulos exclusivos o "Fichas Míticas" para cosméticos.

### c) Mazmorras Generadas por Procedimiento (El Abismo del Algoritmo)
- **Cómo sería:** Una mazmorra infinita donde cada piso es generado aleatoriamente por un algoritmo. El diseño del nivel, los tipos de monstruos y los tesoros cambian cada vez que entras.
- **Funcionalidad:** El objetivo es llegar lo más profundo posible. Cada 5 pisos, habría un mini-jefe. Cada 10, un jefe principal. El "Abismo" podría tener modificadores diarios (ej: "Hoy, los ataques de tipo Fuego son más fuertes", "Los monstruos tienen el doble de agilidad"). Esto ofrecería una rejugabilidad infinita para los jugadores de alto nivel.
