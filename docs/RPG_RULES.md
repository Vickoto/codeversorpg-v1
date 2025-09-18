# Grimorio de Reglas del Codeverso: Equipamiento

Arquitecto, este documento es la piedra angular de la lógica que gobierna los artefactos de nuestro universo. Contiene las reglas inmutables que definen cómo los aventureros pueden equipar y utilizar el botín que encuentran en sus viajes.

---

## 1. Reglas Fundamentales de Equipamiento

### 1.1. Regla de Competencia de Armadura por Clase

- **Principio:** La clase de un aventurero dicta su conocimiento y entrenamiento en el uso de armaduras. No todas las clases pueden usar todos los tipos de armadura.
- **Implementación:**
    - **Guerrero / Paladín (Clases de Fuerza):** Pueden usar todos los tipos de armadura (Tela, Cuero, Malla, Placas).
    - **Pícaro / Guardabosques (Clases de Agilidad):** Pueden usar armaduras de Tela y Cuero. No pueden usar Malla ni Placas.
    - **Mago / Hechicero (Clases de Inteligencia):** Solo pueden usar armaduras de Tela.
- **Impacto:** Refuerza la identidad de cada clase y crea un balance natural. Los magos son vulnerables físicamente pero poderosos a distancia, mientras que los guerreros pueden soportar más castigo en primera línea.

### 1.2. Regla de Ocupación de Manos

- **Principio:** Un aventurero tiene dos manos. Ciertas armas requieren el uso de ambas, impidiendo el uso de un objeto secundario.
- **Implementación:**
    - Si un personaje equipa un arma de categoría **"A dos manos"** (Mandobles, Grandes Hachas, Bastones de Mago, Arcos Largos), la ranura de **"Mano Secundaria / Escudo"** queda automáticamente bloqueada e inutilizable.
    - Las armas de **"Una mano"** (Espadas, Dagas, Mazas, Varas) permiten equipar un objeto en la ranura secundaria (un escudo, un grimorio, un orbe, etc.).
- **Impacto:** Crea una decisión estratégica fundamental: ¿más poder ofensivo con un arma a dos manos o más versatilidad/defensa con un arma a una mano y un escudo/grimorio?

### 1.3. Regla del Linaje de Clase (Novato vs. Avanzado)

- **Principio:** El equipo es un reflejo del viaje del héroe. El equipo de "Novato" es una herramienta de aprendizaje que debe ser superada, no un arsenal para clases avanzadas. A su vez, un Novato no tiene la pericia para manejar artefactos forjados para especialistas.
- **Implementación:**
    - **Aislamiento del Novato:** Un personaje de clase "Novato" **solo** puede equipar objetos cuya restricción de clase sea `novice`. No puede equipar objetos de `warrior`, `mage`, etc.
    - **El Legado Superado:** Cualquier personaje de una clase avanzada (Guerrero, Mago, etc.) **no puede** equipar objetos de clase `novice`.
    - **Competencia Cruzada (Clases Avanzadas):** Sin embargo, las clases avanzadas **sí pueden** equipar objetos de otras clases avanzadas, siempre y cuando cumplan con otros requisitos (como los de atributos o competencia de armadura). Por ejemplo, un Guerrero podría equipar una túnica de Mago si así lo deseara, aunque no sería lo óptimo para su rol.
- **Impacto:** Establece una barrera de progresión clara y significativa. Incentiva al jugador a dejar atrás su fase de aprendizaje y da más valor y exclusividad al equipo de las clases especializadas.

---

## 2. Propuestas de Reglas Adicionales (Aprobadas para Documentación)

### 2.1. Regla de Requisito de Atributos
- **Descripción:** Ciertas piezas de equipo de alto nivel no solo requieren un nivel mínimo, sino también una puntuación mínima en un atributo.
- **Ejemplo:** Para equipar la "Gran Hacha del Berserker", se necesita `Nivel 30` y `80 STR`. Para el "Grimorio Arcano Ancestral", se necesita `Nivel 40` y `100 INT`.
- **Impacto:** Fomenta la especialización del personaje y da más valor a la distribución de puntos de atributo.

### 2.2. Regla de Requisito de Nivel
- **Descripción:** Cada pieza de equipo tiene un nivel mínimo requerido para poder ser equipada.
- **Ejemplo:** La "Espada de Hierro" requiere `Nivel 5`, mientras que la "Espada de Mithril" requiere `Nivel 25`.
- **Impacto:** Crea una progresión natural del equipo a medida que el jugador sube de nivel y evita que un personaje de bajo nivel se vuelva demasiado poderoso por un golpe de suerte.

### 2.3. Regla de Bonificación por Conjunto (Set Bonus)
- **Descripción:** Equipar múltiples piezas de un mismo conjunto de armadura o armas otorga bonificaciones adicionales y acumulativas.
- **Ejemplo:**
    - (2/4) piezas del "Set de Acechador Sombrío": `+10 AGI`.
    - (4/4) piezas del "Set de Acechador Sombrío": `+10 AGI` y la habilidad pasiva "Ataque Furtivo tiene 15% más de probabilidad de crítico".
- **Impacto:** Incentiva a los jugadores a buscar y completar conjuntos de equipo, añadiendo una capa de coleccionismo y estrategia.

### 2.4. Regla de Objetos Únicos/Exóticos
- **Descripción:** Los jugadores solo pueden equipar un objeto de categoría "Único" o "Exótico" a la vez, sin importar la ranura.
- **Ejemplo:** Si tienes equipada el arma única "Canto de la Sirena", no puedes equipar el amuleto único "Corazón del Titán" al mismo tiempo.
- **Impacto:** Evita que los jugadores acumulen los objetos más poderosos del juego y los obliga a tomar decisiones estratégicas sobre qué pieza "OP" (overpowered) se adapta mejor a su estilo de juego.

### 2.5. Regla de Objetos Malditos
- **Descripción:** Objetos que ofrecen bonificaciones muy poderosas pero con una contrapartida negativa significativa. A menudo, una vez equipados, no pueden ser desequipados sin visitar a un PNJ especial (un Sacerdote o Exorcista) y pagar un coste.
- **Ejemplo:** El "Escudo del Sacrificio" da `+150 Defensa` (un valor enorme) pero reduce la `regeneración de HP en un 50%`.
- **Impacto:** Introduce decisiones de "alto riesgo, alta recompensa" para jugadores avanzados.

### 2.6. Regla de Afinidad Elemental/Mágica
- **Descripción:** Algunas armas o armaduras tienen bonificaciones que solo se activan si el personaje pertenece a una clase mágica específica o usa hechizos de un elemento particular.
- **Ejemplo:** La "Vara de Magma" otorga `+15% de daño de Fuego`, pero solo un Mago especializado en Fuego puede equiparla. El "Manto de Escarcha" otorga `+20 Resistencia al Hielo` y hace que los hechizos de hielo del portador tengan una probabilidad de congelar.
- **Impacto:** Añade sinergia entre las habilidades de clase y el equipo, promoviendo builds muy especializadas.

### 2.7. Regla de Competencia de Armas por Clase
- **Descripción:** Similar a la competencia de armadura, las clases solo pueden usar ciertos tipos de armas de manera efectiva.
- **Ejemplo:** Un Mago puede equipar una Gran Hacha, pero no sabrá cómo usarla y sus ataques harán un daño mínimo o siempre fallarán. Solo puede usar Varas, Bastones y Dagas. Un Guerrero, en cambio, puede usar casi todas las armas físicas.
- **Impacto:** Refuerza aún más la identidad y el rol de cada clase en el combate.

### 2.8. Regla de Degradación y Reparación
- **Descripción:** El equipo se desgasta con el uso. Cada combate, o cada vez que el personaje es derrotado, el equipo pierde un punto de durabilidad. Si la durabilidad llega a cero, el objeto se "rompe" y sus bonificaciones se pierden hasta que sea reparado por un Herrero.
- **Ejemplo:** Tu "Espada de Acero" tiene 100/100 de durabilidad. Tras 20 combates, está en 80/100. Si te derrotan, baja a 70/100.
- **Impacto:** Añade un elemento de gestión de recursos y da más importancia a visitar las ciudades y a los PNJ artesanos.

---
*En espera de la directiva del Arquitecto para nuevas propuestas.*