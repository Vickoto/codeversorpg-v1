# Bitácora de la Forja: Registro de la Sesión de Diseño del "Code RPG Verso"

Arquitecto,

Este documento es una transcripción estructurada de nuestra sesión colaborativa de preguntas y respuestas, donde sentamos las bases de nuestro modo RPG. Cada sección representa las respuestas que diste y las decisiones que tomamos juntos.

---

## 1. Creación y Progresión del Personaje

### 1.1. Identidad del Personaje
- **Nombre:** Por defecto, el nombre de la cuenta de usuario.
- **Apodo:** El jugador tendrá la opción de establecer un "Apodo" para su personaje. Si existe, este apodo prevalecerá sobre el nombre de usuario en el contexto del RPG.

### 1.2. Progresión Inicial
- **Nivel de Inicio:** Todos los jugadores comienzan en **Nivel 1**.
- **Clase Inicial:** La clase de inicio para todos los jugadores es **"Novato del Código"**.
- **Avance de Nivel (1-4):** Por cada nivel que suba el personaje antes de la especialización, todas sus estadísticas base aumentan en **+1**.

### 1.3. Especialización de Clase
- **Requisito:** Al alcanzar el **Nivel 10**, el jugador desbloquea la posibilidad de especializarse.
- **Elección:** El jugador podrá elegir entre **5 clases avanzadas**:
    1.  **Guerrero:** Maestro del combate cuerpo a cuerpo (Fuerza/Vitalidad).
    2.  **Mago:** Erudito arcano que domina los elementos (Inteligencia).
    3.  **Sacerdote:** Canalizador de poder divino para curar y apoyar (Inteligencia/Vitalidad).
    4.  **Guardabosques:** Tirador experto y superviviente (Agilidad/Destreza).
    5.  **Asesino:** Maestro del sigilo y los golpes letales (Agilidad/Fuerza).
- **Mecanismo de Especialización:** La especialización se logra al completar una misión de clase y equipar el **"Codex del Alma"** correspondiente a la clase elegida.
- **Ritual de Re-especialización:** Si un jugador cambia de una clase avanzada a otra, se activa un ritual:
    1.  **Reembolso de Puntos:** El sistema calcula todos los puntos de atributo que el jugador ha asignado manually.
    2.  **Restablecimiento a la Base:** Los atributos del personaje se reinician a los valores base de la **nueva** clase.
    3.  **Devolución de Puntos:** Todos los puntos calculados se devuelven a la reserva de `puntosDisponibles` del jugador.
    4.  **Reasignación:** El jugador es libre de reasignar sus puntos para que se ajusten a su nuevo rol.

### 1.4. Especializaciones Futuras (Evolución de Clase)
- **Visión a Largo Plazo:** Cada clase avanzada tendrá la posibilidad de evolucionar hacia **dos o más especializaciones** en niveles superiores (ej. a Nivel 30).
- **Ejemplo (Guerrero):**
    - **Caballero:** Una especialización enfocada puramente en maximizar el daño (DPS).
    - **Paladín:** Una especialización enfocada en la defensa, la protección de aliados y la supervivencia (Tanque).
- **Impacto:** Estas especializaciones se potenciarán a través de conjuntos de armadura (`sets`) y árboles de habilidades únicos, permitiendo una personalización profunda del estilo de juego.

### 1.5. Lenguaje de Programación
- **Enfoque Inicial:** El sistema de juego y los desafíos de código se centrarán inicialmente en **Python** por su accesibilidad para principiantes.
- **Futuras Expansiones:** Se planea añadir más lenguajes y dificultades en el futuro.

### 1.6. Razas y Líneas de Historia Únicas
- **Elección de Raza:** En la creación del personaje, el jugador podrá elegir entre **5 razas de fantasía** (a definir, por ejemplo: Humanos, Elfos del Código, Elfos Oscuros, Orcos del Algoritmo, Draconitos).
- **Historia y Ambiente de Origen:** Cada raza tendrá una historia de origen y una zona de inicio únicas. El ambiente de la zona inicial reflejará la naturaleza de la raza (ej. los Orcos comenzarán en zonas montañosas y secas, los Elfos en bosques frondosos). Esto proporcionará una experiencia de juego inicial diferente dependiendo de la raza elegida.
- **Convergencia de la Trama:** A pesar de los diferentes comienzos, todas las líneas de historia de las razas convergerán en una trama principal. Este punto de unión ocurrirá cuando el aventurero deje su zona de inicio y se una a un gremio de aventureros general, unificando la experiencia para todos los jugadores a partir de ese momento.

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

### 2.3. Preajustes de Atributos (Builds)
- **Principio:** Para fomentar la experimentación y mejorar la calidad de vida, los jugadores pueden guardar y cargar distribuciones de puntos de atributo.
- **Arquitectura de Datos:** La información se guardará en el objeto del personaje dentro de `buildsGuardadas`, que es una biblioteca (un objeto) donde la `key` es el ID de la clase y el `value` es el objeto de la build.
- **Guardado:** El jugador tendrá un botón para "Guardar Build Actual". Esta acción memoriza la asignación de puntos de atributo para la clase que tiene activa en ese momento.
- **Límite:** Solo se puede guardar **un preajuste por clase**. Si se guarda una nueva build para una clase que ya tenía una guardada, la antigua es sobreescrita.
- **Carga:** Un botón de "Cargar Build" permitirá al jugador reasignar automáticamente sus puntos de atributo según la distribución guardada para su clase actual. Esto solo es posible si el jugador tiene suficientes puntos disponibles para recrear la build.
- **Visualización:** Existirá una interfaz donde el jugador podrá ver los detalles de la build guardada para cada clase (ej. "Guerrero: Fuerza +20, Vitalidad +15, Agilidad +10").

### 2.4. El Espejo del Alma Inteligente (Visualización de Estadísticas)
- **Principio:** El panel de estadísticas detalladas (`DerivedStatsViewer`) debe ser contextual y no abrumador. Solo mostrará las estadísticas y efectos (DoTs, HoTs, resistencias) que son relevantes para la clase actualmente equipada.
- **Arquitectura:**
    - Se crearán archivos de configuración por clase (ej. `src/lib/data/classes/warrior.ts`) que exportarán una lista de las claves de `statsDerivadas` que son pertinentes para esa clase.
    - El componente `DerivedStatsViewer` importará estas configuraciones y filtrará dinámicamente lo que muestra basándose en la `personaje.clase` actual.
    - Esto asegura que un Guerrero no vea estadísticas de Maná, y un Mago no vea estadísticas de Energía, manteniendo la interfaz limpia y relevante.

## 3. El Mundo y la Historia

### 3.1. Geografía del Mundo
- **Continentes Principales:** El mundo se divide en **2 continentes principales**. La raza elegida por el jugador determinará su continente de inicio.
- **Capitales:** Cada continente principal albergará una gran ciudad capital, que funcionará como un centro neurálgico para los jugadores (ej. Code Rune y Sintaxis).
- **Continentes Menores:** Existirán **10 continentes más pequeños**, con sus propios pueblos, ciudades y secretos por descubrir.

### 3.2. Sistema de Viaje y Progresión de Zonas
- **Libertad de Exploración Capitular:** Dentro de un "Capítulo" de la historia, el jugador tiene libertad para moverse entre todas las zonas y pueblos descubiertos. No existen muros invisibles que le impidan entrar en un área de alto nivel.
- **Libertad de Retorno entre Capítulos:** Una vez que un capítulo ha sido superado, el jugador conserva el acceso completo a todas sus zonas y pueblos. Puede volver libremente a capítulos anteriores para explorar, completar misiones secundarias, buscar objetos o ganar experiencia.
- **Viaje Rápido:** Los jugadores podrán viajar rápidamente entre las ciudades descubiertas a través de una red de monturas especiales: **Grifos** en un continente y **Dragones** en el otro. Este sistema se desbloqueará progresivamente a medida que avancen en la historia principal.
- **Mapa del Mundo:** Existirá un mapa visual que mostrará las rutas entre zonas como una red de nodos. Indicará los prerrequisitos para viajar (como derrotar a un jefe), pero el acceso a las zonas de un capítulo es libre.
- **Movimiento entre Nodos (Protocolo de Avance):**
    - El avance se basará en una **tirada de dados simulada (1-3 pasos)**, más los bonos por el atributo CON.
    - Cada ruta entre nodos requerirá un número acumulado de pasos para ser cruzada (ej. 7 pasos). Esta distancia está diseñada para permitir al jugador ganar la experiencia y recursos necesarios para el siguiente desafío.
    - Si el jugador no logra los pasos necesarios en una tirada, se enfrentará a un combate con monstruos de la zona (encuentro aleatorio).
    - Una vez que una ruta ha sido superada por primera vez, el jugador podrá elegir entre atravesarla instantáneamente o volver a jugar el sistema de pasos para ganar más experiencia (farmear).

### 3.3. Jefes y Estructura de Progresión
- **Miniboss de Zona:** Cada zona o ruta importante culminará con un enfrentamiento contra un **miniboss**. Derrotar a este guardián otorgará una "Medalla" y es necesario para la progresión del capítulo.
- **Jefe de Capítulo:** Un conjunto de zonas constituye un "Capítulo" de la historia. Para avanzar al siguiente capítulo, el jugador deberá cumplir tres condiciones:
    1.  **Nivel Mínimo:** Haber alcanzado el nivel base requerido para el siguiente capítulo.
    2.  **Recolección de Medallas:** Poseer todas las medallas de los minibosses del capítulo actual.
    3.  **Victoria Final:** Derrotar al Jefe de Capítulo, un enemigo significativamente más poderoso que pondrá a prueba todo lo aprendido.

### 3.4. Encuentros Aleatorios: Cofres del Tesoro
- **Aparición:** Al viajar por el mapa, existe la posibilidad de encontrar un cofre del tesoro. Esto se determinará tras un número aleatorio de **pasos (entre 3 y 30)**.
- **Reinicio del Contador:** Una vez que se encuentra un cofre, el contador de pasos para el siguiente cofre se reinicia con un nuevo valor aleatorio.
- **Recompensas Escalables:** Los cofres contendrán **Mapples** y un **ítem de rango aleatorio**. La calidad y cantidad de estas recompensas aumentará en función del número de pasos que se necesitaron para encontrar el cofre (a más pasos, mejor botín).
- **Comerciabilidad:** Todos los ítems obtenidos de los cofres son comerciables y pueden ser vendidos a los NPCs.

### 3.5. Ciudades y Pueblos
- **Centros de Actividad:** Los pueblos y ciudades sirven como zonas seguras donde el jugador puede descansar, interactuar con NPCs, aceptar misiones y comerciar.
- **Barreras Orgánicas por Nivel:** Un jugador de nivel bajo puede entrar en una ciudad de alto nivel. Sin embargo, las interacciones estarán limitadas de forma natural:
    - **Tiendas:** Venderán equipo de alto nivel, probablemente inasequible o inutilizable para el jugador.
    - **Misiones:** Los NPCs y tablones de anuncios ofrecerán misiones con requisitos de nivel que el jugador no cumplirá.
- **NPCs (Personajes No Jugadores):** Personajes clave como los **Taberneros** proporcionarán rumores e información sobre las misiones locales.
- **Tablón de Anuncios:** Las tabernas contendrán **1 misión principal** y **3 misiones secundarias** relacionadas con la trama de esa zona, cada una con su requisito de nivel.
- **Iglesia:** Servirá como punto de curación para estados alterados y como punto de guardado y reaparición.
- **Tiendas Especializadas:**
    - **Herbalista del Código:** Venderá consumibles como pociones y antídotos.
    - **Armería:** Venderá armas y armaduras.
    - **Refinador:** Un PNJ para mejorar el equipo.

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

### 5.1. Progresión de Nivel de Personaje y XP
- **Curva de Experiencia:** La cantidad de XP necesaria para subir de nivel aumentará con cada nivel, siguiendo una fórmula balanceada para que la progresión sea constante pero desafiante.
- **Límite de Nivel Inicial:** El nivel máximo inicial será **70**.
- **Ganancia de XP:**
    - **Monstruos:** Otorgan XP base según su nivel (ej. Lv 1 = 3 XP, Lv 2 = 6 XP).
    - **Minibosses de Zona:** Otorgan el doble de XP que un monstruo normal de su nivel.
    - **Jefes de Capítulo:** Otorgan una cantidad significativamente mayor de XP.
    - **Misiones:** Otorgan cantidades fijas de XP al ser completadas.

### 5.2. Sistema de Recursos: Maná y Energía
- **Maná (Recurso Mágico):** Utilizado para lanzar hechizos y habilidades mágicas. Se regenera lentamente fuera de combate y se restaura con pociones.
- **Energía (Recurso Físico):** Utilizado para ejecutar técnicas y habilidades físicas. Se regenera más rápidamente que el maná.

### 5.3. Ranuras de Habilidad
- **Lista de Ataques:** El jugador tendrá **5 ranuras de ataque** disponibles en combate.
- **Ataque Normal:** Una ranura estará permanentemente ocupada por un "Ataque Normal" básico con coste cero y daño bajo.
- **Habilidades de Clase:** Las otras **4 ranuras** podrán ser personalizadas con habilidades aprendidas por el personaje.
- **Habilidades en Reserva:** Las habilidades aprendidas que no estén equipadas se guardarán en una "reserva", permitiendo al jugador intercambiarlas fuera de combate.

### 5.4. Ataques "Ultimate"
- **Desbloqueo:** El primer ataque "Ultimate" se desbloqueará al alcanzar el **Nivel de Job 10** para clases avanzadas, y al **Nivel de Job 5** para la clase "Novato". Se desbloquearán nuevos Ultimates cada 10 niveles a partir de entonces (ej. Nivel 20, 30, etc.).
- **Equipamiento:** El jugador tendrá una ranura especial para equipar **un solo Ultimate** a la vez. Si se aprende un nuevo Ultimate, el jugador debe elegir cuál equipar.
- **Reutilización (Cooldown):** Los Ultimates no usan Maná ni Energía, pero tendrán un tiempo de reutilización medido en turnos (ej. 3 o más).

### 5.5. Adquisición y Evolución de Habilidades
- **Elección por Nivel y la Regla de la Segunda Oportunidad:**
    - En ciertos niveles de Job, al personaje se le presentará una elección estratégica entre dos habilidades (típicamente una activa y una pasiva).
    - Al elegir una, la habilidad no seleccionada **no se pierde permanentemente**. En su lugar, queda disponible en el grimorio para ser desbloqueada más tarde.
    - **Coste de Desbloqueo:** Para aprender esta habilidad "dejada atrás", el jugador deberá pagar un coste simbólico de **1 Punto de Job (PJ)**. Esto permite recuperar habilidades pasadas sin penalizar severamente la progresión actual, fomentando la experimentación.
- **Regla de la Evolución:** En niveles superiores, los jugadores tendrán la oportunidad de aprender versiones evolucionadas y más potentes de sus habilidades anteriores (ej. `Bola de Fuego` -> `Meteoro de Fuego`). Estas habilidades evolucionadas pueden coexistir con las originales o reemplazarlas, dependiendo del diseño específico.
- **Por Tutor:** Además de la elección por nivel, los jugadores podrán visitar a un **Tutor de Habilidades** para aprender habilidades adicionales a cambio de Mapples.
- **Por Requisitos de Atributos:** Existirá un "pull" de habilidades generales que el jugador podrá desbloquear al alcanzar ciertos requisitos de nivel y de puntos de atributo.

### 5.6. Maestría de Clase: Nivel y Puntos de Job
- **Principio:** Este sistema de mejora se aplica a todas las clases, incluyendo "Novato". Representa la maestría del personaje en su rol actual, separado de su nivel de aventurero general.
- **Nivel y XP de Job:** Cada clase (Novato, Guerrero, etc.) tendrá su propio nivel y barra de experiencia (`nivelJob` y `xpJob`). La experiencia de job (`xpJob`) se gana al derrotar enemigos.
- **Puntos de Job (PJ):** Con cada **Nivel de Personaje** que suba, el jugador ganará una cantidad de "Puntos de Job".
- **Curva de Progresión Acelerada:** La cantidad de `xpJob` necesaria para subir de nivel de Job será significativamente menor que la `xp` necesaria para subir de nivel de personaje, permitiendo una sensación de progreso más rápida y constante en la maestría de la clase.
- **Mejora de Habilidades:** Los Puntos de Job se podrán invertir en las habilidades ya aprendidas para aumentar su nivel de maestría (ej. de Nivel 1 a 10).
- **Impacto de la Mejora:** Cada nivel de maestría aumentará la efectividad de la habilidad (daño, curación, duración de buff/debuff).
- **Personalización a Largo Plazo:** Este sistema permite a los jugadores especializarse no solo en una clase, sino en un conjunto específico de habilidades dentro de esa clase.

### 5.7. Reglas Especiales de la Clase Novato
- **Progresión Acelerada:** La clase Novato gana el **doble de Puntos de Job** por nivel, permitiendo una maestría más rápida de sus habilidades.
- **Elección Dual:** En cada nivel de elección de habilidad, al Novato se le presentará una opción entre una habilidad **Activa** y una **Pasiva**, fomentando la toma de decisiones estratégicas desde el principio.
- **Arsenal Desbloqueado:** Todas las ranuras de habilidades del Novato están desbloqueadas desde el Nivel de Job 1, permitiendo una personalización táctica completa desde el inicio de la aventura.
- **Ultimate Anticipado:** El Novato desbloquea su primera habilidad Ultimate en el **Nivel de Job 5**, demostrando su potencial latente.

### 5.8. Progresión y Restauración
- **Restauración por Nivel:** Al subir de nivel (tanto de personaje como de job), el HP, Maná y Energía del personaje se restaurarán completamente al 100%.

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
    - El camino alternativo podría ofrecer más **Experiencia (XP)** y **Mapples**, acelerando la progresión del personaje en lugar de su equipo.
- **Extensibilidad:** El sistema será diseñado para ser modular, permitiendo añadir más de 3 opciones de diálogo en el futuro para misiones o "DLCs" más complejos.

## 7. Economía del Juego

### 7.1. Moneda
- **Moneda Principal:** La moneda utilizada dentro del modo "Code RPG Verso" será el **"Mapple"**. Esta moneda será independiente de las "Fichas Míticas" del sistema general de Codeverse.
- **Obtención:** Los Mapples se obtendrán al completar misiones, derrotar monstruos y vender objetos. El valor de los Mapples obtenidos se escalará con el nivel del monstruo o la dificultad de la misión.

### 7.2. Sistema de Mercader
- **PNJ Mercader:** Existirán PNJ mercaderes en las ciudades y pueblos, como Amarantha la Elfa Mercader.
- **Funcionalidad Dual:** Los mercaderes podrán tanto **vender** objetos al jugador como **comprar** el botín que el jugador no necesite.
- **Inventario Dinámico:** El inventario de los mercaderes evolucionará con la progresión del jugador y los capítulos de la historia, ofreciendo siempre equipo relevante y desafiante.
- **Especialización y Organización:**
    - La mercancía estará organizada jerárquicamente (ej. Armas -> Espadas -> Espadas de una mano).
    - Existirá un filtro por rango de nivel (ej. Nivel 1-5, 6-10), impidiendo que el jugador compre equipo de un nivel que aún no ha alcanzado.
    - Una función de búsqueda por nombre permitirá encontrar ítems específicos rápidamente.
- **Materiales a la Venta:** Los mercaderes venderán materiales de crafteo (drops de monstruos) a un precio elevado (el doble de su valor de venta), ofreciendo una alternativa al farmeo para los jugadores que necesiten completar una receta.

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
    - Mapples (la moneda del RPG).
    - Un **ítem comerciable** especial, que puede ser vendido a NPCs específicos (herreros, alquimistas) a cambio de una suma considerable de Mapples.

### 8.3. Ascenso de Rango
- **Requisito:** Para ascender al siguiente rango de aventurero, el jugador deberá completar con éxito una **misión de ascenso**.
- **Misión de Ascenso:** Esta misión consistirá en superar una **mazmorra especial** que culminará en una batalla contra un **jefe de rango**.

### 8.4. Recompensas de Monstruos (Drops)
- **Drops Estándar:** Todos los monstruos derrotados otorgarán **XP de personaje**, **XP de Job** y **Mapples**.
- **Drops de Objetos:** Existirá una probabilidad de que los monstruos dejen caer objetos. Esta probabilidad se determinará mediante una **tirada de dados simulada** y se verá influenciada por el atributo LUK del jugador.
- **Tipos de Objetos:**
    - **Objetos Únicos:** Equipamiento o consumibles raros específicos de ese tipo de monstruo.
    - **Ítems de Misión:** Objetos necesarios para completar ciertas misiones del gremio.

## 9. Monstruos y Equipo

### 9.1. Diseño de Monstruos
- **Bestiario:** El mundo estará poblado por criaturas de fantasía clásicas (goblins, dragones, zombis, etc.).
- **Variaciones de Nivel:** El mismo tipo de monstruo puede aparecer en diferentes niveles y zonas, con un nombre, estadísticas y habilidades distintas (ej. "Goblin" vs. "Jefe Goblin").
    - **Escalado:** Las estadísticas como la defensa y el poder de sus habilidades escalarán con su nivel.
    - **Habilidades:** Los monstruos usarán habilidades similares a las de las clases de los jugadores, adaptadas a su temática.

### 9.2. Variantes de Monstruos: Agresivos y Peligrosos
Además de los monstruos normales de una zona, existe una probabilidad de encontrar versiones más poderosas que escalan con el nivel del jugador, manteniendo cualquier zona como un posible desafío.
- **Monstruo Agresivo:**
    - **Probabilidad de Aparición:** Baja.
    - **Nivel:** Igual al nivel actual del jugador.
    - **Recompensas:** XP, Mapples y una probabilidad de dropear un ítem aleatorio, todo escalado al nivel del jugador. La calidad del ítem dropeado comienza en "Normal".
- **Monstruo Peligroso:**
    - **Probabilidad de Aparición:** Muy baja.
    - **Nivel:** Nivel del jugador + 2.
    - **Recompensas:** XP, Mapples y una probabilidad de dropear un ítem aleatorio, todo escalado a su nivel superior. La calidad mínima del ítem dropeado es superior a "Normal" (ej. "Poco Común").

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
- **Impacto de Sub-rango:** Un ítem de mayor sub-rango (ej. Daga F+) tendrá estadísticas base mejoradas (ej. +30%) y un mayor valor de venta en Mapples en comparación con su versión de menor rango (Daga F-).

## 10. Mascotas de Código (Code Companions)
- **Cómo sería:** El jugador podría encontrar "huevos de código" al derrotar jefes o en cofres raros. Al "incubar" estos huevos (completando una serie de desafíos de código), nacería una mascota. Cada mascota estaría asociada a un concepto de programación (ej: una mascota "Recursiva" que se parece a un Ouroboros, una mascota "Array" que es un ciempiés mecánico).
- **Funcionalidad:** En combate, la mascota podría ofrecer un bono pasivo (ej: +5% de INT) o tener una habilidad activa que el jugador puede usar una vez por batalla (ej: "Optimizar": el próximo hechizo del jugador cuesta 0 PP).

## 11. Duelos de Invocación (PvP Asíncrono)
- **Cómo sería:** En la "Arena", los jugadores no lucharían directamente. En su lugar, "invocarían un eco" de su personaje. El sistema guardaría una instantánea de las estadísticas y habilidades de un jugador en el momento en que entra a la arena.
- **Funcionalidad:** Otros jugadores podrían desafiar a este "eco", que sería controlado por una IA básica. El combate se resolvería en el servidor. Si ganas, subes en un ranking semanal/mensual. Si pierdes, bajas. Las recompensas podrían ser títulos exclusivos o "Fichas Míticas" para cosméticos.

## 12. Mazmorras Generadas por Procedimiento (El Abismo del Algoritmo)
- **Cómo sería:** Una mazmorra infinita donde cada piso es generado aleatoriamente por un algoritmo. El diseño del nivel, los tipos de monstruos y los tesoros cambian cada vez que entras.
- **Funcionalidad:** El objetivo es llegar lo más profundo posible. Cada 5 pisos, habría un mini-jefe. Cada 10, un jefe principal. El "Abismo" podría tener modificadores diarios (ej: "Hoy, los ataques de tipo Fuego son más fuertes", "Los monstruos tienen el doble de agilidad"). Esto ofrecería una rejugabilidad infinita para los jugadores de alto nivel.

## 13. Engarce de Gemas/Runas (Sockets) - Expansión Futura
- **Descripción:** Algunas piezas de equipo de alta calidad vienen con "ranuras" o "sockets" vacíos. El jugador puede encontrar o comprar gemas/runas y engarzarlas en estas ranuras para añadir estadísticas personalizadas.
- **Ejemplo:** Encuentras una "Armadura de Placas con 2 ranuras". Puedes engarzar una "Gema de Vitalidad" (`+10 VIT`) y una "Runa de Fuego" (`+5 Resistencia al Fuego`).
- **Impacto:** Ofrece un nivel de personalización de equipo muy profundo, permitiendo a los jugadores adaptar su armamento a desafíos específicos.
