# Grimorio de Reglas del Codeverso: Combate y Progresión

Arquitecto, este es el grimorio que consolida las leyes fundamentales de poder y crecimiento en nuestro universo. Estas reglas definen cómo un aventurero se fortalece y cómo interactúa con el flujo del combate.

---

## 1. Reglas de Progresión por Nivel

### 1.1. Ganancia de Recursos Estáticos

- **Principio:** Para que cada nivel ganado se sienta como un hito tangible, todos los personajes obtienen un aumento estático en sus recursos vitales, independientemente de la asignación de sus puntos de atributo.

- **Implementación:**
    - **Puntos de Vida (HP):** Todas las clases ganan **+10 HP Máximo** por cada nivel de personaje.
    - **Maná (Clases Mágicas):** Los Magos y Sacerdotes ganan **+5 Maná Máximo** por cada nivel de personaje.
    - **Energía (Clases Físicas):** Los Guerreros, Asesinos y Guardabosques ganan **+7 Energía Máxima** por cada nivel de personaje.
    - **El Novato:** Esta clase no gana Maná ni Energía por nivel, reforzando su naturaleza adaptable y dependiente de sus atributos base.

## 2. Reglas del Sistema de Combate

### 2.1. El Ataque Básico Universal

- **Principio:** La acción más fundamental de un héroe, el ataque básico, nunca debe ser un turno perdido. Siempre debe reflejar la esencia de su entrenamiento y su principal fuente de poder.

- **Implementación:**
    - La habilidad "Primeros Pasos" (`skill-novice-first-steps`), que sirve como el ataque básico para todas las clases, ahora escala su daño con el atributo principal de la clase equipada:
        - **Guerrero:** Escala con `Fuerza`.
        - **Mago / Sacerdote:** Escala con `Inteligencia`.
        - **Guardabosques / Asesino:** Escala con `Agilidad`.
    - **Novato:** Su ataque básico escala por defecto con `Fuerza`, reflejando un enfoque físico general antes de la especialización.

### 2.2. La Regeneración Activa (Recurso por Ataque Básico)

- **Principio:** Un combate no debe ser una simple carrera para agotar los recursos, sino un ciclo dinámico de gasto y recuperación. El ataque básico se convierte en una herramienta táctica para sostener el ritmo de la batalla.

- **Implementación:**
    - Al ejecutar un "Ataque Básico", el personaje ahora regenera un pequeño porcentaje de su recurso principal:
        - **Clases Mágicas (Mago, Sacerdote):** Regeneran un **5%** de su `Maná Máximo`.
        - **Clases Físicas (Guerrero, Asesino, Guardabosques):** Regeneran un **7%** de su `Energía Máxima`.
        - **El Novato (Regla Especial):** Fiel a su naturaleza de supervivencia, regenera un **3%** de sus `Puntos de Vida (HP) Máximos`.

### 2.3. La Economía de Habilidades (Costes Sostenibles)

- **Principio:** Los costes de las habilidades deben ser significativos, pero no prohibitivos. Deben permitir un uso frecuente y estratégico sin agotar los recursos del personaje de inmediato.

- **Implementación (Directiva de Diseño):**
    - **Habilidades de Uso Frecuente:** El coste de Maná o Energía se calibra para que represente aproximadamente entre un **10% y un 15%** del recurso total que tendría un personaje al nivel en que aprende dicha habilidad.
    - **Habilidades de Alto Impacto:** Los costes pueden aumentar a un **20-30%** para habilidades más poderosas o de área de efecto.
    - **Revisión:** Todos los costes de habilidad existentes han sido re-calibrados para seguir este principio, asegurando una experiencia de combate más justa y dinámica.
