# Papiro de la Creación: Hoja de Ruta Maestra del Codeverso (25/09/2024)

Arquitecto, este es el grimorio que unifica nuestra visión. Aquí se detallan todas las fases restantes para dar vida al Codeverso, desde la forja de sus héroes hasta el fragor final de la batalla.

---

## **FASE I: LA FORJA DE LAS LEYENDAS (Fundación del Mundo)**

*Objetivo: Completar los pilares del mundo, definiendo a todos sus actores y las reglas que los gobiernan.*

-   **1.1. Completar el Panteón de Héroes:**
    -   [ ] **Forjar el Alma del Sacerdote:** Diseñar su árbol de habilidades completo (Activas, Pasivas y Ultimates).
    -   [ ] **Forjar el Alma del Guardabosques:** Diseñar su árbol de habilidades completo.
    -   [ ] **Forjar el Alma del Asesino:** Diseñar su árbol de habilidades completo.

-   **1.2. Refundación del Hielo (Sinergia de Habilidades):**
    -   [ ] **Forjar la `Prisión de Hielo` Táctica:** Implementar su nuevo efecto dual (DoT + Aturdimiento con probabilidad).
    -   [ ] **Crear el Sistema de Escudos Universal:** Añadir la estadística `escudo` al motor `recalculateStats` y a la UI, dando vida a `Barrera de Hielo`.

---

## **FASE II: EL MOTOR INVISIBLE (Lógica de Combate Pura)**

*Objetivo: Implementar todas las reglas y mecánicas de combate que ocurren "bajo el capó". En esta fase, nos centramos en la lógica, no en la presentación visual.*

-   **2.1. El Ritmo de la Batalla (Lógica de Turnos):**
    -   [ ] **Implementar la Ley de la Agilidad:** El combatiente con mayor Agilidad ataca primero al iniciar la batalla.

-   **2.2. La Voluntad del Adversario (IA Enemiga):**
    -   [ ] **Forjar la IA Básica:** Dotar a los enemigos con la lógica para seleccionar y usar sus habilidades de forma coherente.

-   **2.3. El Azar del Acero (Mecánicas de Ataque):**
    -   [ ] **Implementar el Dado del Destino:** La tirada de ataque que determina si un golpe es normal, un fallo, o un crítico.

-   **2.4. El Arte de la Guerra (Mecánicas Avanzadas):**
    -   [ ] **Implementar la Lógica de "Provocación" (Taunt):** Forzar a un enemigo a atacar a un objetivo específico.
    -   [ ] **Implementar el Robo de Vida/Maná:** Crear el efecto de "drenaje" para ciertas habilidades.
    -   [ ] **Activar los Estados Alterados:** Implementar la lógica para que los estados como Veneno y Parálisis se apliquen y tengan efecto al inicio del turno del afectado.

-   **2.5. La Furia de los Jefes (Mecánicas de Jefe):**
    -   [ ] **Implementar Fases de Jefes:** Permitir que los jefes cambien su comportamiento y habilidades al alcanzar umbrales de vida (75%, 50%, 25%).

---

## **FASE III: LA COREOGRAFÍA DEL COMBATE (Implementación Visual y Sonora)**

*Objetivo: Dar vida a la batalla. Conectar nuestra lógica robusta a una experiencia visual y auditiva épica. Esta es la fase final, donde ensamblamos todo lo que hemos construido.*

-   **3.1. El Lienzo Táctico (Interfaz de Usuario):**
    -   [ ] **Forjar la Línea de Tiempo Táctica:** Crear la barra visual que muestra el orden de los turnos.
    -   [ ] **Implementar los Glifos de Poder:** Mostrar los iconos de `buffs` y `debuffs` sobre los combatientes.
    -   [ ] **Visualizar la Carga del Poder Supremo:** Añadir los contadores de `cooldown` para las habilidades Ultimate.

-   **3.2. El Espectáculo de la Batalla (Efectos Visuales):**
    -   [ ] **Implementar la Danza de los Números:** Mostrar los números de daño y curación flotando desde los objetivos.
    -   [ ] **Añadir el Aliento del Enemigo:** Implementar una pausa artificial antes del turno del enemigo.
    -   [ ] **Forjar el Impacto Visible:** Crear animaciones básicas como destellos y temblores de pantalla.

-   **3.3. El Alma de la Batalla (Inmersión Narrativa y Sonora):**
    -   [ ] **Dar Voz al Adversario:** Permitir que los jefes pronuncien frases en momentos clave.
    -   [ ] **Invocar los Ecos de la Forja:** Integrar los efectos de sonido para los ataques y hechizos.
    -   [ ] **Desplegar el Himno del Héroe:** Implementar la música de batalla dinámica.
