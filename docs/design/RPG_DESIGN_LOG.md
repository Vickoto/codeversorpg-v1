# Bitácora de la Forja: Registro de la Sesión de Diseño del "Code RPG Verso"

Arquitecto,

Este documento es una transcripción estructurada de nuestra sesión colaborativa de preguntas y respuestas, donde sentamos las bases de nuestro modo RPG. Cada sección representa las respuestas que diste y las decisiones que tomamos juntos.

---

## 1. Creación y Progresión del Personaje

### 1.1. Identidad del Personaje
- **Nombre:** Por defecto, el nombre de la cuenta de usuario.
- **Apodo:** El jugador tendrá la opción de establecer un "Apodo" para su personaje. Si existe, este apodo prevalecerá sobre el nombre de usuario en el contexto del RPG.

### 1.2. Progresión Inicial: El Prólogo del Héroe (Niveles 1-10)
- **Fase de Tutorial:** Los niveles 1-10 se consideran el "Prólogo del Héroe", una fase de aprendizaje diseñada para que el jugador se familiarice con las mecánicas básicas del mundo.
- **Nivel de Inicio:** Todos los jugadores comienzan en **Nivel 1**.
- **Clase Inicial:** La clase de inicio para todos los jugadores es **"Novato del Código"**.
- **Avance de Nivel (1-9):** Por cada nivel que suba el personaje antes de la especialización, todas sus estadísticas base aumentan en **+1**.
- **Habilidades sin Coste:** Durante esta fase de prólogo, las habilidades de la clase "Novato" no consumirán Maná ni Energía. Esto permite al jugador experimentar libremente con el sistema de combate sin la presión de la gestión de recursos.

### 1.3. Especialización de Clase
- **Requisito:** Al alcanzar el **Nivel 10**, el jugador desbloqueará el acceso al **Gremio de Aventureros**.
- **Elección:** En el gremio, se le instará al jugador a elegir entre las **clases avanzadas** y se le guiará para comenzar su **misión de clase** única y temática.
- **Impacto en Estadísticas y Equipo:** Al completar la misión y obtener la clase, las estadísticas del personaje se sustituirán por las estadísticas base de la clase elegida. Además, el jugador recibirá un **conjunto de equipamiento básico** correspondiente a su nueva clase, proporcionando un punto de partida claro para su nuevo rol. La progresión de estadísticas a partir de este punto será específica de la clase (ej. un Mago ganará más Inteligencia por nivel).
- **Introducción a las Mecánicas de Clase:** Una vez elegida la clase, se le explicará al jugador el funcionamiento de sus nuevos recursos (Maná para clases mágicas, Energía para clases físicas) y las reglas que rigen su arquetipo.

### 1.4. Lenguaje de Programación
- **Enfoque Inicial:** El sistema de juego y los desafíos de código se centrarán inicialmente en **Python** por su accesibilidad para principiantes.
- **Futuras Expansiones:** Se planea añadir más lenguajes y dificultades en el futuro.

### 1.5. Raza del Personaje
- **Raza Inicial:** Para el lanzamiento del Ciclo II, todos los personajes serán de la raza **Humana**. Esto nos permitirá centrarnos en una línea de historia principal estable.
- **Futuras Expansiones:** La adición de más razas (como Elfos, Orcos, etc.) con sus propias historias y zonas de inicio se considera una expansión futura, una vez que la base del juego sea sólida.

## 2. Atributos del Personaje

### 2.1. Distribución de Puntos
- Con cada nivel que sube el personaje, ganará una cantidad de **puntos de atributo** que podrá distribuir libremente entre sus estadísticas base para personalizar su desarrollo.

### 2.2. Atributos Primarios
- **VIT (Vitalidad):** Aumenta los Puntos de Vida (HP) del personaje en un porcentaje.
- **STR (Fuerza):** Aumenta el daño de los ataques y habilidades físicas.
- **AGI (Agilidad):** Determina el orden de ataque en combate.
    - Por defecto, el jugador ataca primero.
    - Si la AGI del monstruo es más del doble que la del jugador, el monstruo ataca primero.
- **INT (Inteligencia):** Atributo principal para el daño de habilidades mágicas.
- **DEX (Destreza):** Aumenta el daño de los golpes críticos en un porcentaje.
- **CON (Constitución):** Mejora la resistencia en la exploración. Por cada **10 puntos** de CON, el jugador gana **+1 paso** adicional en sus tiradas de movimiento en el mapa.
- **LUK (Suerte):** Aumenta la probabilidad de encontrar objetos raros. Por cada **10 puntos** de LUK, el jugador gana un **+1%** a la probabilidad de drop de objetos especiales de los monstruos.

## 3. El Mundo y la Historia

### 3.1. Estructura Narrativa: Capítulos y Zonas
- **Capítulos:** La historia principal se desarrollará a través de **capítulos**. Cada capítulo contendrá una porción de la narrativa y un conjunto de zonas a explorar.
- **Introducción a la Zona:** Antes de entrar a una nueva zona por primera vez, se presentará una introducción narrativa que conecte con la trama principal del capítulo actual, sumergiendo al jugador en el contexto del lugar.

### 3.2. Geografía del Mundo
- **Continentes Principales:** El mundo se divide en **2 continentes principales**. La raza elegida por el jugador determinará su continente de inicio.
- **Capitales:** Cada continente principal albergará una gran ciudad capital, que funcionará como un centro neurálgico para los jugadores (ej. Code Rune y Sintaxis).
- **Continentes Menores:** Existirán **10 continentes más pequeños**, con sus propios pueblos, ciudades y secretos por descubrir.

### 3.3. Sistema de Viaje
- **Viaje Rápido:** Los jugadores podrán viajar rápidamente entre las ciudades descubiertas a través de una red de monturas especiales: **Grifos** en un continente y **Dragones** en el otro. Este sistema se desbloqueará progresivamente a medida que avancen en la historia principal.
- **Mapa del Mundo:** Existirá un mapa visual que mostrará las rutas entre zonas. Indicará los prerrequisitos para viajar, como "derrotar a los monstruos de la Frontera del Terror para acceder al Bosque Negro".
- **Movimiento entre Zonas:**
    - El avance se basará en una **tirada de dados simulada (1-3 pasos)**, más los bonos por el atributo CON.
    - Cada zona requerirá un número acumulado de pasos para ser cruzada (ej. 7 pasos).
    - Si el jugador no logra los pasos necesarios en una tirada, se enfrentará a un combate con monstruos de la zona.
    - Una vez que una zona ha sido superada por primera vez, el jugador podrá elegir entre atravesarla instantáneamente o volver a jugar el sistema de pasos para ganar más experiencia (farmear).

### 3.4. Encuentros Aleatorios: Cofres del Tesoro
- **Aparición:** Al viajar por el mapa, existe la posibilidad de encontrar un cofre del tesoro. Esto se determinará tras un número aleatorio de **pasos (entre 3 y 30)**.
- **Reinicio del Contador:** Una vez que se encuentra un cofre, el contador de pasos para el siguiente cofre se reinicia con un nuevo valor aleatorio.
- **Recompensas Escalables:** Los cofres contendrán **Codex** y un **ítem de rango aleatorio**. La calidad y cantidad de estas recompensas aumentará en función del número de pasos que se necesitaron para encontrar el cofre (a más pasos, mejor botín).
- **Comerciabilidad:** Todos los ítems obtenidos de los cofres son comerciables y pueden ser vendidos a los NPCs.

### 3.5. Ciudades y Pueblos
- **NPCs (Personajes No Jugadores):** Los pueblos y ciudades estarán poblados por NPCs. Personajes clave como los **Taberneros** proporcionarán rumores e información sobre las misiones locales.
- **Tablón de Anuncios:** Las tabernas contendrán un tablón con **1 misión principal** y **3 misiones secundarias** relacionadas con la trama de esa zona.
- **Requisitos de Nivel:** Las diferentes zonas y sus ciudades tendrán un nivel mínimo requerido para poder acceder, garantizando una progresión natural y evitando que los jugadores entren en áreas demasiado peligrosas prematuramente.
- **Iglesia:** Servirá como punto de curación para estados alterados y como punto de guardado y reaparición.
- **Herbalista del Código (Tienda):** Venderá consumibles como pociones, antídotos, "Alas de Resurrección" y "TP a la Iglesia".
- **Armería (Tienda):** Venderá armas y armaduras. El inventario se desbloqueará según el nivel del personaje y tendrá equipo restringido por clase y equipo universal.
- **Refinador (NPC):** Un PNJ que podrá mejorar el equipo a cambio de Codex y con un requisito de nivel.

### 3.6. Sistema de Muerte
- El daño por turno de estados como "Veneno" o "Quemadura" se aplicará con cada "paso" en el mapa de viaje.
- Si el HP del jugador llega a cero, perderá un pequeño porcentaje de XP (escalado por nivel) y reaparecerá en la última iglesia visitada.

## 4. Sistema de Combate

### 4.1. Mecánica de Ataque y Daño
- **Fórmula de Daño Físico:** `Daño Final = Daño Base Habilidad + (STR * Modificador) + Daño Base Arma`
- **Fórmula de Daño Mágico:** `Daño Final = Daño Base Habilidad + (INT * Modificador Primario) + (Atributo Secundario * Modificador Secundario)`
- **Tirada de Ataque:** Cada ataque, tanto del jugador como de los monstruos, se resolverá con una tirada de dados simulada (1-7).
- **Resultados de la Tirada:**
    - **1-4:** El ataque inflige el **daño mínimo** del personaje/habilidad.
    - **5-6:** El ataque inflige el **daño máximo**.
    - **7:** El ataque es un **golpe crítico**, infligiendo un 150% del daño normal (modificado por DEX).

### 4.2. Estados Alterados
- **Veneno/Quemadura:** El personaje afectado sufre un daño porcentual basado en su vida en cada turno. Se cura con objetos específicos (antídotos) o en la iglesia.
- **Congelado:** El personaje afectado pierde su próximo turno.
- **Petrificado:** El personaje afectado pierde sus próximos 2 turnos.

### 4.3. Aplicación de Estados Alterados
- **Probabilidad de Aplicación:** La aplicación de un estado alterado (tanto por el jugador como por el monstruo) no será automática. Estará sujeta a una **tirada de dados simulada (1-6)**.
    - **Resultado 1-4:** El estado alterado **falla**.
    - **Resultado 5-6:** El estado alterado se **aplica exitosamente**.

### 4.4. Sistema Elemental (Tipos)
- **Debilidades y Resistencias:** Existirá un sistema de tipos donde ciertos ataques elementales serán más o menos efectivos contra ciertos tipos de monstruos.
- **Ventaja Elemental (Super Efectivo):** Un ataque de un tipo fuerte contra uno débil infligirá un **50% de daño adicional**.
- **Desventaja Elemental (No Muy Efectivo):** Un ataque de un tipo débil contra uno fuerte infligirá un **50% de daño reducido**.

## 5. Habilidades y Progresión

### 5.1. Progresión de Nivel y Experiencia (XP)
- **Curva de Experiencia:** La cantidad de XP necesaria para subir de nivel aumentará con cada nivel, siguiendo una fórmula balanceada para que la progresión sea constante pero desafiante (ej. `XP_siguiente_nivel = XP_actual * 1.5`).
- **Límite de Nivel Inicial:** El nivel máximo inicial será **70**.
- **Ganancia de XP:**
    - **Monstruos Normales:** Otorgan XP base según su nivel (`XP = Nivel del Monstruo * 3`).
    - **Monstruos de Élite/Agresivos:** Otorgan un 50% de XP adicional.
    - **Mini-Jefes:** Otorgan el doble de XP que un monstruo normal de su nivel.
    - **Jefes de Zona/Capítulo:** Otorgan una cantidad significativamente mayor de XP, a menudo suficiente para garantizar una subida de nivel.
    - **Misiones:** Otorgan cantidades fijas y sustanciales de XP al ser completadas, siendo la fuente principal de progresión.
- **Nota de Forjado (¡CRÍTICA!):** Todos los cálculos matemáticos (XP, daño, estadísticas, etc.) deben realizarse utilizando tipos de datos **numéricos (`number`)**. Bajo ninguna circunstancia se debe concatenar o manipular `strings` para operaciones matemáticas, para prevenir la recurrencia de errores de lógica pasados.

### 5.2. Sistema de Puntos de Poder (PP)
- **Coste de Habilidad:** En lugar de un sistema de Maná unificado, cada habilidad tendrá su propio contador de **Puntos de Poder (PP)**.
- **Uso:** Cada vez que se usa una habilidad, su contador de PP disminuye en 1.
- **Agotamiento:** Si los PP de una habilidad llegan a 0, no se puede usar más hasta que se restauren.
- **Balance:** Habilidades más poderosas tendrán un número menor de PP.
- **Restauración:** Los PP de todas las habilidades se restaurarán por completo al finalizar una batalla.

### 5.3. Ranuras de Habilidad
- **Lista de Ataques:** El jugador tendrá **5 ranuras de ataque** disponibles en combate.
- **Ataque Normal:** Una ranura estará permanentemente ocupada por un "Ataque Normal" básico con PP infinito y daño bajo.
- **Habilidades de Clase:** Las otras **4 ranuras** podrán ser personalizadas con habilidades aprendidas por el personaje.
- **Habilidades en Reserva:** Las habilidades aprendidas que no estén equipadas se guardarán en una "reserva", permitiendo al jugador intercambiarlas fuera de combate.

### 5.4. Ataques "Ultimate"
- **Desbloqueo:** El primer ataque "Ultimate" se desbloqueará al alcanzar el **Nivel 10**. Se desbloquearán nuevos Ultimates cada 5 niveles a partir de entonces.
- **Equipamiento:** El jugador tendrá una ranura especial para equipar **un solo Ultimate** a la vez.
- **Reutilización (Cooldown):** Los Ultimates no usan PP, pero tendrán un tiempo de reutilización (cooldown) medido en turnos. Un Ultimate estándar podría requerir que pasen 3 turnos del personaje antes de poder usarse de nuevo.

### 5.5. Adquisición de Habilidades
- **Elección por Nivel:** En ciertos niveles clave (ej. cada 2 o 3 niveles), al personaje se le presentará una **elección entre dos o más habilidades nuevas**.
    - **Ejemplo (Guerrero):** Al llegar al nivel 7, se le podría ofrecer elegir entre "Corte Profundo" (una habilidad de daño alto con posible sangrado) o "Muro de Escudos" (una habilidad que aumenta la defensa de todo el grupo por un turno).
    - **Ejemplo (Mago):** Al llegar a nivel 8, podría tener que elegir entre aprender "Lanza de Hielo" (daño y posible congelación) o "Ignición" (daño de fuego por turno).
- **Decisión Estratégica:** Esta elección es permanente para ese nivel. El jugador debe decidir cómo especializar su personaje basándose en su estilo de juego o necesidades actuales. La habilidad no elegida no estará disponible hasta, quizás, mucho más adelante en el juego a través de un tutor especial o un objeto raro.
- **Por Tutor:** Además de la elección por nivel, los jugadores podrán visitar a un **Tutor de Habilidades** para aprender habilidades adicionales (posiblemente más genéricas o de utilidad) a cambio de Codex.
- **Por Requisitos de Atributos:** Existirá un "pull" de habilidades generales que el jugador podrá desbloquear al alcanzar ciertos requisitos de nivel y de puntos de atributo (ej. Nivel 5, 20 INT, 10 VIT).

### 5.6. Progresión y Restauración
- **Restauración por Nivel:** Al subir de nivel, el HP, Energía y Maná del personaje se restaurarán completamente al 100%.

## 6. Sistema de Diálogo

### 6.1. Interfaz de Diálogo
- **Caja de Diálogo:** Se utilizará una caja de diálogo prominente en la parte inferior de la pantalla para mostrar el texto.
- **Retrato del Personaje:** Un retrato del personaje que está hablando se mostrará junto al texto, similar a la referencia visual proporcionada (estilo JRPG).
- **Nombre del Hablante:** El nombre del personaje que habla se indicará claramente, posiblemente en una caja separada sobre o junto a la caja de diálogo principal.

### 6.2. Opciones y Consecuencias del Jugador
- **Estructura de Opciones:** Por defecto, el jugador se encontrará con **3 opciones** de diálogo:
    1.  **Opción de Camino A:** Una elección que lleva la historia en una dirección.
    2.  **Opción de Camino B:** Una elección que lleva la historia por una ruta alternativa.
    3.  **Opción de Rechazo/Posponer:** Permite al jugador declinar la misión o la conversación por el momento, dándole libertad para explorar.
- **Ramificación de Recompensas:** Las elecciones del jugador (Camino A vs. Camino B) tendrán un impacto real y estratégico. La meta es crear un trueque, no una "decisión correcta".
    - Un camino podría otorgar un **objeto raro** de forma gratuita, ahorrándole al jugador una compra futura.
    - El camino alternativo podría ofrecer más **Experiencia (XP)** y **Codex**, acelerando la progresión del personaje en lugar de su equipo.
- **Extensibilidad:** El sistema será diseñado para ser modular, permitiendo añadir más de 3 opciones de diálogo en el futuro para misiones o "DLCs" más complejos.

## 7. Economía del Juego

### 7.1. Moneda
- **Moneda Principal:** La moneda utilizada dentro del modo "Code RPG Verso" será el **"Codex"**. Esta moneda será independiente de las "Fichas Míticas" del sistema general de Codeverse.
- **Obtención:** Los Codex se obtendrán al completar misiones, derrotar monstruos y vender objetos. El valor de los Codex obtenidos se escalará con el nivel del monstruo o la dificultad de la misión.

## 8. Sistema de Gremio y Misiones

Esta sección se activa una vez que el jugador completa su línea de historia de origen y se une formalmente al gremio de aventureros.

### 8.1. Rango de Aventurero
- **XP de Gremio:** Se implementará un sistema de experiencia de gremio, independiente del nivel del personaje.
- **Clasificación por Rangos:** Los aventureros se clasificarán en rangos, desde el más bajo (F) hasta el más alto (SSS).
- **Acceso a Misiones:** El rango del aventurero determinará qué misiones del tablón del gremio puede aceptar.

### 8.2. Misiones de Gremio
- **Límite de Misiones:** Un jugador solo puede tener un máximo de **6 misiones activas** a la vez. Para tomar una nueva, deberá completar y entregar una de las existentes.
- **Gestión de Misiones:** El tablón de anuncios del gremio tendrá un sistema para que el jugador entregue las misiones completadas y reciba sus recompensas.
- **Recompensas de Misión:**
    - XP de Gremio para subir de rango.
    - Codex (la moneda del RPG).
    - Un **ítem comerciable** especial, que puede ser vendido a NPCs específicos (herreros, alquimistas) a cambio de una suma considerable de Codex.

### 8.3. Ascenso de Rango
- **Requisito:** Para ascender al siguiente rango de aventurero, el jugador deberá completar con éxito una **misión de ascenso**.
- **Misión de Ascenso:** Esta misión consistirá en superar una **mazmorra especial** que culminará en una batalla contra un **jefe de rango**.

### 8.4. Recompensas de Monstruos (Drops)
- **Drops Estándar:** Todos los monstruos derrotados otorgarán **XP de personaje** y **Codex**.
- **Drops de Objetos:** Existirá una probabilidad de que los monstruos dejen caer objetos. Esta probabilidad se determinará mediante una **tirada de dados simulada** y se verá influenciada por el atributo LUK del jugador.
- **Tipos de Objetos:**
    - **Objetos Únicos:** Equipamiento o consumibles raros específicos de ese tipo de monstruo.
    - **Ítems de Misión:** Objetos necesarios para completar ciertas misiones del gremio.

## 9. Monstruos y Equipo

### 9.1. Diseño de Monstruos
- **Bestiario:** El mundo estará poblado por criaturas de fantasía clásicas (goblins, dragones, zombis, etc.) y monstruos temáticos del código (ej. `Bug de Sintaxis`, `Null Pointer Golem`).
- **Variaciones de Nivel:** El mismo tipo de monstruo puede aparecer en diferentes niveles y zonas, con un nombre, estadísticas y habilidades distintas (ej. "Goblin" vs. "Jefe Goblin").
    - **Escalado:** Las estadísticas como la defensa y el poder de sus habilidades escalarán con su nivel.
    - **Habilidades:** Los monstruos usarán habilidades similares a las de las clases de los jugadores, adaptadas a su temática.

### 9.2. Variantes de Monstruos: Agresivos y Peligrosos
Además de los monstruos normales de una zona, existe una probabilidad de encontrar versiones más poderosas que escalan con el nivel del jugador, manteniendo cualquier zona como un posible desafío.
- **Monstruo Agresivo:**
    - **Probabilidad de Aparición:** Baja.
    - **Nivel:** Igual al nivel actual del jugador.
    - **Recompensas:** XP, Codex y una probabilidad de dropear un ítem aleatorio, todo escalado al nivel del jugador. La calidad del ítem dropeado comienza en "Normal".
- **Monstruo Peligroso:**
    - **Probabilidad de Aparición:** Muy baja.
    - **Nivel:** Nivel del jugador + 2.
    - **Recompensas:** XP, Codex y una probabilidad de dropear un ítem aleatorio, todo escalado a su nivel superior. La calidad mínima del ítem dropeado es superior a "Normal" (ej. "Poco Común").

### 9.3. Sistema de Rangos y Calidad de Ítems
- **Rangos de Poder:** Tanto los monstruos como el equipo se clasificarán por un sistema de rangos: **F, E, D, C, B, A, S, SS, SSS**.
- **Sub-rangos:** Dentro de cada rango, existirán sub-niveles de poder, indicados por `+` o `-` (ej. F-, F, F+), que afectarán ligeramente las estadísticas y el valor.
- **Calidad por Color (Rareza):**
    - **Blanco:** Normal
    - **Verde:** Poco Común
    - **Azul:** Raro
    - **Rojo:** Épico
    - **Amarillo:** Legendario (S-SSS)
- **Drops por Nivel:** Los monstruos dropearán equipo de un rango acorde a su nivel (ej. monstruos de Nivel 1-10 dropearán ítems de rango F a D).
- **Impacto de Sub-rango:** Un ítem de mayor sub-rango (ej. Daga F+) tendrá estadísticas base mejoradas (ej. +30%) y un mayor valor de venta en Codex en comparación con su versión de menor rango (Daga F-).

## 10. Mascotas de Código (Code Companions)
- **Cómo sería:** El jugador podría encontrar "huevos de código" al derrotar jefes o en cofres raros. Al "incubar" estos huevos (completando una serie de desafíos de código), nacería una mascota. Cada mascota estaría asociada a un concepto de programación (ej: una mascota "Recursiva" que se parece a un Ouroboros, una mascota "Array" que es un ciempiés mecánico).
- **Funcionalidad:** En combate, la mascota podría ofrecer un bono pasivo (ej: +5% de INT) o tener una habilidad activa que el jugador puede usar una vez por batalla (ej: "Optimizar": el próximo hechizo del jugador cuesta 0 PP).

## 11. Duelos de Invocación (PvP Asíncrono)
- **Cómo sería:** En la "Arena", los jugadores no lucharían directamente. En su lugar, "invocarían un eco" de su personaje. El sistema guardaría una instantánea de las estadísticas y habilidades de un jugador en el momento en que entra a la arena.
- **Funcionalidad:** Otros jugadores podrían desafiar a este "eco", que sería controlado por una IA básica. El combate se resolverá en el servidor. Si ganas, subes en un ranking semanal/mensual. Si pierdes, bajas. Las recompensas podrían ser títulos exclusivos o "Fichas Míticas" para cosméticos.

## 12. Mazmorras Generadas por Procedimiento (El Abismo del Algoritmo)
- **Cómo sería:** Una mazmorra infinita donde cada piso es generado aleatoriamente por un algoritmo. El diseño del nivel, los tipos de monstruos y los tesoros cambian cada vez que entras.
- **Funcionalidad:** El objetivo es llegar lo más profundo posible. Cada 5 pisos, habría un mini-jefe. Cada 10, un jefe principal. El "Abismo" podría tener modificadores diarios (ej: "Hoy, los ataques de tipo Fuego son más fuertes", "Los monstruos tienen el doble de agilidad"). Esto ofrecería una rejugabilidad infinita para los jugadores de alto nivel.

    