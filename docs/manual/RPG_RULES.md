# Grimorio de Reglas del Codeverso: Equipamiento y Poder

Arquitecto, este documento es la piedra angular de la lógica que gobierna los artefactos y el poder en nuestro universo. Contiene las reglas inmutables que definen cómo los aventureros pueden equipar, utilizar el botín y manifestar su poder interior.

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

- **Principio:** Un aventurero tiene dos manos. La lógica de equipamiento debe reflejar esta limitación física para mantener la inmersión y el balance estratégico.
- **Implementación:**
    - **Armas a Dos Manos:** Si un aventurero equipa un arma que requiere dos manos (mandobles, arcos largos, bastones grandes), cualquier objeto en su mano principal (arma) o mano secundaria (escudo) se desequipará automáticamente y se moverá a la reserva del inventario.
    - **Armas de Una Mano / Escudos:** Si un aventurero equipa un arma de una mano o un escudo, cualquier arma a dos manos que tuviera equipada se desequipará automáticamente y se moverá a la reserva.
- **Impacto:** Obliga al jugador a tomar decisiones tácticas significativas sobre su estilo de combate: ¿maximizar el daño con un arma a dos manos o buscar un balance entre ofensa y defensa con un arma y escudo?

### 1.3. Regla del Linaje de Clase (Novato vs. Avanzado)

- **Principio:** El equipo es un reflejo de la experiencia y el entrenamiento de un aventurero. Un novato no puede manejar la complejidad de un artefacto de maestro, y un maestro ha trascendido la necesidad de herramientas de aprendizaje.
- **Implementación:**
    - **Equipo de Novato:** Solo puede ser equipado por personajes de la clase "Novato".
    - **Equipo Avanzado:** Solo puede ser equipado por personajes que hayan elegido una clase especializada (Guerrero, Mago, etc.). Un personaje de clase "Novato" no podrá equipar estos objetos, incluso si cumple los requisitos de nivel.
- **Impacto:** Crea un muro de progresión claro y significativo. Subir de clase no solo desbloquea habilidades, sino también el acceso a un nuevo arsenal de poder, haciendo que la especialización sea un momento crucial y emocionante en el viaje del jugador.

### 1.4. Regla de Competencia de Armas por Clase

- **Principio:** Al igual que con las armaduras, el entrenamiento de un aventurero define las armas que puede blandir con eficacia.
- **Implementación:**
    - Cada arma tendrá una propiedad que define qué clase o clases pueden equiparla (ej: `clase: 'Mago' | 'Sacerdote'`).
    - El motor de equipamiento (`handleEquipItem`) verificará esta propiedad. Si la clase del personaje no coincide con la del arma, la acción será denegada y se notificará al jugador.
- **Impacto:** Añade una capa más profunda de identidad de clase y previene que un Guerrero utilice un bastón arcano, o que un Mago intente blandir un mandoble, manteniendo la coherencia y el balance del mundo.

---

## 2. Reglas Fundamentales de Poder

### 2.1. La Ley del Poder Acumulado (Talentos Pasivos)

- **Principio:** La complejidad es enemiga de la estabilidad. En lugar de que el motor del juego deba "interpretar" cada habilidad pasiva individualmente, los talentos pasivos se tratan como **artefactos invisibles equipados**. Su poder se suma directamente a una única fuente de verdad.
- **Implementación:**
    - El "Motor de Estadísticas Maestro" (`recalculateStats`) es el único responsable de calcular el poder total de un personaje.
    - Al ejecutarse, este motor itera sobre dos fuentes de bonificaciones: el **equipo visible** (espadas, armaduras) y los **talentos pasivos equipados**.
    - Los bonos de las habilidades pasivas (ej: "+5 Fuerza" de `Fortaleza Interior` o "+9% Daño Mágico` de `Conocimiento Arcano`) se **suman directamente** a los acumuladores de bonificaciones del personaje (ej: `bonuses.fuerza` y `statsDerivadas.bonoDañoMagicoPorcentual`).
- **Impacto:** Esta ley crea un flujo de poder unificado y robusto. El motor no necesita entender qué *es* un talento, solo qué *aporta*. Cualquier habilidad pasiva futura funcionará automáticamente, ya que sus bonificaciones se inyectan en el mismo río de poder que las del equipo. El poder de los talentos se manifiesta en todo el sistema (daño de habilidades, estadísticas en la interfaz) sin necesidad de lógica específica para cada uno.

### 2.2. La Ley de la Manifestación Visible del Poder

- **Principio:** Un poder que no se ve, no existe. Para que una habilidad pasiva que otorga un bono especial (como `probAturdimientoBono`) sea funcional y satisfactoria, su efecto debe ser tangible y visible para el Arquitecto y el jugador.
- **Implementación (El Ritual de Tres Pasos):**
    1.  **Forjar el Receptáculo (`types.ts`):** Primero, se debe declarar la nueva estadística en el alma del personaje, añadiendo la propiedad correspondiente (ej. `probAturdimientoBono: number;`) a la interfaz `statsDerivadas`.
    2.  **Enseñar al Motor (`stats.ts`):** Segundo, se debe imbuir al motor `recalculateStats` con el conocimiento para calcular esta nueva estadística, sumando los bonos de las pasivas relevantes.
    3.  **Encender el Espejo (`training-dashboard.tsx`):** Tercero y crucial, se debe modificar el componente "Espejo del Alma" (`DerivedStatsViewer`) para que lea y muestre esta nueva estadística.
- **Impacto:** Esta ley garantiza que cada nueva mecánica de poder siga un ciclo de vida completo, desde su definición conceptual hasta su manifestación visual. Previene la creación de "poderes fantasma" y asegura que la interfaz siempre sea un reflejo fiel del poder real del personaje.

---
*En espera de la directiva del Arquitecto para nuevas propuestas.*